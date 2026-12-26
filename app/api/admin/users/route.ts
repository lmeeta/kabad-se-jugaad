import { NextResponse } from "next/server";
import { z } from "zod";

import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { getCurrentStaff } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const inviteSchema = z.object({
  email: z.string().trim().email("Valid email required."),
  fullName: z.string().trim().min(2, "Full name required.").max(100),
  role: z.enum(["team", "admin", "volunteer"]),
});

const updateUserSchema = z.object({
  id: z.string().uuid(),
  role: z.enum(["team", "admin", "volunteer"]),
  isActive: z.boolean(),
});

export async function POST(request: Request): Promise<NextResponse> {
  const staff = await getCurrentStaff();
  if (!staff || staff.role !== "admin") {
    return NextResponse.json({ error: "Only admins can invite users." }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = inviteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Provide a valid email, name, and role." }, { status: 400 });
  }

  const adminClient = createAdminSupabaseClient();
  if (!adminClient) {
    return NextResponse.json(
      { error: "SUPABASE_SERVICE_ROLE_KEY is required on the server to invite users." },
      { status: 503 },
    );
  }

  const { data: invited, error: inviteError } = await adminClient.auth.admin.inviteUserByEmail(
    parsed.data.email,
    {
      data: { full_name: parsed.data.fullName },
    },
  );

  if (inviteError || !invited.user) {
    console.error("[admin-invite-user]", inviteError);
    return NextResponse.json(
      { error: inviteError?.message ?? "Failed to invite user." },
      { status: 400 },
    );
  }

  const { error: profileError } = await adminClient.from("profiles").upsert({
    id: invited.user.id,
    email: parsed.data.email,
    full_name: parsed.data.fullName,
    role: parsed.data.role,
    is_active: true,
  });

  if (profileError) {
    console.error("[admin-invite-profile]", profileError);
    return NextResponse.json(
      { error: "User invited, but profile update failed." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}

export async function PATCH(request: Request): Promise<NextResponse> {
  const staff = await getCurrentStaff();
  if (!staff || staff.role !== "admin") {
    return NextResponse.json({ error: "Only admins can update user access." }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = updateUserSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid user update payload." }, { status: 400 });
  }

  if (parsed.data.id === staff.userId && (!parsed.data.isActive || parsed.data.role !== "admin")) {
    return NextResponse.json(
      { error: "You cannot deactivate or demote your own admin account." },
      { status: 400 },
    );
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { error } = await supabase
    .from("profiles")
    .update({
      role: parsed.data.role,
      is_active: parsed.data.isActive,
      updated_at: new Date().toISOString(),
    })
    .eq("id", parsed.data.id);

  if (error) {
    console.error("[admin-user-update]", error);
    return NextResponse.json({ error: "Could not update user profile." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
