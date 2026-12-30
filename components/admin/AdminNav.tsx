"use client";

import { LogOut, Truck } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import type { UserRole } from "@/lib/supabase/auth";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

type AdminNavProps = {
  fullName: string;
  role: UserRole;
};

export function AdminNav({ fullName, role }: AdminNavProps) {
  const pathname = usePathname();
  const router = useRouter();

  const links = [
    { href: "/admin", label: "Overview", adminOnly: false },
    { href: "/admin/collections", label: "Collections", adminOnly: false },
    { href: "/admin/distributions", label: "Distributions", adminOnly: false },
    { href: "/admin/pickups", label: "Pickups", adminOnly: false },
    { href: "/admin/volunteers", label: "Volunteers", adminOnly: false },
    { href: "/admin/events", label: "Events", adminOnly: false },
    { href: "/admin/gallery", label: "Gallery", adminOnly: false },
    { href: "/admin/stories", label: "Stories", adminOnly: false },
    { href: "/admin/reports", label: "Reports", adminOnly: false },
    { href: "/admin/import", label: "CSV Import", adminOnly: true },
    { href: "/admin/impact-settings", label: "Baseline", adminOnly: true },
    { href: "/admin/users", label: "Users", adminOnly: true },
  ].filter((item) => !item.adminOnly || role === "admin");

  async function handleSignOut() {
    const supabase = createBrowserSupabaseClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <header className="border-b border-line bg-card">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-ink bg-gold text-ink">
              <Truck className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-ink">Team Portal</p>
              <p className="text-xs text-muted">
                {fullName || "Foundation Staff"} ({role})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/en"
              className="inline-flex min-h-[40px] items-center rounded-lg border border-line bg-bg px-3 text-xs font-bold text-ink"
            >
              Public Site
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-line bg-card px-3 text-xs font-bold text-pink hover:bg-bg"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        <nav className="mt-3 flex flex-wrap gap-1.5" aria-label="Admin navigation">
          {links.map((item) => {
            const active =
              item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-[40px] items-center rounded-lg px-3 text-sm font-semibold ${
                  active ? "bg-ink text-card" : "border border-line bg-bg/60 text-ink hover:bg-bg"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
