"use client";

import Link from "next/link";
import { useState } from "react";

import { PICKUP_STATUSES } from "@/lib/validators/pickup";

export type PickupRowItem = {
  id: string;
  donorName: string;
  phone: string;
  email: string | null;
  area: string;
  address: string;
  itemTypes: string[];
  preferredSlot: string;
  notes: string | null;
  status: string;
  assignedTo: string | null;
  createdAt: string;
};

export type StaffMemberOption = {
  id: string;
  fullName: string;
  role: string;
};

type PickupsManagerClientProps = {
  initialPickups: PickupRowItem[];
  staffMembers: StaffMemberOption[];
};

export function PickupsManagerClient({ initialPickups, staffMembers }: PickupsManagerClientProps) {
  const [pickups, setPickups] = useState<PickupRowItem[]>(initialPickups);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [areaFilter, setAreaFilter] = useState<string>("");
  const [savingId, setSavingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const visible = pickups.filter((item) => {
    if (statusFilter !== "all" && item.status !== statusFilter) {
      return false;
    }
    if (
      areaFilter.trim().length > 0 &&
      !item.area.toLowerCase().includes(areaFilter.trim().toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  async function updatePickup(id: string, status: string, assignedTo: string | null) {
    setSavingId(id);
    setError(null);
    try {
      const response = await fetch("/api/admin/pickups", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status, assignedTo }),
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        setError(data.error ?? "Failed to update pickup request.");
        setSavingId(null);
        return;
      }

      setPickups((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status, assignedTo } : item)),
      );
      setSavingId(null);
    } catch {
      setError("Network error while updating pickup.");
      setSavingId(null);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-card p-4 shadow-card">
        <label className="text-sm font-bold text-ink">
          Status
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="ml-2 min-h-[40px] rounded-lg border border-line bg-bg px-3 text-sm"
          >
            <option value="all">All</option>
            {PICKUP_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-bold text-ink">
          Area
          <input
            type="text"
            placeholder="Filter by area"
            value={areaFilter}
            onChange={(e) => setAreaFilter(e.target.value)}
            className="ml-2 min-h-[40px] rounded-lg border border-line bg-bg px-3 text-sm"
          />
        </label>
      </div>

      {error ? (
        <div role="alert" className="rounded-xl bg-danger/10 p-3 text-sm font-semibold text-danger">
          {error}
        </div>
      ) : null}

      <div className="space-y-3">
        {visible.map((pickup) => (
          <article
            key={pickup.id}
            className="rounded-2xl border border-line bg-card p-5 shadow-card"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-ink">
                  {pickup.donorName} · {pickup.area}
                </h2>
                <p className="text-sm font-semibold text-pink">
                  {pickup.phone}
                  {pickup.email ? ` · ${pickup.email}` : ""}
                </p>
                <p className="mt-1 text-sm text-muted">{pickup.address}</p>
                <p className="mt-1 text-xs font-semibold text-ink">
                  Items: {pickup.itemTypes.join(", ")} · Slot: {pickup.preferredSlot}
                </p>
                {pickup.notes ? (
                  <p className="mt-1 text-xs text-muted">Notes: {pickup.notes}</p>
                ) : null}
              </div>

              <div className="flex flex-col gap-2 sm:items-end">
                <div className="flex flex-wrap gap-2">
                  <select
                    aria-label={`Status for ${pickup.donorName}`}
                    disabled={savingId === pickup.id}
                    value={pickup.status}
                    onChange={(e) =>
                      void updatePickup(pickup.id, e.target.value, pickup.assignedTo)
                    }
                    className="min-h-[40px] rounded-lg border border-line bg-bg px-3 text-sm font-semibold"
                  >
                    {PICKUP_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label={`Assign ${pickup.donorName}`}
                    disabled={savingId === pickup.id}
                    value={pickup.assignedTo ?? ""}
                    onChange={(e) =>
                      void updatePickup(pickup.id, pickup.status, e.target.value || null)
                    }
                    className="min-h-[40px] rounded-lg border border-line bg-bg px-3 text-sm"
                  >
                    <option value="">Unassigned</option>
                    {staffMembers.map((member) => (
                      <option key={member.id} value={member.id}>
                        {member.fullName || member.role}
                      </option>
                    ))}
                  </select>
                </div>

                {pickup.status === "collected" ? (
                  <Link
                    href={`/admin/collections?pickupId=${encodeURIComponent(pickup.id)}&area=${encodeURIComponent(pickup.area)}`}
                    className="inline-flex min-h-[38px] items-center rounded-lg border-2 border-ink bg-gold px-3 text-xs font-bold text-ink"
                  >
                    Log Collection from Pickup →
                  </Link>
                ) : null}
              </div>
            </div>
          </article>
        ))}

        {visible.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line bg-card p-6 text-center text-sm text-muted">
            No pickup requests match these filters.
          </p>
        ) : null}
      </div>
    </div>
  );
}
