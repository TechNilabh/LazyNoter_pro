# LazyNoter email delivery

Login, signup and **Resend Code** use the same verification email. The browser
calls the Next.js auth route on Vercel, which forwards requests to Express on
Render. Only Express contacts Resend. No frontend, Chrome extension, database
schema or OAuth configuration change is required.

## Configuration

| Previous setting | Render backend setting | Action |
| --- | --- | --- |
| BREVO_API_KEY | RESEND_API_KEY | Create a new Resend sending key. Never reuse the old secret. |
| BREVO_SENDER_ADDRESS or BREVO_SENDER_EMAIL | EMAIL_FROM | Use one mailbox on the verified sending domain. |
| BREVO_SENDER_NAME | EMAIL_FROM | Include the original name in the form `Display Name <mailbox>`. A bare address defaults to LazyNoter. |
| EMAIL_API_PROVIDER, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, SMTP_INSECURE | None | Unused by this flow. Retire only after checking other consumers and rollback needs. |

No reply-to override existed, so replies continue to go to the sender.
Use an address that receives replies if needed. Never prefix either setting
with NEXT_PUBLIC_. Do not put credentials in Git, chat, build output or screenshots.

## Configure Resend

1. In [Domains](https://resend.com/domains), select **Add Domain**. Use the exact
   domain of an existing sender you control, or choose a dedicated transactional
   subdomain you own. Choose a region and add the domain. A public mailbox or
   provider-owned hosting URL cannot be verified by this project.
2. At the authoritative DNS provider, copy each **sending** record from Resend.
   Match type, host, value and MX priority exactly. Follow the displayed DKIM
   and SPF/return-path records, including TXT, MX or CNAME as shown. Check
   whether the DNS editor appends the zone automatically. Avoid duplicate
   SPF records at the same name. Preserve existing inbox MX records. Receiving
   and forwarding are unnecessary here. Review DMARC alignment with the domain
   owner before changing an existing policy.
3. Return to the domain, start verification and wait for **Verified**. Keep
   the records in DNS. Disable tracking for transactional codes. See
   [domain verification](https://resend.com/docs/add-a-domain).
4. In [API Keys](https://resend.com/api-keys), create a **Sending access** key
   restricted to that domain. Use separate test and production keys. Store
   each once in the appropriate secret store. [Key permissions](https://resend.com/docs/dashboard/api-keys/permissions).

## Test before enabling production delivery

1. Use Node 24 with dependencies installed at the root and inside
   `lazynoter-backend`. From the repository root, run
   `npm --prefix lazynoter-backend run build` then `node scripts/check-otp.cts`.
   These tests mock Resend and Prisma. No external credentials are required.
2. For an approved live test, use an isolated development database. In the
   ignored `lazynoter-backend/.env`, preserve unrelated settings, set the two
   mail values with the test key and configure development JWT, direct database
   URL and local origins per `.env.example`. Run
   `npm --prefix lazynoter-backend run dev` and `npm run dev` in separate
   terminals. Use http://localhost:3000/login. Vercel previews forward to the
   production API, so they are unsuitable for isolated testing.
3. Request one code for a controlled inbox. Confirm the sender, subject,
   styling, delivery event in [Emails](https://resend.com/emails) and actual
   inbox receipt. Check that verification opens the profile and that signing
   out clears the session. Test signup, resend, old-code rejection, single use
   and ten-minute expiry within the existing OTP rate limits. Keep codes private.
   Resend's shared test sender is limited to the account owner's address.
4. An accepted API request is separate from inbox delivery. Check bounce,
   suppression, quota and spam status if accepted mail does not arrive.

## Production change control

1. Check the active commit and auto-deploy settings first. Pushing to `ver`
   can deploy Render immediately. Record the previous release and securely
   retain previous configuration until rollback is no longer needed.
2. Only after approval, open [LazyNoter on Render](https://dashboard.render.com/web/srv-d92uo74vikkc73b6o960)
   → **Environment** → **Edit**. Check linked groups. Add only RESEND_API_KEY
   and EMAIL_FROM, without shell quotes. **Save only** stages changes. If the
   migration build is already live, **Save and deploy** applies the settings
   to the existing build. Otherwise deploy the reviewed revision with staged
   settings. [Render save options](https://render.com/docs/configure-environment-variables).
3. In Vercel → **lazy-noter-pro** → **Settings** → **Environment Variables**,
   check production, preview and development. Add nothing. Leave NEXT_PUBLIC_API_URL
   and unrelated variables alone. No Vercel redeploy is needed for mail.
4. Recheck health and redirects with `node scripts/check-production.mts`, then
   repeat the controlled inbox test on production with approval. Remove
   dedicated legacy settings and revoke old credentials only after sign-off.

## Failures and rollback

Malformed input returns 400. Local throttling returns 429. Missing mail config,
provider rejection or an unconfirmed send returns the existing generic 503 and
triggers cleanup of that OTP record. Logs contain a status or category only.
Check credentials and sender verification for 401/403, payload for 422, and
quota or throttling for 429. The service retries at most once on network errors,
5xx or short rate limits within its time budget. Each retry reuses the same
[idempotency key](https://resend.com/docs/dashboard/emails/idempotency-keys)
for the same database record. A separate request creates a new OTP. A timeout
after acceptance can still result in an unusable message. Request a fresh code.

For rollback with approval, restore the previous Render release (the earlier
backend was `1d84cef`) and its matching configuration, then check health and a
controlled sign-in. The previous Brevo key was disabled. Rolling back code
alone cannot restore delivery. First verify an active legacy credential and
sender or correct Resend configuration instead. Coordinate auto-deploy before
the next push. No database rollback is required. Revoke unused keys after recovery.
