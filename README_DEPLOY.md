# L7 Lottery — GitHub, Supabase & Workers.dev Deployment Guide

## 1. Environment Variables (Required for Supabase Real-Time)
Set these in **AI Studio → Settings → Secrets** (or your host / Cloudflare Workers Secrets):

- `SUPABASE_URL` — Your Supabase Project URL (`https://xxxx.supabase.co`)
- `SUPABASE_ANON_KEY` — Your Supabase public Anon key
- `SUPABASE_SERVICE_ROLE_KEY` — Your Supabase **Service Role** key (server-side only, never exposed to users)
- `ADMIN_PASSCODE` — Your private Admin Panel password (optional during preview; leave blank to claim on first run)
- `SESSION_SECRET` — Optional random 32+ character string for session signing

## 2. Set Up Supabase Database
1. Open your Supabase project → **SQL Editor**.
2. Paste the contents of `supabase_schema.sql` and click **Run**.
3. As soon as the keys above are set and the server restarts, both the **Admin Panel (`/admin`)** and **User Panel** automatically sync through Supabase in real time.

## 3. Push to GitHub & Deploy to Workers.dev
1. Click the **GitHub** button in AI Studio to push this repo to your GitHub account.
2. In Cloudflare Dashboard → **Workers & Pages** → Connect your GitHub repository.
   - Build command: `npm run build`
   - Output directory: `dist`
3. Add the secrets (`SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSCODE`) under your Worker/Pages Environment Variables & Secrets.
4. For the full-stack Express real-time backend (`server.ts`), deploy via any Node.js host (Cloud Run, Railway, Render, Fly.io) running `npm start`, or run Cloudflare Workers with a D1/Supabase-backed API adapter.
