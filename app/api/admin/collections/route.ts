import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";

import { getCurrentStaff } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { collectionInputSchema } from "@/lib/validators/collection";

const idSchema = z.object({ id: z.string().uuid() });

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

  const parsed = collectionInputSchema.safeParse(body);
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
    .from("collections")
    .insert({
      occurred_on: parsed.data.occurredOn,
      area: parsed.data.area,
      category_slug: parsed.data.categorySlug,
      unit: parsed.data.unit,
      weight_kg: parsed.data.unit === "kg" ? parsed.data.weightKg : null,
      item_count: parsed.data.unit === "count" ? parsed.data.itemCount : null,
      diverted_kg: parsed.data.divertedKg,
      donor_family_count: parsed.data.donorFamilyCount,
      pickup_request_id: parsed.data.pickupRequestId ?? null,
      event_id: parsed.data.eventId ?? null,
      notes: parsed.data.notes || null,
      source: "manual",
      created_by: staff.userId,
    })
    .select("*")
    .single();

  if (error) {
    console.error("[admin-collection-insert]", error);
    return NextResponse.json({ error: "Could not save collection entry." }, { status: 500 });
  }

  revalidatePublicImpact();
  return NextResponse.json({ item: data }, { status: 201 });
}

export async function PATCH(request: Request): Promise<NextResponse> {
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

  const parsedId = idSchema.safeParse(body);
  const parsed = collectionInputSchema.safeParse(body);
  if (!parsedId.success || !parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed.",
        fieldErrors: parsed.success ? undefined : parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { data, error } = await supabase
    .from("collections")
    .update({
      occurred_on: parsed.data.occurredOn,
      area: parsed.data.area,
      category_slug: parsed.data.categorySlug,
      unit: parsed.data.unit,
      weight_kg: parsed.data.unit === "kg" ? parsed.data.weightKg : null,
      item_count: parsed.data.unit === "count" ? parsed.data.itemCount : null,
      diverted_kg: parsed.data.divertedKg,
      donor_family_count: parsed.data.donorFamilyCount,
      event_id: parsed.data.eventId ?? null,
      notes: parsed.data.notes || null,
    })
    .eq("id", parsedId.data.id)
    .select("*")
    .single();

  if (error) {
    console.error("[admin-collection-update]", error);
    return NextResponse.json({ error: "Could not update collection entry." }, { status: 500 });
  }

  revalidatePublicImpact();
  return NextResponse.json({ item: data });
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

  const parsed = idSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Valid entry id required." }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { error } = await supabase.from("collections").delete().eq("id", parsed.data.id);
  if (error) {
    console.error("[admin-collection-delete]", error);
    return NextResponse.json({ error: "Could not delete collection entry." }, { status: 500 });
  }

  revalidatePublicImpact();
  return NextResponse.json({ ok: true });
}
