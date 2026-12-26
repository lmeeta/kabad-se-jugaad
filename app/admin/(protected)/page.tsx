import { ClipboardPlus, PackageCheck, Truck, Upload } from "lucide-react";
import Link from "next/link";

import { formatIndianNumber, formatIstDate, getPublicImpactSnapshot } from "@/lib/impact/metrics";
import { requireStaffRole } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function AdminOverviewPage() {
  const staff = await requireStaffRole(["team", "admin"]);
  const supabase = await createServerSupabaseClient();
  const snapshot = await getPublicImpactSnapshot();

  let openPickupsCount = 0;
  if (supabase) {
    const { count } = await supabase
      .from("pickup_requests")
      .select("id", { count: "exact", head: true })
      .in("status", ["new", "assigned"]);
    openPickupsCount = count ?? 0;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-ink">
            Team Operations Overview
          </h1>
          <p className="text-sm text-muted">
            Last dashboard data date:{" "}
            <strong className="text-ink">
              {formatIstDate(
                snapshot.freshness?.lastUpdatedOn ?? snapshot.approvedBaseline.asOfDate,
              )}
            </strong>
          </p>
        </div>
        {staff.role === "admin" ? (
          <Link
            href="/api/cron/backup"
            prefetch={false}
            className="inline-flex min-h-[42px] items-center rounded-xl border border-line bg-card px-4 text-sm font-bold text-ink hover:bg-bg"
          >
            Download JSON Backup
          </Link>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-line bg-card p-5 shadow-card">
          <p className="text-xs font-bold uppercase text-muted">Open Pickup Requests</p>
          <p className="mt-2 font-display text-3xl font-extrabold text-pink">
            {formatIndianNumber(openPickupsCount)}
          </p>
          <Link
            href="/admin/pickups"
            className="mt-2 inline-block text-sm font-bold text-ink underline"
          >
            Manage pickups →
          </Link>
        </div>

        <div className="rounded-2xl border border-line bg-card p-5 shadow-card">
          <p className="text-xs font-bold uppercase text-muted">Logged Collections</p>
          <p className="mt-2 font-display text-3xl font-extrabold text-ink">
            {formatIndianNumber(snapshot.freshness?.collectionRows ?? 0)}
          </p>
          <Link
            href="/admin/collections"
            className="mt-2 inline-block text-sm font-bold text-ink underline"
          >
            Log collection →
          </Link>
        </div>

        <div className="rounded-2xl border border-line bg-card p-5 shadow-card">
          <p className="text-xs font-bold uppercase text-muted">Logged Distributions</p>
          <p className="mt-2 font-display text-3xl font-extrabold text-ink">
            {formatIndianNumber(snapshot.freshness?.distributionRows ?? 0)}
          </p>
          <Link
            href="/admin/distributions"
            className="mt-2 inline-block text-sm font-bold text-ink underline"
          >
            Log distribution →
          </Link>
        </div>

        <div className="rounded-2xl border border-line bg-card p-5 shadow-card">
          <p className="text-xs font-bold uppercase text-muted">Total Beneficiaries</p>
          <p className="mt-2 font-display text-3xl font-extrabold text-ink">
            {formatIndianNumber(snapshot.totals?.totalBeneficiaries ?? 5000)}
          </p>
          <p className="mt-2 text-xs text-muted">Target: 7,500 in Year 1</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Link
          href="/admin/collections"
          className="flex items-center gap-3 rounded-2xl border-2 border-ink bg-gold p-5 text-ink shadow-truck"
        >
          <ClipboardPlus className="h-7 w-7 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-display text-lg font-bold">Log a Collection</p>
            <p className="text-xs font-semibold">Fast mobile form · feeds dashboard</p>
          </div>
        </Link>

        <Link
          href="/admin/distributions"
          className="flex items-center gap-3 rounded-2xl border border-line bg-card p-5 text-ink shadow-card hover:bg-bg/40"
        >
          <PackageCheck className="h-7 w-7 shrink-0 text-pink" aria-hidden="true" />
          <div>
            <p className="font-display text-lg font-bold">Log a Distribution</p>
            <p className="text-xs text-muted">Record handovers and beneficiaries</p>
          </div>
        </Link>

        <Link
          href={staff.role === "admin" ? "/admin/import" : "/admin/pickups"}
          className="flex items-center gap-3 rounded-2xl border border-line bg-card p-5 text-ink shadow-card hover:bg-bg/40"
        >
          {staff.role === "admin" ? (
            <Upload className="h-7 w-7 shrink-0 text-ink" aria-hidden="true" />
          ) : (
            <Truck className="h-7 w-7 shrink-0 text-ink" aria-hidden="true" />
          )}
          <div>
            <p className="font-display text-lg font-bold">
              {staff.role === "admin" ? "Import Register CSV" : "View Pickup Queue"}
            </p>
            <p className="text-xs text-muted">
              {staff.role === "admin"
                ? "Upload Excel CSVs with preview & rollback"
                : "Assign and close family requests"}
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
