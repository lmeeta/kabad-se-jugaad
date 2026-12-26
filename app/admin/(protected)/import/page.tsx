import { CsvImportClient, type ImportBatchItem } from "@/components/admin/CsvImportClient";
import { requireStaffRole } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function AdminImportPage() {
  await requireStaffRole(["admin"]);
  const supabase = await createServerSupabaseClient();

  let batches: ImportBatchItem[] = [];
  let categorySlugs: string[] = [];

  if (supabase) {
    const [batchRes, catRes] = await Promise.all([
      supabase
        .from("import_batches")
        .select("id, target_table, filename, row_count, status, created_at")
        .order("created_at", { ascending: false })
        .limit(30),
      supabase.from("item_categories").select("slug").eq("is_active", true),
    ]);

    batches = (batchRes.data ?? []).map((b) => ({
      id: b.id,
      targetTable: b.target_table,
      filename: b.filename,
      rowCount: b.row_count,
      status: b.status,
      createdAt: b.created_at,
    }));
    categorySlugs = (catRes.data ?? []).map((c) => c.slug);
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-ink">Historical CSV Import</h1>
        <p className="text-sm text-muted">
          Import past Excel registers with column mapping, row validation, preview, and rollback.
        </p>
      </div>
      <CsvImportClient initialBatches={batches} validCategorySlugs={categorySlugs} />
    </div>
  );
}
