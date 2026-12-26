# Impact Metric Definitions (`METRICS.md`)

> Every public number on the Kabad Se Jugaad platform must trace directly to a definition in this file. The "How we count" panel on `/` and `/impact` uses these exact definitions.

## 1. Approved Opening Baseline (`impact_baseline`)

Pre-platform historical records (physical registers and Excel sheets compiled through October 2026) are stored explicitly in `impact_baseline` with a source note and `as_of_date`, never mixed silently into individual logged rows.

From the approved Tech4Hope Proposal (Oct 2026):

- **Participating families / citizens:** `4,500+` (`4500` opening baseline)
- **Material collected (cumulative):** `350+` tonnes (`350000` kg opening baseline; annual run-rate `60+` tonnes/year)
- **Current beneficiaries:** About `5,000` (`5000` opening baseline; year-one post-launch target: `7,500`)

`TODO(DEFINITION)`: Foundation team to confirm the exact opening `diverted_kg` and `distributed_kg` split from pre-platform registers, as well as the cutoff date (`as_of_date`) before live digital logging starts.

## 2. Core Public Metrics

### Total Collected (`collected_tonnes`)

- **What it measures:** Total household material received by Kabad Se Jugaad across all categories (clothes, utensils, furniture, books & toys, plastic goods, cycles, electronics, household items).
- **Formula:** `(impact_baseline.collected_kg + SUM(collections.weight_kg)) / 1000`
- **Units:** Stored in kilograms (`weight_kg`) or item count (`item_count`) when weighed entries are unavailable. Displayed in tonnes (`t`) with 1 decimal place for totals ≥ 1,000 kg, or kilograms (`kg`) for filtered breakdowns.
- **Double-counting guard:** An item is logged **once** upon arrival at the collection point or workshop. Repaired or upcycled items are **not** re-logged as a new collection.
- `TODO(DEFINITION)`: Confirm standard average weight per item for count-only entries (e.g., cycles, school bags, furniture pieces) if the team wants count-only entries converted into tonnes. Currently, count-only entries appear in item counts without inventing weight.

### Diverted from Landfill (`diverted_tonnes`)

- **What it measures:** Material that stays out of municipal landfills because it is repaired, upcycled, reused, or sent to verified recyclers instead of being dumped.
- **Formula:** `(impact_baseline.diverted_kg + SUM(collections.diverted_kg)) / 1000`
- **Counting rule:** When a collection is logged, `diverted_kg` defaults to the usable/recycled weight recorded (`weight_kg` minus any non-recoverable reject).
- `TODO(DEFINITION)`: Confirm with the foundation team what proportion of collected items (if any) are unusable rejects sent to regular waste, and whether items sent to external recyclers count as "diverted from landfill" (recommended: yes, with destination noted).

### Families Participating (`families_participating`)

- **What it measures:** Households and citizen donors who have contributed usable items to Kabad Se Jugaad.
- **Formula:** `impact_baseline.families_participating + SUM(collections.donor_family_count)`
- **Double-counting guard:** Each collection log records how many donor families contributed (`donor_family_count`, default `1`). For multi-home society drives, the team records the unique participating household count for that drive.
- `TODO(DEFINITION)`: Confirm whether repeat donor households in the same year should be deduplicated by phone/address in admin reports or counted per donation drive.

### People Helped / Beneficiaries (`beneficiaries_reached`)

- **What it measures:** Individuals who received usable, repaired, or upcycled resources through Kabad Se Jugaad and allied initiatives (Cycle Bank, winter blankets, school kits, Khushiyon Ki Diwali, etc.).
- **Formula:** `impact_baseline.beneficiaries_reached + SUM(distributions.beneficiaries_count)`
- **Double-counting guard:** Each distribution entry records the number of recipients served at that handover. When handing over to a partner NGO or school, the team records the verified headcount reported by that partner.
- `TODO(DEFINITION)`: Clarify whether an individual assisted in two separate seasonal drives (e.g., winter blanket drive and school kit drive) counts as two beneficiary instances ("people-helps") or one unique beneficiary per year.

### Total Distributed (`distributed_kg` / `distributed_count`)

- **What it measures:** Volume of sorted, repaired, or upcycled items handed over to individuals, partner NGOs, schools, drives, and remote outreach.
- **Formula:** `impact_baseline.distributed_kg + SUM(distributions.weight_kg)` (and `SUM(distributions.item_count)` for counted items).
- **Breakdown by destination:** Grouped by `recipient_type` (`individual`, `partner_ngo`, `school`, `drive`, `remote_outreach`). Small groups (< 3 records) are never tied to personal details.

### Data Freshness (`last_updated_at`)

- **What it measures:** Most recent `occurred_on` date (and timestamp) across `collections` and `distributions` (falling back to `impact_baseline.as_of_date` when no live logs exist yet).
- **Rule:** Never uses page build time or current server clock.

## 3. Out-of-Scope Equivalents (`TODO(METHOD)`)

Per `SKILLS.md`, the platform does **not** display derived claims such as CO₂ emissions avoided, trees saved, or rupee value saved until Amar Swarup Foundation provides and approves a documented calculation methodology (`TODO(METHOD)`).
