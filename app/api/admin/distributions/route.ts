import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";

import { getCurrentStaff } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { distributionInputSchema } from "@/lib/validators/distribution";

const deleteSchema = z.object({ id: z.string().uuid() });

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
  if (!staff || (staff.role !== "team" && staff.role !== "admin")) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = distributionInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { data, error } = await supabase
    .from("distributions")
    .insert({
      occurred_on: parsed.data.occurredOn,
      recipient_type: parsed.data.recipientType,
      area: parsed.data.area,
      category_slug: parsed.data.categorySlug,
      unit: parsed.data.unit,
      weight_kg: parsed.data.unit === "kg" ? parsed.data.weightKg : null,
      item_count: parsed.data.unit === "count" ? parsed.data.itemCount : null,
      beneficiaries_count: parsed.data.beneficiariesCount,
      event_label: parsed.data.eventLabel || null,
      recipient_contact: parsed.data.recipientContact || null,
      notes: parsed.data.notes || null,
      source: "manual",
      created_by: staff.userId,
    })
    .select("*")
    .single();

  if (error) {
    console.error("[admin-distribution-insert]", error);
    return NextResponse.json({ error: "Could not save distribution entry." }, { status: 500 });
  }

  revalidatePublicImpact();
  return NextResponse.json({ item: data }, { status: 201 });
}

export async function DELETE(request: Request): Promise<NextResponse> {
  const staff = await getCurrentStaff();
  if (!staff || staff.role !== "admin") {
    return NextResponse.json({ error: "Only admins can delete logged entries." }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = deleteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Valid entry id required." }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { error } = await supabase.from("distributions").delete().eq("id", parsed.data.id);
  if (error) {
    console.error("[admin-distribution-delete]", error);
    return NextResponse.json({ error: "Could not delete distribution entry." }, { status: 500 });
  }

  revalidatePublicImpact();
  return NextResponse.json({ ok: true });
}
