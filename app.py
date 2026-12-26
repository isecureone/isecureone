import hmac
import io
import os
import re
import secrets
import sqlite3
import zipfile
from contextlib import closing
from datetime import datetime, timedelta, timezone
from functools import wraps
from pathlib import Path

from flask import (
    Flask,
    abort,
    redirect,
    render_template,
    request,
    send_file,
    send_from_directory,
    session,
    url_for,
)
from werkzeug.exceptions import RequestEntityTooLarge
from werkzeug.utils import secure_filename


ROOT = Path(__file__).resolve().parent
MAX_RESUME_SIZE = 5 * 1024 * 1024
POSITIONS = (
    "Senior IAM Architect",
    "IAM Security Architect",
    "PAM / CyberArk Architect",
    "Identity Governance Architect",
    "Enterprise Security Architect",
)
EXPERIENCE_OPTIONS = (
    "0–2 years",
    "3–5 years",
    "6–10 years",
    "More than 10 years",
)
RESUME_TYPES = {
    "pdf": ("application/pdf", b"%PDF-"),
    "doc": ("application/msword", bytes.fromhex("D0CF11E0A1B11AE1")),
}
STATIC_EXTENSIONS = {".css", ".html", ".ico", ".jpeg", ".jpg", ".js", ".png", ".svg", ".yml"}


def create_app(test_config=None):
    app = Flask(__name__, static_folder=None, template_folder=str(ROOT / "templates"))
    app.config.from_mapping(
        SECRET_KEY=os.environ.get("CAREERS_SECRET_KEY") or secrets.token_hex(32),
        ADMIN_PASSWORD=os.environ.get("CAREERS_ADMIN_PASSWORD"),
        DATABASE=os.environ.get("CAREERS_DB_PATH", str(ROOT / "data" / "career_applications.sqlite3")),
        MAX_CONTENT_LENGTH=MAX_RESUME_SIZE + 64 * 1024,
        SESSION_COOKIE_HTTPONLY=True,
        SESSION_COOKIE_SAMESITE="Lax",
        SESSION_COOKIE_SECURE=os.environ.get("CAREERS_COOKIE_SECURE", "").lower() in {"1", "true", "yes"},
        PERMANENT_SESSION_LIFETIME=timedelta(hours=8),
    )
    if test_config:
        app.config.update(test_config)

    def get_db():
        database = Path(app.config["DATABASE"])
        database.parent.mkdir(parents=True, exist_ok=True)
        connection = sqlite3.connect(str(database), timeout=10)
        connection.row_factory = sqlite3.Row
        return connection

    def ensure_database():
        with closing(get_db()) as connection, connection:
            connection.execute(
                """
                CREATE TABLE IF NOT EXISTS applications (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    name TEXT NOT NULL,
                    email TEXT NOT NULL,
                    phone TEXT NOT NULL,
                    location TEXT NOT NULL,
                    position TEXT NOT NULL,
                    experience TEXT NOT NULL,
                    linkedin TEXT NOT NULL,
                    cover_letter TEXT NOT NULL,
                    consent INTEGER NOT NULL CHECK (consent = 1),
                    resume_filename TEXT NOT NULL,
                    resume_content_type TEXT NOT NULL,
                    resume_data BLOB NOT NULL,
                    submitted_at TEXT NOT NULL
                )
                """
            )

    @app.before_request
    def initialize_database():
        ensure_database()

    @app.after_request
    def prevent_admin_caching(response):
        if request.path.startswith("/admin") or request.path.startswith("/api/admin"):
            response.headers["Cache-Control"] = "no-store"
        return response

    @app.errorhandler(RequestEntityTooLarge)
    def reject_oversized_request(_error):
        return {"success": False, "message": "Your resume must be 5 MB or smaller."}, 413

    def csrf_token():
        if "csrf_token" not in session:
            session["csrf_token"] = secrets.token_urlsafe(32)
        return session["csrf_token"]

    def valid_csrf_token():
        submitted = request.form.get("csrf_token", "")
        expected = session.get("csrf_token", "")
        return bool(expected) and hmac.compare_digest(submitted, expected)

    def admin_required(view):
        @wraps(view)
        def wrapped(*args, **kwargs):
            if not session.get("admin_authenticated"):
                return redirect(url_for("admin_login", next=request.path))
            return view(*args, **kwargs)

        return wrapped

    @app.get("/")
    def home():
        return send_from_directory(ROOT, "index.html")

    @app.get("/positions/")
    def positions_page():
        return send_from_directory(ROOT, "positions.html")

    @app.get("/<path:filename>")
    def static_file(filename):
        if filename.endswith("/"):
            filename = filename.rstrip("/") + ".html"
        path = Path(filename)
        if (
            path.suffix.lower() not in STATIC_EXTENSIONS
            or any(part.startswith(".") or part.lower() in {"data", "templates", "tests"} for part in path.parts)
        ):
            abort(404)
        return send_from_directory(ROOT, filename)

    @app.post("/api/applications")
    def submit_application():
        values = {
            "name": request.form.get("name", "").strip(),
            "email": request.form.get("email", "").strip(),
            "phone": request.form.get("phone", "").strip(),
            "location": request.form.get("location", "").strip(),
            "position": request.form.get("position", "").strip(),
            "experience": request.form.get("experience", "").strip(),
            "linkedin": request.form.get("linkedin", "").strip(),
            "cover_letter": request.form.get("cover_letter", "").strip(),
        }
        linkedin = values["linkedin"]
        if linkedin and not re.match(r"^[A-Za-z][A-Za-z0-9+.-]*:", linkedin):
            values["linkedin"] = "https://" + linkedin.lstrip("/")
        required_lengths = {"name": 100, "email": 254, "phone": 30, "location": 100}
        optional_lengths = {"linkedin": 500, "cover_letter": 5000}
        if any(not values[key] or len(values[key]) > limit for key, limit in required_lengths.items()):
            return {"success": False, "message": "Please check the required application details."}, 400
        if any(len(values[key]) > limit for key, limit in optional_lengths.items()):
            return {"success": False, "message": "One or more application fields are too long."}, 400
        if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", values["email"]):
            return {"success": False, "message": "Please enter a valid email address."}, 400
        if values["position"] not in POSITIONS or values["experience"] not in EXPERIENCE_OPTIONS:
            return {"success": False, "message": "Please select a valid role and experience level."}, 400
        if request.form.get("consent") != "yes":
            return {"success": False, "message": "Please agree to the recruitment data consent."}, 400

        if values["linkedin"]:
            from urllib.parse import urlparse

            profile = urlparse(values["linkedin"])
            if profile.scheme != "https" or profile.hostname not in {"linkedin.com", "www.linkedin.com"}:
                return {"success": False, "message": "Please enter a LinkedIn profile URL on linkedin.com using HTTPS."}, 400

        resume = request.files.get("resume")
        if resume is None or not resume.filename:
            return {"success": False, "message": "Please attach your resume."}, 400
        filename = secure_filename(resume.filename)
        extension = Path(filename).suffix.lower().lstrip(".")
        content = resume.stream.read(MAX_RESUME_SIZE + 1)
        if not content or len(content) > MAX_RESUME_SIZE:
            return {"success": False, "message": "Your resume must be non-empty and 5 MB or smaller."}, 400
        if extension == "pdf":
            content_type, signature = RESUME_TYPES["pdf"]
            valid_file = content.startswith(signature)
        elif extension == "doc":
            content_type, signature = RESUME_TYPES["doc"]
            valid_file = content.startswith(signature)
        elif extension == "docx":
            content_type = "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            try:
                with zipfile.ZipFile(io.BytesIO(content)) as document:
                    valid_file = "[Content_Types].xml" in document.namelist() and "word/document.xml" in document.namelist()
            except zipfile.BadZipFile:
                valid_file = False
        else:
            return {"success": False, "message": "Please upload a PDF, DOC, or DOCX resume."}, 400
        if not valid_file:
            return {"success": False, "message": "The resume file type could not be verified."}, 400

        submitted_at = datetime.now(timezone.utc).isoformat(timespec="seconds")
        with closing(get_db()) as connection, connection:
            connection.execute(
                """
                INSERT INTO applications (
                    name, email, phone, location, position, experience, linkedin,
                    cover_letter, consent, resume_filename, resume_content_type,
                    resume_data, submitted_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?)
                """,
                (
                    values["name"],
                    values["email"],
                    values["phone"],
                    values["location"],
                    values["position"],
                    values["experience"],
                    values["linkedin"],
                    values["cover_letter"],
                    filename,
                    content_type,
                    sqlite3.Binary(content),
                    submitted_at,
                ),
            )
        return {"success": True, "message": "Your application has been saved securely."}, 201

    @app.route("/admin/login", methods=["GET", "POST"])
    def admin_login():
        token = csrf_token()
        if request.method == "POST":
            if not valid_csrf_token():
                abort(400)
            password = app.config.get("ADMIN_PASSWORD")
            if not password:
                return render_template(
                    "admin_login.html",
                    csrf_token=token,
                    error="Admin access is not configured on this server.",
                ), 503
            if hmac.compare_digest(request.form.get("password", ""), password):
                session.clear()
                session["admin_authenticated"] = True
                session.permanent = True
                destination = request.args.get("next", "")
                if not destination.startswith("/admin"):
                    destination = url_for("admin_applications")
                return redirect(destination)
            return render_template(
                "admin_login.html",
                csrf_token=token,
                error="The password was not accepted.",
            ), 401
        return render_template("admin_login.html", csrf_token=token, error=None)

    @app.post("/admin/logout")
    @admin_required
    def admin_logout():
        if not valid_csrf_token():
            abort(400)
        session.clear()
        return redirect(url_for("admin_login"))

    @app.get("/admin")
    @admin_required
    def admin_applications():
        try:
            page_number = max(1, int(request.args.get("page", "1")))
        except ValueError:
            page_number = 1
        page_size = 50
        with closing(get_db()) as connection:
            total = connection.execute("SELECT COUNT(*) FROM applications").fetchone()[0]
            applications = connection.execute(
                """
                SELECT id, name, email, position, experience, submitted_at
                FROM applications ORDER BY id DESC LIMIT ? OFFSET ?
                """,
                (page_size, (page_number - 1) * page_size),
            ).fetchall()
        return render_template(
            "admin_applications.html",
            applications=applications,
            page=page_number,
            page_count=max(1, (total + page_size - 1) // page_size),
            total=total,
            csrf_token=csrf_token(),
        )

    @app.get("/admin/applications/<int:application_id>")
    @admin_required
    def admin_application(application_id):
        with closing(get_db()) as connection:
            application = connection.execute(
                """
                SELECT id, name, email, phone, location, position, experience,
                       linkedin, cover_letter, consent, resume_filename, submitted_at
                FROM applications WHERE id = ?
                """,
                (application_id,),
            ).fetchone()
        if application is None:
            abort(404)
        return render_template("admin_application.html", application=application, csrf_token=csrf_token())

    @app.get("/admin/applications/<int:application_id>/resume")
    @admin_required
    def admin_resume(application_id):
        with closing(get_db()) as connection:
            resume = connection.execute(
                "SELECT resume_filename, resume_content_type, resume_data FROM applications WHERE id = ?",
                (application_id,),
            ).fetchone()
        if resume is None:
            abort(404)
        return send_file(
            io.BytesIO(resume["resume_data"]),
            mimetype=resume["resume_content_type"],
            as_attachment=True,
            download_name=resume["resume_filename"],
            max_age=0,
        )

    return app


app = create_app()


if __name__ == "__main__":
    from waitress import serve

    serve(
        app,
        host=os.environ.get("HOST", "127.0.0.1"),
        port=int(os.environ.get("PORT", "5000")),
    )
