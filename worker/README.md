# Career application worker

The website is hosted on GitHub Pages, which cannot run PHP. This Cloudflare
Worker validates application fields and the uploaded resume, then sends them to
HR through Resend without saving the resume.

## One-time setup

1. Create a Cloudflare account and a Resend account.
2. In Resend, verify `isecureone.com` as a sending domain and create an API key.
   The configured sender, `careers@isecureone.com`, must use that verified domain.
3. Install Node.js, then open a terminal in this `worker` directory and run:

   ```powershell
   npx wrangler login
   npx wrangler secret put RESEND_API_KEY
   npx wrangler deploy
   ```

   Paste the Resend API key only into the Wrangler secret prompt. Do not put it
   in this repository or in the website JavaScript.
4. Copy the deployed Worker URL from Wrangler's output. It will look like
   `https://isecureone-careers-api.<your-account>.workers.dev`.
5. In `positions.html`, set the `data-api-url` on `#career-form` to the URL plus
   `/apply`, for example:

   ```html
   data-api-url="https://isecureone-careers-api.<your-account>.workers.dev/apply"
   ```

6. Publish the website changes to GitHub Pages and test with a small valid
   resume. Confirm delivery to `hr@isecureone.com`.

The Worker permits requests only from the apex and `www` site origins listed
in `wrangler.toml`. Update `ALLOWED_ORIGINS` there if the production site uses
a different origin. Resend must accept the message for the form to report
success.
