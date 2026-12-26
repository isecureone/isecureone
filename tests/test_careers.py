import io
import re
import sqlite3
import tempfile
import unittest
from contextlib import closing
from pathlib import Path

from app import create_app


class CareerApplicationTests(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        database = Path(self.temp_dir.name) / "applications.sqlite3"
        self.app = create_app(
            {
                "TESTING": True,
                "SECRET_KEY": "test-secret",
                "ADMIN_PASSWORD": "test-password",
                "DATABASE": str(database),
            }
        )
        self.client = self.app.test_client()
        self.database = database

    def tearDown(self):
        self.temp_dir.cleanup()

    def submit_application(self, **overrides):
        values = {
            "name": "Ada Lovelace",
            "email": "ada@example.com",
            "phone": "+1 555 0100",
            "location": "London",
            "position": "Senior IAM Architect",
            "experience": "6–10 years",
            "linkedin": "https://www.linkedin.com/in/ada",
            "cover_letter": "Application details.",
            "consent": "yes",
            "resume": (io.BytesIO(b"%PDF-1.7\nresume content"), "resume.pdf", "application/pdf"),
        }
        values.update(overrides)
        return self.client.post("/api/applications", data=values, content_type="multipart/form-data")

    def login_as_admin(self):
        response = self.client.get("/admin/login")
        token = re.search(rb'name="csrf_token" value="([^"]+)"', response.data).group(1).decode()
        return self.client.post(
            "/admin/login",
            data={"csrf_token": token, "password": "test-password"},
            follow_redirects=True,
        )

    def test_submission_persists_every_field_and_resume(self):
        response = self.submit_application()

        self.assertEqual(response.status_code, 201)
        self.assertTrue(response.json["success"])
        with closing(sqlite3.connect(self.database)) as connection:
            row = connection.execute(
                """
                SELECT name, email, phone, location, position, experience, linkedin,
                       cover_letter, consent, resume_filename, resume_data
                FROM applications
                """
            ).fetchone()
        self.assertEqual(
            row[:8],
            (
                "Ada Lovelace",
                "ada@example.com",
                "+1 555 0100",
                "London",
                "Senior IAM Architect",
                "6–10 years",
                "https://www.linkedin.com/in/ada",
                "Application details.",
            ),
        )
        self.assertEqual(row[8:10], (1, "resume.pdf"))
        self.assertEqual(row[10], b"%PDF-1.7\nresume content")

    def test_invalid_resume_is_rejected_without_saving(self):
        response = self.submit_application(resume=(io.BytesIO(b"not a PDF"), "resume.pdf"))

        self.assertEqual(response.status_code, 400)
        with closing(sqlite3.connect(self.database)) as connection:
            count = connection.execute("SELECT COUNT(*) FROM applications").fetchone()[0]
        self.assertEqual(count, 0)

    def test_linkedin_without_scheme_is_saved_as_https(self):
        response = self.submit_application(linkedin="www.linkedin.com/in/ada")

        self.assertEqual(response.status_code, 201)
        with closing(sqlite3.connect(self.database)) as connection:
            linkedin = connection.execute("SELECT linkedin FROM applications").fetchone()[0]
        self.assertEqual(linkedin, "https://www.linkedin.com/in/ada")

    def test_linkedin_must_still_use_https_and_linkedin_domain(self):
        for linkedin in ("http://www.linkedin.com/in/ada", "https://example.com/in/ada"):
            with self.subTest(linkedin=linkedin):
                response = self.submit_application(linkedin=linkedin)
                self.assertEqual(response.status_code, 400)

    def test_admin_requires_login_and_can_view_and_download_application(self):
        self.submit_application()
        response = self.client.get("/admin")
        self.assertEqual(response.status_code, 302)
        self.assertIn("/admin/login", response.headers["Location"])

        response = self.login_as_admin()
        self.assertEqual(response.status_code, 200)
        self.assertIn(b"Ada Lovelace", response.data)

        detail = self.client.get("/admin/applications/1")
        self.assertEqual(detail.status_code, 200)
        self.assertIn(b"Application details.", detail.data)
        resume = self.client.get("/admin/applications/1/resume")
        self.assertEqual(resume.status_code, 200)
        self.assertEqual(resume.data, b"%PDF-1.7\nresume content")


if __name__ == "__main__":
    unittest.main()
