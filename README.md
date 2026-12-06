# Car Bar — car-bar.com

Astro rebuild of the Car Bar craft beer website. "American Spirit · British Brewed."

## Commands

| Command           | Action                                   |
| ----------------- | ---------------------------------------- |
| `npm install`     | Install dependencies                     |
| `npm run dev`     | Dev server at `localhost:4321`           |
| `npm run build`   | Build the static site to `./dist/`       |
| `npm run preview` | Preview the production build             |

## Where to edit

- **Beers** (names, ABV, tasting notes, availability, artwork): `src/data/beers.ts`
  Add a beer by dropping its pump clip PNG into `src/assets/beers/` and adding an entry. Its page at `/beers/<slug>` is generated automatically.
- **Business details** (location, map link, nav): `src/data/site.ts`
- **Colours & fonts**: `src/styles/global.css`
- **Pages**: `src/pages/` (home, `beers/`, `visit`, `404`)

## Tap list admin

Staff log in at **`/admin`** with a shared password to tick which beers are pouring, add up to 4 guest beers and a short note. The homepage's "On Tap Now" board reads the list live (an Astro server island), so the rest of the site stays static.

- Storage: Upstash Redis (Vercel Marketplace), key `car-bar:taps`. Code: `src/lib/taps.ts`
- Login: `src/lib/auth.ts`, a signed, HTTP-only cookie valid for 7 days, with 5 attempts per 15 min per IP
- Environment variables: `ADMIN_USERNAME` (an email; case doesn't matter), `ADMIN_PASSWORD`, `SESSION_SECRET`, `KV_REST_API_URL`, `KV_REST_API_TOKEN`
- Change the username or password: for each environment (production, preview, development), run `vercel env rm ADMIN_PASSWORD <env>`, then `vercel env add ADMIN_PASSWORD <env>`. Then run `vercel env pull .env.local --yes` and redeploy

Run `vercel env pull .env.local --yes` to get local env vars. If Node reports `SELF_SIGNED_CERT_IN_CHAIN` (common behind HTTPS-inspecting security software), set `NODE_USE_SYSTEM_CA=1` before running the Vercel CLI or `npm run dev`.

### Security

- Secrets live only in Vercel environment variables and the git-ignored `.env.local`. Never commit `.env*` or `.vercel/`.
- To log everyone out, replace `SESSION_SECRET` with a new random value and redeploy.
- Admin form posts from other sites are rejected (Astro's origin check). Admin pages send no-frame, no-cache and noindex headers (`src/middleware.ts`).

Old car-bar.com URLs (`/our-beers`, `/houselager`, `/neipa`, etc.) redirect to the new pages. See `astro.config.mjs`.
