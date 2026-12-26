import { useTranslations } from "next-intl";

import { type DestinationImpactRow, formatIndianNumber } from "@/lib/impact/metrics";

type DestinationBreakdownProps = {
  rows: DestinationImpactRow[];
};

const VALID_DESTINATIONS = new Set([
  "individual",
  "partner_ngo",
  "school",
  "drive",
  "remote_outreach",
]);

export function DestinationBreakdown({ rows }: DestinationBreakdownProps) {
  const t = useTranslations("dashboard.breakdown");
  const destT = useTranslations("dashboard.destinations");

  return (
    <section className="glass-card rounded-2xl border p-5">
      <h2 className="font-display text-xl font-bold text-ink">{t("destinationTitle")}</h2>
      <p className="mt-1 text-sm text-muted">{t("destinationSubtitle")}</p>

      {rows.length === 0 ? (
        <p className="mt-5 rounded-xl border border-dashed border-line bg-bg/60 p-4 text-sm text-muted">
          {t("emptyLive")}
        </p>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-muted">
                <th className="py-2 pr-3 font-semibold">{t("tableHeaders.destination")}</th>
                <th className="py-2 pr-3 font-semibold">{t("tableHeaders.distributedKg")}</th>
                <th className="py-2 pr-3 font-semibold">{t("tableHeaders.itemsCount")}</th>
                <th className="py-2 font-semibold">{t("tableHeaders.beneficiaries")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const label = VALID_DESTINATIONS.has(row.recipientType)
                  ? destT(row.recipientType as "individual")
                  : row.recipientType;
                return (
                  <tr key={row.recipientType} className="border-b border-line/60">
                    <td className="py-2.5 pr-3 font-semibold text-ink">{label}</td>
                    <td className="py-2.5 pr-3">{formatIndianNumber(row.distributedKg)}</td>
                    <td className="py-2.5 pr-3">
                      {row.distributedCount > 0 ? formatIndianNumber(row.distributedCount) : "—"}
                    </td>
                    <td className="py-2.5 font-semibold text-pink">
                      {formatIndianNumber(row.beneficiariesReached)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
