"use client";

import { CheckCircle2, Trash2 } from "lucide-react";
import { type FormEvent, useEffect, useState } from "react";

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
  source: string;
  notes: string | null;
};

type CollectionLogClientProps = {
  categories: CategoryChoice[];
  initialRows: CollectionRowItem[];
  role: UserRole;
  prefillArea?: string;
  prefillPickupId?: string;
};

const STORAGE_AREA_KEY = "ksj_last_collection_area";
const STORAGE_DATE_KEY = "ksj_last_collection_date";

export function CollectionLogClient({
  categories,
  initialRows,
  role,
  prefillArea,
  prefillPickupId,
}: CollectionLogClientProps) {
  const todayIso = new Date().toISOString().slice(0, 10);
  const firstCat = categories[0];

  const [rows, setRows] = useState<CollectionRowItem[]>(initialRows);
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
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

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
  }, [prefillArea]);

  function handleCategoryChange(slug: string) {
    setCategorySlug(slug);
    const found = categories.find((cat) => cat.slug === slug);
    if (found) {
      setUnit(found.defaultUnit === "count" ? "count" : "kg");
    }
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

    try {
      const response = await fetch("/api/admin/collections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          occurredOn,
          area,
          categorySlug,
          unit,
          weightKg: parsedWeight,
          itemCount: parsedCount,
          divertedKg: parsedDiverted,
          donorFamilyCount: Number(donorFamilyCount) || 0,
          pickupRequestId: prefillPickupId || null,
          notes,
        }),
      });

      const payload = (await response.json()) as {
        error?: string;
        item?: {
          id: string;
          occurred_on: string;
          area: string;
          category_slug: string;
          unit: string;
          weight_kg: number | null;
          item_count: number | null;
          diverted_kg: number;
          donor_family_count: number;
          source: string;
          notes: string | null;
        };
      };

      if (!response.ok || !payload.item) {
        setError(payload.error ?? "Could not save entry. Check inputs and try again.");
        setSaving(false);
        return;
      }

      window.localStorage.setItem(STORAGE_AREA_KEY, area);
      window.localStorage.setItem(STORAGE_DATE_KEY, occurredOn);

      const newRow: CollectionRowItem = {
        id: payload.item.id,
        occurredOn: payload.item.occurred_on,
        area: payload.item.area,
        categorySlug: payload.item.category_slug,
        unit: payload.item.unit,
        weightKg: payload.item.weight_kg,
        itemCount: payload.item.item_count,
        divertedKg: payload.item.diverted_kg,
        donorFamilyCount: payload.item.donor_family_count,
        source: payload.item.source,
        notes: payload.item.notes,
      };

      setRows((prev) => [newRow, ...prev]);
      setSavedNotice("Collection logged and dashboard updated.");
      setWeightKg("");
      setItemCount("");
      setDivertedKg("");
      if (addAnother) {
        setNotes("");
      }
      setSaving(false);
    } catch {
      setError("Network error while saving. Your entries are still in the form—tap Save to retry.");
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
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <form
        onSubmit={handleFormSubmit}
        className="space-y-4 rounded-2xl border border-line bg-card p-5 shadow-card lg:col-span-2"
      >
        <h2 className="font-display text-xl font-bold text-ink">Log Collection</h2>

        {prefillPickupId ? (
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

        <label className="block text-sm font-bold text-ink">
          Notes (optional)
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="mt-1 min-h-[46px] w-full rounded-xl border border-line bg-bg px-3 text-base"
          />
        </label>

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
            Save & Add Another
          </button>
        </div>
      </form>

      <section className="rounded-2xl border border-line bg-card p-5 shadow-card lg:col-span-3">
        <h2 className="font-display text-xl font-bold text-ink">Recent Collections</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[460px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line text-muted">
                <th className="py-2 pr-2 font-semibold">Date</th>
                <th className="py-2 pr-2 font-semibold">Area</th>
                <th className="py-2 pr-2 font-semibold">Category</th>
                <th className="py-2 pr-2 font-semibold">Qty</th>
                <th className="py-2 font-semibold">Source</th>
                {role === "admin" ? <th className="py-2 text-right font-semibold">Del</th> : null}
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
                  {role === "admin" ? (
                    <td className="py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => void handleDelete(row.id)}
                        aria-label={`Delete collection ${row.id}`}
                        className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-danger hover:bg-danger/10"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </td>
                  ) : null}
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
