# AGENTS.md

## Project context

Scrims.ff is a Free Fire tournaments app: Vite + React frontend (`src/`),
Supabase backend (Postgres/Auth + Edge Functions in `supabase/functions/`,
schema in `supabase/migrations/`). There is no other backend service.

Start with `README.md` for local setup and environment variables.

## Working notes

- Run the frontend with `npm run dev` (Vite). Config comes from
  `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY` when set, else from the
  deployed `getSupabaseConfig` Edge Function — see `src/lib/supabaseClient.js`.
- Frontend calls go through `src/lib/callFunction.js` (Supabase Edge
  Functions) and `src/hooks/useTournamentData.js`. Auth is Supabase Auth
  (`src/lib/AuthContext.jsx`); admin two-factor is native Supabase TOTP
  (`src/components/admin/AdminMfaCard.jsx`).
- UI materials: clear-crystal Liquid Glass in `src/design-system/`
  (`.glass`, `.glass-soft`, `.glass-strong`, `.crystal-btn`). The Home hero
  crystal tile is `src/components/glass/GlassHero.jsx` over the vendored
  `liquid-glass.js` engine — its look numbers are measured; do not re-tune.
  Marked hero layers (`data-glass-layer`) must not use blur/drop-shadow
  filters, pseudo-element overlays, or rotations, or the tile falls back to
  a frosted tile (the engine logs why in the console).
- `.env.local` holds local-only values; never commit secrets. The anon key
  is public (RLS-protected); the service-role key stays server-side only.
- Run the checks from `package.json` (`npm run build`, `npm run lint`)
  before finishing code changes.
