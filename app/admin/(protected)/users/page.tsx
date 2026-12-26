import { type ManagedUserItem, UsersManagerClient } from "@/components/admin/UsersManagerClient";
import { requireStaffRole, type UserRole } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function AdminUsersPage() {
  const staff = await requireStaffRole(["admin"]);
  const supabase = await createServerSupabaseClient();

  let users: ManagedUserItem[] = [];
  if (supabase) {
    const { data } = await supabase
      .from("profiles")
      .select("id, full_name, email, role, is_active")
      .order("created_at", { ascending: false });

    users = (data ?? []).map((u) => ({
      id: u.id,
      fullName: u.full_name,
      email: u.email,
      role: u.role as UserRole,
      isActive: u.is_active,
    }));
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-ink">Users & Roles</h1>
        <p className="text-sm text-muted">
          Invite team members or deactivate accounts. Changes enforce RLS immediately.
        </p>
      </div>
      <UsersManagerClient initialUsers={users} currentUserId={staff.userId} />
    </div>
  );
}
