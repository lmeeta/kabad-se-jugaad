import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";

import { getCurrentStaff } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { Json } from "@/supabase/database.types";

const monthActionSchema = z.object({
  monthKey: z.string().regex(/^\d{4}-\d{2}$/, "Use YYYY-MM month format."),
  notes: z.string().trim().max(400).optional(),
});

function revalidateReports() {
  revalidatePath("/en/reports");
  revalidatePath("/hi/reports");
  revalidatePath("/mr/reports");
  revalidatePath("/admin/reports");
}

export async function POST(request: Request): Promise<NextResponse> {
  const staff = await getCurrentStaff();
  if (!staff || staff.role !== "admin") {
    return NextResponse.json(
      { error: "Only admins can finalise monthly reports." },
      { status: 403 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = monthActionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Valid YYYY-MM monthKey is required." }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { data: rpcSnapshot, error: rpcError } = await supabase.rpc(
    "get_monthly_aggregate_report",
    {
      p_month_key: parsed.data.monthKey,
    },
  );

  if (rpcError || !rpcSnapshot) {
    console.error("[admin-report-rpc]", rpcError);
    return NextResponse.json({ error: "Could not aggregate monthly figures." }, { status: 500 });
  }

  const finalisedAt = new Date().toISOString();
  const { data, error } = await supabase
    .from("report_months")
    .upsert({
      month_key: parsed.data.monthKey,
      is_finalised: true,
      finalised_at: finalisedAt,
      finalised_by: staff.userId,
      snapshot_json: rpcSnapshot as Json,
      notes: parsed.data.notes || null,
      updated_at: finalisedAt,
    })
    .select("*")
    .single();

  if (error) {
    console.error("[admin-report-finalise]", error);
    return NextResponse.json({ error: "Could not finalise monthly report." }, { status: 500 });
  }

  revalidateReports();
  return NextResponse.json({ item: data }, { status: 201 });
}

export async function DELETE(request: Request): Promise<NextResponse> {
  const staff = await getCurrentStaff();
  if (!staff || staff.role !== "admin") {
    return NextResponse.json(
      { error: "Only admins can reopen a finalised month." },
      { status: 403 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = monthActionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Valid YYYY-MM monthKey is required." }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { error } = await supabase
    .from("report_months")
    .update({ is_finalised: false, updated_at: new Date().toISOString() })
    .eq("month_key", parsed.data.monthKey);

  if (error) {
    console.error("[admin-report-reopen]", error);
    return NextResponse.json({ error: "Could not reopen monthly report." }, { status: 500 });
  }

  revalidateReports();
  return NextResponse.json({ ok: true });
}
