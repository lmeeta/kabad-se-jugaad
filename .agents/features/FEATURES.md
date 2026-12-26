# FEATURES.md: Kabad Se Jugaad Platform

Companion to `SKILLS.md` and `RULES.md`. **Revision 2:** the NGO's main focus is showcasing the impact it has made, so the **Impact Dashboard leads the homepage** and the data logging that feeds it moves into Phase 1. The road journey becomes a secondary "How it works" page.

Each feature has an ID, a priority (Must / Should / Could), the roles involved, and acceptance criteria (AC). Build in phase order; design schemas for later phases early so nothing needs rebuilding.

**Roles:** `anon` (public), `volunteer`, `team`, `admin`.

---

## Phase overview

| Phase | Theme | Goal |
|---|---|---|
| 1 | **Impact first** | Go live with a credible, real-data dashboard and pickup requests |
| 2 | **Participation** | Volunteers, events, gallery, how-it-works journey, reports |
| 3 | **Programmes** | Medical Bank, NGO item requests, CSR page, certificates, full Hindi and Marathi |
| 4 | **Donations** | One-time Razorpay donations with 80G receipts |

Suggested build order inside Phase 1: setup and schema → auth and roles → logging forms → historical import → dashboard → public shell and homepage → pickup requests → policy pages.

## Page map

| Page | Role |
|---|---|
| **Home** | Dashboard first: headline numbers, trend, category breakdown, "last updated", then pickup, volunteer and donate calls to action |
| **/impact** | Full dashboard with date and category filters, "How we count", downloadable reports |
| **/how-it-works** | The road journey with the fork by item category (secondary) |
| **/pickup** | Short teaser of what happens to your items (with a link to /how-it-works), then the pickup form |

---

## Phase 1: Impact first

### F1.1 Foundation setup (Must)
- AC: Supabase schema and RLS migrations, seed data (clearly labelled demo, never for production), `.env.example`, `docs/SETUP.md` explaining deployment step by step for a non-expert; spam protection configured; privacy-friendly analytics with no personal data.

### F1.2 Metric definitions (Must)
- AC: `docs/METRICS.md` defines each public number (collected, diverted from landfill, distributed, beneficiary, families participating), counting rules, units, and how double counting is avoided; reviewed and approved by the foundation before the dashboard launches; the "How we count" panel on the site is generated from the same wording.

### F1.3 Auth and roles (Must)
- AC: Supabase Auth login for team and admin (email magic link or password); `profiles.role` in `admin | team | volunteer`; protected `/admin`; RLS enforced and tested for each role; admin can invite and deactivate users.

### F1.4 Collection log (Must; team)
Mobile-friendly form to record each collection.
- Fields: date (`occurred_on`), area/location, item category (fixed list), weight in kg or count, notes, optional link to a pickup request.
- AC: usable one-handed on a phone; large inputs; "save and add another"; remembers the last area and date; validation (positive numbers); offline-tolerant or clear retry on a poor connection; edits and deletions written to `audit_log`; new entries show on the dashboard automatically.

### F1.5 Distribution log (Must; team)
- Fields: date, recipient type (individual, partner NGO, school, drive, remote outreach), area, item category, quantity or weight, number of beneficiaries, optional event.
- AC: same usability bar as F1.4; beneficiary counts roll into impact totals per the definitions; recipient personal details, if captured, are team and admin only.

### F1.6 Historical data import and baseline (Must; admin)
- AC: one-time CSV import of existing Excel and register data with a column-mapping step, row-level validation errors, a preview before saving, and a rollback; opening cumulative figures stored in `impact_baseline` with source and date; imported rows are flagged `source = 'import'`; documented in the admin manual.

### F1.7 Public impact dashboard (Must)
- Content: total collected (tonnes), diverted from landfill (tonnes), families participating, people helped; monthly trend; breakdown by item category; breakdown by destination; "last updated" date; "How we count" panel; one or two real stories.
- AC: reads **aggregate views or RPC only**, never raw rows; the same definitions drive the homepage, `/impact` and reports; every chart has a text or table alternative and works at 380px; honest empty and partial-data states; cached with short revalidation so load stays low; "last updated" comes from the latest entry date; no CO₂ or similar equivalents without a documented method (`TODO(METHOD)`).

### F1.8 Impact page with filters (Must)
- AC: `/impact` adds date-range and category filters, a month-by-month table, and the full "How we count" text; shareable URL for a chosen filter; loads fast on slow connections.

### F1.9 Homepage, dashboard-first (Must)
- AC: first screen shows headline impact numbers and one clear call to action (Request pickup); trend and category sections follow, then volunteer, WhatsApp and (later) donate prompts; a link to "See how it works"; sticky bottom bar on mobile (Request pickup, WhatsApp); counters show the real number immediately (any count-up respects reduced motion).

### F1.10 Pickup request (Must)
- Fields: name, phone, address/area, item types (multi-select), preferred slot, notes, consent.
- AC: very short form validated with Zod; spam protection and rate limiting; stored in `pickup_requests` with status `new`; anon can insert but not read; confirmation page; email notification to the team; "what we accept" guidance; includes a short "what happens next" teaser linking to /how-it-works.

### F1.11 Pickup management (Must; team)
- AC: list with filters (status, date, area); assign to a team member; statuses `new → assigned → collected | cancelled`; a collected request can prefill a collection log entry; email confirmation to the family on key status changes; personal data visible to team and admin only.

### F1.12 Public shell, language switcher and WhatsApp (Must)
Header, footer, About, Initiatives, Contact (form stored in `contact_messages`).
- AC: responsive from 360px; locale routes `/en`, `/hi`, `/mr` with strings in message files and English fallback; switcher on every page; WhatsApp channel and chat links from environment variables; semantic HTML and SEO metadata per page.

### F1.13 Policy pages (Must)
Privacy policy, terms, refund and cancellation, contact. Drafted now so Razorpay's website review in Phase 4 is not delayed.
- AC: pages exist in English; marked `TODO(LEGAL-REVIEW)`; linked in the footer.

### F1.14 Backups (Must)
- AC: scheduled export of key tables to a safe location, documented restore procedure, restore tested at least once.

---

## Phase 2: Participation

### F2.1 How it works journey (Must)
The road explainer from the approved prototype, on `/how-it-works`.
- AC: vertical road on mobile, centred on desktop; stations: home, pickup, workshop gate, fork by category, handover, public impact; the fork shows the real steps for Clothes, Furniture, Electronics, Books and toys, and Utensils and plastic; the chosen category pre-fills the pickup form; steps come from content files or the database; the last station links to the live dashboard; respects reduced motion; no heavy media. Steps remain `TODO(CONTENT)` until confirmed. Animation and illustration are later enhancements.

### F2.2 Volunteer sign-up (Must)
- Fields: name, contact, skills, availability, college or company, "how did you hear about us", consent.
- AC: stored in `volunteers`; link to the WhatsApp channel on success; "heard about us" feeds the success metric; no public read; team can view and filter the volunteer list.

### F2.3 Events calendar and registration (Must)
Upcoming drives (Diwali, New Year, cycle donation camp, winter blanket drive, and so on) and past events with photos.
- AC: list and detail pages; translatable titles and descriptions; registration stored in `event_registrations`; past events show photos; admin creates and edits events from forms; publish or unpublish toggle; an event can link to the collections and distributions made at it.

### F2.4 Content and gallery admin (Must; team)
- AC: create and edit events, gallery items and static content from forms (no code); photo upload with automatic resizing; translatable fields.

### F2.5 Upcycled creations gallery (Should)
- AC: grid with lightbox; each item has a title, story, category and optional how-to steps; translatable; admin-managed; lazy-loaded images with alt text.

### F2.6 Downloadable reports (Must)
- AC: public monthly report (PDF or CSV) built from aggregates only; admin can **finalise** a month so its report is fixed; admin also gets weekly and biweekly distribution summaries; reports contain no personal data and show the generation date.

### F2.7 Impact stories (Should)
- AC: admin-managed short stories with photo, shown beside the dashboard; consent from featured people recorded; names optional.

---

## Phase 3: Programmes

### F3.1 Medical Bank (Should)
- AC: public catalogue of available equipment; public request form (consent captured); admin tracks stock, loans, due dates and returns; statuses `available | lent | maintenance`; overdue list and reminder email; borrower details team and admin only; lending and returns appear in impact totals only if defined in `METRICS.md`.

### F3.2 Item requests from NGOs and individuals (Should)
- AC: public form to request specific items (category, quantity, organisation, reason, consent); team reviews, approves or declines with a reason, and matches to stock; links to the resulting distribution entry.

### F3.3 Partners and CSR page (Should)
- AC: partner logos and stories (admin-managed); enquiry form for corporates and institutions (company, contact, interest, consent); enquiries stored and emailed to admin.

### F3.4 Volunteer hours and certificates (Could)
- AC: volunteer login; team records hours per event; volunteers download a PDF certificate with name, event, hours, date and a verification code; public verification page by code.

### F3.5 Full Hindi and Marathi (Must)
- AC: all UI strings, database content fields, policy pages, reports and emails translated and reviewed by native speakers; no `TODO(TRANSLATION-REVIEW)` left; layouts verified with Devanagari at 380px.

### F3.6 Admin overview and exports (Should)
- AC: admin overview (open pickups, volunteers, upcoming events, items lent, data freshness); CSV export of key tables.

---

## Phase 4: Donations

### F4.1 Donate page (Must)
- AC: preset amounts (₹500, ₹1,000, ₹2,500, ₹5,000) plus custom amount with minimum and maximum; **optional cause** selector defaulting to "Where it's needed most"; donor fields: name, email, phone, address, PAN, consent; optional "donate anonymously on public pages"; all three languages; mobile-first; a link back to the impact dashboard to show where donations go.

### F4.2 Causes management (Must; admin)
- AC: `causes` table with translatable name and description, active flag, sort order; admins add or retire causes without code; a donation with no cause counts as the general fund.

### F4.3 Razorpay order and checkout (Must)
- AC: server route creates the order and a `donations` row (`created`); amount validated server-side; Checkout supports UPI, cards, netbanking; on success the server verifies the signature and shows a thank-you page; failures offer retry; **test mode only until the foundation provides live keys.**

### F4.4 Webhook handler (Must)
- AC: verifies signature on the raw body; idempotent on event and payment ID; handles `payment.captured`, `payment.failed` and refund events; marks `paid`, `failed` or `refunded`; stores every event in `webhook_events`; manually verified with duplicate and out-of-order events and with the donor closing the tab early (no automated tests; see `RULES.md`).

### F4.5 80G receipts (Must)
- AC: sequential receipt number via atomic DB function (`AF/<FY>/<0001>`); PDF includes the trust's name, address, PAN, 12A and 80G numbers and validity, donor name and PAN, amount in figures and words, date, payment mode and receipt number; stored in a private bucket; emailed automatically; admin can resend; wording marked `TODO(CA-REVIEW)` until approved.

### F4.6 Donor and donation admin (Must; admin)
- AC: list with filters (date, cause, status); masked PAN by default; CSV export for the accountant including fields needed for statutory reporting; receipt resend; donor details admin only.

### F4.7 Reconciliation and refunds (Should)
- AC: view comparing Razorpay records with the database and flagging mismatches; admin-initiated refund with status synced from the webhook; refunded donations adjust reports and are noted on the record.

### F4.8 Public donation summary (Should)
- AC: aggregates only ("raised this month", "by cause"); anonymous donors never named; no personal data exposed.

---

## Data model (core tables)

| Table | Purpose | Phase |
|---|---|---|
| `profiles` | user id, name, role | 1 |
| `item_categories` | fixed category list, translatable | 1 |
| `collections` | each collection (date, area, category, kg/count, source) | 1 |
| `distributions` | each distribution (recipient type, category, qty, beneficiaries, source) | 1 |
| `impact_baseline` | opening cumulative figures with source and date | 1 |
| `audit_log` | who changed what, and when | 1 |
| `pickup_requests` | family pickup requests and status | 1 |
| `contact_messages` | contact form | 1 |
| `volunteers` | sign-ups, heard-about-us | 2 |
| `events`, `event_registrations` | calendar and sign-ups | 2 |
| `gallery_items`, `stories` | upcycled creations and impact stories | 2 |
| `report_months` | finalised months and generated report files | 2 |
| `medical_equipment`, `medical_loans` | Medical Bank | 3 |
| `item_requests` | NGO and individual requests | 3 |
| `partners`, `partner_enquiries` | CSR page | 3 |
| `volunteer_hours`, `certificates` | hours and certificates | 3 |
| `causes` | donation causes (translatable) | 4 |
| `donations` | payments and donor details | 4 |
| `receipt_counters` | atomic receipt numbering per financial year | 4 |
| `webhook_events` | raw Razorpay events for audit and replay | 4 |

**Public aggregate views:** `v_impact_totals`, `v_impact_by_category`, `v_impact_by_month`, `v_impact_by_destination`, `v_impact_freshness`, `v_donation_summary` (Phase 4). No view exposes personal data.

---

## Route map

**Public:** `/[locale]` (dashboard-first home) · `/impact` · `/how-it-works` · `/about` · `/initiatives/[slug]` · `/events` · `/events/[slug]` · `/gallery` · `/stories` · `/partners` · `/pickup` · `/volunteer` · `/medical-bank` · `/request-items` · `/donate` · `/thank-you` · `/policies/[slug]` · `/contact`

**Admin (`/admin`):** `collections` · `distributions` · `import` · `impact-settings` · `reports` · `pickups` · `events` · `volunteers` · `gallery` · `stories` · `medical-bank` · `requests` · `partners` · `donations` · `causes` · `users`

---

## Success metrics the platform must be able to report

| Metric | Source |
|---|---|
| Beneficiaries reached (target 7,500 in year one) | `distributions` plus baseline |
| Impact data published and updated regularly | `v_impact_freshness` |
| Monthly growth in pickup requests | `pickup_requests` |
| Volunteer sign-ups from outside word of mouth | `volunteers.heard_about` |
| Participation at drives | `event_registrations` |
| Medical Bank items lent and returned | `medical_loans` |
| New CSR and NGO partners | `partner_enquiries` |
| WhatsApp channel growth | follower count (manual entry) |
| Donations by cause (Phase 4) | `donations` |

---

## Handover deliverables

- `docs/SETUP.md`: accounts, environment variables, deployment, Razorpay test-mode switch.
- `docs/ADMIN-MANUAL.md`: how to log a collection, import history, handle a pickup, finalise a month, publish an event, issue a receipt.
- `docs/METRICS.md`: approved definitions of every public number.
- `docs/TRAINING.md`: outline for a short training session for the foundation team.
- Backup and restore guide.

---

## Open items (need human input)

- [ ] Metric definitions: collected, diverted from landfill, distributed, beneficiary, families participating
- [ ] Structure of existing registers and Excel sheets (columns, categories, units, date range) and opening baseline figures
- [ ] Which numbers the NGO most wants on the first screen of the homepage
- [ ] Real workflow for each item category (journey page)
- [ ] Workshop and event photos, logo, partner logos, one or two real stories (with consent)
- [ ] Hindi and Marathi translations and a reviewer
- [ ] 12A and 80G numbers and validity dates
- [ ] CA review of receipt wording and reporting
- [ ] Legal review of policy pages
- [ ] Razorpay KYC and live keys
- [ ] WhatsApp channel and chat links
