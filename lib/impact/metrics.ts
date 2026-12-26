import { createPublicSupabaseClient, hasSupabaseConfig } from "@/lib/supabase/public";

export type ImpactTotals = {
  totalCollectedKg: number;
  totalDivertedKg: number;
  totalDistributedKg: number;
  totalFamilies: number;
  totalBeneficiaries: number;
  loggedCollectedKg: number;
  loggedDivertedKg: number;
  loggedDistributedKg: number;
  loggedCollectedItemsCount: number;
  loggedDistributedItemsCount: number;
  baselineCollectedKg: number;
  baselineFamilies: number;
  baselineBeneficiaries: number;
};

export type CategoryImpactRow = {
  slug: string;
  nameEn: string;
  nameHi: string;
  nameMr: string;
  defaultUnit: string;
  collectedKg: number;
  divertedKg: number;
  collectedCount: number;
  distributedKg: number;
  distributedCount: number;
  beneficiariesReached: number;
};

export type MonthlyImpactRow = {
  monthKey: string;
  collectedKg: number;
  divertedKg: number;
  collectedCount: number;
  familiesParticipating: number;
  distributedKg: number;
  distributedCount: number;
  beneficiariesReached: number;
};

export type DestinationImpactRow = {
  recipientType: string;
  distributionEntries: number;
  distributedKg: number;
  distributedCount: number;
  beneficiariesReached: number;
};

export type ImpactFreshness = {
  lastUpdatedOn: string | null;
  latestCollectionDate: string | null;
  latestDistributionDate: string | null;
  baselineDate: string | null;
  baselineSource: string | null;
  collectionRows: number;
  distributionRows: number;
};

export type ApprovedProposalBaseline = {
  asOfDate: string;
  sourceLabel: string;
  collectedTonnesLabel: string;
  annualTonnesLabel: string;
  familiesLabel: string;
  beneficiariesLabel: string;
  yearOneTargetBeneficiaries: number;
};

/** Approved baseline figures from the Tech4Hope Proposal (Oct 2026); never invented. */
export const APPROVED_PROPOSAL_BASELINE: ApprovedProposalBaseline = {
  asOfDate: "2026-10-23",
  sourceLabel: "Tech4Hope Proposal (Oct 2026)",
  collectedTonnesLabel: "350+",
  annualTonnesLabel: "60+",
  familiesLabel: "4,500+",
  beneficiariesLabel: "5,000",
  yearOneTargetBeneficiaries: 7500,
};

export type PublicImpactSnapshot = {
  isConfigured: boolean;
  hasLiveData: boolean;
  totals: ImpactTotals | null;
  byCategory: CategoryImpactRow[];
  byMonth: MonthlyImpactRow[];
  byDestination: DestinationImpactRow[];
  freshness: ImpactFreshness | null;
  approvedBaseline: ApprovedProposalBaseline;
};

export type FilteredImpactResult = {
  summary: {
    collectedKg: number;
    divertedKg: number;
    collectedCount: number;
    familiesParticipating: number;
    distributedKg: number;
    distributedCount: number;
    beneficiariesReached: number;
  };
  byMonth: MonthlyImpactRow[];
  byCategory: CategoryImpactRow[];
  byDestination: DestinationImpactRow[];
};

const KG_PER_TONNE = 1000;

/** Formats a number using Indian digit grouping (e.g. 1,00,000). */
export function formatIndianNumber(value: number, fractionDigits = 0): string {
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value);
}

/** Formats kilograms as tonnes with 1 decimal place using Indian digit grouping. */
export function formatTonnesFromKg(kg: number): string {
  const tonnes = kg / KG_PER_TONNE;
  return formatIndianNumber(tonnes, 1);
}

/** Formats an ISO date string (YYYY-MM-DD or timestamp) in Asia/Kolkata locale. */
export function formatIstDate(isoDate: string | null | undefined, _locale = "en"): string {
  if (!isoDate) {
    return "—";
  }
  const parsed = new Date(isoDate.length === 10 ? `${isoDate}T00:00:00+05:30` : isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(parsed);
}

/** Formats a YYYY-MM month key as a human-readable month label in IST. */
export function formatMonthKey(monthKey: string, _locale = "en"): string {
  const parsed = new Date(`${monthKey}-01T00:00:00+05:30`);
  if (Number.isNaN(parsed.getTime())) {
    return monthKey;
  }
  return new Intl.DateTimeFormat("en-IN", {
    month: "short",
    year: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(parsed);
}

/** Resolves a translatable category name with English fallback. */
export function getLocalizedCategoryName(
  row: { nameEn: string; nameHi?: string; nameMr?: string },
  locale: string,
): string {
  if (locale === "hi" && row.nameHi && row.nameHi.trim().length > 0) {
    return row.nameHi;
  }
  if (locale === "mr" && row.nameMr && row.nameMr.trim().length > 0) {
    return row.nameMr;
  }
  return row.nameEn;
}

/** Fetches aggregate-only public dashboard metrics from Supabase views. */
export async function getPublicImpactSnapshot(): Promise<PublicImpactSnapshot> {
  if (!hasSupabaseConfig()) {
    return {
      isConfigured: false,
      hasLiveData: false,
      totals: null,
      byCategory: [],
      byMonth: [],
      byDestination: [],
      freshness: null,
      approvedBaseline: APPROVED_PROPOSAL_BASELINE,
    };
  }

  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return {
      isConfigured: false,
      hasLiveData: false,
      totals: null,
      byCategory: [],
      byMonth: [],
      byDestination: [],
      freshness: null,
      approvedBaseline: APPROVED_PROPOSAL_BASELINE,
    };
  }

  const [totalsRes, catRes, monthRes, destRes, freshRes] = await Promise.all([
    supabase.from("v_impact_totals").select("*").maybeSingle(),
    supabase.from("v_impact_by_category").select("*"),
    supabase.from("v_impact_by_month").select("*"),
    supabase.from("v_impact_by_destination").select("*"),
    supabase.from("v_impact_freshness").select("*").maybeSingle(),
  ]);

  if (totalsRes.error || freshRes.error) {
    console.error("[impact-snapshot]", totalsRes.error ?? freshRes.error);
  }

  const rawTotals = totalsRes.data;
  const rawFresh = freshRes.data;

  const totals: ImpactTotals | null = rawTotals
    ? {
        totalCollectedKg: Number(rawTotals.total_collected_kg ?? 0),
        totalDivertedKg: Number(rawTotals.total_diverted_kg ?? 0),
        totalDistributedKg: Number(rawTotals.total_distributed_kg ?? 0),
        totalFamilies: Number(rawTotals.total_families ?? 0),
        totalBeneficiaries: Number(rawTotals.total_beneficiaries ?? 0),
        loggedCollectedKg: Number(rawTotals.logged_collected_kg ?? 0),
        loggedDivertedKg: Number(rawTotals.logged_diverted_kg ?? 0),
        loggedDistributedKg: Number(rawTotals.logged_distributed_kg ?? 0),
        loggedCollectedItemsCount: Number(rawTotals.logged_collected_items_count ?? 0),
        loggedDistributedItemsCount: Number(rawTotals.logged_distributed_items_count ?? 0),
        baselineCollectedKg: Number(rawTotals.baseline_collected_kg ?? 0),
        baselineFamilies: Number(rawTotals.baseline_families ?? 0),
        baselineBeneficiaries: Number(rawTotals.baseline_beneficiaries ?? 0),
      }
    : null;

  const freshness: ImpactFreshness | null = rawFresh
    ? {
        lastUpdatedOn: rawFresh.last_updated_on,
        latestCollectionDate: rawFresh.latest_collection_date,
        latestDistributionDate: rawFresh.latest_distribution_date,
        baselineDate: rawFresh.baseline_date,
        baselineSource: rawFresh.baseline_source,
        collectionRows: Number(rawFresh.collection_rows ?? 0),
        distributionRows: Number(rawFresh.distribution_rows ?? 0),
      }
    : null;

  const byCategory: CategoryImpactRow[] = (catRes.data ?? []).map((row) => ({
    slug: row.slug ?? "",
    nameEn: row.name_en ?? "",
    nameHi: row.name_hi ?? "",
    nameMr: row.name_mr ?? "",
    defaultUnit: row.default_unit ?? "kg",
    collectedKg: Number(row.collected_kg ?? 0),
    divertedKg: Number(row.diverted_kg ?? 0),
    collectedCount: Number(row.collected_count ?? 0),
    distributedKg: Number(row.distributed_kg ?? 0),
    distributedCount: Number(row.distributed_count ?? 0),
    beneficiariesReached: Number(row.beneficiaries_reached ?? 0),
  }));

  const byMonth: MonthlyImpactRow[] = (monthRes.data ?? []).map((row) => ({
    monthKey: row.month_key ?? "",
    collectedKg: Number(row.collected_kg ?? 0),
    divertedKg: Number(row.diverted_kg ?? 0),
    collectedCount: Number(row.collected_count ?? 0),
    familiesParticipating: Number(row.families_participating ?? 0),
    distributedKg: Number(row.distributed_kg ?? 0),
    distributedCount: Number(row.distributed_count ?? 0),
    beneficiariesReached: Number(row.beneficiaries_reached ?? 0),
  }));

  const byDestination: DestinationImpactRow[] = (destRes.data ?? []).map((row) => ({
    recipientType: row.recipient_type ?? "",
    distributionEntries: Number(row.distribution_entries ?? 0),
    distributedKg: Number(row.distributed_kg ?? 0),
    distributedCount: Number(row.distributed_count ?? 0),
    beneficiariesReached: Number(row.beneficiaries_reached ?? 0),
  }));

  const hasLiveData = Boolean(
    totals &&
    (totals.totalCollectedKg > 0 ||
      totals.totalFamilies > 0 ||
      totals.totalBeneficiaries > 0 ||
      byMonth.length > 0),
  );

  return {
    isConfigured: true,
    hasLiveData,
    totals,
    byCategory,
    byMonth,
    byDestination,
    freshness,
    approvedBaseline: APPROVED_PROPOSAL_BASELINE,
  };
}

type RawFilteredPayload = {
  summary?: {
    collected_kg?: number;
    diverted_kg?: number;
    collected_count?: number;
    families_participating?: number;
    distributed_kg?: number;
    distributed_count?: number;
    beneficiaries_reached?: number;
  };
  by_month?: Array<{
    month_key?: string;
    collected_kg?: number;
    diverted_kg?: number;
    collected_count?: number;
    distributed_kg?: number;
    distributed_count?: number;
    beneficiaries_reached?: number;
  }>;
  by_category?: Array<{
    slug?: string;
    name_en?: string;
    name_hi?: string;
    name_mr?: string;
    collected_kg?: number;
    diverted_kg?: number;
    collected_count?: number;
    distributed_kg?: number;
    beneficiaries_reached?: number;
  }>;
  by_destination?: Array<{
    recipient_type?: string;
    distribution_entries?: number;
    distributed_kg?: number;
    distributed_count?: number;
    beneficiaries_reached?: number;
  }>;
};

/** Queries the aggregate-only get_filtered_impact RPC for /impact filters. */
export async function getFilteredImpact(params: {
  startDate?: string;
  endDate?: string;
  category?: string;
}): Promise<FilteredImpactResult | null> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase.rpc("get_filtered_impact", {
    p_start_date: params.startDate || null,
    p_end_date: params.endDate || null,
    p_category: params.category || null,
  });

  if (error || !data || typeof data !== "object") {
    console.error("[filtered-impact]", error);
    return null;
  }

  const payload = data as RawFilteredPayload;
  return {
    summary: {
      collectedKg: Number(payload.summary?.collected_kg ?? 0),
      divertedKg: Number(payload.summary?.diverted_kg ?? 0),
      collectedCount: Number(payload.summary?.collected_count ?? 0),
      familiesParticipating: Number(payload.summary?.families_participating ?? 0),
      distributedKg: Number(payload.summary?.distributed_kg ?? 0),
      distributedCount: Number(payload.summary?.distributed_count ?? 0),
      beneficiariesReached: Number(payload.summary?.beneficiaries_reached ?? 0),
    },
    byMonth: (payload.by_month ?? []).map((m) => ({
      monthKey: m.month_key ?? "",
      collectedKg: Number(m.collected_kg ?? 0),
      divertedKg: Number(m.diverted_kg ?? 0),
      collectedCount: Number(m.collected_count ?? 0),
      familiesParticipating: 0,
      distributedKg: Number(m.distributed_kg ?? 0),
      distributedCount: Number(m.distributed_count ?? 0),
      beneficiariesReached: Number(m.beneficiaries_reached ?? 0),
    })),
    byCategory: (payload.by_category ?? []).map((c) => ({
      slug: c.slug ?? "",
      nameEn: c.name_en ?? "",
      nameHi: c.name_hi ?? "",
      nameMr: c.name_mr ?? "",
      defaultUnit: "kg",
      collectedKg: Number(c.collected_kg ?? 0),
      divertedKg: Number(c.diverted_kg ?? 0),
      collectedCount: Number(c.collected_count ?? 0),
      distributedKg: Number(c.distributed_kg ?? 0),
      distributedCount: 0,
      beneficiariesReached: Number(c.beneficiaries_reached ?? 0),
    })),
    byDestination: (payload.by_destination ?? []).map((d) => ({
      recipientType: d.recipient_type ?? "",
      distributionEntries: Number(d.distribution_entries ?? 0),
      distributedKg: Number(d.distributed_kg ?? 0),
      distributedCount: Number(d.distributed_count ?? 0),
      beneficiariesReached: Number(d.beneficiaries_reached ?? 0),
    })),
  };
}
