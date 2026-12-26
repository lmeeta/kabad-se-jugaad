import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { getCurrentStaff } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { baselineInputSchema } from "@/lib/validators/baseline";

export async function POST(request: Request): Promise<NextResponse> {
  const staff = await getCurrentStaff();
  if (!staff || staff.role !== "admin") {
    return NextResponse.json(
      { error: "Only admins can update the opening baseline." },
      { status: 403 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = baselineInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid baseline values.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  await supabase.from("impact_baseline").update({ is_active: false }).eq("is_active", true);

  const { data, error } = await supabase
    .from("impact_baseline")
    .insert({
      as_of_date: parsed.data.asOfDate,
      source_note: parsed.data.sourceNote,
      collected_kg: parsed.data.collectedKg,
      diverted_kg: parsed.data.divertedKg,
      distributed_kg: parsed.data.distributedKg,
      families_participating: parsed.data.familiesParticipating,
      beneficiaries_reached: parsed.data.beneficiariesReached,
      is_active: true,
      updated_by: staff.userId,
    })
    .select("*")
    .single();

  if (error) {
    console.error("[admin-baseline-save]", error);
    return NextResponse.json({ error: "Could not update opening baseline." }, { status: 500 });
  }

  revalidatePath("/en");
  revalidatePath("/hi");
  revalidatePath("/mr");
  revalidatePath("/en/impact");
  revalidatePath("/hi/impact");
  revalidatePath("/mr/impact");

  return NextResponse.json({ baseline: data });
}
