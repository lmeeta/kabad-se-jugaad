import { ReportsManagerClient } from "@/components/admin/ReportsManagerClient";
import { getAdminPeriodicSummaries, getPublicMonthlyReportIndex } from "@/lib/impact/reports";
import { requireStaffRole } from "@/lib/supabase/auth";

export default async function AdminReportsPage() {
  const staff = await requireStaffRole(["team", "admin"]);
  const [months, periodicWindows] = await Promise.all([
    getPublicMonthlyReportIndex(),
    getAdminPeriodicSummaries(),
  ]);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-ink">
          Reports &amp; Month Finalisation
        </h1>
        <p className="text-sm text-muted">
          Review weekly &amp; biweekly distribution summaries and lock monthly aggregate reports.
        </p>
      </div>

      <ReportsManagerClient
        initialMonths={months}
        periodicWindows={periodicWindows}
        role={staff.role}
      />
    </div>
  );
}
