# Backup & Restore Guide (`BACKUP-RESTORE.md`)

## Automated JSON Backup Endpoint

- Route: `GET /api/cron/backup`
- Authentication: `Authorization: Bearer <CRON_SECRET>` header (or signed-in `admin` session).
- Exports `item_categories`, `impact_baseline`, `collections`, `distributions`, `pickup_requests`, `contact_messages`, `import_batches`, and `audit_log` as a single timestamped JSON archive.

## Scheduled Backups (Vercel Cron or GitHub Action)

Configure a daily cron job (e.g., 02:00 IST) that calls `/api/cron/backup` with the `CRON_SECRET` bearer token and saves the JSON output to private cloud storage or an encrypted backup bucket.

## Manual Export (Supabase Dashboard)

In addition, Supabase free-tier projects can export CSVs from Table Editor or run `pg_dump` via the Supabase CLI:

```bash
supabase db dump -f backup.sql
```

## Restore Procedure & Drill

1. Provision a fresh Supabase project and apply migrations (`202612150001_phase1_core.sql`, `202612150002_impact_views.sql`).
2. Restore `item_categories` and `impact_baseline` first, followed by `pickup_requests`, `collections`, `distributions`, and `audit_log`.
3. Verify `v_impact_totals` and `v_impact_freshness` match the pre-backup totals.
4. Record the date and result of each restore drill below.

| Drill Date      | Verified By | Result                                             |
| --------------- | ----------- | -------------------------------------------------- |
| `TODO(CONTENT)` | —           | Run initial restore drill before production launch |
