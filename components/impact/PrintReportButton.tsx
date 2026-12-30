"use client";

import { Printer } from "lucide-react";

type PrintReportButtonProps = {
  label: string;
};

export function PrintReportButton({ label }: PrintReportButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="motion-lift glass-btn-gold inline-flex min-h-[42px] items-center gap-2 rounded-xl px-4 text-sm font-extrabold text-ink"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
