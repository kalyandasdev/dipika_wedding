# Dipika's Wedding Invitation

A bilingual (Assamese + English) animated wedding invitation site for Dipika Das's wedding, built with Next.js and deployable on Vercel for free.

## Edit the content

All wording (names, date, venue, family list) lives in one file:

- `lib/content.js` — edit any text here, it updates everywhere on the site.

Colors/theme live in `tailwind.config.js` (`maroon`, `gold`, `cream`).

## Run locally

```
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel (free)

**Option A — Vercel website (no CLI, easiest):**

1. Push this folder to a GitHub repo (create one on github.com, then):
   ```
   git add -A
   git commit -m "Wedding invitation site"
   git remote add origin <your-github-repo-url>
   git push -u origin master
   ```
2. Go to https://vercel.com, sign in with GitHub, click "Add New... > Project", and import this repo.
3. Keep all defaults (Vercel auto-detects Next.js) and click Deploy.
4. You'll get a live URL like `dipika-wedding.vercel.app` in about a minute.

**Option B — Vercel CLI:**

```
npm i -g vercel
vercel login
vercel
```

Follow the prompts; it will deploy and give you a URL.

## Notes

- No RSVP form or database — this is a pure display site, so there's nothing to configure or pay for.
- The countdown timer targets the date set in `lib/content.js` (`WEDDING_DATE_ISO`).
- The "View on Google Maps" button searches for the venue name (Uttar Ganak Gari, Sarbhog, Barpeta, Assam) since no exact pin was given — replace `mapQuery` in `lib/content.js` with exact coordinates or a precise address if you have them.
