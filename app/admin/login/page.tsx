import { redirect } from "next/navigation";

import { AdminLoginClient } from "@/components/admin/AdminLoginClient";
import { getCurrentStaff } from "@/lib/supabase/auth";
import { hasSupabaseConfig } from "@/lib/supabase/public";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const isConfigured = hasSupabaseConfig();
  if (isConfigured) {
    const staff = await getCurrentStaff();
    if (staff && (staff.role === "team" || staff.role === "admin")) {
      redirect("/admin");
    }
  }

  return <AdminLoginClient isConfigured={isConfigured} />;
}
