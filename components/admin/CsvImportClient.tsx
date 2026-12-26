"use client";

import { RotateCcw, Upload } from "lucide-react";
import { type ChangeEvent, useState } from "react";

import { parseCsvText } from "@/lib/impact/csv";
import { type CollectionInput, collectionInputSchema } from "@/lib/validators/collection";
import { type DistributionInput, distributionInputSchema } from "@/lib/validators/distribution";

export type ImportBatchItem = {
  id: string;
  targetTable: string;
  filename: string;
  rowCount: number;
  status: string;
  createdAt: string;
};

type CsvImportClientProps = {
  initialBatches: ImportBatchItem[];
  validCategorySlugs: string[];
};

const COLLECTION_FIELDS = [
  { key: "occurredOn", label: "Date (YYYY-MM-DD) *" },
  { key: "area", label: "Area *" },
  { key: "categorySlug", label: "Category Slug *" },
  { key: "unit", label: "Unit (kg or count) *" },
  { key: "weightKg", label: "Weight (kg)" },
  { key: "itemCount", label: "Item Count" },
  { key: "divertedKg", label: "Diverted (kg)" },
  { key: "donorFamilyCount", label: "Families Count" },
  { key: "notes", label: "Notes" },
] as const;

const DISTRIBUTION_FIELDS = [
  { key: "occurredOn", label: "Date (YYYY-MM-DD) *" },
  { key: "recipientType", label: "Recipient Type *" },
  { key: "area", label: "Area *" },
  { key: "categorySlug", label: "Category Slug *" },
  { key: "unit", label: "Unit (kg or count) *" },
  { key: "weightKg", label: "Weight (kg)" },
  { key: "itemCount", label: "Item Count" },
  { key: "beneficiariesCount", label: "Beneficiaries Count *" },
  { key: "eventLabel", label: "Event Label" },
  { key: "notes", label: "Notes" },
] as const;

type PreviewRow = {
  rowNumber: number;
  valid: boolean;
  error?: string;
  data?: CollectionInput | DistributionInput;
};

export function CsvImportClient({ initialBatches, validCategorySlugs }: CsvImportClientProps) {
  const [targetTable, setTargetTable] = useState<"collections" | "distributions">("collections");
  const [filename, setFilename] = useState("");
  const [headers, setHeaders] = useState<string[]>([]);
  const [rawRows, setRawRows] = useState<string[][]>([]);
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [preview, setPreview] = useState<PreviewRow[] | null>(null);
  const [batches, setBatches] = useState<ImportBatchItem[]>(initialBatches);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fields = targetTable === "collections" ? COLLECTION_FIELDS : DISTRIBUTION_FIELDS;

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    setFilename(file.name);
    const text = await file.text();
    const parsed = parseCsvText(text);
    setHeaders(parsed.headers);
    setRawRows(parsed.rows);
    setPreview(null);
    setMessage(null);
    setError(null);

    const autoMap: Record<string, string> = {};
    for (const field of fields) {
      const match = parsed.headers.find(
        (h) => h.toLowerCase().replace(/[^a-z]/g, "") === field.key.toLowerCase(),
      );
      if (match) {
        autoMap[field.key] = match;
      }
    }
    setMapping(autoMap);
  }

  function cellValue(row: string[], fieldKey: string): string {
    const header = mapping[fieldKey];
    if (!header) {
      return "";
    }
    const idx = headers.indexOf(header);
    return idx >= 0 ? (row[idx] ?? "").trim() : "";
  }

  function runPreview() {
    setError(null);
    const results: PreviewRow[] = rawRows.map((row, idx) => {
      const unitRaw = cellValue(row, "unit").toLowerCase();
      const unit = unitRaw === "count" ? "count" : "kg";
      const categorySlug = cellValue(row, "categorySlug");

      if (!validCategorySlugs.includes(categorySlug)) {
        return {
          rowNumber: idx + 2,
          valid: false,
          error: `Unknown category_slug "${categorySlug}". Allowed: ${validCategorySlugs.join(", ")}`,
        };
      }

      if (targetTable === "collections") {
        const w = cellValue(row, "weightKg");
        const c = cellValue(row, "itemCount");
        const div = cellValue(row, "divertedKg");
        const fam = cellValue(row, "donorFamilyCount");

        const candidate = {
          occurredOn: cellValue(row, "occurredOn"),
          area: cellValue(row, "area"),
          categorySlug,
          unit,
          weightKg: unit === "kg" && w ? Number(w) : null,
          itemCount: unit === "count" && c ? Number(c) : null,
          divertedKg: div ? Number(div) : unit === "kg" && w ? Number(w) : 0,
          donorFamilyCount: fam ? Number(fam) : 1,
          notes: cellValue(row, "notes"),
        };

        const parsed = collectionInputSchema.safeParse(candidate);
        if (!parsed.success) {
          return {
            rowNumber: idx + 2,
            valid: false,
            error: parsed.error.issues.map((i) => i.message).join("; "),
          };
        }
        return { rowNumber: idx + 2, valid: true, data: parsed.data };
      }

      const w = cellValue(row, "weightKg");
      const c = cellValue(row, "itemCount");
      const ben = cellValue(row, "beneficiariesCount");
      const candidate = {
        occurredOn: cellValue(row, "occurredOn"),
        recipientType: cellValue(row, "recipientType"),
        area: cellValue(row, "area"),
        categorySlug,
        unit,
        weightKg: unit === "kg" && w ? Number(w) : null,
        itemCount: unit === "count" && c ? Number(c) : null,
        beneficiariesCount: ben ? Number(ben) : 0,
        eventLabel: cellValue(row, "eventLabel"),
        notes: cellValue(row, "notes"),
      };
      const parsed = distributionInputSchema.safeParse(candidate);
      if (!parsed.success) {
        return {
          rowNumber: idx + 2,
          valid: false,
          error: parsed.error.issues.map((i) => i.message).join("; "),
        };
      }
      return { rowNumber: idx + 2, valid: true, data: parsed.data };
    });

    setPreview(results);
  }

  async function commitImport() {
    if (!preview || busy) {
      return;
    }
    const validRows = preview.filter((r) => r.valid && r.data).map((r) => r.data!);
    if (validRows.length === 0) {
      setError("No valid rows to import.");
      return;
    }

    setBusy(true);
    setError(null);
    setMessage(null);

    try {
      const response = await fetch("/api/admin/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetTable,
          filename: filename || "import.csv",
          rows: validRows,
        }),
      });

      const payload = (await response.json()) as {
        error?: string;
        batch?: {
          id: string;
          target_table: string;
          filename: string;
          row_count: number;
          status: string;
          created_at: string;
        };
      };

      if (!response.ok || !payload.batch) {
        setError(payload.error ?? "Import failed.");
        setBusy(false);
        return;
      }

      setBatches((prev) => [
        {
          id: payload.batch!.id,
          targetTable: payload.batch!.target_table,
          filename: payload.batch!.filename,
          rowCount: payload.batch!.row_count,
          status: payload.batch!.status,
          createdAt: payload.batch!.created_at,
        },
        ...prev,
      ]);
      setMessage(`Imported ${payload.batch.row_count} rows into ${payload.batch.target_table}.`);
      setPreview(null);
      setRawRows([]);
      setHeaders([]);
      setBusy(false);
    } catch {
      setError("Network error while importing CSV.");
      setBusy(false);
    }
  }

  async function rollbackBatch(batchId: string) {
    if (busy) {
      return;
    }
    setBusy(true);
    setError(null);
    const response = await fetch("/api/admin/import", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ batchId }),
    });
    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setError(data.error ?? "Could not roll back batch.");
      setBusy(false);
      return;
    }
    setBatches((prev) => prev.map((b) => (b.id === batchId ? { ...b, status: "rolled_back" } : b)));
    setMessage("Batch rolled back and dashboard totals updated.");
    setBusy(false);
  }

  return (
    <div className="space-y-6">
      <section className="space-y-4 rounded-2xl border border-line bg-card p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-ink">
              1. Upload & Map Historical CSV
            </h2>
            <p className="text-xs text-muted">
              Valid category slugs: {validCategorySlugs.join(", ")}
            </p>
          </div>
          <select
            value={targetTable}
            onChange={(e) => {
              setTargetTable(e.target.value === "distributions" ? "distributions" : "collections");
              setPreview(null);
            }}
            className="min-h-[44px] rounded-xl border border-line bg-bg px-3 text-sm font-bold"
          >
            <option value="collections">Target: Collections</option>
            <option value="distributions">Target: Distributions</option>
          </select>
        </div>

        <label className="flex min-h-[54px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-line bg-bg/60 px-4 text-sm font-bold text-ink hover:bg-bg">
          <Upload className="h-4 w-4 text-pink" aria-hidden="true" />
          <span>{filename || "Choose CSV file from Excel register"}</span>
          <input
            type="file"
            accept=".csv,text/csv"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {error ? (
          <div
            role="alert"
            className="rounded-xl bg-danger/10 p-3 text-sm font-semibold text-danger"
          >
            {error}
          </div>
        ) : null}
        {message ? (
          <div className="rounded-xl bg-success/15 p-3 text-sm font-semibold text-success">
            {message}
          </div>
        ) : null}

        {headers.length > 0 ? (
          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold text-ink">2. Map CSV Columns</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {fields.map((field) => (
                <label key={field.key} className="block text-xs font-bold text-ink">
                  {field.label}
                  <select
                    value={mapping[field.key] ?? ""}
                    onChange={(e) =>
                      setMapping((prev) => ({ ...prev, [field.key]: e.target.value }))
                    }
                    className="mt-1 min-h-[42px] w-full rounded-lg border border-line bg-bg px-2.5 text-sm"
                  >
                    <option value="">-- Skip --</option>
                    {headers.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
            <button
              type="button"
              onClick={runPreview}
              className="min-h-[44px] rounded-xl border-2 border-ink bg-gold px-5 text-sm font-bold text-ink"
            >
              Validate & Preview ({rawRows.length} rows)
            </button>
          </div>
        ) : null}

        {preview ? (
          <div className="space-y-3 border-t border-line pt-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-bold text-ink">
                Valid: {preview.filter((r) => r.valid).length} / {preview.length} rows
              </p>
              <button
                type="button"
                disabled={busy || preview.every((r) => !r.valid)}
                onClick={() => void commitImport()}
                className="min-h-[44px] rounded-xl border-2 border-ink bg-pink px-5 text-sm font-bold text-card disabled:opacity-50"
              >
                {busy ? "Importing..." : "Commit Valid Rows"}
              </button>
            </div>

            {preview.some((r) => !r.valid) ? (
              <div className="max-h-56 overflow-y-auto rounded-xl border border-danger/30 bg-danger/5 p-3 text-xs">
                {preview
                  .filter((r) => !r.valid)
                  .map((r) => (
                    <p key={r.rowNumber} className="py-0.5 text-danger">
                      Row {r.rowNumber}: {r.error}
                    </p>
                  ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </section>

      <section className="rounded-2xl border border-line bg-card p-6 shadow-card">
        <h2 className="font-display text-xl font-bold text-ink">Import Batches & Rollback</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-muted">
                <th className="py-2 pr-3 font-semibold">File</th>
                <th className="py-2 pr-3 font-semibold">Target</th>
                <th className="py-2 pr-3 font-semibold">Rows</th>
                <th className="py-2 pr-3 font-semibold">Status</th>
                <th className="py-2 text-right font-semibold">Rollback</th>
              </tr>
            </thead>
            <tbody>
              {batches.map((batch) => (
                <tr key={batch.id} className="border-b border-line/60">
                  <td className="py-2.5 pr-3 font-semibold">{batch.filename}</td>
                  <td className="py-2.5 pr-3">{batch.targetTable}</td>
                  <td className="py-2.5 pr-3">{batch.rowCount}</td>
                  <td className="py-2.5 pr-3">{batch.status}</td>
                  <td className="py-2.5 text-right">
                    {batch.status === "committed" ? (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => void rollbackBatch(batch.id)}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-danger px-2.5 text-xs font-bold text-danger hover:bg-danger/10"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Rollback</span>
                      </button>
                    ) : (
                      <span className="text-xs text-muted">Rolled back</span>
                    )}
                  </td>
                </tr>
              ))}
              {batches.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-5 text-center text-muted">
                    No CSV imports run yet.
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
