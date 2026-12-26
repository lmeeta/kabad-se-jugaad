import { BaselineFormClient } from "@/components/admin/BaselineFormClient";
import { requireStaffRole } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function AdminImpactSettingsPage() {
  await requireStaffRole(["admin"]);
  const supabase = await createServerSupabaseClient();

  let initial = {
    asOfDate: "2026-10-23",
    sourceNote:
      "Tech4Hope Proposal Oct 2026 approved baseline (350+ tonnes cumulative, 4,500+ families, ~5,000 beneficiaries)",
    collectedKg: 350000,
    divertedKg: 350000,
    distributedKg: 320000,
    familiesParticipating: 4500,
    beneficiariesReached: 5000,
  };

  let auditRows: Array<{ id: string; tableName: string; action: string; createdAt: string }> = [];

  if (supabase) {
    const [baseRes, auditRes] = await Promise.all([
      supabase
        .from("impact_baseline")
        .select("*")
        .eq("is_active", true)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle(),
      supabase
        .from("audit_log")
        .select("id, table_name, action, created_at")
        .order("created_at", { ascending: false })
        .limit(20),
    ]);

    if (baseRes.data) {
      initial = {
        asOfDate: baseRes.data.as_of_date,
        sourceNote: baseRes.data.source_note,
        collectedKg: baseRes.data.collected_kg,
        divertedKg: baseRes.data.diverted_kg,
        distributedKg: baseRes.data.distributed_kg,
        familiesParticipating: baseRes.data.families_participating,
        beneficiariesReached: baseRes.data.beneficiaries_reached,
      };
    }

    auditRows = (auditRes.data ?? []).map((a) => ({
      id: a.id,
      tableName: a.table_name,
      action: a.action,
      createdAt: a.created_at,
    }));
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-ink">Impact Settings</h1>
        <p className="text-sm text-muted">
          Manage the explicit opening cumulative baseline and review recent audit log changes.
        </p>
      </div>

      <BaselineFormClient initial={initial} />

      <section className="rounded-2xl border border-line bg-card p-6 shadow-card">
        <h2 className="font-display text-xl font-bold text-ink">Recent Audit Log</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-muted">
                <th className="py-2 pr-3 font-semibold">Timestamp (UTC)</th>
                <th className="py-2 pr-3 font-semibold">Table</th>
                <th className="py-2 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {auditRows.map((row) => (
                <tr key={row.id} className="border-b border-line/60">
                  <td className="py-2 pr-3 font-mono text-xs">{row.createdAt}</td>
                  <td className="py-2 pr-3 font-semibold">{row.tableName}</td>
                  <td className="py-2 uppercase">{row.action}</td>
                </tr>
              ))}
              {auditRows.length === 0 ? (
                <tr>
                  <td colSpan={3} className="py-5 text-center text-muted">
                    No edits or deletions recorded yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
