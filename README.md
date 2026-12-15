# नवनिर्माण अभ्यासिका · Navnirman Abhyasika — Website

Vite + React 18 + TypeScript + Tailwind 3, 3D hero (react-three-fiber, lazy-loaded), Vercel serverless contact form.

## Run
```bash
npm i
npm run dev        # http://localhost:5173  (the /api/contact function also runs locally)
npm run build      # tsc --noEmit + production build
```

## Edit content (no code knowledge needed)
| File | What it controls |
|---|---|
| `src/config/siteConfig.ts` | phone, WhatsApp, email, **both branches (name, address, map links, timings)**, social links (empty = hidden), `siteUrl` |
| `src/config/events.ts` | events (3 are **SAMPLES** – replace), past-event photos |
| `src/config/content.ts` | counters (**placeholders**), facilities (`enabled:false` hides one), halls, fee plans (`price: null` shows "Call for fees"), gallery, testimonials (**samples**), FAQ |
| `src/i18n/en.json`, `mr.json` | button/label text in English and Marathi |
| `public/gallery`, `public/events` | replace placeholder images (keep names or update config). Replace `public/og-image.svg` with a 1200×630 PNG/JPG for best social previews and update `Seo.tsx`. |

### Google Maps embed link
1. Open your branch on Google Maps → **Share** → **Embed a map** → copy the `src="..."` URL only → `mapEmbedUrl`.
2. Share → **Send a link** → copy → `mapLinkUrl`.
Until replaced (value starts with `TODO`) a "Map coming soon — Get directions" card is shown.

## Environment variables (Vercel → Project → Settings → Environment Variables)
See `.env.example`. **Never commit real values.** Locally use `.env.local` (git-ignored).

| Variable | Purpose |
|---|---|
| `MAIL_PROVIDER` | `resend` (default) or `gmail` |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` | Resend. Sandbox sender `onboarding@resend.dev` can only deliver to the email that owns the Resend account → create the Resend account with navnirmanabhyasika01@gmail.com, or verify a custom domain. |
| `GMAIL_USER`, `GMAIL_APP_PASSWORD` | Gmail SMTP alternative (needs 2-step verification + an App Password) |
| `TURNSTILE_SECRET`, `VITE_TURNSTILE_SITE_KEY` | optional Cloudflare Turnstile (server check is active when the secret is set; the widget itself still has to be added to the form) |

`CONTACT_TO_EMAIL` defaults to navnirmanabhyasika01@gmail.com.

## Test the form
- **No keys set (local):** submit at `/contact`; the terminal prints the full email (text + HTML) and returns success. On Vercel with no keys the API returns an error instead, so enquiries are never silently lost.
- Anti-spam: honeypot, >3 s fill time, 5 requests/hour/IP (in-memory per instance; use Vercel KV for a global limit).
- Real send: set the env vars, `npm run dev`, submit, check the inbox.

## Go-live checklist
- [ ] Fill both branches in `siteConfig.ts` (address, map links, timings)
- [ ] Replace sample events, testimonials, counters, gallery photos, og-image
- [ ] Enter real fees (or leave `null`)
- [ ] Set env vars on Vercel and send a real test enquiry
- [ ] Set `siteUrl` and update `public/sitemap.xml`, `public/robots.txt` with the real domain
- [ ] Verify the Resend sender/domain, or switch to Gmail
- [ ] Run Lighthouse (mobile) and test on a real phone: call, WhatsApp, directions buttons
- [ ] Add social URLs if available

## Notes
- 3D falls back to a static SVG on reduced-motion, ≤2 CPU cores, or no WebGL; rendering pauses off-screen; DPR capped at 1.75.
- `vercel.json` adds security headers (CSP allows Google Maps iframes and Turnstile) and SPA fallback.
