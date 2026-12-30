# LazyNoter: Project Context & Handoff Note

## 1. What LazyNoter is
LazyNoter is an AI meeting/lecture recorder, transcriber and summarizer.
Tagline: "Effortlessly Sophisticated AI. Capturing the world while you dream."

A Chrome extension sits as a small floating mascot overlay on any webpage
(Google Meet, lecture livestreams, any tab). It captures the session, sends it
to a backend, and the backend turns it into structured output: summaries,
AI learning roadmaps, "important questions", and "deep insight" decks. The
results sync to a web dashboard called the **Mastery History Hub**.

Context: this is a **student project, non-commercial**. Everything must stay
free-tier. No paid services, no Chrome Web Store fee or publishing for now.
The extension runs via Chrome Developer Mode -> Load Unpacked.

## 2. Hard rules for any AI agent working on this repo
- Stack is **Node.js / TypeScript only**. NO Python anywhere (an earlier agent
  wrongly generated Python scripts; they were deleted).
- Do NOT write curl/fetch/https scripts to pull Stitch designs. Stitch assets
  are only reachable via the **Stitch MCP server's tools** (already configured
  in Antigravity). Never hardcode or cache Stitch hosted URLs (they expire).
- Never print, log, or commit secrets (.env values, API keys, tokens).
- No Chrome Web Store / payment / publishing steps.
- Do not report old or unrelated files as proof of completed work. Always show
  real evidence (file paths, file tree, command output).
- Make small, reviewable changes. Explain before any destructive action.

## 3. Infrastructure (as documented by the owner)
- Local root: `d:\lazynoter`
  - `lazynoter-backend/` (Express + TypeScript + Prisma)
    - `src/config/passport.ts` (OAuth strategies)
    - `src/routes/auth.routes.ts` (auth routes, cookies)
    - `src/services/mailService.ts` (Brevo OTP email)
    - `src/lib/prismaClient.ts`, `prisma/schema.prisma`
  - `lib/apiConfig.ts` (frontend API endpoint config)
  - `lazynoter-extension/` (Chrome MV3 extension, see section 5)
  - `tasks.txt` (owner's list of unresolved issues)
- Frontend: Vercel, https://lazy-noter-pro.vercel.app (SPA dashboard).
  The main website was designed in Google Stitch earlier.
- Backend: Render, https://lazynoter-pro.onrender.com (Express API, strict
  production CORS). API prefix appears to be `/api/v1/...`.
  Local dev backend port: 8080.
- Database: Neon serverless PostgreSQL (pooled), via Prisma.
- Email: Brevo (OTP / transactional). Free plan = 300 emails/day account-wide.
- Auth: Passport-based OAuth for Google, GitHub, Facebook, plus email OTP/MFA.
- Design: Google Stitch project "LazyNoter Design System Guide",
  ID 16267165298407396100.

## 4. Web app / backend status (per owner and git history)
Built:
- Express API on Render with production CORS
- Neon Postgres + Prisma schema
- Multi-provider OAuth scaffolding + email OTP flow
- Dashboard "Mastery History Hub": 3 columns
  - Left: session history feed (topic tags, titles, timing)
  - Center: markdown summary viewer + buttons [Create AI Roadmap],
    [Important Questions], [Deep Insights Deck]
  - Right: contextual help-agent panel (mascot-branded chat, quick pills
    [Quiz Me], [Summarize])
- "Workspace idling / locked" empty state with the Nappy mascot animation and
  a [AUTHENTICATE / JOIN WORKSTATION] button

Recent git commits (newest first):
- 6ed4738 "Uri Updation": updated OAuth callback redirect URIs in passport.ts
- 57de4de "Adding Tasks to Be Done": tasks.txt created
- aee5847 "OAuth Conflict Resolve": passport.ts, auth.routes.ts, mailService.ts
- 06af675 "Added Cookie Enhancement": cookie security in auth.routes.ts, apiConfig.ts
- 212dc60 "DB Switch Error Fix": schema.prisma, prismaClient.ts

## 5. Chrome extension status
Location: `d:\lazynoter\lazynoter-extension\` (Manifest V3, unpacked).
Files reported created by the last agent run (UNVERIFIED, audit must confirm):
- manifest.json (permissions: activeTab, scripting, storage; content script on
  <all_urls>; service worker background.js)
- background.js (onInstalled log only)
- content.js: closed/isolated Shadow DOM injector containing Stitch-derived
  CSS (Tailwind + custom), markup, 7 inlined SVG mascot assets, and UI logic
- design-exports/: 4 Stitch screens + 7 SVGs
  - screen1-mascot-hud.html (Interactive Mascot HUD, 53dad1d4952f429f919d2b9dba028072)
  - screen2-notification-overlay.html (f3e676c5ae6e4ebb9f786e14746addf3)
  - screen9-mastery-hub.html (5e1667663f2a485e889a09a1ebaebc69)
  - screen10-workspace-locked.html (256482a1911e419cb447b5108c90def2)
  - svgs/: 1a719fbf..., 772e3cd3..., 82fba93b..., 9c21f3ac..., b74658ac...,
    bcbecf81..., f1c75d6e... (saved as .svg, clean markup only)

Mascot system: Nappy (purple, sleeping/idle), Wakey (yellow, active/recording),
Drowsy (blue, heavy-lidded fallback).

Reported UI behavior (self-reported by an agent, NOT human-verified):
- Click #ln-avatar-trigger -> radial primary ring opens, Nappy -> Wakey
- Settings -> secondary ring
- Stop -> full-screen "Workspace Locked" modal
- Pause / Monitor -> Mastery History Hub modal
- Sync -> floating Sync Check widget; a Google Meet URL unlocks [START SESSION]

NOT built yet (the real functional gap):
- No audio/session capture. [START SESSION] only changes local UI text.
- manifest lacks the `tabCapture` permission needed for capture.
- No extension -> backend upload (planned: POST to a sessions endpoint on the
  Render API with a Bearer token; NOTE the exact path must match the real
  backend routes, likely under /api/v1; the earlier plan wrote /api/sessions).
- No auth bridge (web app -> extension token handoff via
  externally_connectable + chrome.storage.local).
- No redirect to the dashboard (e.g. /dashboard?session=<id>) after a session.
- Transcription/summarization pipeline status on the backend is UNKNOWN.

## 6. Known open bugs (diagnosed in the last conversation)
1. **Google OAuth**: after consent, redirect lands on
   `http://localhost:8080/api/v1/auth/google/callback?...` -> ERR_CONNECTION_REFUSED.
   Google succeeded; the callback URL is wrong/hardcoded to localhost.
   Fix: `GOOGLE_CALLBACK_URL` env var did not exist in Render. Add
   `https://lazynoter-pro.onrender.com/api/v1/auth/google/callback` in Render
   env, make passport.ts read it with no localhost fallback, and register the
   same URI in Google Cloud Console (also keep the localhost one for dev).
2. **GitHub OAuth**: the "Authorize callback URL" field in the GitHub OAuth App
   was EMPTY. Set it to
   `https://lazynoter-pro.onrender.com/api/v1/auth/github/callback`; add
   `GITHUB_CALLBACK_URL` in Render; "Native or desktop app" stays OFF.
3. **Facebook OAuth**: "Invalid Scopes: email". Check: Facebook Login product
   (not "for Business") is added; Valid OAuth Redirect URIs (Facebook Login ->
   Settings) includes `https://lazynoter-pro.onrender.com/api/v1/auth/facebook/callback`;
   testing account has a role (Admin/Developer/Tester) since the app is in
   Development mode; passport scope must be an array `['email','public_profile']`.
4. **Brevo OTP not emailed** (OTP only appears in Render logs). Likely causes:
   unverified sender address, a shared API key with another project that used a
   different sender, or the daily quota. Plan: create a NEW Brevo API key and a
   verified sender dedicated to LazyNoter; set `BREVO_API_KEY` and
   `BREVO_SENDER_EMAIL` in Render; log the full Brevo API response on every
   send; check Brevo -> Transactional -> logs for delivered/blocked/bounced.
   In the new Brevo UI: top-right gear icon -> Settings -> Senders, Domains &
   IPs; API keys under SMTP & API.
   (Env var names above are PROPOSED; audit must find the real ones.)

Status of these fixes is UNKNOWN: it is not confirmed which manual steps
(Render env vars, Google/GitHub/Facebook console changes, new Brevo key) were
completed, or whether the proposed code changes were applied.

## 7. Planned roadmap (ordered)
1. Fix the 4 auth/email bugs above and verify each flow end to end.
2. Human-verify the extension UI on real sites incl. meet.google.com.
3. Add `tabCapture` permission (bump manifest version).
4. Build the auth bridge (externally_connectable + chrome.storage.local).
5. Wire [START SESSION] -> background capture -> upload to backend -> redirect
   to dashboard.
6. Backend: session ingestion, transcription, summary/roadmap/questions/insights.
7. Dashboard: render real sessions in the Mastery History Hub.
8. (Later, optional) privacy policy + Chrome Web Store. Not needed now.

## 8. Rough completion estimate (owner-level, to be re-checked by audit)
Backend ~80% (3-4 open bugs) | Web dashboard ~90% | Extension UI ~90%
(unverified) | Extension capture logic ~10% | Extension<->backend 0% |
Auth handoff 0%.