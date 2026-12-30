# Setup & Deployment Guide (`SETUP.md`)

This guide explains how to set up and deploy the **Kabad Se Jugaad** platform on low/free-tier hosting (Supabase + Vercel).

## 1. Accounts Needed

1. **Supabase** (free tier): Postgres database, authentication, Row Level Security.
2. **Vercel** (free tier): Next.js hosting.
3. **Resend** (optional free tier, or SMTP): Email notifications for pickups.
4. **Cloudflare Turnstile** (optional free tier): Spam protection on public forms (honeypot and rate limiting are built in even without Turnstile).

## 2. Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and fill in your Supabase keys.
3. Run the database migrations in Supabase SQL Editor (in order):
   - `supabase/migrations/202612150001_phase1_core.sql`
   - `supabase/migrations/202612150002_impact_views.sql`
   - `supabase/migrations/202612300001_phase2_participation.sql`
4. Optional (for local demo preview only — **never run demo rows in production**):
   - Run `supabase/seed.sql` in SQL Editor.
   - To load only categories and the approved opening baseline without demo rows, run only the `item_categories` and `impact_baseline` sections of `supabase/seed.sql`.
5. Start the local server:
   ```bash
   npm run dev
   ```

## 3. Creating the First Admin User

1. In Supabase Dashboard → **Authentication → Users → Add user**, create an account for the foundation administrator.
2. Open **SQL Editor** and promote that user to `admin`:
   ```sql
   update public.profiles
   set role = 'admin', full_name = 'Foundation Administrator'
   where email = 'amarswarupfoundation.org@gmail.com';
   ```
3. Visit `/admin/login` and sign in.

## 4. Environment Variables

| Variable                           | Where           | Purpose                                                      |
| ---------------------------------- | --------------- | ------------------------------------------------------------ |
| `NEXT_PUBLIC_SUPABASE_URL`         | Public + Server | Supabase project URL                                         |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`    | Public + Server | Supabase anon key                                            |
| `SUPABASE_SERVICE_ROLE_KEY`        | **Server only** | Admin operations, user invites, backup export                |
| `NEXT_PUBLIC_SITE_URL`             | Public + Server | Canonical URL for links and metadata                         |
| `EMAIL_API_KEY`                    | **Server only** | Resend API key (optional; falls back to server log if unset) |
| `EMAIL_FROM`                       | **Server only** | Verified sender email address                                |
| `TURNSTILE_SECRET_KEY`             | **Server only** | Cloudflare Turnstile secret (optional)                       |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`   | Public          | Cloudflare Turnstile site key (optional)                     |
| `NEXT_PUBLIC_WHATSAPP_CHANNEL_URL` | Public          | Official WhatsApp broadcast channel URL                      |
| `NEXT_PUBLIC_WHATSAPP_CHAT_URL`    | Public          | Official WhatsApp chat/wa.me link                            |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN`     | Public          | Cookie-free Plausible analytics domain (optional)            |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID`     | Public          | Cookie-free Umami website ID (optional)                      |
| `NEXT_PUBLIC_UMAMI_SRC`            | Public          | Custom Umami script URL (optional)                           |
| `CRON_SECRET`                      | **Server only** | Bearer token for `/api/cron/backup`                          |

## 5. Quality Checks Before Deploy

Run the full verification pipeline:

```bash
npm run check
```

This runs Prettier formatting check, ESLint (`--max-warnings 0`), TypeScript (`tsc --noEmit`), and Next.js production build.
