"use client";

import { type FormEvent, useState } from "react";

type BaselineValues = {
  asOfDate: string;
  sourceNote: string;
  collectedKg: number;
  divertedKg: number;
  distributedKg: number;
  familiesParticipating: number;
  beneficiariesReached: number;
};

type BaselineFormClientProps = {
  initial: BaselineValues;
};

export function BaselineFormClient({ initial }: BaselineFormClientProps) {
  const [asOfDate, setAsOfDate] = useState(initial.asOfDate);
  const [sourceNote, setSourceNote] = useState(initial.sourceNote);
  const [collectedKg, setCollectedKg] = useState(String(initial.collectedKg));
  const [divertedKg, setDivertedKg] = useState(String(initial.divertedKg));
  const [distributedKg, setDistributedKg] = useState(String(initial.distributedKg));
  const [families, setFamilies] = useState(String(initial.familiesParticipating));
  const [beneficiaries, setBeneficiaries] = useState(String(initial.beneficiariesReached));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) {
      return;
    }
    setSaving(true);
    setError(null);
    setSaved(false);

    try {
      const response = await fetch("/api/admin/baseline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          asOfDate,
          sourceNote,
          collectedKg: Number(collectedKg),
          divertedKg: Number(divertedKg),
          distributedKg: Number(distributedKg),
          familiesParticipating: Number(families),
          beneficiariesReached: Number(beneficiaries),
        }),
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        setError(data.error ?? "Failed to update opening baseline.");
        setSaving(false);
        return;
      }

      setSaved(true);
      setSaving(false);
    } catch {
      setError("Network error while saving baseline.");
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-line bg-card p-6 shadow-card"
    >
      <h2 className="font-display text-xl font-bold text-ink">
        Opening Cumulative Baseline (`impact_baseline`)
      </h2>

      {error ? (
        <div role="alert" className="rounded-xl bg-danger/10 p-3 text-sm font-semibold text-danger">
          {error}
        </div>
      ) : null}
      {saved ? (
        <div className="rounded-xl bg-success/15 p-3 text-sm font-semibold text-success">
          Opening baseline saved and public dashboard revalidated.
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-bold text-ink">
          Cutoff Date (`as_of_date`) *
          <input
            type="date"
            required
            value={asOfDate}
            onChange={(e) => setAsOfDate(e.target.value)}
            className="mt-1 min-h-[44px] w-full rounded-xl border border-line bg-bg px-3"
          />
        </label>
        <label className="block text-sm font-bold text-ink">
          Source Note *
          <input
            type="text"
            required
            value={sourceNote}
            onChange={(e) => setSourceNote(e.target.value)}
            className="mt-1 min-h-[44px] w-full rounded-xl border border-line bg-bg px-3"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block text-sm font-bold text-ink">
          Collected (kg) *
          <input
            type="number"
            min="0"
            step="0.01"
            required
            value={collectedKg}
            onChange={(e) => setCollectedKg(e.target.value)}
            className="mt-1 min-h-[44px] w-full rounded-xl border border-line bg-bg px-3"
          />
        </label>
        <label className="block text-sm font-bold text-ink">
          Diverted (kg) *
          <input
            type="number"
            min="0"
            step="0.01"
            required
            value={divertedKg}
            onChange={(e) => setDivertedKg(e.target.value)}
            className="mt-1 min-h-[44px] w-full rounded-xl border border-line bg-bg px-3"
          />
        </label>
        <label className="block text-sm font-bold text-ink">
          Distributed (kg) *
          <input
            type="number"
            min="0"
            step="0.01"
            required
            value={distributedKg}
            onChange={(e) => setDistributedKg(e.target.value)}
            className="mt-1 min-h-[44px] w-full rounded-xl border border-line bg-bg px-3"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-bold text-ink">
          Participating Families *
          <input
            type="number"
            min="0"
            required
            value={families}
            onChange={(e) => setFamilies(e.target.value)}
            className="mt-1 min-h-[44px] w-full rounded-xl border border-line bg-bg px-3"
          />
        </label>
        <label className="block text-sm font-bold text-ink">
          Beneficiaries Reached *
          <input
            type="number"
            min="0"
            required
            value={beneficiaries}
            onChange={(e) => setBeneficiaries(e.target.value)}
            className="mt-1 min-h-[44px] w-full rounded-xl border border-line bg-bg px-3"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="min-h-[46px] rounded-xl border-2 border-ink bg-gold px-5 text-sm font-bold text-ink disabled:opacity-60"
      >
        {saving ? "Saving..." : "Save Opening Baseline"}
      </button>
    </form>
  );
}
