import { NextResponse } from "next/server";

import { sendEmail } from "@/lib/email";
import { getCurrentStaff } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { pickupStatusUpdateSchema } from "@/lib/validators/pickup";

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

  const parsed = pickupStatusUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid pickup status payload." }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { data: updated, error } = await supabase
    .from("pickup_requests")
    .update({
      status: parsed.data.status,
      assigned_to: parsed.data.assignedTo ?? null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", parsed.data.id)
    .select("id, status, assigned_to, email, area")
    .single();

  if (error) {
    console.error("[admin-pickup-update]", error);
    return NextResponse.json({ error: "Could not update pickup request." }, { status: 500 });
  }

  if (updated.email && (updated.status === "assigned" || updated.status === "collected")) {
    const subject =
      updated.status === "assigned"
        ? "Your Kabad Se Jugaad pickup is scheduled"
        : "Thank you! Your Kabad Se Jugaad pickup is complete";
    const text =
      updated.status === "assigned"
        ? `Our Nagpur team has assigned a coordinator for your pickup in ${updated.area}. We will reach out to confirm arrival.`
        : `Thank you for contributing from ${updated.area}! Your items have been collected and will be logged on our public Impact Dashboard.`;
    await sendEmail({ to: updated.email, subject, text });
  }

  return NextResponse.json({ item: updated });
}
