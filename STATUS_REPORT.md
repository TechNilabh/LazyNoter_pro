# LazyNoter status report

> Historical audit at `c0ec7e5`. The SMTP and Brevo notes below describe the
> earlier system. For current email setup and testing see [EMAIL_DELIVERY.md](EMAIL_DELIVERY.md).

## Summary

**30 December 2026 · D:/lazynoter · branch ver · c0ec7e5**

The repository contains an authentication and profile API, a Next.js workstation with sample notes, and an interactive Chrome overlay. **There is no recording-to-notes pipeline.** The extension can unlock a button, but clicking it starts no session. The backend has 11 auth/profile endpoints and a health check. The workstation fetches identity and displays the same sample history for every signed-in user.

**Immediate blockers** include a wrong production start path, an SMTP fallback that prints a live OTP and reports success without sending, localhost OAuth fallbacks, and a signup redirect to an absent page. Both TypeScript checks and both extension script syntax checks passed.

The requested `PROJECT_CONTEXT.md` is absent. I used `CONTEXT.md`, the root handoff with the matching sections 4, 5, 6 and 8. I inspected source, manifests, local design files, Git history and installed dependencies. The four current HTML exports and seven historical web references are mapped below. No separate attachment or Stitch connector was available in this session. Exact design IDs, complete Stitch inventory, visual parity, live deployments, account settings, email delivery and browser behavior **cannot determine from repo**.

This is a static audit. No installs, builds, database commands, server starts, browser actions or provider requests were run. Environment values are redacted throughout. The Git snapshot predates the report. Paths are relative to the root. In backend tables, `src/` and `prisma/` are under `lazynoter-backend/`. In extension tables, filenames are under `lazynoter-extension/`.

## Repo Map

The root Next.js app uses `app/` for routes, `components/` for shared UI, `features/` for feature code, `lib/` for the API client and `public/` for static assets. `lazynoter-backend/` is a separate Express/Prisma package. `lazynoter-extension/` is the unpacked MV3 package. The tree includes hidden and ignored project files, excluding dependencies, Git metadata, build outputs and compiler caches. The tracked backend `dist/` is omitted here.

```text
D:/lazynoter/
├─ .gitignore
├─ .vscode/
│  └─ settings.json
├─ AGENTS.md
├─ CLAUDE.md
├─ CONTEXT.md
├─ README.md
├─ app/
│  ├─ about/
│  │  └─ page.tsx
│  ├─ favicon.ico
│  ├─ globals.css
│  ├─ how-to/
│  │  └─ page.tsx
│  ├─ layout.tsx
│  ├─ login/
│  │  └─ page.tsx
│  ├─ not-found.tsx
│  ├─ page.tsx
│  ├─ profile/
│  │  └─ page.tsx
│  ├─ signup/
│  │  └─ page.tsx
│  └─ workstation/
│     └─ page.tsx
├─ babel.json
├─ components/
│  ├─ layout/
│  │  ├─ Footer.tsx
│  │  └─ Navbar.tsx
│  └─ ui/
│     ├─ Button.tsx
│     ├─ Card.tsx
│     ├─ Input.tsx
│     └─ NotificationProvider.tsx
├─ eslint.config.mjs
├─ features/
│  ├─ animation/
│  │  └─ components/
│  │     └─ StickyNoteScroller.tsx
│  ├─ gameplay/
│  │  ├─ hooks/
│  │  │  └─ useGameLoop.ts
│  │  └─ views/
│  │     └─ BlockBlasterView.tsx
│  ├─ onboarding/
│  │  ├─ components/
│  │  │  ├─ MascotCard.tsx
│  │  │  └─ OtpVerificationModal.tsx
│  │  └─ views/
│  │     └─ ProfileSetupView.tsx
│  └─ tracking/
│     ├─ components/
│     │  └─ DataOrbCanvas.tsx
│     ├─ hooks/
│     │  └─ useMouseVectors.ts
│     └─ views/
│        └─ HeroMascotView.tsx
├─ lazynoter-backend/
│  ├─ .env
│  ├─ .env.example
│  ├─ .gitignore
│  ├─ generated/
│  │  └─ prisma/
│  │     ├─ browser.ts
│  │     ├─ client.ts
│  │     ├─ commonInputTypes.ts
│  │     ├─ enums.ts
│  │     ├─ internal/
│  │     │  ├─ class.ts
│  │     │  ├─ prismaNamespace.ts
│  │     │  └─ prismaNamespaceBrowser.ts
│  │     ├─ models/
│  │     │  ├─ OtpRecord.ts
│  │     │  └─ User.ts
│  │     └─ models.ts
│  ├─ package-lock.json
│  ├─ package.json
│  ├─ prisma/
│  │  └─ schema.prisma
│  ├─ prisma.config.ts
│  ├─ src/
│  │  ├─ config/
│  │  │  └─ passport.ts
│  │  ├─ lib/
│  │  │  └─ prismaClient.ts
│  │  ├─ middleware/
│  │  │  ├─ authMiddleware.ts
│  │  │  └─ rateLimiter.ts
│  │  ├─ routes/
│  │  │  └─ auth.routes.ts
│  │  ├─ server.ts
│  │  ├─ services/
│  │  │  ├─ mailService.ts
│  │  │  └─ otpService.ts
│  │  ├─ types/
│  │  │  └─ index.d.ts
│  │  └─ utils/
│  │     └─ jwt.ts
│  └─ tsconfig.json
├─ lazynoter-extension/
│  ├─ background.js
│  ├─ content.js
│  ├─ design-exports/
│  │  ├─ screen1-mascot-hud.html
│  │  ├─ screen10-workspace-locked.html
│  │  ├─ screen2-notification-overlay.html
│  │  ├─ screen9-mastery-hub.html
│  │  └─ svgs/
│  │     ├─ 1a719fbf2fff44f28cd0924eefa2822f.svg
│  │     ├─ 772e3cd39beb4983a273597a5703169d.svg
│  │     ├─ 82fba93b7eab4dbf8c57b00ce27506b4.svg
│  │     ├─ 9c21f3ac94154598a4b8783dc31b827b.svg
│  │     ├─ b74658acb7ae429c8ed377a52ae5df7c.svg
│  │     ├─ bcbecf819e7548d7a2fc4fa1af9aaca0.svg
│  │     └─ f1c75d6e152f4905bfb1e4c6ac026c6a.svg
│  └─ manifest.json
├─ lib/
│  └─ apiConfig.ts
├─ next-env.d.ts
├─ next.config.ts
├─ package-lock.json
├─ package.json
├─ postcss.config.mjs
├─ public/
│  ├─ file.svg
│  ├─ globe.svg
│  ├─ next.svg
│  ├─ vercel.svg
│  └─ window.svg
├─ tasks.txt
└─ tsconfig.json
```

### Git state

`git --no-optional-locks status --untracked-files=all` reported one unstaged modification, one untracked file and no staged changes. Both were present before this audit.

```text
On branch ver
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   .vscode/settings.json

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	babel.json

no changes added to commit (use "git add" and/or "git commit -a")
```

Last 15 commits from `git log -15 --format="%h %as %s"`, newest first.

```text
c0ec7e5 2026-12-30 adding context restart project
b43504f 2026-07-16 updated tasks
afbddb3 2026-07-16 hover icon size reduced and notes sceen rediected
5e99460 2026-07-15 extension package exported
cab9fc0 2026-07-15 extension ui build phase 1
6ed4738 2026-07-13 uri updation
57de4de 2026-07-13 adding tasks to be done
aee5847 2026-07-13 Oauth conflict resolve
06af675 2026-07-02 added cookie enhancement
212dc60 2026-07-02 db switch error fix
56fc142 2026-07-02 db switch to neon
a126182 2026-07-02 cors update fixed
551ce93 2026-07-02 cors alginment
e0faebf 2026-07-02 dynamic api update , rate limit attached
66cdbfb 2026-07-02 routing change
```

`git ls-files` shows tracked `lazynoter-backend/dist/src/server.js` and generated output. Neither environment file is tracked. There are no project-owned or tracked Python files. A separate scan including dependencies found one `.py` file at `node_modules/flatted/python/flatted.py`. Git history records deletion of `download_screens.py` in `cab9fc0`.

## What Works

### Backend routes and authentication

`src/server.ts:85–95` defines health and mounts `authRoutes` at `/api/v1/auth`. These are all explicit endpoints. The auth router is `src/routes/auth.routes.ts`. CORS handles preflight, and the catch-all returns 404 at `src/server.ts:100–102`.

| Method | Full path | Definition | Function |
|---|---|---|---|
| GET | `/health` | server.ts:85–92 | Returns service, environment and time |
| POST | `/api/v1/auth/request-otp` | auth.routes.ts:52–85 | Validates email, creates and sends code |
| POST | `/api/v1/auth/verify-otp` | auth.routes.ts:96–150 | Validates code, upserts user, sets cookie |
| GET | `/api/v1/auth/google` | auth.routes.ts:187 | Starts Google consent |
| GET | `/api/v1/auth/google/callback` | auth.routes.ts:188 | Handles Google return |
| GET | `/api/v1/auth/github` | auth.routes.ts:191 | Starts GitHub consent |
| GET | `/api/v1/auth/github/callback` | auth.routes.ts:192 | Handles GitHub return |
| GET | `/api/v1/auth/facebook` | auth.routes.ts:195 | Starts Facebook consent |
| GET | `/api/v1/auth/facebook/callback` | auth.routes.ts:196 | Handles Facebook return |
| GET | `/api/v1/auth/me` | auth.routes.ts:208–238 | Protected user lookup |
| PUT | `/api/v1/auth/profile` | auth.routes.ts:247–292 | Protected profile and preference update |
| POST | `/api/v1/auth/logout` | auth.routes.ts:300–308 | Clears cookie |

`src/middleware/rateLimiter.ts:7–35` limits auth to 100 requests per IP per 15 minutes and OTP to five per IP and path per 15 minutes. `src/middleware/authMiddleware.ts:30–56` selects the HTTP-only `auth_token` cookie first, then Bearer authorization, returning 401 for absent or invalid JWTs. `src/utils/jwt.ts:3–35` sets a seven-day lifetime. `auth.routes.ts:14–30,162–180` sets Secure and SameSite=None in production, Lax in development. OAuth success redirects to `/profile`, failure to `/login`. The OTP response returns user fields and sets a cookie (`auth.routes.ts:123–145`).

`src/server.ts:12–14,32–52` defaults to port 8080. Credentialed CORS admits the Vercel origin, `http://localhost:3000`, `ALLOWED_ORIGIN` and requests with no Origin header. Localhost remains allowed in production. Health only reports process status.

### Prisma and storage

`prisma/schema.prisma:4–48` defines PostgreSQL with `relationMode = "prisma"` and two models.

- **User** (17–35) has a UUID primary key, unique email, optional name, avatar URL, role and Notion URL, focus mode (default true), instant sync (false), selected mascot (nappy), provider (EMAIL), optional provider ID, verification flag (false), and creation/update times. Indexes cover email and provider plus provider ID.
- **OtpRecord** (40–48) has a UUID primary key, indexed email, hashed code, expiration and creation times. No foreign key joins it to User. `src/services/otpService.ts:6–24,32–86` generates six digits, hashes with bcrypt, replaces earlier records, sets a ten-minute expiry, checks the latest code and deletes expired or consumed records.

`src/lib/prismaClient.ts:1–50` uses `PrismaPg` with `DATABASE_URL` in production and `DIRECT_DATABASE_URL` elsewhere. Missing required URLs throw. Startup connection failure logs a warning. `prisma.config.ts:3–13` uses `DATABASE_URL` for CLI operations. Neon hosting, pooling and live schema state cannot determine from repo. The schema selects `prisma-client-js` and the runtime imports `@prisma/client`. The checked-in `generated/prisma/` tree is separate from that import.

### Environment inventory

The two files `lazynoter-backend/.env` and `lazynoter-backend/.env.example` have the same 20 variable names. **All values [REDACTED].** Each name below appears in both files except `NODE_ENV`, `BACKEND_URL` and `NEXT_PUBLIC_API_URL`. The table describes source defaults only. `??` handles nullish inputs, while `||` also handles empty strings.

| Variable | Hardcoded fallback or behavior | Source |
|---|---|---|
| `PORT` | Yes, 8080 | src/server.ts:12 |
| `ALLOWED_ORIGIN` | Yes, localhost:3000 for CORS and redirects | src/server.ts:13, src/routes/auth.routes.ts:14 |
| `NODE_ENV` | Yes, development in server and Prisma. Other checks compare directly with production | src/server.ts:14, src/lib/prismaClient.ts:6, src/config/passport.ts:116, src/routes/auth.routes.ts:15 |
| `DATABASE_URL` | None, required in production and used by Prisma CLI | src/lib/prismaClient.ts:4–17,30, prisma.config.ts:12 |
| `DIRECT_DATABASE_URL` | None, required outside production | src/lib/prismaClient.ts:5–13,30 |
| `JWT_SECRET` | None, throws when absent | src/utils/jwt.ts:3–7 |
| `BACKEND_URL` | Yes, localhost:8080 | src/config/passport.ts:83 |
| `GOOGLE_CLIENT_ID` | Yes, empty string | src/config/passport.ts:92 |
| `GOOGLE_CLIENT_SECRET` | Yes, empty string | src/config/passport.ts:93 |
| `GOOGLE_CALLBACK_URL` | Yes, backend base plus Google callback path | src/config/passport.ts:94 |
| `GITHUB_CLIENT_ID` | Yes, empty string | src/config/passport.ts:123 |
| `GITHUB_CLIENT_SECRET` | Yes, empty string | src/config/passport.ts:124 |
| `GITHUB_CALLBACK_URL` | Yes, production Render or local callback | src/config/passport.ts:116–125 |
| `FACEBOOK_CLIENT_ID` | Yes, empty string | src/config/passport.ts:150 |
| `FACEBOOK_CLIENT_SECRET` | Yes, empty string | src/config/passport.ts:151 |
| `FACEBOOK_CALLBACK_URL` | Yes, backend base plus Facebook callback path | src/config/passport.ts:152 |
| `SMTP_HOST` | None, missing host selects debug mode | src/services/mailService.ts:6,13 |
| `SMTP_PORT` | Yes, 587 | src/services/mailService.ts:7 |
| `SMTP_USER` | None, missing user selects debug mode | src/services/mailService.ts:8,13 |
| `SMTP_PASS` | None, missing password selects debug mode | src/services/mailService.ts:9,13 |
| `SMTP_FROM` | Yes, built-in LazyNoter no-reply identity | src/services/mailService.ts:10 |
| `SMTP_INSECURE` | Implicit false unless exactly `true` | src/services/mailService.ts:11,20–26 |
| `NEXT_PUBLIC_API_URL` | Yes, Render base outside browser localhost | lib/apiConfig.ts:8–11 |

`BREVO_API_KEY`, `BREVO_SENDER_EMAIL` and `RESEND_API_KEY` have no executable reads. The last name appears in a migration comment at `src/services/mailService.ts:394`.

### OAuth configuration

All three strategies trim callback overrides. Both strategy and route scopes are arrays with matching values. `src/config/passport.ts:44–74,105–108,136–139,164–167` requires a provider email, looks up the user by email, then creates or updates the account.

| Provider | Resolution and scope | Section 6 code status |
|---|---|---|
| Google | `GOOGLE_CALLBACK_URL` → `BACKEND_URL` plus `/api/v1/auth/google/callback` → `http://localhost:8080/api/v1/auth/google/callback`. `["profile", "email"]` at passport.ts:83,92–95 and auth.routes.ts:187 | Partial. Override exists, but localhost remains possible even in production. |
| GitHub | `GITHUB_CALLBACK_URL` → `https://lazynoter-pro.onrender.com/api/v1/auth/github/callback` when `NODE_ENV` is production, otherwise `http://localhost:8080/api/v1/auth/github/callback`. `["user:email"]` at passport.ts:116–126 and auth.routes.ts:191 | Override implemented. Both fallback URLs are hardcoded. An unset environment selects localhost. |
| Facebook | `FACEBOOK_CALLBACK_URL` → `BACKEND_URL` plus `/api/v1/auth/facebook/callback` → `http://localhost:8080/api/v1/auth/facebook/callback`. `["email"]` at passport.ts:150–154 and auth.routes.ts:195 | Partial. Array present, `public_profile` absent. `profileFields` requests ID, emails, display name and photos separately. |

**Startup callback logging is absent for all three.** `src/server.ts:129–136` logs port, environment and CORS origin. `src/config/passport.ts:63,74` logs account events. The resolved callbacks on Render cannot determine from repo.

### Email and OTP

`src/services/mailService.ts:1–29,389–445` creates a Nodemailer SMTP transport. Brevo appears in a comment listing possible HTTPS providers. There is no Brevo API call, API key field or API response. A Brevo SMTP relay could use `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` and `SMTP_FROM`. The actual relay and sender verification cannot determine from repo.

- With credentials, `transporter.sendMail(options)` races a 10-second timer. The caller awaits `Promise.race` and logs a success message with the recipient. The return information is discarded. SMTP acceptance alone gives no inbox delivery confirmation.
- With missing host, user or password, lines 424–433 log the recipient and plaintext OTP, then return successfully. **Yes, the OTP can appear in logs before any delivery.** This branch sends nothing and applies in production too. The configured SMTP branch has no explicit plaintext OTP log.
- Lines 446–467 log and rethrow SMTP errors. `src/routes/auth.routes.ts:64–84` converts recognized delivery failures into 503 and other errors into 500. The debug branch reaches HTTP 200. `src/services/otpService.ts:39–51` saves the record before attempting delivery.

### Web client and workstation

`lib/apiConfig.ts:8–21` selects `http://localhost:8080` for browser hostname exactly `localhost`. All other hosts use `NEXT_PUBLIC_API_URL` or `https://lazynoter-pro.onrender.com`. The `apiFetch` helper adds JSON headers and `credentials: "include"`. Actual pages import `API_BASE_URL` and call `fetch` directly with included credentials.

- `app/login/page.tsx:160–227` and `app/signup/page.tsx:101–168` navigate to provider routes and POST OTP requests. `features/onboarding/components/OtpVerificationModal.tsx:134–177` verifies and resends codes.
- `components/layout/Navbar.tsx:27–28,93–100` checks identity and links to `/workstation`. `app/profile/page.tsx:16–47` guards the profile view. `features/onboarding/views/ProfileSetupView.tsx:35–36,93–98,137–143` reads the user, saves profile data and logs out.
- `app/workstation/page.tsx:15–69` owns both workstation states. `GET /api/v1/auth/me` supplies real identity. Loading displays calibration. A missing user displays the locked state, including on network failure.
- Lines 69–169 render animated sleeping Nappy and `[ AUTHENTICATE & JOIN ]` linking to `/login`. A signed-in user with no sessions still sees sample notes.
- Lines 173–407 render the hub in the same component. The grid uses 25/55/20 percent columns at medium widths and above. Physics and Biz cards, timestamps, 42-minute quantum notes and word count are literal JSX. Three action buttons have no handlers. Tutor Buddy cycles three canned messages every eight seconds. Send alerts the input and clears it. There is no markdown parser, session selection, AI request or quick-pill UI.

### Stitch screen coverage

The four local HTML files have substantial markup. The original project ID and individual screen IDs in `CONTEXT.md` §5 cannot determine from repo. Git shows seven older references added in `b045a49` and removed in `cab9fc0`. The mappings below use their titles and current route source. The reference pages are historical evidence only.

| Reference | Current implementation | Coverage |
|---|---|---|
| `home.html` | `/` · app/page.tsx:5–7,78–192 | Landing page, DataOrbCanvas and product copy |
| `about.html` | `/about` · app/about/page.tsx:60–110 | Mission and Nappy illustrations |
| `how_it_works.html` | `/how-to` · app/how-to/page.tsx:111–185,306–377 | Guide and profile link |
| `login.html` | `/login` · app/login/page.tsx:6–9,160–227 | OAuth and OTP |
| `signup.html` | `/signup` · app/signup/page.tsx:6–9,101–168,256 | OAuth and OTP, broken OTP destination |
| `setup_guide.html` | `/profile` · app/profile/page.tsx:16–47, features/onboarding/views/ProfileSetupView.tsx:329–345 | Persona configuration inside profile |
| `404.html` | app/not-found.tsx:2–7 | Custom BlockBlasterView fallback |
| Screen 1 · mascot HUD | content.js:323–500,726–860 | Extension overlay with drag and radial controls |
| Screen 2 · notification | content.js:329–389,864–867,912–944 | Extension widget with simulated readiness |
| Screen 9 · mastery | app/workstation/page.tsx:173–407, content.js:502–657 | Web hub and hidden extension markup. Export has three history entries and quick pills. Web has two entries and no pills. |
| Screen 10 · locked | app/workstation/page.tsx:69–169, content.js:658–722,889–906 | Web login link and extension modal with dismiss-only button |

There are seven ordinary Next.js pages plus the 404 fallback. No standalone `/dashboard`, `/setup-guide`, `/mastery-hub` or `/workspace-locked` page exists. Screen numbers 3–8 are absent from the current exports. Assigning those numbers to historical pages would require the Stitch inventory.

### Extension file inspection

All 14 listed files exist and are non-empty. Byte counts come from `Get-ChildItem -Recurse -File lazynoter-extension`. For SVGs the filename prefixes below correspond to the full names in the tree. All seven contain SVG geometry and closing tags, with no embedded scripts or external image references.

| File | Bytes | Content evidence |
|---|---:|---|
| manifest.json | 423 | Lines 2–20 declare MV3, version `1.0`, `activeTab`, `scripting`, `storage`, `background.js` worker and `content.js` on `<all_urls>` |
| background.js | 107 | Lines 1–3 register `chrome.runtime.onInstalled` and log installation only |
| content.js | 45,564 | Lines 1–30,319–724,726–951 inject styles, markup and event handlers |
| design-exports/screen1-mascot-hud.html | 20,617 | Lines 261–387,387–471 contain radial HUD, sprites and script |
| design-exports/screen2-notification-overlay.html | 10,832 | Lines 117–170,181–231 contain hardware UI and simulated unlock |
| design-exports/screen9-mastery-hub.html | 26,986 | Lines 126–279 contain history, notes and tutor. Script ends incomplete at 473. |
| design-exports/screen10-workspace-locked.html | 17,877 | Lines 214–289 contain sleeping Nappy and join button. Script at 340–341 is empty. |
| design-exports/svgs/1a719fbf…svg | 1,536 | Lines 1–31, 100×100 nappy-napping |
| design-exports/svgs/772e3cd3…svg | 1,425 | Lines 1–26, 400×400 drowsy-lidded |
| design-exports/svgs/82fba93b…svg | 1,232 | Lines 1–23, 100×100 wakey-active |
| design-exports/svgs/9c21f3ac…svg | 1,537 | Lines 1–32, 100×100 drowsy-sleepy |
| design-exports/svgs/b74658ac…svg | 1,815 | Lines 1–35, 400×400 wakey-active |
| design-exports/svgs/bcbecf81…svg | 1,638 | Lines 1–30, 400×400 nappy-sleeping |
| design-exports/svgs/f1c75d6e…svg | 3,085 | Lines 1–60, 500×500 nappy-sleeping |

`content.js:14` uses `root.attachShadow({ mode: 'open' })`. It isolates styles and exposes the shadow root to page JavaScript. The seven distinct mascot placements are three HUD sprites (425–494), three gallery drawings (542–580) and the locked illustration (666–714). A repeated Nappy appears at 630–649. The drawings are inline, but the asset mapping is imperfect. The Wakey HUD ID points to `772e3cd3` (Drowsy), and the Drowsy HUD ID points to `bcbecf81` (Nappy). The 100×100 sleepy Drowsy export has no corresponding `drowsy-sleepy` group in the injector. Seven exact file copies cannot be confirmed.

`content.js:726–776,795–866` implements dragging, click suppression after a drag, primary and settings rings, Nappy-to-Wakey on opening, and the Sync widget. Volume cycles mascot states for demonstration (869–875). Stop opens the locked backdrop. Pause and Dashboard open the web workstation in a new tab (877–893). These are source-level findings.

### Build and run health

Root `package.json` declares Next 16.2.9, React 19, TypeScript, Tailwind, Framer Motion and Lucide. The backend declares Express, Prisma client and PostgreSQL adapter, pg, Passport and the three strategies, Nodemailer, bcryptjs, JWT, CORS, cookies, rate limiting, dotenv, TypeScript, ts-node and nodemon. Both packages include lockfiles. `src/config/passport.ts:14` imports `VerifyCallback` from `passport-oauth2`. That package and its types are transitive dependencies (`lazynoter-backend/package-lock.json:676–705,2312–2343`). The root declares Resend, but the backend uses Nodemailer.

Node `v24.17.0`. Both installed compilers returned **exit 0, zero diagnostics**. Incremental output was explicitly disabled to protect the root build-info cache. Both JavaScript syntax checks also returned exit 0.

```powershell
node lazynoter-backend/node_modules/typescript/bin/tsc -p lazynoter-backend/tsconfig.json --noEmit --incremental false --pretty false
node node_modules/typescript/bin/tsc --noEmit --incremental false --pretty false
node --check lazynoter-extension/content.js
node --check lazynoter-extension/background.js
```

Local backend commands for the owner, **not executed during the audit**. Use a configured local PostgreSQL schema and the variables above. Prisma generation uses the CLI datasource. The development and compiled commands are alternatives.

```powershell
Set-Location D:\lazynoter\lazynoter-backend
npm ci
npm run db:generate
npm run dev
```

For a compiled run after install and generation, use the actual emitted path.

```powershell
npm run build
node dist/src/server.js
```

`package.json:6–14` also exposes `db:push`, `db:migrate` and `db:studio`. No migration directory was found. The test script is a failing placeholder. A clean install, production build and live startup remain unverified.
## What Is Broken or Missing

### Session pipeline and extension integration

| Capability | Result | Evidence |
|---|---|---|
| Audio or tab capture | Missing | manifest.json:6–10 omits `tabCapture`. No `chrome.tabCapture`, `MediaRecorder`, `getUserMedia` or recording stream appears in application source. |
| Messaging and auth bridge | Missing | No `chrome.runtime.sendMessage`, message listener, `externally_connectable` or `chrome.storage.local` use. `background.js:1–3` only logs installation. |
| Session upload and ingestion | Missing | No extension `fetch` or backend request. `src/server.ts:85–102` mounts health and auth only. Neither `/api/sessions` nor `/api/v1/sessions` exists. |
| Session persistence | Missing | `prisma/schema.prisma:17–48` defines only User and OtpRecord. No audio storage, session, transcript, job or output model. |
| Transcription | Missing | No transcription client, worker or speech API. `app/page.tsx:192` and `app/how-to/page.tsx:185` describe the intended feature. |
| AI summary, roadmap, questions, deck and tutor | UI samples only | `app/workstation/page.tsx:344–405` uses fixed text and an alert. No model client, inference call or generation endpoint exists. |
| Notion integration | Preference and mock label | `src/routes/auth.routes.ts:250–269` saves a URL. `content.js:370` displays Connected unconditionally. No Notion API call. |
| Post-session navigation | Missing | `content.js:877–886` opens `/workstation` on manual clicks. There is no completion event, session ID or query parameter. |

Actual service integrations are Passport OAuth, PostgreSQL via Prisma and SMTP via Nodemailer. Browser audio in `features/tracking/components/DataOrbCanvas.tsx:60–72`, `app/about/page.tsx:16–31` and `features/gameplay/hooks/useGameLoop.ts:101–136` plays effects. It does not ingest meetings. No transcription or AI service can be identified.

### External URLs and placeholders

`content.js:16–30` loads Tailwind 2.2.19 from jsDelivr and Google Fonts/Material Icons. Lines 879 and 885 hardcode the production Vercel workstation URL. SVG namespace declarations are XML identifiers. The runtime injector contains real markup alongside sample content, input hints and simulated device and Notion status. No TODO, FIXME or lorem ipsum marker surfaced in the extension search.

The HTML exports use Tailwind CDN scripts and Google Fonts (screen 1:5–8, screen 2:5–7, screen 9:1, screen 10:5–8). Screen 9:117 references a hosted Stitch avatar, and screen 10:199 references a Google-hosted avatar. The report omits those asset URLs. Screens 9:112–116,297–312 and 10:194–198,305–320 contain `href="#"` links. Their newsletter fields are illustrative. Screen 2:182 uses the demo name `drooly` for the third theme. None of the reference HTML files is registered as a content script.

## Open Bugs

| Issue | Root cause in code | Impact and verification boundary |
|---|---|---|
| Production entry point | `lazynoter-backend/package.json:9` runs `node dist/server.js`. `tsconfig.json:6–7` preserves `src/` under `dist/`. Git tracks `dist/src/server.js`. | A clean build followed by the current start script targets the wrong path. Render's actual start command cannot determine from repo. |
| Google callback | `src/config/passport.ts:83,94` falls through to localhost when both overrides are absent or blank. | Explains the reported local redirect under those conditions. The actual deployment configuration cannot determine from repo. |
| GitHub callback | `passport.ts:116–125` depends on production mode for the Render fallback. The provider must accept the selected URI. | A blank or mismatched provider callback could prevent consent. The reported empty field cannot determine from repo. |
| Facebook scope | `passport.ts:154` and `auth.routes.ts:195` request only `email`. | The proposed two-scope fix is incomplete. The reason for the reported provider rejection cannot determine from repo. |
| OTP success without delivery | `mailService.ts:13–29,423–433` returns after logging the code when SMTP is incomplete. `auth.routes.ts:64–68` responds 200. | Explains an OTP visible only in logs. Sender, quota and relay failures require separate provider evidence. |
| SMTP timeout | `mailService.ts:398–420,446–467` races a timer without cancelling the SMTP operation. `otpService.ts:39–51` stores the code first. | A delayed message can arrive after a reported failure. A retry can replace that code. |
| Signup redirects to 404 | `app/signup/page.tsx:256` calls `router.push('/dashboard')`. The route tree contains `/workstation`. | Successful signup OTP can land on the custom 404. Login and OAuth target `/profile`. |
| Locked state hides outages | `app/workstation/page.tsx:28–43,71` maps all non-success responses and exceptions to null user. | A server or network failure looks like a signed-out session. |
| Unreachable history modal | `content.js:502,790,883–897` starts hidden, redirects Pause to a new tab and only has a close handler. | The claimed history modal cannot open through the supplied controls. |
| Extension join and start | `content.js:904–906` hides the lock modal. Lines 913–944 only listen for input and use a substring check. | Join does not authenticate. Any string containing `meet.google.com` can enable Start. Start has no click handler. |
| Truncated design script | `design-exports/screen9-mastery-hub.html:469–473` ends at `updateMascot(</script>`. | The standalone script has a syntax error. The separate web and extension scripts passed their checks. |

### Verified vs. claimed

**CONFIRMED** means direct source, file or Git evidence. **PARTIAL** means a subset exists or deployment evidence is unavailable. **MISSING** means no implementation or evidence for the positive claim. **CONTRADICTED** means the source shows different behavior. Negative claims are confirmed when the corresponding feature is absent. External observations below remain unverified.

#### CONTEXT.md §4 · Web and backend

| Claim | Verdict | Evidence |
|---|---|---|
| Express API on Render with production CORS | PARTIAL | server.ts:12–52,85–95 implements the API and allowlist. Live Render state cannot determine from repo. |
| Neon PostgreSQL and Prisma | PARTIAL | schema.prisma:4–12 and prismaClient.ts:4–31 show PostgreSQL and PrismaPg. Host and pooling cannot determine from repo. |
| Multi-provider OAuth and OTP | CONFIRMED | passport.ts:89–167 and auth.routes.ts:52–150,187–196 implement all three strategies and OTP. |
| Mastery History Hub with three columns | CONFIRMED | app/workstation/page.tsx:173–407 renders the responsive grid. |
| Left feed with tags, titles and timing | CONFIRMED | workstation/page.tsx:290–310 shows two static entries. |
| Center markdown summary viewer | PARTIAL | workstation/page.tsx:330–352 renders a fixed JSX article. Markdown processing is absent. |
| Roadmap, questions and deep insights buttons | CONFIRMED | workstation/page.tsx:355–364 shows all three labels without actions. |
| Contextual mascot chat | PARTIAL | workstation/page.tsx:48–55,368–405 rotates fixed messages and alerts input. |
| Quiz Me and Summarize pills | MISSING | screen9-mastery-hub.html:278–279 includes both. The web panel ends at workstation/page.tsx:407 without them. |
| Idle/locked Nappy animation and join button | CONFIRMED | workstation/page.tsx:69–165 shows animated Nappy and `[ AUTHENTICATE & JOIN ]` for signed-out users. |
| Five listed commits are the most recent | CONTRADICTED | Five later commits precede `6ed4738` in the current log. |
| `6ed4738` URI update | CONFIRMED | Git lists src/config/passport.ts and matching compiled output. |
| `57de4de` creates tasks.txt | CONFIRMED | Git lists tasks.txt in that commit. |
| `aee5847` OAuth conflict changes | CONFIRMED | Git lists passport.ts, auth.routes.ts and mailService.ts. |
| `06af675` cookie enhancement | CONFIRMED | Git lists auth.routes.ts and lib/apiConfig.ts. Current cookie flags at auth.routes.ts:18–22. |
| `212dc60` database switch fix | CONFIRMED | Git lists schema.prisma and src/lib/prismaClient.ts. Live connection success remains unknown. |

#### CONTEXT.md §5 · Chrome extension

| Claim | Verdict | Evidence |
|---|---|---|
| Unpacked MV3 directory and manifest | CONFIRMED | lazynoter-extension/manifest.json:2–20 declares version 1.0, the three named permissions, worker and all-URLs content script. |
| Worker logs only on install | CONFIRMED | background.js:1–3 has one listener. |
| Closed/isolated Shadow DOM | PARTIAL | content.js:14 explicitly uses open mode with scoped styles. |
| Stitch-derived styles, markup and logic | PARTIAL | content.js:16–319,323–724,726–951 matches local screen motifs. Exact provenance cannot determine from repo. |
| Seven inlined mascot assets | PARTIAL | content.js:425–494,542–580,630–649,666–714 has seven placements and a repeat, with mismatched IDs. |
| Four HTML screens and seven SVGs | CONFIRMED | design-exports/ contains 11 non-empty files. Individual checks below. |
| Screen 1 HUD | CONFIRMED | screen1-mascot-hud.html:261–471 includes sprites and radial interactions. |
| Screen 2 notification | CONFIRMED | screen2-notification-overlay.html:117–231 includes mock sync controls. |
| Screen 9 mastery | PARTIAL | screen9-mastery-hub.html:126–279 contains the hub. Script is cut off at 473. |
| Screen 10 locked | CONFIRMED | screen10-workspace-locked.html:214–289 contains the lock design. Join is visual only. |
| Four exact Stitch screen IDs | MISSING | Current filenames and markup provide no verified ID mapping. Stitch metadata cannot determine from repo. |
| `1a719fbf…` SVG | CONFIRMED | svgs/1a719fbf…svg:1–31 contains Nappy geometry and animation. |
| `772e3cd3…` SVG | CONFIRMED | svgs/772e3cd3…svg:1–26 contains lidded Drowsy. |
| `82fba93b…` SVG | CONFIRMED | svgs/82fba93b…svg:1–23 contains Wakey. |
| `9c21f3ac…` SVG | CONFIRMED | svgs/9c21f3ac…svg:1–32 contains sleepy Drowsy. |
| `b74658ac…` SVG | CONFIRMED | svgs/b74658ac…svg:1–35 contains large Wakey. |
| `bcbecf81…` SVG | CONFIRMED | svgs/bcbecf81…svg:1–30 contains sleeping Nappy. |
| `f1c75d6e…` SVG | CONFIRMED | svgs/f1c75d6e…svg:1–60 contains the large sleeping illustration. |
| Nappy purple and idle | CONFIRMED | content.js:178,423–449,949–950 sets initial sleeping state. |
| Wakey yellow and recording | PARTIAL | content.js:179,451–470,825–830 switches visuals when opening a ring. Capture is absent. |
| Drowsy blue, heavy-lidded fallback | PARTIAL | content.js:180,473–494,869–875 implements a manual demo cycle. Automatic fallback is absent. |
| Avatar opens primary ring and wakes Nappy | CONFIRMED | content.js:825–835,849–855 handles clicks unless dragging. |
| Settings opens secondary ring | CONFIRMED | content.js:839–860 toggles the secondary ring. |
| Stop opens full-screen locked modal | CONFIRMED | content.js:306–317,658–722,889–893 displays a fixed backdrop. |
| Pause/Monitor opens mastery modal | CONTRADICTED | content.js:883–897 opens a new `/workstation` tab. |
| Sync opens widget and Meet URL unlocks Start | CONFIRMED | content.js:864–866,917–944 enables the button by substring match. |
| No capture | CONFIRMED | No capture API, recording handler or stream in either script. |
| Start changes local UI text | CONTRADICTED | content.js:917–944 changes text on input. Start has no click listener. |
| Missing tabCapture permission | CONFIRMED | manifest.json:6–10 lists only activeTab, scripting and storage. |
| No extension upload | CONFIRMED | content.js:877–886 navigates only. No fetch or session POST in the extension. |
| Proposed session endpoint under either prefix | MISSING | server.ts:85–102 exposes no session route. |
| No auth bridge | CONFIRMED | manifest.json:1–20 and background.js:1–3 lack external messaging and token exchange. |
| No redirect after a session | CONFIRMED | content.js:877–886 has manual navigation only. |
| Backend pipeline unknown | MISSING | server.ts:85–102, schema.prisma:17–48 and src/services/ show no ingestion or processing implementation. |

#### CONTEXT.md §6 · Reported incidents and fixes

| Claim | Verdict | Evidence |
|---|---|---|
| Google consent returned to localhost and refused connection | PARTIAL | passport.ts:83,94 permits that target. Actual consent and browser error cannot determine from repo. |
| Google callback variable absent on Render | MISSING | The name exists locally. Render history cannot determine from repo. |
| Google reads callback without localhost fallback | PARTIAL | passport.ts:94 reads the override but line 83 still defaults to localhost. |
| Google production and local redirect registration | MISSING | Cloud Console and Render settings cannot determine from repo. |
| GitHub callback field was empty | MISSING | Provider field history cannot determine from repo. |
| GitHub production callback and environment override | CONFIRMED | passport.ts:116–125 implements both in code. |
| GitHub app URL, Render variable and desktop option configured | MISSING | Provider and Render settings cannot determine from repo. |
| Facebook rejected email scope | PARTIAL | passport.ts:154 and auth.routes.ts:195 request email. Provider rejection cannot determine from repo. |
| Facebook Login product, valid URI, development mode and tester role | MISSING | App configuration and account roles cannot determine from repo. |
| Facebook array with email and public_profile | PARTIAL | Both scope arrays contain only `email`. |
| OTP appeared in logs without email | PARTIAL | mailService.ts:424–433 implements that exact branch. The observed Render event cannot determine from repo. |
| Unverified sender, shared key or quota caused failure | MISSING | No account diagnostics or provider delivery records. Actual cause cannot determine from repo. |
| Dedicated Brevo key and verified sender | MISSING | Account provisioning cannot determine from repo. |
| `BREVO_API_KEY` and `BREVO_SENDER_EMAIL` wired into service | MISSING | mailService.ts:6–29 only reads SMTP settings. |
| Full Brevo response logged on each send | MISSING | mailService.ts:398–445 discards SMTP result and logs a success message. |
| Transactional logs inspected and Brevo settings paths verified | MISSING | Account activity and current provider UI cannot determine from repo. |
| Resolved callback logging | MISSING | server.ts:129–136 logs only startup port, environment and origin. |

#### CONTEXT.md §8 · Completion estimates

The repo has no weighted acceptance checklist. Exact percentages cannot determine from repo. These verdicts assess the scope implied by each estimate.

| Owner estimate | Verdict | Evidence |
|---|---|---|
| Backend ~80% with 3–4 bugs | CONTRADICTED | Auth and profile exist. All session, upload, transcription and generation stages are missing. The start script also targets the wrong file. |
| Web dashboard ~90% | PARTIAL | The visual layout is present. workstation/page.tsx:290–405 uses sample data and unconnected actions. |
| Extension UI ~90% | PARTIAL | Most controls exist. content.js:883–906,917–944 shows incomplete modal, join and start behavior. Chrome verification is outstanding. |
| Extension capture ~10% | CONTRADICTED | No capture code exists. The only prerequisite behavior is a UI input check. |
| Extension ↔ backend 0% | CONFIRMED | No extension API requests or session endpoints. |
| Auth handoff 0% | CONFIRMED | No bridge or storage use. Browser cookie auth exists separately. |

## Config/Manual Steps Still Needed

These are owner-side checks. Completion of each external change cannot determine from repo.

- **Render** — Verify the deployed revision, backend root, build and start commands, production mode, frontend origin, database connection and JWT configuration. Check each provider's credentials and callback override. Use the compiled `dist/src/server.js` path until the start script is corrected. Verify the deployment can reach the chosen email transport.
- **Google Cloud** — Register `https://lazynoter-pro.onrender.com/api/v1/auth/google/callback` and retain `http://localhost:8080/api/v1/auth/google/callback` for development. Match the Render `GOOGLE_CALLBACK_URL` to the production URI.
- **GitHub** — Verify the OAuth App callback `https://lazynoter-pro.onrender.com/api/v1/auth/github/callback`, the `GITHUB_CALLBACK_URL` override and the disabled native/desktop option. Check the development app's callback separately.
- **Facebook** — Verify the Facebook Login product, `https://lazynoter-pro.onrender.com/api/v1/auth/facebook/callback`, `FACEBOOK_CALLBACK_URL`, development mode and test account role. Check permissions and whether the test account returns an email.
- **Brevo** — Verify a dedicated sender, credential, available quota and transactional logs for accepted, blocked, bounced or delivered messages. The current code needs SMTP settings. A dedicated API key and sender require an HTTPS integration before the proposed variables can work. The handoff's quota and account status cannot determine from repo.
- **Stitch** — Compare the screen list in project `16267165298407396100` with the mapping above using the configured Stitch tools. Verify IDs, the missing numbered exports and the complete screen 9 script. Check the actual browser views against the designs.
- **Chrome** — Load `lazynoter-extension/` unpacked in Developer Mode. Check drag, radial controls, widget, locked state and workstation navigation on ordinary sites and Google Meet. Inspect styling and blocked resources. Record the extension ID for future origin restrictions.

## Risks

- **Credential exposure.** `mailService.ts:424–433` prints a usable OTP. `SMTP_INSECURE=true` disables TLS certificate verification at lines 20–26. Remove debug-code logging and keep delivery diagnostics limited to sanitized status and message identifiers.
- **Account linking.** `passport.ts:44–74` uses the first provider email as the lookup key. The code does not explicitly check provider-specific email verification or configure OAuth state in the strategies or route options. Review identity binding and callback protection before relying on cross-provider linking.
- **OTP consistency.** `otpService.ts:39–51,64–86` performs separate delete/create and read/consume operations. Concurrent requests can interfere with one another. `OtpRecord.email` has a non-unique index.
- **Overlay reliability.** `content.js:14–30` exposes an open shadow root and relies on external styles. Some classes use arbitrary values such as `text-[10px]` at line 337, while the loaded stylesheet is precompiled Tailwind 2.2.19. Confirm computed styles and page compatibility in Chrome.
- **Deployment drift.** Git tracks compiled backend output and a separate generated Prisma tree. `package.json:9`, `tsconfig.json:6–7` and `schema.prisma:4–7` show why a clean build and explicit entry point matter.
- **Misleading state.** Static device readiness, Notion status and example history can look like actual session data. `content.js:340–370` and `app/workstation/page.tsx:290–352` show these labels and samples.

## Recommended Next 5 Steps

1. **Make backend startup and OTP delivery reliable.** Correct the compiled entry path, validate production configuration, remove plaintext OTP logging and fail explicitly when mail is unavailable. Implement the intended Brevo HTTPS send with sanitized response diagnostics. Verify receipt and OTP login.
2. **Finish authentication.** Require explicit production callback URLs, align Facebook scopes and provider settings, test all three providers and correct the signup destination. Distinguish a failed identity request from a signed-out user.
3. **Validate the extension and establish the auth bridge.** Compare the four exports in Chrome, resolve asset mismatches and the join/history controls, and restrict the web-to-extension exchange to the intended origin. Use a short-lived credential suitable for upload.
4. **Build one authenticated recording path.** Add `tabCapture` and a manifest version bump, wire Start and Stop to real capture, define a versioned session API, persist session ownership and upload status, and open the workstation with the returned session ID.
5. **Complete the notes pipeline.** Select free-tier transcription and generation services, process a short test recording, persist results and connect the hub to real history, summaries, roadmap, questions, insights and tutor actions. Verify empty, processing, failure and completed states end to end.
