# Admin & Team Manual (`ADMIN-MANUAL.md`)

## Logging In

1. Go to `/admin/login`.
2. Sign in with your foundation email and password (or request a magic link).
3. Only active users with role `team` or `admin` can enter `/admin`.

## Daily Collection Log (`/admin/collections`)

Designed for fast, one-handed mobile entry after a pickup or drop-off:

1. Pick the **Date** (`occurred_on`) and **Area** (the form remembers your last used date and area).
2. Choose the **Item Category** from the fixed list.
3. Enter **Weight (kg)** or **Count** (depending on the category).
4. Confirm **Diverted from Landfill (kg)** (auto-fills from weight for usable items).
5. Tap **Save & Add Another** to log the next entry quickly, or **Save**.
6. Every edit or deletion is recorded in `audit_log` for transparency.

## Distribution Log (`/admin/distributions`)

Record every handover of sorted or upcycled items:

1. Select **Recipient Type** (`Individual`, `Partner NGO`, `School`, `Drive`, or `Remote Outreach`).
2. Enter **Area**, **Category**, **Weight or Count**, and **Number of Beneficiaries**.
3. Optional: add an event label (e.g., `Khushiyon Ki Diwali`) or internal recipient contact (never shown publicly).

## Managing Pickup Requests (`/admin/pickups`)

1. Filter incoming pickup requests by status (`new`, `assigned`, `collected`, `cancelled`).
2. Assign a request to a team member or update its status.
3. Once marked `collected`, click **Log Collection from Pickup** to pre-fill the collection form with the pickup's area and reference ID.

## Historical CSV Import & Baseline (`/admin/import`, `/admin/impact-settings`)

1. **Opening Baseline (`/admin/impact-settings`):** Admin sets the pre-platform cumulative figures (4,500+ families, 350+ tonnes, ~5,000 beneficiaries) with source and cutoff date.
2. **CSV Import (`/admin/import`):** Upload a CSV from your Excel registers, map the columns to standard fields, review any row-level validation errors, preview the rows, and commit.
3. Every import gets a batch ID (`source = 'import'`). If a mistake is spotted, click **Rollback Batch** to remove that import cleanly.

## Phase 2 Participation Tools (`/admin/volunteers`, `/admin/events`, `/admin/gallery`, `/admin/stories`, `/admin/reports`)

1. **Volunteers Directory (`/admin/volunteers`):** Filter incoming sign-ups by status or source ("how did you hear about us") and update coordinator outreach status.
2. **Events & Drives (`/admin/events`):** Create, edit, publish, or archive drives, upload auto-resized photos, view RSVP headcounts, and link collection/distribution entries to an event from the log dropdowns.
3. **Upcycled Creations Gallery (`/admin/gallery`):** Upload workshop photos (auto-resized to WebP before upload), add optional step-by-step how-to guides, and publish items cleanly to `/gallery`.
4. **Impact Stories (`/admin/stories`):** Record informed consent from featured community members (names optional), publish to `/stories`, and optionally star a story to appear beside `/impact`.
5. **Monthly Reports (`/admin/reports`):** View 7-day & 14-day distribution summaries; administrators can **Finalise** a month (`YYYY-MM`) to lock its aggregate snapshot on `/reports`.
