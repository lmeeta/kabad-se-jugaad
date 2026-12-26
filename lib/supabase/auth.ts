import { redirect } from "next/navigation";

import { createServerSupabaseClient } from "@/lib/supabase/server";

export type UserRole = "admin" | "team" | "volunteer";

export type AuthenticatedStaff = {
  userId: string;
  email: string;
  fullName: string;
  role: UserRole;
  isActive: boolean;
};

/** Returns the current signed-in user's profile if active, or null if unauthenticated. */
export async function getCurrentStaff(): Promise<AuthenticatedStaff | null> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return null;
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return null;
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, full_name, email, role, is_active")
    .eq("id", user.id)
    .maybeSingle();

  if (profileError || !profile || !profile.is_active) {
    return null;
  }

  const role = profile.role as UserRole;
  if (role !== "admin" && role !== "team" && role !== "volunteer") {
    return null;
  }

  return {
    userId: profile.id,
    email: profile.email ?? user.email ?? "",
    fullName: profile.full_name,
    role,
    isActive: profile.is_active,
  };
}

/** Ensures the caller is an active team or admin member, redirecting to /admin/login otherwise. */
export async function requireStaffRole(
  allowedRoles: readonly UserRole[] = ["team", "admin"],
): Promise<AuthenticatedStaff> {
  const staff = await getCurrentStaff();
  if (!staff || !allowedRoles.includes(staff.role)) {
    redirect("/admin/login");
  }
  return staff;
}
