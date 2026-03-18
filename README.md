# openclaw-fresh

A fresh deployment of the [OpenClaw](https://openclaw.ai) website with Supabase connected.

Built with **Next.js App Router**, **Supabase** (waitlist storage), and **Stripe** (optional checkout).

## Features

- Animated homepage with agent architecture blueprint
- Supabase-ready waitlist API (`/api/waitlist`) with graceful demo mode
- Stripe checkout flow (`/api/checkout`)
- Health endpoint (`/api/health`)
- Sitemap + robots.txt
- Dark-mode design, responsive layout, GSAP scroll animations

## Local development

```bash
npm install
cp .env.example .env.local
# Fill in your Supabase and (optionally) Stripe credentials
npm run dev
```

Open <http://localhost:3000>.

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. Copy your **Project URL** and **anon/publishable key** into `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=eyJ...
   SUPABASE_SERVICE_ROLE_KEY=eyJ...
   ```
3. Run the migration in your Supabase SQL editor:
   ```sql
   -- contents of supabase/migrations/001_waitlist.sql
   ```
   Or use the Supabase CLI: `supabase db push`.

### Demo mode

If the Supabase environment variables are absent, the `/api/waitlist` route returns a successful **demo-mode** response instead of storing the lead. The site remains fully functional for previewing without backend credentials.

## Stripe setup (optional)

Add your Stripe secret key to `.env.local`:
```
STRIPE_SECRET_KEY=sk_live_...
```

The checkout modal will be enabled once the key is present.

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import into [Vercel](https://vercel.com).
3. Add environment variables from `.env.example`.
4. Deploy.

## Deploy to Netlify

1. Push this repo to GitHub.
2. Import into [Netlify](https://netlify.com).
3. Add environment variables.
4. Trigger a deploy.

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | Public URL of the site (e.g. `https://your-domain.com`) |
| `NEXT_PUBLIC_SUPABASE_URL` | For storage | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | For storage | Supabase anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | For storage | Supabase service role key (server-side only) |
| `STRIPE_SECRET_KEY` | For checkout | Stripe secret key |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | For checkout | Stripe publishable key |
| `NEXT_PUBLIC_GITHUB_URL` | Optional | Link to your OpenClaw GitHub repo |
