"use client";

import { Download } from "lucide-react";
import { useTranslations } from "next-intl";

import type { CategoryImpactRow, MonthlyImpactRow } from "@/lib/impact/metrics";

type DownloadAggregateCsvButtonProps = {
  byMonth: MonthlyImpactRow[];
  byCategory: CategoryImpactRow[];
};

export function DownloadAggregateCsvButton({
  byMonth,
  byCategory,
}: DownloadAggregateCsvButtonProps) {
  const t = useTranslations("impactPage");

  function handleDownload() {
    const lines: string[] = [
      "Section,PeriodOrCategory,CollectedKg,DivertedKg,DistributedKg,CollectedCount,BeneficiariesReached",
    ];

    for (const row of byMonth) {
      lines.push(
        `Monthly,${row.monthKey},${row.collectedKg},${row.divertedKg},${row.distributedKg},${row.collectedCount},${row.beneficiariesReached}`,
      );
    }

    for (const row of byCategory) {
      lines.push(
        `Category,"${row.nameEn.replace(/"/g, '""')}",${row.collectedKg},${row.divertedKg},${row.distributedKg},${row.collectedCount},${row.beneficiariesReached}`,
      );
    }

    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `kabad-se-jugaad-impact-aggregate.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="motion-lift glass-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 text-sm font-bold text-ink"
    >
      <Download className="h-4 w-4 text-pink" aria-hidden="true" />
      <span>{t("downloadCsv")}</span>
    </button>
  );
}
