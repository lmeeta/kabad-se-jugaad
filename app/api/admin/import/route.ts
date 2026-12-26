import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";

import { getCurrentStaff } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { collectionInputSchema } from "@/lib/validators/collection";
import { distributionInputSchema } from "@/lib/validators/distribution";

const importCommitSchema = z.discriminatedUnion("targetTable", [
  z.object({
    targetTable: z.literal("collections"),
    filename: z.string().trim().min(1).max(160),
    rows: z.array(collectionInputSchema).min(1).max(1000),
  }),
  z.object({
    targetTable: z.literal("distributions"),
    filename: z.string().trim().min(1).max(160),
    rows: z.array(distributionInputSchema).min(1).max(1000),
  }),
]);

const rollbackSchema = z.object({
  batchId: z.string().uuid(),
});

function revalidatePublicImpact() {
  revalidatePath("/en");
  revalidatePath("/hi");
  revalidatePath("/mr");
  revalidatePath("/en/impact");
  revalidatePath("/hi/impact");
  revalidatePath("/mr/impact");
}

export async function POST(request: Request): Promise<NextResponse> {
  const staff = await getCurrentStaff();
  if (!staff || staff.role !== "admin") {
    return NextResponse.json({ error: "Only admins can import historical data." }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = importCommitSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Import payload contains invalid rows.", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { data: batch, error: batchError } = await supabase
    .from("import_batches")
    .insert({
      target_table: parsed.data.targetTable,
      filename: parsed.data.filename,
      row_count: parsed.data.rows.length,
      status: "committed",
      imported_by: staff.userId,
    })
    .select("*")
    .single();

  if (batchError || !batch) {
    console.error("[import-batch-create]", batchError);
    return NextResponse.json({ error: "Could not start import batch." }, { status: 500 });
  }

  if (parsed.data.targetTable === "collections") {
    const insertRows = parsed.data.rows.map((row) => ({
      occurred_on: row.occurredOn,
      area: row.area,
      category_slug: row.categorySlug,
      unit: row.unit,
      weight_kg: row.unit === "kg" ? row.weightKg : null,
      item_count: row.unit === "count" ? row.itemCount : null,
      diverted_kg: row.divertedKg,
      donor_family_count: row.donorFamilyCount,
      notes: row.notes || null,
      source: "import",
      import_batch_id: batch.id,
      created_by: staff.userId,
    }));

    const { error: insertError } = await supabase.from("collections").insert(insertRows);
    if (insertError) {
      console.error("[import-collections]", insertError);
      await supabase.from("import_batches").delete().eq("id", batch.id);
      return NextResponse.json(
        { error: "Failed to import collection rows. Verify category slugs and dates." },
        { status: 400 },
      );
    }
  } else {
    const insertRows = parsed.data.rows.map((row) => ({
      occurred_on: row.occurredOn,
      recipient_type: row.recipientType,
      area: row.area,
      category_slug: row.categorySlug,
      unit: row.unit,
      weight_kg: row.unit === "kg" ? row.weightKg : null,
      item_count: row.unit === "count" ? row.itemCount : null,
      beneficiaries_count: row.beneficiariesCount,
      event_label: row.eventLabel || null,
      recipient_contact: row.recipientContact || null,
      notes: row.notes || null,
      source: "import",
      import_batch_id: batch.id,
      created_by: staff.userId,
    }));

    const { error: insertError } = await supabase.from("distributions").insert(insertRows);
    if (insertError) {
      console.error("[import-distributions]", insertError);
      await supabase.from("import_batches").delete().eq("id", batch.id);
      return NextResponse.json(
        { error: "Failed to import distribution rows. Verify category slugs and recipient types." },
        { status: 400 },
      );
    }
  }

  revalidatePublicImpact();
  return NextResponse.json({ batch }, { status: 201 });
}

export async function DELETE(request: Request): Promise<NextResponse> {
  const staff = await getCurrentStaff();
  if (!staff || staff.role !== "admin") {
    return NextResponse.json({ error: "Only admins can roll back imports." }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = rollbackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Valid batchId is required." }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { data: batch, error: fetchError } = await supabase
    .from("import_batches")
    .select("*")
    .eq("id", parsed.data.batchId)
    .maybeSingle();

  if (fetchError || !batch) {
    return NextResponse.json({ error: "Import batch not found." }, { status: 404 });
  }

  if (batch.status === "rolled_back") {
    return NextResponse.json({ error: "Batch was already rolled back." }, { status: 400 });
  }

  const target = batch.target_table === "distributions" ? "distributions" : "collections";
  const { error: deleteError } = await supabase
    .from(target)
    .delete()
    .eq("import_batch_id", batch.id);

  if (deleteError) {
    console.error("[import-rollback-delete]", deleteError);
    return NextResponse.json({ error: "Could not delete batch rows." }, { status: 500 });
  }

  await supabase
    .from("import_batches")
    .update({ status: "rolled_back", rolled_back_at: new Date().toISOString() })
    .eq("id", batch.id);

  revalidatePublicImpact();
  return NextResponse.json({ ok: true });
}
