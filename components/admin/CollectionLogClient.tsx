"use client";

import { CheckCircle2, Pencil, RefreshCw, Trash2, WifiOff, X } from "lucide-react";
import { type FormEvent, useCallback, useEffect, useState } from "react";

import {
  pushOfflineQueue,
  type QueuedLogEntry,
  readOfflineQueue,
  removeOfflineQueueItem,
} from "@/lib/offline/log-queue";
import type { UserRole } from "@/lib/supabase/auth";

export type CategoryChoice = {
  slug: string;
  nameEn: string;
  defaultUnit: string;
};

export type CollectionRowItem = {
  id: string;
  occurredOn: string;
  area: string;
  categorySlug: string;
  unit: string;
  weightKg: number | null;
  itemCount: number | null;
  divertedKg: number;
  donorFamilyCount: number;
  eventId?: string | null;
  source: string;
  notes: string | null;
};

type CollectionPayload = {
  occurredOn: string;
  area: string;
  categorySlug: string;
  unit: "kg" | "count";
  weightKg: number | null;
  itemCount: number | null;
  divertedKg: number;
  donorFamilyCount: number;
  pickupRequestId: string | null;
  eventId: string | null;
  notes: string;
};

type ApiCollectionItem = {
  id: string;
  occurred_on: string;
  area: string;
  category_slug: string;
  unit: string;
  weight_kg: number | null;
  item_count: number | null;
  diverted_kg: number;
  donor_family_count: number;
  event_id?: string | null;
  source: string;
  notes: string | null;
};

type CollectionLogClientProps = {
  categories: CategoryChoice[];
  initialRows: CollectionRowItem[];
  events?: { id: string; titleEn: string }[];
  role: UserRole;
  prefillArea?: string;
  prefillPickupId?: string;
};

const STORAGE_AREA_KEY = "ksj_last_collection_area";
const STORAGE_DATE_KEY = "ksj_last_collection_date";
const OFFLINE_QUEUE_KEY = "ksj_pending_collections_queue";

function toRowItem(item: ApiCollectionItem): CollectionRowItem {
  return {
    id: item.id,
    occurredOn: item.occurred_on,
    area: item.area,
    categorySlug: item.category_slug,
    unit: item.unit,
    weightKg: item.weight_kg,
    itemCount: item.item_count,
    divertedKg: item.diverted_kg,
    donorFamilyCount: item.donor_family_count,
    eventId: item.event_id ?? null,
    source: item.source,
    notes: item.notes,
  };
}

export function CollectionLogClient({
  categories,
  initialRows,
  events = [],
  role,
  prefillArea,
  prefillPickupId,
}: CollectionLogClientProps) {
  const todayIso = new Date().toISOString().slice(0, 10);
  const firstCat = categories[0];

  const [rows, setRows] = useState<CollectionRowItem[]>(initialRows);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [occurredOn, setOccurredOn] = useState(todayIso);
  const [area, setArea] = useState(prefillArea ?? "");
  const [categorySlug, setCategorySlug] = useState(firstCat?.slug ?? "clothes");
  const [unit, setUnit] = useState<"kg" | "count">(
    firstCat?.defaultUnit === "count" ? "count" : "kg",
  );
  const [weightKg, setWeightKg] = useState("");
  const [itemCount, setItemCount] = useState("");
  const [divertedKg, setDivertedKg] = useState("");
  const [donorFamilyCount, setDonorFamilyCount] = useState("1");
  const [eventId, setEventId] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [syncingQueue, setSyncingQueue] = useState(false);
  const [pendingQueue, setPendingQueue] = useState<QueuedLogEntry<CollectionPayload>[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const resetInputsAfterSave = useCallback((clearNotes: boolean) => {
    setWeightKg("");
    setItemCount("");
    setDivertedKg("");
    setDonorFamilyCount("1");
    if (clearNotes) {
      setNotes("");
    }
  }, []);

  const syncPendingQueue = useCallback(async () => {
    const queued = readOfflineQueue<CollectionPayload>(OFFLINE_QUEUE_KEY);
    if (queued.length === 0 || syncingQueue) {
      return;
    }

    setSyncingQueue(true);
    setError(null);
    let syncedCount = 0;

    for (const entry of queued) {
      try {
        const res = await fetch("/api/admin/collections", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(entry.payload),
        });
        if (!res.ok) {
          break;
        }
        const payload = (await res.json()) as { item?: ApiCollectionItem };
        if (payload.item) {
          setRows((prev) => [toRowItem(payload.item!), ...prev]);
        }
        setPendingQueue(
          removeOfflineQueueItem<CollectionPayload>(OFFLINE_QUEUE_KEY, entry.queueId),
        );
        syncedCount += 1;
      } catch {
        break;
      }
    }

    if (syncedCount > 0) {
      setSavedNotice(`Synced ${syncedCount} queued collection(s) to the dashboard.`);
    }
    setSyncingQueue(false);
  }, [syncingQueue]);

  useEffect(() => {
    if (!prefillArea) {
      const savedArea = window.localStorage.getItem(STORAGE_AREA_KEY);
      if (savedArea) {
        setArea(savedArea);
      }
    }
    const savedDate = window.localStorage.getItem(STORAGE_DATE_KEY);
    if (savedDate) {
      setOccurredOn(savedDate);
    }
    setPendingQueue(readOfflineQueue<CollectionPayload>(OFFLINE_QUEUE_KEY));

    const onOnline = () => {
      void syncPendingQueue();
    };
    window.addEventListener("online", onOnline);
    return () => window.removeEventListener("online", onOnline);
  }, [prefillArea, syncPendingQueue]);

  function handleCategoryChange(slug: string) {
    setCategorySlug(slug);
    const found = categories.find((cat) => cat.slug === slug);
    if (found) {
      setUnit(found.defaultUnit === "count" ? "count" : "kg");
    }
  }

  function startEdit(row: CollectionRowItem) {
    setEditingId(row.id);
    setOccurredOn(row.occurredOn);
    setArea(row.area);
    setCategorySlug(row.categorySlug);
    setUnit(row.unit === "count" ? "count" : "kg");
    setWeightKg(row.weightKg !== null ? String(row.weightKg) : "");
    setItemCount(row.itemCount !== null ? String(row.itemCount) : "");
    setDivertedKg(String(row.divertedKg));
    setDonorFamilyCount(String(row.donorFamilyCount));
    setEventId(row.eventId ?? "");
    setNotes(row.notes ?? "");
    setError(null);
    setSavedNotice(null);
  }

  function cancelEdit() {
    setEditingId(null);
    resetInputsAfterSave(true);
  }

  async function submitEntry(addAnother: boolean) {
    if (saving) {
      return;
    }
    setSaving(true);
    setError(null);
    setSavedNotice(null);

    const parsedWeight = unit === "kg" ? Number(weightKg) : null;
    const parsedCount = unit === "count" ? Number(itemCount) : null;
    const parsedDiverted =
      divertedKg.trim().length > 0
        ? Number(divertedKg)
        : unit === "kg" && parsedWeight
          ? parsedWeight
          : 0;

    const payloadBody: CollectionPayload = {
      occurredOn,
      area,
      categorySlug,
      unit,
      weightKg: parsedWeight,
      itemCount: parsedCount,
      divertedKg: parsedDiverted,
      donorFamilyCount: Number(donorFamilyCount) || 0,
      pickupRequestId: prefillPickupId || null,
      eventId: eventId || null,
      notes,
    };

    if (!editingId && typeof navigator !== "undefined" && !navigator.onLine) {
      const updated = pushOfflineQueue(OFFLINE_QUEUE_KEY, payloadBody);
      setPendingQueue(updated);
      setSavedNotice("Offline: entry saved locally and will sync when you reconnect.");
      resetInputsAfterSave(addAnother);
      setSaving(false);
      return;
    }

    try {
      const response = await fetch("/api/admin/collections", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingId ? { id: editingId, ...payloadBody } : payloadBody),
      });

      const payload = (await response.json()) as {
        error?: string;
        item?: ApiCollectionItem;
      };

      if (!response.ok || !payload.item) {
        setError(payload.error ?? "Could not save entry. Check inputs and try again.");
        setSaving(false);
        return;
      }

      window.localStorage.setItem(STORAGE_AREA_KEY, area);
      window.localStorage.setItem(STORAGE_DATE_KEY, occurredOn);

      const savedRow = toRowItem(payload.item);
      if (editingId) {
        setRows((prev) => prev.map((r) => (r.id === editingId ? savedRow : r)));
        setEditingId(null);
        setSavedNotice("Collection updated and recorded in audit_log.");
        resetInputsAfterSave(true);
      } else {
        setRows((prev) => [savedRow, ...prev]);
        setSavedNotice("Collection logged and dashboard updated.");
        resetInputsAfterSave(addAnother);
      }
      setSaving(false);
    } catch {
      if (!editingId) {
        const updated = pushOfflineQueue(OFFLINE_QUEUE_KEY, payloadBody);
        setPendingQueue(updated);
        setSavedNotice("Connection lost: entry queued offline for one-tap retry.");
        resetInputsAfterSave(addAnother);
      } else {
        setError("Network error while updating. Tap Update Entry to retry.");
      }
      setSaving(false);
    }
  }

  function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void submitEntry(false);
  }

  async function handleDelete(id: string) {
    const response = await fetch("/api/admin/collections", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (response.ok) {
      setRows((prev) => prev.filter((item) => item.id !== id));
      if (editingId === id) {
        cancelEdit();
      }
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <form
        onSubmit={handleFormSubmit}
        className="space-y-4 rounded-2xl border border-line bg-card p-5 shadow-card lg:col-span-2"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-ink">
            {editingId ? "Edit Collection" : "Log Collection"}
          </h2>
          {editingId ? (
            <button
              type="button"
              onClick={cancelEdit}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-line bg-bg px-2.5 text-xs font-bold text-muted hover:text-ink"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cancel</span>
            </button>
          ) : null}
        </div>

        {pendingQueue.length > 0 ? (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-gold bg-gold/20 p-3 text-xs font-semibold text-ink">
            <span className="inline-flex items-center gap-1.5">
              <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{pendingQueue.length} offline entry pending sync</span>
            </span>
            <button
              type="button"
              disabled={syncingQueue}
              onClick={() => void syncPendingQueue()}
              className="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-ink bg-card px-2.5 font-bold text-ink disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${syncingQueue ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>{syncingQueue ? "Syncing..." : "Retry Pending"}</span>
            </button>
          </div>
        ) : null}

        {prefillPickupId && !editingId ? (
          <p className="rounded-xl bg-gold/25 p-3 text-xs font-semibold text-ink">
            Linked to collected pickup request ({prefillPickupId.slice(0, 8)}…)
          </p>
        ) : null}

        {error ? (
          <div
            role="alert"
            className="rounded-xl bg-danger/10 p-3 text-sm font-semibold text-danger"
          >
            {error}
          </div>
        ) : null}

        {savedNotice ? (
          <div className="flex items-center gap-2 rounded-xl bg-success/15 p-3 text-sm font-semibold text-success">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{savedNotice}</span>
          </div>
        ) : null}

        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm font-bold text-ink">
            Date *
            <input
              type="date"
              required
              value={occurredOn}
              onChange={(e) => setOccurredOn(e.target.value)}
              className="mt-1 min-h-[46px] w-full rounded-xl border border-line bg-bg px-3 text-base"
            />
          </label>
          <label className="block text-sm font-bold text-ink">
            Families
            <input
              type="number"
              min={0}
              value={donorFamilyCount}
              onChange={(e) => setDonorFamilyCount(e.target.value)}
              className="mt-1 min-h-[46px] w-full rounded-xl border border-line bg-bg px-3 text-base"
            />
          </label>
        </div>

        <label className="block text-sm font-bold text-ink">
          Area / Locality *
          <input
            type="text"
            required
            placeholder="e.g., Dharampeth, Nagpur"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="mt-1 min-h-[46px] w-full rounded-xl border border-line bg-bg px-3 text-base"
          />
        </label>

        <label className="block text-sm font-bold text-ink">
          Item Category *
          <select
            value={categorySlug}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="mt-1 min-h-[46px] w-full rounded-xl border border-line bg-bg px-3 text-base"
          >
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.nameEn}
              </option>
            ))}
          </select>
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm font-bold text-ink">
            Unit
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value === "count" ? "count" : "kg")}
              className="mt-1 min-h-[46px] w-full rounded-xl border border-line bg-bg px-3 text-base"
            >
              <option value="kg">Kilograms (kg)</option>
              <option value="count">Item count</option>
            </select>
          </label>

          {unit === "kg" ? (
            <label className="block text-sm font-bold text-ink">
              Weight (kg) *
              <input
                type="number"
                step="0.1"
                min="0.1"
                required
                value={weightKg}
                onChange={(e) => {
                  setWeightKg(e.target.value);
                  setDivertedKg(e.target.value);
                }}
                className="mt-1 min-h-[46px] w-full rounded-xl border border-line bg-bg px-3 text-base"
              />
            </label>
          ) : (
            <label className="block text-sm font-bold text-ink">
              Count *
              <input
                type="number"
                step="1"
                min="1"
                required
                value={itemCount}
                onChange={(e) => setItemCount(e.target.value)}
                className="mt-1 min-h-[46px] w-full rounded-xl border border-line bg-bg px-3 text-base"
              />
            </label>
          )}
        </div>

        <label className="block text-sm font-bold text-ink">
          Diverted from Landfill (kg)
          <input
            type="number"
            step="0.1"
            min="0"
            value={divertedKg}
            onChange={(e) => setDivertedKg(e.target.value)}
            placeholder={unit === "kg" ? "Defaults to weight" : "0 if count-only"}
            className="mt-1 min-h-[46px] w-full rounded-xl border border-line bg-bg px-3 text-base"
          />
        </label>

        {events.length > 0 ? (
          <label className="block text-sm font-bold text-ink">
            Linked Event / Drive (optional)
            <select
              value={eventId}
              onChange={(e) => setEventId(e.target.value)}
              className="mt-1 min-h-[46px] w-full rounded-xl border border-line bg-bg px-3 text-base"
            >
              <option value="">None (regular pickup/camp)</option>
              {events.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.titleEn}
                </option>
              ))}
            </select>
          </label>
        ) : null}

        <label className="block text-sm font-bold text-ink">
          Notes (optional)
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="mt-1 min-h-[46px] w-full rounded-xl border border-line bg-bg px-3 text-base"
          />
        </label>

        {editingId ? (
          <button
            type="submit"
            disabled={saving}
            className="min-h-[48px] w-full rounded-xl border-2 border-ink bg-gold px-4 text-sm font-bold text-ink disabled:opacity-60"
          >
            {saving ? "Updating..." : "Update Entry"}
          </button>
        ) : (
          <div className="grid gap-2 sm:grid-cols-2">
            <button
              type="submit"
              disabled={saving}
              className="min-h-[48px] rounded-xl border-2 border-ink bg-gold px-4 text-sm font-bold text-ink disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Entry"}
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => void submitEntry(true)}
              className="min-h-[48px] rounded-xl border border-ink bg-card px-4 text-sm font-bold text-ink hover:bg-bg disabled:opacity-60"
            >
              Save &amp; Add Another
            </button>
          </div>
        )}
      </form>

      <section className="rounded-2xl border border-line bg-card p-5 shadow-card lg:col-span-3">
        <h2 className="font-display text-xl font-bold text-ink">Recent Collections</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[500px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-muted">
                <th className="py-2 pr-2 font-semibold">Date</th>
                <th className="py-2 pr-2 font-semibold">Area</th>
                <th className="py-2 pr-2 font-semibold">Category</th>
                <th className="py-2 pr-2 font-semibold">Qty</th>
                <th className="py-2 pr-2 font-semibold">Source</th>
                <th className="py-2 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-b border-line/60">
                  <td className="py-2.5 pr-2 font-semibold">{row.occurredOn}</td>
                  <td className="py-2.5 pr-2">{row.area}</td>
                  <td className="py-2.5 pr-2">{row.categorySlug}</td>
                  <td className="py-2.5 pr-2 font-semibold">
                    {row.unit === "kg" ? `${row.weightKg ?? 0} kg` : `${row.itemCount ?? 0} pcs`}
                  </td>
                  <td className="py-2.5 pr-2 text-xs text-muted">{row.source}</td>
                  <td className="py-2.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => startEdit(row)}
                        aria-label={`Edit collection ${row.id}`}
                        className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-ink hover:bg-surface"
                      >
                        <Pencil className="h-4 w-4" aria-hidden="true" />
                      </button>
                      {role === "admin" ? (
                        <button
                          type="button"
                          onClick={() => void handleDelete(row.id)}
                          aria-label={`Delete collection ${row.id}`}
                          className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-danger hover:bg-danger/10"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-muted">
                    No collections logged yet.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
