# SKILLS.md: Agent Instructions for the Kabad Se Jugaad Platform

Read this file fully before writing any code. Read `FEATURES.md` for what to build and in which phase, and `RULES.md` for formatting, lint and testing rules. If files disagree, ask the human; do not guess.

**Revision 2.** The NGO's main goal is to showcase the impact it has made so far. The **Impact Dashboard is the centre of the product** and the homepage leads with it. The road "journey" is a secondary explainer, shown on `/how-it-works` and as a short teaser on the pickup page.

---

## 1. Project context

- **Client:** Amar Swarup Foundation, Nagpur (public trust, reg. F-0037667(NGP)). Flagship initiative: **Kabad Se Jugaad**, which collects unused household items, sorts, repairs or upcycles them in its own workshop, and gives them to people in need.
- **Delivered through:** Tech4Hope proposal (Oct 2026).
- **Primary goal:** show credible, regularly updated impact (what has been collected, diverted from landfill, and given to whom).
- **Secondary goals:** grow participation (pickups, volunteers, events), match supply with need, and accept donations.
- **Users:** mostly first-time internet users on cheap phones and slow connections. The foundation team is non-technical and has almost no budget.

**Every decision should favour:** credibility of the numbers, mobile-first, fast, simple, low-cost, privacy-safe, easy to maintain without a developer.

## 2. Product priorities (in order)

1. **Impact dashboard:** accurate, fresh, clearly defined, easy to understand.
2. **Data logging:** the team can record collections and distributions in seconds from a phone. The dashboard is only as good as this.
3. **Pickup requests:** the main conversion action.
4. **How it works:** the journey explainer that answers "what happens to my items?"
5. **Volunteers, events, gallery, partners.**
6. **Programmes (Medical Bank, item requests).**
7. **Donations (Razorpay).**

When in doubt about effort or polish, spend it on 1 and 2.

## 3. Confirmed decisions

| Topic | Decision |
|---|---|
| Frontend and backend | Next.js (App Router) + Supabase |
| Homepage | Impact dashboard first; the road journey is secondary (`/how-it-works`) |
| Payments | Razorpay, **one-time donations only**, optional cause selection (default "Where it's needed most") |
| Tax receipts | The foundation holds 12A and 80G; receipts are 80G-style, wording reviewed by the CA |
| Languages | English, Hindi, Marathi; switcher built in from Phase 1, full translations by Phase 3 |
| Testing | No automated test cases (see `RULES.md`); manual "How to verify" notes instead |
| Hosting and cost | Free or low-cost tiers; the foundation has limited funds and no developer |
| Foreign donations | Not supported unless FCRA registration is confirmed |
| Recurring donations, SMS, WhatsApp Business API | Out of scope for now |

## 4. Delivery phases

Build strictly in phase order. Do not start a later phase's features early, but design tables so they will not need rebuilding. Full acceptance criteria are in `FEATURES.md` (feature IDs shown below).

**Current phase:** Phase 2 (Participation built; Phase 1 + Phase 2 migrations ready for Supabase deploy).

### Phase 1: Impact first (go live with a credible, real-data dashboard)
Recommended build order: setup and schema → auth and roles → logging forms → historical import → dashboard → homepage and public shell → pickup requests → policy pages → backups.
- Foundation setup, RLS, `.env.example`, `docs/SETUP.md` (F1.1)
- Metric definitions in `docs/METRICS.md`, approved by the foundation (F1.2)
- Auth and roles: admin, team, volunteer (F1.3)
- Collection log and distribution log, mobile-first (F1.4, F1.5)
- Historical data import and opening baseline (F1.6)
- Public impact dashboard and `/impact` page with filters (F1.7, F1.8)
- Dashboard-first homepage (F1.9)
- Pickup request form and team pickup management (F1.10, F1.11)
- Public shell, language switcher, WhatsApp links, contact (F1.12)
- Policy pages drafted (F1.13) and backups (F1.14)
- **Done when:** the site shows real historical totals with a correct "last updated" date, the team can log from a phone, families can request pickups, and all three locale routes exist.

### Phase 2: Participation
- `/how-it-works` road journey with the category fork (F2.1)
- Volunteer sign-up (F2.2), events calendar and registration (F2.3)
- Content and gallery admin (F2.4), upcycled creations gallery (F2.5)
- Downloadable monthly reports with month finalisation (F2.6)
- Impact stories beside the dashboard (F2.7)
- **Done when:** volunteers and event registrations flow into the admin area, the team can publish events and gallery items without a developer, and a finalised monthly report can be downloaded.

### Phase 3: Programmes
- Medical Bank catalogue, requests and lending tracking (F3.1)
- Item requests from NGOs and individuals (F3.2)
- Partners and CSR page with enquiry form (F3.3)
- Volunteer hours and certificates (F3.4)
- Complete Hindi and Marathi, reviewed by native speakers (F3.5)
- Admin overview and exports (F3.6)
- **Done when:** the Medical Bank runs end to end, requests can be matched to stock, and no untranslated strings remain.

### Phase 4: Donations (Razorpay, one-time)
- Donate page with optional cause selector (F4.1, F4.2)
- Razorpay order and checkout, test mode first (F4.3)
- Idempotent webhook handler as the source of truth (F4.4)
- 80G receipts with atomic sequential numbering (F4.5)
- Donor and donation admin, reconciliation, refunds (F4.6, F4.7)
- Public donation summary, aggregates only (F4.8)
- **Done when:** a test-mode payment produces exactly one paid record and one receipt, even if the webhook repeats or the donor closes the tab. Live keys are added by the foundation after KYC.

### Phase gating checklist
Before closing a phase: all its acceptance criteria met, `npm run check` passes, RLS verified for each role, docs updated, open items listed, and the foundation has reviewed the result.

## 5. Page map

| Page | Role |
|---|---|
| Home | Dashboard first: headline numbers, trend, category breakdown, "last updated", then pickup, volunteer and donate calls to action |
| `/impact` | Full dashboard with filters, "How we count", downloadable reports |
| `/how-it-works` | Road journey with the fork by item category (secondary) |
| `/pickup` | Short "what happens to your items" teaser, then the form |
| `/events`, `/gallery`, `/stories`, `/partners`, `/volunteer`, `/medical-bank`, `/request-items`, `/donate`, `/policies/[slug]`, `/contact` | Per `FEATURES.md` route map |
| `/admin/*` | Role-protected area for logs, imports, pickups, content, reports, donations and users |

## 6. Data model overview

| Phase | Tables |
|---|---|
| 1 | `profiles`, `item_categories`, `collections`, `distributions`, `impact_baseline`, `audit_log`, `pickup_requests`, `contact_messages` |
| 2 | `volunteers`, `events`, `event_registrations`, `gallery_items`, `stories`, `report_months` |
| 3 | `medical_equipment`, `medical_loans`, `item_requests`, `partners`, `partner_enquiries`, `volunteer_hours`, `certificates` |
| 4 | `causes`, `donations`, `receipt_counters`, `webhook_events` |

Public aggregate views (never raw rows): `v_impact_totals`, `v_impact_by_category`, `v_impact_by_month`, `v_impact_by_destination`, `v_impact_freshness`, and in Phase 4 `v_donation_summary`. Full details are in `FEATURES.md`.

## 7. Stack (fixed; do not substitute without approval)

| Layer | Choice |
|---|---|
| Framework | Next.js (App Router), TypeScript strict |
| Styling | Tailwind CSS, design tokens in `tailwind.config` |
| Charts | Lightweight (Recharts or hand-built SVG); must be accessible and small |
| i18n | `next-intl`, locales `en`, `hi`, `mr`, default `en` |
| Database, auth, files | Supabase (Postgres, Auth, Storage, Row Level Security) |
| Payments (Phase 4) | Razorpay Orders + Checkout + Webhooks, one-time only |
| Email | Resend or equivalent, behind a small `lib/email` wrapper |
| Spam protection | Cloudflare Turnstile or honeypot plus rate limit |
| Hosting | Vercel (free tier friendly) |
| Validation | Zod on every server boundary |
| Quality checks | Prettier, ESLint, strict TypeScript. **No automated test cases** (see `RULES.md`) |

Prefer few dependencies. Before adding a package, check that it is maintained, small and needed.

## 8. Repository layout

```
/app
  /[locale]              public pages (home [dashboard-first], impact,
                         how-it-works, about, initiatives, events, gallery,
                         partners, pickup, volunteer, donate, thank-you,
                         policies, contact)
  /admin                 protected area (collections, distributions, pickups,
                         impact-settings, reports, events, volunteers,
                         donations, medical-bank, requests, gallery,
                         partners, users)
  /api                   route handlers (razorpay/create-order,
                         razorpay/webhook, cron/backup, reports)
/components              ui/, forms/, impact/, journey/, admin/
/lib                     supabase/, impact/ (metric definitions), razorpay/,
                         receipts/, email/, i18n/, validators/
/messages                en.json, hi.json, mr.json
/supabase                migrations/, policies/, seed.sql
/docs                    SETUP.md, ADMIN-MANUAL.md, TRAINING.md,
                         METRICS.md (definitions)
```

## 9. Hard rules (never break these)

### Impact data credibility
1. **Every public number has a written definition** in `docs/METRICS.md` and in the dashboard's "How we count" panel. No number appears on the site without one.
2. **Define terms before coding them:** "collected", "diverted from landfill", "distributed", "beneficiary". Avoid double counting (for example, one family helped twice, or an item counted at collection and again after upcycling). Ask the human if a definition is unclear.
3. **Show freshness:** every dashboard view displays a "last updated" date taken from the data, not the page build time.
4. **Never show invented or placeholder numbers as real.** Seed and demo data is clearly labelled and never deployed to production. If data is missing, show an honest empty state.
5. **No unsupported claims.** Do not show CO₂ saved, trees saved, money saved or similar equivalents unless the foundation supplies a documented method. Mark such ideas `TODO(METHOD)`.
6. **Opening figures are explicit.** Pre-platform history is stored in `impact_baseline` (with source and date) and shown as part of the cumulative total, never mixed silently with logged entries.
7. **Corrections are traceable.** Edits and deletions to collection and distribution entries are written to `audit_log`.
8. Use the foundation's own approved figures only: 4,500+ participating families, 60+ tonnes a year, 350+ tonnes cumulative, about 5,000 beneficiaries.

### Security and privacy
9. **Secrets stay on the server.** `SUPABASE_SERVICE_ROLE_KEY`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` and email keys are never imported into client components or exposed through `NEXT_PUBLIC_*`.
10. **Row Level Security is on for every table.** No table is created without RLS and explicit policies in the same migration.
11. **Public visitors can only insert** into form tables (pickups, volunteers, event registrations, item requests, partner enquiries, contact messages). They cannot read them back.
12. **Personal data is admin/team only:** phone, email, address, PAN, donor details, beneficiary details. Never return these from public endpoints, public views, logs or error messages.
13. **The public dashboard reads aggregates only,** through database views or RPC functions that return totals (kg, counts, by category, by month, by destination). Never expose raw rows. Suppress or merge very small groups if they could identify a person.
14. **Consent is mandatory** on every form that collects personal data: a visible checkbox, with `consent_at` stored.
15. **PAN and address (donations)** are stored only to issue receipts and statutory reporting. Mask them in lists by default; never send them to analytics.
16. Receipts and private uploads go in **private Storage buckets** with short-lived signed URLs.
17. All forms and the donate endpoint get **rate limiting and a spam check.**
18. HTTPS only, secure cookies, standard Supabase auth flow. Do not roll your own auth.

### Payments (Phase 4)
19. The server creates the Razorpay order. The amount is computed and validated **on the server,** never trusted from the client.
20. Verify the checkout signature on the server, **and treat the webhook as the source of truth** for marking a donation `paid`.
21. Verify the webhook signature against the **raw request body.**
22. The webhook handler must be **idempotent.** Processing the same payment or event ID twice changes nothing. Log every event in `webhook_events`.
23. Receipt numbers (`AF/<FY>/<0001>`) are issued by an **atomic database function** with no gaps or duplicates.
24. Build and test only in **Razorpay test mode.** Live keys are added by the foundation after KYC. Never commit keys.
25. **Indian payments only** unless the foundation confirms FCRA registration.
26. Do not claim tax benefits in copy beyond what the receipt template says. The foundation's CA approves receipt wording and reporting. Mark such text `TODO(CA-REVIEW)`.

### Content honesty
27. Anything not provided by the foundation is a **clearly labelled placeholder** (`TODO(CONTENT)`).
28. Item journeys (clothes, furniture, electronics, and so on) must reflect what the foundation actually does. If an item type goes to a recycler, say so.

## 10. Engineering conventions

- **TypeScript strict;** no `any` without a comment explaining why.
- **Server Components by default;** add `"use client"` only for interactivity.
- **Server Actions or route handlers** for mutations. Validate with Zod, return typed results, never throw raw database errors to the UI.
- **Database changes only through migrations** in `/supabase/migrations`. Never edit the production schema by hand.
- Generate `database.types.ts` from the schema.
- **Naming:** tables `snake_case` plural; files `kebab-case`; components `PascalCase`.
- **Quantities:** store `weight_kg` as numeric (and `count` as integer where counted by number). Every entry has a category from a fixed list and a unit; never free text categories.
- **Money** is stored as integer **paise,** never floats.
- **Dates** are stored as `timestamptz` (UTC) and displayed in `Asia/Kolkata`. Collection and distribution entries also carry an `occurred_on` date (what the team enters).
- **Metric logic lives in one place:** SQL views or functions plus `lib/impact/`. Homepage counters, `/impact`, and reports must all use the same definitions.
- **Translatable content in the database** uses `*_en`, `*_hi`, `*_mr` columns, with a fallback to English when empty.
- Handle loading, empty and error states on every page and form. Errors say what went wrong and how to fix it.
- Conventional commits. One feature per PR.

## 11. Impact dashboard: build guidance

- **Homepage leads with it:** headline numbers first, one trend chart, category breakdown, then calls to action. Keep the first screen light enough to load fast on 3G.
- **Headline numbers:** total collected (tonnes), diverted from landfill (tonnes), families participating, people helped. Each number has a small "what this means" hint.
- **Charts:** monthly trend, by item category, by destination (schools, partner NGOs, drives, remote outreach). Every chart has a text or table alternative and works at 380px width.
- **Trust elements:** "last updated" date, "How we count" panel linking to definitions, downloadable monthly reports, and a short real story beside the numbers.
- **Performance:** serve from cached aggregate views with short revalidation (ISR). Do not run heavy queries per visitor.
- **Filters** (date range, category) belong on `/impact`, not the homepage.
- **Reports:** monthly PDF or CSV built from aggregates only; a month can be marked "finalised" by an admin.
- **Counters may animate** only when `prefers-reduced-motion` allows it, and never delay showing the real number.

## 12. Journey ("how it works") guidance

- The road journey is a **secondary explainer** on `/how-it-works`, with a short teaser on `/pickup` (a few steps and a link to the full page). It must not push the dashboard down the homepage.
- Follow the approved prototype `kabad-se-jugaad-journey.html`: vertical road on mobile, centred on desktop; stations (home, pickup, workshop, fork by category, handover, public impact); the fork lets a visitor pick a category and see that item's real steps.
- Steps are content (translation or database), not hard-coded markup. They are `TODO(CONTENT)` until confirmed by the foundation.
- Ship static first. Animation and illustration are later enhancements and must respect `prefers-reduced-motion`.
- The final station links back to the live dashboard numbers.

## 13. i18n rules

- No user-facing string is hard-coded in a component. All text lives in `/messages/{en,hi,mr}.json`.
- Add the English string first and mark missing Hindi and Marathi values `""` so the build can report gaps; fall back to English at runtime.
- Do not machine-translate silently. Drafts are flagged `TODO(TRANSLATION-REVIEW)` for a native speaker.
- Layouts must survive longer Devanagari strings. Numbers use consistent formatting (Indian digit grouping such as 1,00,000 in `en-IN`; confirm preference for Hindi and Marathi).
- Correct `lang` attributes, locale-prefixed routes, and a visible language switcher on every page.

## 14. Design system

**Direction:** Modern, clean light-tone editorial NGO aesthetic inspired by transparent institutional dashboards — unified airy off-white and soft slate section divisions (`#FFFFFF` / `#F8FAFC` / `#F1F5F9`), crisp `#0F172A` typography, marigold (`#F5A800`), kumkum (`#B8195C`), and circular-teal (`#0D9488`) accents, subtle motion, and custom SVG visuals.

**Tokens (light):**

| Token | Value |
|---|---|
| bg (crisp gallery off-white) | `#F8FAFC` |
| surface (soft slate tint) | `#F1F5F9` |
| ink (deep midnight slate) | `#0F172A` |
| muted | `#475569` |
| card | `#FFFFFF` |
| road | `#0F172A` |
| gold (primary action) | `#F5A800` |
| pink (accent) | `#B8195C` |
| teal (circular/diverted) | `#0D9488` |
| line | `#E2E8F0` |

Dark mode follows the system setting with equivalent tokens. Colours are CSS variables or Tailwind tokens, never raw hex in components. Chart colours must be distinguishable without relying on colour alone (labels or patterns). Use `@media (prefers-reduced-motion: no-preference)` for subtle view transitions and hover/reveal motion.

**Type:** Baloo 2 for headings; Hind for body. Both support Devanagari. Always give a system fallback stack; self-host in production if possible.

**UI rules**
- Mobile-first, designed at 380px, then enhanced.
- Minimum 16px body text, 44px touch targets, strong contrast, visible focus rings.
- A **sticky bottom bar** (Request pickup, WhatsApp, Donate once live) on public pages.
- Forms are short, one column, labelled, with inline errors. The admin log forms are the shortest of all.
- Images: responsive, lazy-loaded, WebP/AVIF, alt text always.

## 15. Performance and accessibility budget

- Lighthouse mobile targets: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95.
- Keep first-load JS small (about 150 KB where possible). Charts are loaded lean.
- WCAG 2.1 AA: keyboard navigable, semantic HTML, form labels, announced errors, no colour-only meaning.

## 16. Roles and access

| Role | Access |
|---|---|
| anonymous | Public pages, submit forms, view aggregate impact |
| volunteer | Own profile, events, hours and certificates |
| team | Log collections and distributions; manage pickups, events, gallery, requests, Medical Bank |
| admin | Everything, including users, impact settings, baseline, report finalisation, donations, partners |

Roles live in `profiles.role`. Enforce them in **RLS policies and in server code.** Hiding a button is not security.

## 17. How to work (agent workflow)

1. Read `FEATURES.md` and identify the **current phase.** Do not build future-phase features early, but design schemas so they won't need rebuilding.
2. Before building any metric, confirm its definition in `docs/METRICS.md`. If it is missing, draft it, mark it `TODO(DEFINITION)`, and ask the human.
3. For each feature: restate the acceptance criteria, write the migration and RLS policies, write server logic with Zod, write the UI, update docs, and write a manual "How to verify" note (see `RULES.md`).
4. Run `npm run check` (format, lint, typecheck, build) before declaring work done. Do not add test files.
5. **Ask the human when** content, legal wording, tax text, metric definitions or credentials are needed. Never invent them. Leave a `TODO(...)` and list it in your summary.
6. End each task with a short summary: what changed, how to test it, what is still a placeholder, and any risks.

### Definition of done
- Acceptance criteria in `FEATURES.md` met.
- RLS policies written and manually verified as anonymous, team and admin.
- `npm run check` passes and a "How to verify" note is included.
- Any number shown publicly traces to a definition in `docs/METRICS.md`.
- Works at 380px width on a throttled connection.
- Strings are in all three message files (missing translations flagged).
- No secrets, personal data or placeholder numbers shipped as real.
- Docs updated (`SETUP.md` for any new environment variable or step).

## 18. Environment variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=          # server only
NEXT_PUBLIC_SITE_URL=
RAZORPAY_KEY_ID=                    # test keys until KYC is approved
RAZORPAY_KEY_SECRET=                # server only
RAZORPAY_WEBHOOK_SECRET=            # server only
EMAIL_API_KEY=                      # server only
EMAIL_FROM=
TURNSTILE_SECRET_KEY=               # server only
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
NEXT_PUBLIC_WHATSAPP_CHANNEL_URL=
NEXT_PUBLIC_WHATSAPP_CHAT_URL=
```

Commit a `.env.example` with names only, never values.

## 19. Things to verify with humans before launch

- Metric definitions (collected, diverted, distributed, beneficiary) and how double counting is avoided.
- The structure of the existing registers and Excel sheets (columns, categories, units, how far back) and the opening baseline figures.
- Current Razorpay requirements, fees and settlement timelines for trusts.
- Current free-tier limits (Supabase, Vercel, email provider) and a backup plan.
- 12A and 80G registration numbers and **validity dates.**
- Receipt wording and statutory reporting, reviewed by the foundation's CA.
- Real workflow per item category for the journey page.
- Privacy policy, terms, and refund and cancellation text.
- Official WhatsApp channel and chat links.

## 20. Approved skills and precedence

Optional agent skills may be installed per phase. Read each `SKILL.md` before installing (they are third-party instructions), prefer official sources, and pin versions.

| Phase | Skill | Source |
|---|---|---|
| 1 | `supabase` and `supabase-postgres-best-practices` | Official: `npx skills add supabase/agent-skills` |
| 1 | `nextjs-supabase-auth` | Community skill (review first) |
| 1 | Next.js and React best-practices skills | Community / Vercel (review first) |
| 4 | Razorpay agent file and MCP server | Official, **test keys only** |

Rules:
- If an installed skill conflicts with `RULES.md` or the security rules here, **this repo's files win.** For example, no skill may introduce test files or test libraries.
- Use the Supabase MCP server only against a development project, and never give an agent production Supabase or live Razorpay keys.
- Remotion is not used for the website. It is only a possible later side project for monthly impact videos, kept separate from this codebase.

## 21. Out of scope (unless explicitly added later)

Recurring donations, international donations, WhatsApp Business API, SMS (needs DLT registration), native mobile apps, a separate CMS, environmental equivalents (CO₂, trees) without a documented method.