# Scrims.ff — Free Fire Tournaments

Join daily Free Fire tournaments on Scrims.ff — Full Map and Clash Squad rooms,
instant slot booking, coin entry and cash prizes.

The frontend is a plain Vite + React app. The backend is Supabase (Postgres,
Auth, and the Edge Functions in `supabase/functions/`); there is no other
backend service to run or link.

## Local development

Prerequisites: Node 20+ and npm.

```bash
npm install
npm run dev        # http://localhost:5173
```

By default the app fetches its public Supabase URL + anon key from the deployed
`getSupabaseConfig` Edge Function. To point it at your own Supabase project
instead (e.g. a local `supabase start`), set these before running — the anon
key is public by design and protected by RLS; never put the service-role key
in the frontend:

```bash
# .env.local
VITE_SUPABASE_URL=https://<project>.supabase.co
VITE_SUPABASE_ANON_KEY=<anon key>
```

Apply the SQL in `supabase/migrations/` to that project and deploy
`supabase/functions/` (`supabase functions deploy`) for a fully local backend.

## Scripts

```bash
npm run dev        # Vite dev server
npm run build      # production build to dist/
npm run preview    # preview the production build
npm run lint       # ESLint (quiet)
npm run typecheck  # tsc against jsconfig.json
```

## Deploy

`vercel.json` and `netlify.toml` are included; either host works with
`npm run build` (output `dist/`). SPA rewrites are configured in both.

## Liquid Glass UI

The Home hero carries a draggable **clear-crystal** glass tile (WebGL, from
the `charles-liquid-glass` kit — see `src/components/glass/`, MIT attribution
in `liquid-glass.js`). It bends the hero gradient and headline under it; the
tile's look numbers are measured values, do not re-tune them by eye.

Live UI (nav, cards, inputs, buttons) uses the clear-crystal CSS materials in
`src/design-system/materials.css` (`.glass`, `.glass-soft`, `.glass-strong`,
`.crystal-btn`): clear centre, bright rim, specular top edge.
