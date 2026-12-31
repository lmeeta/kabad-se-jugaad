import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  HeartPulse,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";
import { getTranslations } from "next-intl/server";

import { InitiativesExplorer } from "@/components/impact/InitiativesExplorer";
import { PageHero } from "@/components/ui/PageHero";
import { INITIATIVES, SEASONAL_CALENDAR } from "@/lib/content/initiatives";
import { Link } from "@/lib/i18n/routing";

const SEASON_TONES = {
  gold: "border-gold/50 bg-gold/15 text-ink",
  teal: "border-teal/35 bg-teal/10 text-teal",
  pink: "border-pink/35 bg-pink/10 text-pink",
  grass: "border-grass/50 bg-grass/15 text-ink",
} as const;

export default async function InitiativesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "initiatives" });
  const navT = await getTranslations({ locale, namespace: "nav" });

  return (
    <div className="space-y-12 pb-12 sm:space-y-14">
      <PageHero
        eyebrow="Nagpur & Gadchiroli Programmes"
        title={t("title")}
        subtitle={t("subtitle")}
        homeLabel={navT("home")}
        breadcrumbCurrent={navT("initiatives")}
      />

      <div className="mx-auto max-w-[1440px] space-y-12 px-4 sm:px-6 lg:px-8">
        {/* 1. Interactive Filterable Programme Explorer */}
        <InitiativesExplorer items={INITIATIVES} readMoreLabel={t("readMore")} />

        {/* 3. Year-Round Seasonal & Outreach Calendar */}
        <section
          aria-labelledby="seasonal-calendar-heading"
          className="reveal-section glass-surface rounded-[2rem] border p-6 sm:p-10"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="glass-btn inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-pink">
                <CalendarDays className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                <span>Annual Outreach Rhythm</span>
              </span>
              <h2
                id="seasonal-calendar-heading"
                className="mt-3 font-display text-2xl font-extrabold text-ink sm:text-3xl"
              >
                When Seasonal Drives Happen Across Nagpur &amp; Gadchiroli
              </h2>
            </div>
            <Link
              href="/events"
              className="motion-lift glass-btn group inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 text-xs font-extrabold text-ink"
            >
              <span>View Events &amp; Drives</span>
              <ArrowRight className="arrow-slide h-3.5 w-3.5 text-pink" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {SEASONAL_CALENDAR.map((slot) => (
              <article
                key={slot.season}
                className="card-interactive glass-card flex flex-col justify-between rounded-2xl border p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider ${SEASON_TONES[slot.accent]}`}
                    >
                      {slot.season}
                    </span>
                    <span className="font-mono text-xs font-bold text-muted">{slot.months}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-extrabold text-ink">
                    {slot.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{slot.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 4. Medical Bank Phase 3 Preview & Urgent Requests */}
        <section className="reveal-section glass-card grid items-center gap-6 rounded-[2rem] border p-6 sm:p-9 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-pink/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-pink">
              <HeartPulse className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Upcoming Phase 3 Portal · Medical Bank</span>
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-ink sm:text-3xl">
              Have a wheelchair, walker, or hospital bed to lend or donate?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              While the online Medical Bank booking tracker is scheduled for Phase 3, Amar Swarup
              Foundation is actively setting up inventory today. Contact our Nagpur team directly to
              donate equipment or request urgent family lending.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link
              href="/contact"
              className="motion-lift glass-btn-pink inline-flex min-h-[48px] items-center gap-2 rounded-xl px-5 text-sm font-extrabold"
            >
              <span>Contact Medical Bank Team</span>
              <ArrowRight className="arrow-slide h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/initiatives/medical-bank"
              className="motion-lift glass-btn inline-flex min-h-[48px] items-center gap-1.5 rounded-xl border px-4 text-sm font-bold text-ink"
            >
              <span>Read Details</span>
              <ArrowUpRight className="arrow-slide h-4 w-4 text-pink" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* 5. Organise a Drive / Volunteer Banner */}
        <section className="reveal-section glass-surface flex flex-wrap items-center justify-between gap-5 rounded-[2rem] border p-6 sm:p-9">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal">
              <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>Partner With Us</span>
            </span>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-ink sm:text-3xl">
              Host a collection drive at your college, society, or office
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Our team coordinates pickup transport, weighing logs, and transparent impact counts
              for group drives across Nagpur.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/pickup"
              className="motion-lift glass-btn-gold group inline-flex min-h-[48px] items-center gap-2 rounded-xl px-5 text-sm font-extrabold text-ink"
            >
              <Truck className="icon-spring h-4 w-4" aria-hidden="true" />
              <span>{navT("requestPickup")}</span>
            </Link>
            <Link
              href="/volunteer"
              className="motion-lift glass-btn group inline-flex min-h-[48px] items-center gap-2 rounded-xl border px-5 text-sm font-bold text-ink"
            >
              <Users className="h-4 w-4 text-pink" aria-hidden="true" />
              <span>{navT("volunteer")}</span>
              <ArrowRight className="arrow-slide h-4 w-4 text-pink" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
