import type { ReactNode } from "react";

import { Link } from "@/lib/i18n/routing";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumbCurrent: string;
  homeLabel: string;
  aside?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumbCurrent,
  homeLabel,
  aside,
}: PageHeroProps) {
  return (
    <section className="hero-backdrop border-b border-line text-ink">
      <div className="mx-auto max-w-[1840px] px-4 pb-12 pt-24 sm:px-6 sm:pb-14 sm:pt-28 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-3 flex items-center gap-2 text-xs font-semibold text-muted"
        >
          <Link href="/" className="hover:text-pink hover:underline">
            {homeLabel}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-bold text-ink">{breadcrumbCurrent}</span>
        </nav>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="glass-btn inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider text-pink">
              {eyebrow}
            </p>
            <h1 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            <p className="mt-3 text-base text-muted sm:text-lg">{subtitle}</p>
          </div>
          {aside ? <div className="shrink-0">{aside}</div> : null}
        </div>
      </div>
    </section>
  );
}
