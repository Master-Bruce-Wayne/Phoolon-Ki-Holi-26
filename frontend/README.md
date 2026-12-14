# Phoolon Ki Holi

Run `npm ci` and `npm run dev` from this folder for a local preview. Run `npm run build` for the production bundle or `npm run lint` for the frontend checks.

## Event details

The preview uses 15 January 2027 as a provisional date. Venue and timings are pending. Update `src/festival.ts` and `public/phoolon-ki-holi.ics` when the schedule changes. Participation and suggestion forms open drafts addressed to the organising team in WhatsApp. Visitors review and send each message themselves.

## Accounts

For local signup and sign-in, install the dependencies in `../backend`, supply the variables from `.env.example` and run `npm run dev` there. The Vite development server proxies `/api` to port 3000. Set `VITE_API_BASE_URL` when building for a separate API origin. Set the backend’s `FRONTEND_URL` to the public frontend origin.

## Images and fonts

The homepage illustration was generated for this invitation. Archive photographs and organiser contact links come from the [festival’s previous website](https://phoolon-ki-holi.vercel.app/gallery). Locally served Cormorant Garamond and DM Sans fonts include their licences in `public/fonts`.
