# Muhammad Waseem Akram — Portfolio (Frontend-Only Deployment)

A Next.js 16 + Tailwind + Framer Motion portfolio, configured to deploy standalone to Vercel
with no backend required. Contact form emails are sent via a small serverless API route
(`app/api/contact/route.js`) using your existing Nodemailer/SMTP setup.

## What's in this version

- **Real project screenshots** for BOX and Laptop Outlet (`public/projects/`), used across all
  their related project cards (Core Web Vitals, SEO, bug-fix entries) since they're the same site.
- **Real live links** wired in for BOX, Laptop Outlet, MutoPad, CryptoIndex, and SimpleFormations.
  Projects without a public URL (Aurelle, the OPPO landing page, this portfolio, the YouTube
  Shorts pipeline) intentionally show "Private / client project" in their modal instead of a
  fake link — see "About the projects without screenshots or links" below.
- **Your real hero photo** (`public/profile.jpg`), served through `next/image` for automatic
  responsive sizing and modern-format (AVIF/WebP) conversion.
- **A working contact form** — name, email, subject, message (file attachment removed per your
  request) — that emails you directly via `app/api/contact/route.js`.

## About the projects without screenshots or links

You didn't provide screenshots or live URLs for Aurelle, the OPPO landing page, this portfolio
site itself, or the AI Football Shorts pipeline. Rather than faking a screenshot or a dead link
(which tends to look worse to a recruiter than no link at all), those cards keep the existing
icon + gradient cover design — which was already a deliberate, branded look, not a placeholder —
and their modal shows "Private / client project — case study available on request" instead of a
broken button. If you get real screenshots or links for these later, add them to `lib/fallback-data.js`
the same way BOX and Laptop Outlet are set up.

## Setting up the contact form

**1. Local development:**

`.env.local` already has your SMTP settings filled in (it's git-ignored — never commit it).

```bash
npm install
npm run dev
```

**2. On Vercel (required for the deployed form to work):**

`.env.local` is never uploaded to Vercel. Go to your Vercel project →
**Settings → Environment Variables** and add these five, exactly as in `.env.local`:

```
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=mwaseemakram335@gmail.com
EMAIL_PASS=your-16-character-app-password
EMAIL_FROM=mwaseemakram335@gmail.com
```

Redeploy after adding them (env var changes don't apply to already-built deployments).

**⚠️ One important thing:** since the app password was shared in our chat, I'd treat it as
potentially exposed — it's good practice to generate a fresh one and swap it in, rather than
reuse this exact value long-term. Google Account → Security → 2-Step Verification → App Passwords
→ revoke the old one, generate a new one, update it in `.env.local` and in Vercel.

### How the contact form stays secure

- `EMAIL_PASS` and the rest only ever exist as environment variables read inside
  `app/api/contact/route.js`, which runs **server-side only** (a Vercel serverless function) —
  nothing in that file is ever sent to the browser.
- The browser only ever calls `POST /api/contact` with `{ name, email, subject, message }` —
  it never sees SMTP credentials in any form.
- Basic server-side validation (required fields, email format, length limits) happens before
  anything is sent.

## Deploy to Vercel

1. Push this `frontend/` folder to a GitHub repo (root of the repo, or set Vercel's "Root
   Directory" to `frontend/` if it's inside a bigger repo).
2. Go to https://vercel.com/new and import it.
3. Add the five `EMAIL_*` environment variables (above) before or right after the first deploy.
4. Deploy. You'll get a `.vercel.app` URL — share that with recruiters, or attach a custom domain
   under Project Settings → Domains.

`NEXT_PUBLIC_API_URL` is intentionally left unset — the site runs entirely off
`lib/fallback-data.js`. If you deploy the Django backend later, set that one variable and the
whole site switches to live, admin-panel-managed data with zero code changes (see
`lib/getPortfolioData.js`).

## Editing content (for now)

Everything — profile info, skills, experience, projects, certifications, achievements, services
— lives in `lib/fallback-data.js`. Edit that file, redeploy (Vercel redeploys automatically on
git push), and the whole site updates.

## Updating images later

- **Hero photo:** replace `public/profile.jpg` with a new square-ish image, same filename.
- **Project screenshots:** add a new file to `public/projects/`, then set that project's
  `cover_image` field in `lib/fallback-data.js` to `/projects/your-file.jpg`.

## Stack

- **Next.js 16** (App Router, Turbopack) + **Route Handlers** for the serverless contact API
- **Tailwind CSS**, **Framer Motion**, **lucide-react**
- **Nodemailer** for email delivery
- Fonts via `next/font/google`: Space Grotesk, Inter, JetBrains Mono
