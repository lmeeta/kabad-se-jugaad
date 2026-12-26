import type { ReactNode } from "react";

import { AdminNav } from "@/components/admin/AdminNav";
import { requireStaffRole } from "@/lib/supabase/auth";

export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({ children }: { children: ReactNode }) {
  const staff = await requireStaffRole(["team", "admin"]);

  return (
    <div className="min-h-screen bg-bg">
      <AdminNav fullName={staff.fullName} role={staff.role} />
      <main className="mx-auto max-w-6xl px-4 py-6 sm:py-8">{children}</main>
    </div>
  );
}
