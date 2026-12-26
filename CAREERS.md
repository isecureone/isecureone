# Careers applications

The careers form saves every submitted field and the uploaded resume in a local
SQLite database. The Python application also serves the existing website and
provides a password-protected recruitment dashboard at `/admin`.

## Run locally

From the repository root, set an admin password and start the server:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
$env:CAREERS_ADMIN_PASSWORD = "use-a-strong-private-password"
$env:CAREERS_SECRET_KEY = (python -c "import secrets; print(secrets.token_hex(32))")
python app.py
```

Open `http://127.0.0.1:5000/positions/` to submit an application and
`http://127.0.0.1:5000/admin` to review it. The database is created at
`data/career_applications.sqlite3`. Set `CAREERS_DB_PATH` to choose another
location. The resume is stored as a SQLite BLOB alongside the application.

## Deployment

Deploy this Python application on a host that supports persistent Python
processes and persistent disk; GitHub Pages cannot run the backend. Configure
`CAREERS_ADMIN_PASSWORD` and a stable, random `CAREERS_SECRET_KEY` as private
environment variables. Set `CAREERS_COOKIE_SECURE=1` when serving the admin
site over HTTPS, set `HOST=0.0.0.0` if the host requires an externally bound
process, and use `CAREERS_DB_PATH` for a backed-up persistent volume. The
included Waitress server is used when starting `python app.py`; terminate HTTPS
at the hosting platform or a trusted reverse proxy.
Keep the database and its backups private because they contain applicant
contact information and resumes. Do not expose the database directory through
the web server.

The previous Cloudflare Worker/email-only flow does not store application data
and is not used by this Python-backed form.

Run the focused backend tests with:

```powershell
python -m unittest discover -s tests
```
