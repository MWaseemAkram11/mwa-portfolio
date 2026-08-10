# mwa-portfolio

# Muhammad Waseem Akram — Portfolio

A Next.js 16 + Tailwind CSS + Framer Motion portfolio, built from your resume content in the
same dark, technical aesthetic as your reference site.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **Tailwind CSS** for styling (custom color tokens in `tailwind.config.js`)
- **Framer Motion** for scroll-reveal and hover animations
- **lucide-react** for icons
- Fonts loaded via `next/font/google`: Space Grotesk (display), Inter (body), JetBrains Mono (labels/code)

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm start
```

## Deploy to Vercel (recommended, free)

1. Push this folder to a GitHub repo.
2. Go to https://vercel.com/new and import the repo.
3. Leave all defaults (Vercel auto-detects Next.js) and click **Deploy**.
4. Done — you'll get a live `.vercel.app` URL, or attach your own domain in Project Settings → Domains.

Alternatively, from the CLI:

```bash
npm install -g vercel
vercel
```

## Editing content

Everything text-based (stats, skills, experience, projects, services, contact info, CV link) lives
in one place: **`lib/data.js`**. Update that file and every section updates automatically — no need
to touch the component files unless you want to change layout or styling.

## Adding your profile photo

`components/ProfilePhoto.jsx` is already wired to look for a headshot at:

```
public/profile.jpg
```

Just drop your photo in `public/` with that exact filename and it will appear automatically —
square-ish photos (roughly 1:1) work best since the frame is a rounded square. Until you add the
file, it gracefully falls back to an "MW" monogram, so the site never breaks.

## Contact form (with optional file attachment)

Clicking **Email Me** opens a modal form (name, email, message, optional image/PDF attachment).
It submits via [Web3Forms](https://web3forms.com) — a free service that emails form submissions
straight to your inbox without needing your own backend, and supports file attachments.

To activate it:

1. Go to https://web3forms.com and get a free access key (just needs your email).
2. Copy `.env.example` to `.env.local`.
3. Paste your key into `.env.local`:
   ```
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your-key-here
   ```
4. In Vercel, add the same variable under Project Settings → Environment Variables before deploying.

Until this is configured, the form still renders correctly but shows a friendly message pointing
people to your email address directly instead of silently failing.

## Projects section

- 12 projects live in `lib/data.js`, shown 4 at a time with pagination controls.
- Each card opens a modal (`components/ProjectModal.jsx`) with the full description, tech stack, and
  a **Preview Live** button when a `liveUrl` is set. Projects without a public URL show a
  "Private / client project" note instead.
- To add a 13th project, just add another object to the `PROJECTS` array — pagination and the modal
  pick it up automatically. Cover art is generated from an icon + gradient (see `lib/icons.js`), not
  an image file, so there's nothing extra to upload.

## Certifications & Achievements

A dedicated section (`components/Certifications.jsx`) pulls from `CERTIFICATIONS` and `ACHIEVEMENTS`
in `lib/data.js` — edit those arrays to add more.

## Custom cursor

`components/CustomCursor.jsx` renders an animated dot + trailing ring cursor on devices with a
precise pointer (mouse/trackpad); it's automatically disabled on touch devices so mobile is unaffected.

## CV / Resume download

The download buttons point to a direct-download version of your Google Drive resume link
(`lib/data.js` → `CV_URL`). If you replace the resume file on Drive, update the `id=` value in that
URL to match the new file's ID.

## Notes

- Colors, type scale, and spacing all live in `tailwind.config.js` and `app/globals.css` — change the
  hex values there to re-theme the whole site.
- The animated hero background is a lightweight canvas particle network in
  `components/NetworkCanvas.jsx` — no external animation library needed for that piece.
