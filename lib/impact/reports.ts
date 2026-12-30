import { createPublicSupabaseClient } from "@/lib/supabase/public";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export type MonthlyReportSummary = {
  monthKey: string;
  collectedKg: number;
  divertedKg: number;
  collectedCount: number;
  familiesParticipating: number;
  distributedKg: number;
  distributedCount: number;
  beneficiariesReached: number;
};

export type MonthlyReportCategoryRow = {
  slug: string;
  name_en: string;
  name_hi: string;
  name_mr: string;
  collected_kg: number;
  diverted_kg: number;
  collected_count: number;
  distributed_kg: number;
  beneficiaries_reached: number;
};

export type MonthlyReportDestinationRow = {
  recipient_type: string;
  distribution_entries: number;
  distributed_kg: number;
  distributed_count: number;
  beneficiaries_reached: number;
};

export type MonthlyReportSnapshot = {
  monthKey: string;
  isFinalised: boolean;
  finalisedAt: string | null;
  generatedAtIso: string;
  summary: MonthlyReportSummary;
  byCategory: MonthlyReportCategoryRow[];
  byDestination: MonthlyReportDestinationRow[];
};

export type MonthlyReportIndexRow = {
  monthKey: string;
  isFinalised: boolean;
  finalisedAt: string | null;
  collectedKg: number;
  distributedKg: number;
  beneficiariesReached: number;
};

export type PeriodicDistributionWindow = {
  days: 7 | 14;
  entriesCount: number;
  totalDistributedKg: number;
  totalDistributedCount: number;
  totalBeneficiaries: number;
  byRecipientType: { recipientType: string; beneficiaries: number; kg: number }[];
};

function normalizeSnapshotPayload(
  monthKey: string,
  raw: unknown,
  meta: { isFinalised: boolean; finalisedAt: string | null },
): MonthlyReportSnapshot {
  const data = (raw && typeof raw === "object" ? raw : {}) as {
    summary?: Partial<MonthlyReportSummary>;
    byCategory?: MonthlyReportCategoryRow[];
    byDestination?: MonthlyReportDestinationRow[];
  };

  return {
    monthKey,
    isFinalised: meta.isFinalised,
    finalisedAt: meta.finalisedAt,
    generatedAtIso: new Date().toISOString(),
    summary: {
      monthKey,
      collectedKg: Number(data.summary?.collectedKg ?? 0),
      divertedKg: Number(data.summary?.divertedKg ?? 0),
      collectedCount: Number(data.summary?.collectedCount ?? 0),
      familiesParticipating: Number(data.summary?.familiesParticipating ?? 0),
      distributedKg: Number(data.summary?.distributedKg ?? 0),
      distributedCount: Number(data.summary?.distributedCount ?? 0),
      beneficiariesReached: Number(data.summary?.beneficiariesReached ?? 0),
    },
    byCategory: Array.isArray(data.byCategory) ? data.byCategory : [],
    byDestination: Array.isArray(data.byDestination) ? data.byDestination : [],
  };
}

/** Lists all months appearing in aggregates or finalised monthly reports (zero personal data). */
export async function getPublicMonthlyReportIndex(): Promise<MonthlyReportIndexRow[]> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return [];
  }

  const [monthsRes, finalisedRes] = await Promise.all([
    supabase.from("v_impact_by_month").select("*").order("month_key", { ascending: false }),
    supabase
      .from("report_months")
      .select("month_key, is_finalised, finalised_at, snapshot_json")
      .eq("is_finalised", true),
  ]);

  const finalisedMap = new Map((finalisedRes.data ?? []).map((row) => [row.month_key, row]));

  const monthMap = new Map<string, MonthlyReportIndexRow>();
  for (const row of monthsRes.data ?? []) {
    if (!row.month_key) continue;
    const fin = finalisedMap.get(row.month_key);
    if (fin) {
      const snap = normalizeSnapshotPayload(row.month_key, fin.snapshot_json, {
        isFinalised: true,
        finalisedAt: fin.finalised_at,
      });
      monthMap.set(row.month_key, {
        monthKey: row.month_key,
        isFinalised: true,
        finalisedAt: fin.finalised_at,
        collectedKg: snap.summary.collectedKg,
        distributedKg: snap.summary.distributedKg,
        beneficiariesReached: snap.summary.beneficiariesReached,
      });
    } else {
      monthMap.set(row.month_key, {
        monthKey: row.month_key,
        isFinalised: false,
        finalisedAt: null,
        collectedKg: Number(row.collected_kg ?? 0),
        distributedKg: Number(row.distributed_kg ?? 0),
        beneficiariesReached: Number(row.beneficiaries_reached ?? 0),
      });
    }
  }

  for (const fin of finalisedRes.data ?? []) {
    if (!monthMap.has(fin.month_key)) {
      const snap = normalizeSnapshotPayload(fin.month_key, fin.snapshot_json, {
        isFinalised: true,
        finalisedAt: fin.finalised_at,
      });
      monthMap.set(fin.month_key, {
        monthKey: fin.month_key,
        isFinalised: true,
        finalisedAt: fin.finalised_at,
        collectedKg: snap.summary.collectedKg,
        distributedKg: snap.summary.distributedKg,
        beneficiariesReached: snap.summary.beneficiariesReached,
      });
    }
  }

  return Array.from(monthMap.values()).sort((a, b) => b.monthKey.localeCompare(a.monthKey));
}

/** Fetches the frozen snapshot for finalised months or fresh RPC aggregates for open months. */
export async function getMonthlyReportSnapshot(
  monthKey: string,
): Promise<MonthlyReportSnapshot | null> {
  if (!/^\d{4}-\d{2}$/.test(monthKey)) {
    return null;
  }

  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return null;
  }

  const { data: finalisedRow } = await supabase
    .from("report_months")
    .select("month_key, is_finalised, finalised_at, snapshot_json")
    .eq("month_key", monthKey)
    .eq("is_finalised", true)
    .maybeSingle();

  if (finalisedRow) {
    return normalizeSnapshotPayload(monthKey, finalisedRow.snapshot_json, {
      isFinalised: true,
      finalisedAt: finalisedRow.finalised_at,
    });
  }

  const { data: liveRpc, error } = await supabase.rpc("get_monthly_aggregate_report", {
    p_month_key: monthKey,
  });

  if (error || !liveRpc) {
    return null;
  }

  return normalizeSnapshotPayload(monthKey, liveRpc, {
    isFinalised: false,
    finalisedAt: null,
  });
}

/** Computes aggregate 7-day and 14-day distribution summaries for staff operations (`/admin/reports`). */
export async function getAdminPeriodicSummaries(): Promise<PeriodicDistributionWindow[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return [];
  }

  const cutoff14 = new Date(Date.now() - 13 * 86_400_000).toISOString().slice(0, 10);
  const { data, error } = await supabase
    .from("distributions")
    .select("occurred_on, recipient_type, weight_kg, item_count, beneficiaries_count")
    .gte("occurred_on", cutoff14);

  if (error || !data) {
    return [];
  }

  const windows: Array<7 | 14> = [7, 14];
  return windows.map((days) => {
    const startDate = new Date(Date.now() - (days - 1) * 86_400_000).toISOString().slice(0, 10);
    const matching = data.filter((r) => r.occurred_on >= startDate);
    const byType = new Map<string, { recipientType: string; beneficiaries: number; kg: number }>();

    let totalDistributedKg = 0;
    let totalDistributedCount = 0;
    let totalBeneficiaries = 0;

    for (const row of matching) {
      const kg = Number(row.weight_kg ?? 0);
      const count = Number(row.item_count ?? 0);
      const ppl = Number(row.beneficiaries_count ?? 0);
      totalDistributedKg += kg;
      totalDistributedCount += count;
      totalBeneficiaries += ppl;

      const cur = byType.get(row.recipient_type) ?? {
        recipientType: row.recipient_type,
        beneficiaries: 0,
        kg: 0,
      };
      cur.beneficiaries += ppl;
      cur.kg += kg;
      byType.set(row.recipient_type, cur);
    }

    return {
      days,
      entriesCount: matching.length,
      totalDistributedKg,
      totalDistributedCount,
      totalBeneficiaries,
      byRecipientType: Array.from(byType.values()).sort(
        (a, b) => b.beneficiaries - a.beneficiaries,
      ),
    };
  });
}
