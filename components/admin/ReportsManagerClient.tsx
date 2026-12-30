"use client";

import { CheckCircle2, Download, Lock, Unlock } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import type { MonthlyReportIndexRow, PeriodicDistributionWindow } from "@/lib/impact/reports";
import type { UserRole } from "@/lib/supabase/auth";

type ReportsManagerClientProps = {
  initialMonths: MonthlyReportIndexRow[];
  periodicWindows: PeriodicDistributionWindow[];
  role: UserRole;
};

export function ReportsManagerClient({
  initialMonths,
  periodicWindows,
  role,
}: ReportsManagerClientProps) {
  const [months, setMonths] = useState<MonthlyReportIndexRow[]>(initialMonths);
  const [customMonth, setCustomMonth] = useState(new Date().toISOString().slice(0, 7));
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  async function finaliseMonth(monthKey: string) {
    setBusyKey(monthKey);
    setError(null);
    setNotice(null);
    try {
      const response = await fetch("/api/admin/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ monthKey }),
      });
      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        setError(data.error ?? "Could not finalise month.");
        setBusyKey(null);
        return;
      }

      setMonths((prev) => {
        const exists = prev.some((m) => m.monthKey === monthKey);
        const nowIso = new Date().toISOString();
        if (exists) {
          return prev.map((m) =>
            m.monthKey === monthKey ? { ...m, isFinalised: true, finalisedAt: nowIso } : m,
          );
        }
        return [
          {
            monthKey,
            isFinalised: true,
            finalisedAt: nowIso,
            collectedKg: 0,
            distributedKg: 0,
            beneficiariesReached: 0,
          },
          ...prev,
        ].sort((a, b) => b.monthKey.localeCompare(a.monthKey));
      });
      setNotice(`Finalised aggregate snapshot for ${monthKey}.`);
    } catch {
      setError("Network error while finalising report.");
    } finally {
      setBusyKey(null);
    }
  }

  async function reopenMonth(monthKey: string) {
    setBusyKey(monthKey);
    setError(null);
    setNotice(null);
    try {
      const response = await fetch("/api/admin/reports", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ monthKey }),
      });
      if (!response.ok) {
        setError("Could not reopen finalised month.");
        setBusyKey(null);
        return;
      }
      setMonths((prev) =>
        prev.map((m) =>
          m.monthKey === monthKey ? { ...m, isFinalised: false, finalisedAt: null } : m,
        ),
      );
      setNotice(`Reopened ${monthKey} for adjustments.`);
    } catch {
      setError("Network error while reopening report.");
    } finally {
      setBusyKey(null);
    }
  }

  return (
    <div className="space-y-6">
      {error ? (
        <div role="alert" className="rounded-xl bg-danger/10 p-3 text-sm font-semibold text-danger">
          {error}
        </div>
      ) : null}

      {notice ? (
        <div className="flex items-center gap-2 rounded-xl bg-success/15 p-3 text-sm font-semibold text-success">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{notice}</span>
        </div>
      ) : null}

      {/* Weekly & Biweekly Internal Distribution Summaries (F2.6) */}
      <div className="grid gap-4 md:grid-cols-2">
        {periodicWindows.map((win) => (
          <section
            key={win.days}
            className="rounded-2xl border border-line bg-card p-5 shadow-card"
          >
            <h2 className="font-display text-xl font-bold text-ink">
              {win.days === 7 ? "Weekly" : "Biweekly"} Distribution Summary (Last {win.days} Days)
            </h2>
            <div className="mt-3 grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-bg p-3">
                <p className="text-[11px] font-bold uppercase text-muted">Entries</p>
                <p className="font-display text-xl font-extrabold text-ink">{win.entriesCount}</p>
              </div>
              <div className="rounded-xl bg-bg p-3">
                <p className="text-[11px] font-bold uppercase text-muted">Distributed</p>
                <p className="font-display text-xl font-extrabold text-teal">
                  {win.totalDistributedKg} kg
                </p>
              </div>
              <div className="rounded-xl bg-bg p-3">
                <p className="text-[11px] font-bold uppercase text-muted">Beneficiaries</p>
                <p className="font-display text-xl font-extrabold text-pink">
                  {win.totalBeneficiaries}
                </p>
              </div>
            </div>
            {win.byRecipientType.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {win.byRecipientType.map((item) => (
                  <span
                    key={item.recipientType}
                    className="rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-bold text-ink"
                  >
                    {item.recipientType}: {item.beneficiaries} people
                  </span>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-xs text-muted">No distribution entries in this window yet.</p>
            )}
          </section>
        ))}
      </div>

      {/* Month Finalisation Controls (Admin only) */}
      <section className="rounded-2xl border border-line bg-card p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-ink">Monthly Public Reports</h2>
            <p className="text-xs text-muted">
              Finalised months lock their aggregate snapshot cleanly with zero personal data.
            </p>
          </div>
          {role === "admin" ? (
            <div className="flex items-center gap-2">
              <input
                type="month"
                value={customMonth}
                onChange={(e) => setCustomMonth(e.target.value)}
                aria-label="Choose month to finalise"
                className="min-h-[40px] rounded-lg border border-line bg-bg px-3 text-sm"
              />
              <button
                type="button"
                disabled={!customMonth || busyKey === customMonth}
                onClick={() => void finaliseMonth(customMonth)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border-2 border-ink bg-gold px-3.5 text-xs font-bold text-ink disabled:opacity-60"
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Finalise Month</span>
              </button>
            </div>
          ) : null}
        </div>

        <div className="mt-4 space-y-2.5">
          {months.map((m) => (
            <div
              key={m.monthKey}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-bg/50 p-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-lg font-bold text-ink">{m.monthKey}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                      m.isFinalised ? "bg-success/15 text-success" : "bg-gold/25 text-ink"
                    }`}
                  >
                    {m.isFinalised ? "Finalised Snapshot" : "Open Live"}
                  </span>
                </div>
                <p className="text-xs text-muted">
                  Collected: {m.collectedKg} kg · Distributed: {m.distributedKg} kg · Beneficiaries:{" "}
                  {m.beneficiariesReached}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`/api/reports/${m.monthKey}`}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-line bg-card px-3 text-xs font-bold text-ink hover:bg-surface"
                >
                  <Download className="h-3.5 w-3.5 text-pink" aria-hidden="true" />
                  <span>CSV</span>
                </a>
                <Link
                  href={`/en/reports?month=${m.monthKey}`}
                  className="inline-flex min-h-[38px] items-center rounded-lg border border-line bg-card px-3 text-xs font-bold text-ink hover:bg-surface"
                >
                  Printable View
                </Link>
                {role === "admin" ? (
                  m.isFinalised ? (
                    <button
                      type="button"
                      disabled={busyKey === m.monthKey}
                      onClick={() => void reopenMonth(m.monthKey)}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-line bg-card px-3 text-xs font-bold text-muted hover:text-ink"
                    >
                      <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Reopen</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={busyKey === m.monthKey}
                      onClick={() => void finaliseMonth(m.monthKey)}
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-ink bg-gold px-3 text-xs font-bold text-ink"
                    >
                      <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Finalise</span>
                    </button>
                  )
                ) : null}
              </div>
            </div>
          ))}

          {months.length === 0 ? (
            <p className="rounded-xl border border-dashed border-line p-6 text-center text-sm text-muted">
              No monthly logs recorded yet. Use the month selector above to finalise any period.
            </p>
          ) : null}
        </div>
      </section>
    </div>
  );
}
