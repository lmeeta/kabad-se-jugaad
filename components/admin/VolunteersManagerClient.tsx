"use client";

import { Trash2 } from "lucide-react";
import { useState } from "react";

import type { UserRole } from "@/lib/supabase/auth";
import { VOLUNTEER_STATUSES } from "@/lib/validators/volunteer";

export type VolunteerRowItem = {
  id: string;
  fullName: string;
  phone: string;
  email: string | null;
  skills: string;
  availability: string;
  affiliation: string | null;
  heardAbout: string;
  notes: string | null;
  status: string;
  createdAt: string;
};

type VolunteersManagerClientProps = {
  initialVolunteers: VolunteerRowItem[];
  role: UserRole;
};

export function VolunteersManagerClient({ initialVolunteers, role }: VolunteersManagerClientProps) {
  const [rows, setRows] = useState<VolunteerRowItem[]>(initialVolunteers);
  const [statusFilter, setStatusFilter] = useState("all");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [savingId, setSavingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const visible = rows.filter((item) => {
    if (statusFilter !== "all" && item.status !== statusFilter) {
      return false;
    }
    if (sourceFilter !== "all" && item.heardAbout !== sourceFilter) {
      return false;
    }
    return true;
  });

  const sourceCounts = rows.reduce<Record<string, number>>((acc, item) => {
    acc[item.heardAbout] = (acc[item.heardAbout] ?? 0) + 1;
    return acc;
  }, {});

  async function updateStatus(id: string, status: string) {
    setSavingId(id);
    setError(null);
    try {
      const response = await fetch("/api/admin/volunteers", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (!response.ok) {
        setError("Could not update volunteer status.");
        setSavingId(null);
        return;
      }
      setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
      setSavingId(null);
    } catch {
      setError("Network error while updating volunteer status.");
      setSavingId(null);
    }
  }

  async function handleDelete(id: string) {
    const response = await fetch("/api/admin/volunteers", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (response.ok) {
      setRows((prev) => prev.filter((r) => r.id !== id));
    }
  }

  return (
    <div className="space-y-5">
      {/* Heard-about summary feeding F2.2 / Success Metrics */}
      <div className="rounded-2xl border border-line bg-card p-4 shadow-card">
        <p className="text-xs font-extrabold uppercase tracking-wider text-muted">
          Reach Attribution (How volunteers heard about us)
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {Object.entries(sourceCounts).map(([source, count]) => (
            <span
              key={source}
              className="rounded-full border border-line bg-bg px-3 py-1 text-xs font-bold text-ink"
            >
              {source}: <strong>{count}</strong>
            </span>
          ))}
          {rows.length === 0 ? (
            <span className="text-xs text-muted">No volunteer sign-ups logged yet.</span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-card p-4 shadow-card">
        <label className="text-sm font-bold text-ink">
          Status
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="ml-2 min-h-[40px] rounded-lg border border-line bg-bg px-3 text-sm"
          >
            <option value="all">All ({rows.length})</option>
            {VOLUNTEER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-bold text-ink">
          Source
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="ml-2 min-h-[40px] rounded-lg border border-line bg-bg px-3 text-sm"
          >
            <option value="all">All sources</option>
            {Object.keys(sourceCounts).map((src) => (
              <option key={src} value={src}>
                {src}
              </option>
            ))}
          </select>
        </label>
      </div>

      {error ? (
        <div role="alert" className="rounded-xl bg-danger/10 p-3 text-sm font-semibold text-danger">
          {error}
        </div>
      ) : null}

      <div className="space-y-3">
        {visible.map((v) => (
          <article
            key={v.id}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-card p-5 shadow-card md:flex-row md:items-center"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-xl font-bold text-ink">{v.fullName}</h2>
                <span className="rounded-full bg-surface px-2.5 py-0.5 text-xs font-bold text-ink">
                  via {v.heardAbout}
                </span>
                {v.affiliation ? (
                  <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-xs font-semibold text-ink">
                    {v.affiliation}
                  </span>
                ) : null}
              </div>
              <p className="text-sm text-muted">
                <strong>{v.phone}</strong>
                {v.email ? ` · ${v.email}` : ""} · Available: <strong>{v.availability}</strong>
              </p>
              <p className="text-sm text-ink">Skills / Interest: {v.skills}</p>
              {v.notes ? <p className="text-xs text-muted">Notes: {v.notes}</p> : null}
            </div>

            <div className="flex items-center gap-2">
              <select
                aria-label={`Status for ${v.fullName}`}
                disabled={savingId === v.id}
                value={v.status}
                onChange={(e) => void updateStatus(v.id, e.target.value)}
                className="min-h-[40px] rounded-lg border border-line bg-bg px-3 text-sm font-semibold"
              >
                {VOLUNTEER_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              {role === "admin" ? (
                <button
                  type="button"
                  onClick={() => void handleDelete(v.id)}
                  aria-label={`Delete volunteer ${v.fullName}`}
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-danger hover:bg-danger/10"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </article>
        ))}

        {visible.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line bg-card p-6 text-center text-sm text-muted">
            No volunteer sign-ups match these filters.
          </p>
        ) : null}
      </div>
    </div>
  );
}
