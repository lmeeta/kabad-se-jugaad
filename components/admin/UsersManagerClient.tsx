"use client";

import { type FormEvent, useState } from "react";

import type { UserRole } from "@/lib/supabase/auth";

export type ManagedUserItem = {
  id: string;
  fullName: string;
  email: string | null;
  role: UserRole;
  isActive: boolean;
};

type UsersManagerClientProps = {
  initialUsers: ManagedUserItem[];
  currentUserId: string;
};

export function UsersManagerClient({ initialUsers, currentUserId }: UsersManagerClientProps) {
  const [users, setUsers] = useState<ManagedUserItem[]>(initialUsers);
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState<UserRole>("team");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function handleInvite(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) {
      return;
    }
    setBusy(true);
    setError(null);
    setNotice(null);

    const response = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, fullName, role }),
    });

    const data = (await response.json()) as { error?: string };
    if (!response.ok) {
      setError(data.error ?? "Failed to invite user.");
      setBusy(false);
      return;
    }

    setNotice(`Invitation sent to ${email}. Reload after they accept to manage status.`);
    setEmail("");
    setFullName("");
    setBusy(false);
  }

  async function updateUser(userId: string, nextRole: UserRole, nextActive: boolean) {
    setError(null);
    const response = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: userId, role: nextRole, isActive: nextActive }),
    });

    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      setError(data.error ?? "Could not update user.");
      return;
    }

    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role: nextRole, isActive: nextActive } : u)),
    );
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleInvite}
        className="space-y-4 rounded-2xl border border-line bg-card p-6 shadow-card"
      >
        <h2 className="font-display text-xl font-bold text-ink">Invite Team Member</h2>
        {error ? (
          <div
            role="alert"
            className="rounded-xl bg-danger/10 p-3 text-sm font-semibold text-danger"
          >
            {error}
          </div>
        ) : null}
        {notice ? (
          <div className="rounded-xl bg-success/15 p-3 text-sm font-semibold text-success">
            {notice}
          </div>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            required
            placeholder="Full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="min-h-[44px] rounded-xl border border-line bg-bg px-3 text-sm"
          />
          <input
            type="email"
            required
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="min-h-[44px] rounded-xl border border-line bg-bg px-3 text-sm"
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as UserRole)}
            className="min-h-[44px] rounded-xl border border-line bg-bg px-3 text-sm font-semibold"
          >
            <option value="team">Team Member</option>
            <option value="admin">Administrator</option>
            <option value="volunteer">Volunteer</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={busy}
          className="min-h-[44px] rounded-xl border-2 border-ink bg-gold px-5 text-sm font-bold text-ink"
        >
          {busy ? "Sending invite..." : "Send Invite"}
        </button>
      </form>

      <section className="rounded-2xl border border-line bg-card p-6 shadow-card">
        <h2 className="font-display text-xl font-bold text-ink">Staff & User Profiles</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-muted">
                <th className="py-2 pr-3 font-semibold">Name</th>
                <th className="py-2 pr-3 font-semibold">Email</th>
                <th className="py-2 pr-3 font-semibold">Role</th>
                <th className="py-2 font-semibold">Active</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const isSelf = u.id === currentUserId;
                return (
                  <tr key={u.id} className="border-b border-line/60">
                    <td className="py-2.5 pr-3 font-semibold">{u.fullName || "—"}</td>
                    <td className="py-2.5 pr-3">{u.email ?? "—"}</td>
                    <td className="py-2.5 pr-3">
                      <select
                        disabled={isSelf}
                        value={u.role}
                        onChange={(e) =>
                          void updateUser(u.id, e.target.value as UserRole, u.isActive)
                        }
                        className="min-h-[36px] rounded-lg border border-line bg-bg px-2 text-xs font-semibold"
                      >
                        <option value="team">team</option>
                        <option value="admin">admin</option>
                        <option value="volunteer">volunteer</option>
                      </select>
                    </td>
                    <td className="py-2.5">
                      <button
                        type="button"
                        disabled={isSelf}
                        onClick={() => void updateUser(u.id, u.role, !u.isActive)}
                        className={`min-h-[34px] rounded-lg px-3 text-xs font-bold ${
                          u.isActive ? "bg-success/15 text-success" : "bg-danger/15 text-danger"
                        } disabled:opacity-50`}
                      >
                        {u.isActive ? "Active" : "Deactivated"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
