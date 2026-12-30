import { NextResponse } from "next/server";

import { getMonthlyReportSnapshot } from "@/lib/impact/reports";

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  if (safe.includes(",") || safe.includes('"') || safe.includes("\n")) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ month: string }> },
): Promise<NextResponse> {
  const { month } = await params;
  if (!/^\d{4}-\d{2}$/.test(month)) {
    return NextResponse.json({ error: "Use YYYY-MM format." }, { status: 400 });
  }

  const report = await getMonthlyReportSnapshot(month);
  if (!report) {
    return NextResponse.json({ error: "Monthly report data is unavailable." }, { status: 404 });
  }

  const lines: string[] = [
    "Kabad Se Jugaad · Amar Swarup Foundation Monthly Aggregate Impact Report",
    `Month,${escapeCsvCell(report.monthKey)},Status,${report.isFinalised ? "Finalised" : "Open Live Aggregate"},GeneratedAtUTC,${report.generatedAtIso}`,
    "",
    "SummaryMetric,Value",
    `CollectedKg,${report.summary.collectedKg}`,
    `DivertedKg,${report.summary.divertedKg}`,
    `CollectedCount,${report.summary.collectedCount}`,
    `FamiliesParticipating,${report.summary.familiesParticipating}`,
    `DistributedKg,${report.summary.distributedKg}`,
    `DistributedCount,${report.summary.distributedCount}`,
    `BeneficiariesReached,${report.summary.beneficiariesReached}`,
    "",
    "Section,CategoryOrDestination,CollectedKg,DivertedKg,DistributedKg,CollectedCountOrEntries,BeneficiariesReached",
  ];

  for (const row of report.byCategory) {
    lines.push(
      [
        "Category",
        escapeCsvCell(row.name_en),
        row.collected_kg,
        row.diverted_kg,
        row.distributed_kg,
        row.collected_count,
        row.beneficiaries_reached,
      ].join(","),
    );
  }

  for (const row of report.byDestination) {
    lines.push(
      [
        "Destination",
        escapeCsvCell(row.recipient_type),
        0,
        0,
        row.distributed_kg,
        row.distribution_entries,
        row.beneficiaries_reached,
      ].join(","),
    );
  }

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="kabad-se-jugaad-report-${month}.csv"`,
      "Cache-Control": report.isFinalised ? "public, max-age=3600" : "no-store",
    },
  });
}
