# Wedding Invitation — Tharushi & Dhanushka

Next.js 15 + Tailwind CSS v4 + Framer Motion digital wedding invitation.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Edit the content

All names, parents, dates, events, venue, dress code, RSVP contacts and photos are in `app/data.ts`.
Images live in `public/photos` and `public/eucalyptus-seal`.

## Personalised links — `/admin`

Open `/admin`, choose a prefix, type the guest's name and press **Generate Link**.
Links look like `https://your-domain.com/Sanjaya?p=mr` (the `?p=` part is left out for "Dear").
The guest's name appears on the opening screen and in the hero ("We cordially invite Mr. Sanjaya…").

## RSVP & wishes → Google Sheets

1. Open the Google Sheet → **Extensions → Apps Script**, paste `google-apps-script/Code.gs`, save.
2. **Deploy → New deployment → Web app**, Execute as **Me**, access **Anyone** → copy the `/exec` URL.
3. Set the environment variables (locally in `.env.local`, and on your host) — see `.env.example`:
   - `GOOGLE_SCRIPT_URL` — the `/exec` URL
   - `NEXT_PUBLIC_SITE_URL` — your site's address (used for links and the share preview image)

The "RSVP" and "Wishes" sheets and their headers are created automatically on the first submission.
Wishes are only saved to the sheet; they are never shown on the site.
