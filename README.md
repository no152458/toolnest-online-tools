# ToolNest — Free Hindi + English Online Tools

A responsive bilingual tools website with seven browser-based utilities, a Supabase-backed admin sign-in, private contact inbox, and a public downloads library.

## Included

- Hindi / English language switch
- Responsive mobile layout
- Text Case Converter, Word Counter, JSON Formatter / Minifier
- UTF-8 Base64 Encoder / Decoder
- Password Generator (browser cryptographic random API)
- URL Encoder / Decoder
- HTML Escape / Unescape
- Tool search
- Admin email/password sign-in (no public registration)
- Admin-only file upload and delete; public downloads (25 MB max per file)
- Contact form; only approved admins can read or manage messages
- Row Level Security for database tables and Storage objects

## Supabase backend

**The Supabase database and Storage setup has already been applied** to the connected project named `My Web` in the `eu-central-1` region.

- Project URL: `https://visiqkbbcmjlxkseycar.supabase.co`
- Storage bucket: `public-files` (public download access; admin-only upload/manage)
- Tables: `site_admins`, `contact_messages`, `public_files`
- RLS: enabled on all three tables
- Admin helper: `private.is_site_admin()`; executed for signed-in users and checks membership against `site_admins`
- Browser configuration: `assets/config.js` already contains the Project URL and the **publishable** key.

The publishable key is designed to be visible in browser code. Never put a Supabase secret key, `service_role` key, database password, or private credentials in this repository.

## One required manual step: create the administrator account

An Auth account must be created using an email address and password chosen by the site owner. Do not send the password in chat or put it in the website files.

1. Open the [Supabase ToolNest project](https://supabase.com/dashboard/project/visiqkbbcmjlxkseycar).
2. Go to **Authentication → Users → Add user**.
3. In **Authentication → Settings** (User Signups), turn off **Allow new users to sign up** so visitors cannot create Auth accounts.
4. Under **Authentication → Users → Add user**, create your administrator account using your own email and a strong password.
5. Copy the new user's **UUID** from the Users list.
6. Open **SQL Editor → New query** and run the following, replacing the placeholder with that UUID:

   ```sql
   insert into public.site_admins (user_id)
   values ('PASTE-AUTH-USER-UUID-HERE');
   ```

7. Only an account explicitly added to `public.site_admins` can administer the website.
8. Sign in on the website via the **Admin** section. Then test upload, download, contact submission, read status, and delete actions.

## Publish on GitHub Pages (free)

1. Open [GitHub](https://github.com/) and create a **Public** repository, e.g. `toolnest-online-tools`.
2. Upload the contents of this folder to the repository root. The root should contain `index.html`, `assets/`, `supabase/`, `README.md`, and `.nojekyll`.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then click **Save**.
6. The URL is normally `https://YOUR-GITHUB-USERNAME.github.io/REPOSITORY-NAME/`.
7. Once the final URL is known, add it in the Supabase Authentication URL configuration if you later enable email links or password recovery.

## Test checklist

- Verify all seven browser tools work before signing in.
- Send a test message from Contact.
- Sign in using the approved admin account and verify the message appears.
- Upload a small non-sensitive test file and verify it appears in the public files list.
- Download the test file in a signed-out/private browser session.
- Delete the test file and mark/delete the test message.

## Storage and security notes

- The `public-files` bucket is public by design: anyone with a file URL can download published files. Never upload private, confidential, or sensitive content.
- Only approved admins can upload, update, or delete files. Anonymous visitor uploads are not enabled, to prevent abuse of a free storage quota.
- The database uses RLS; do not disable it.
- The admin helper function is stored in a non-exposed `private` schema. Do not move it into the exposed `public` schema.
- The contact form includes a basic honeypot and database-side length/email validation. For a high-traffic site, add server-side rate limiting or CAPTCHA.
- Free hosting and database/storage plans have quotas and may pause or change; check the providers' current pricing before depending on them for critical service.

## Local preview

Open `index.html` in a browser, or use VS Code Live Server. For example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## License

MIT — see `LICENSE`.
