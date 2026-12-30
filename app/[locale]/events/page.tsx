import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PageHero } from "@/components/ui/PageHero";
import { getPublicEvents } from "@/lib/content/participation";
import { Link } from "@/lib/i18n/routing";
import { formatIstDate } from "@/lib/impact/metrics";

export const revalidate = 120;

export default async function EventsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "eventsPage" });
  const navT = await getTranslations({ locale, namespace: "nav" });
  const events = await getPublicEvents(locale);

  const nowIso = new Date().toISOString();
  const upcoming = events.filter((e) => !e.isPast && e.startsAt >= nowIso);
  const past = events.filter((e) => e.isPast || e.startsAt < nowIso);

  return (
    <div className="space-y-12 pb-10">
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        homeLabel={navT("home")}
        breadcrumbCurrent={navT("events")}
      />

      <div className="mx-auto max-w-[1440px] space-y-12 px-4 sm:px-6 lg:px-8">
        <section className="space-y-5">
          <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
            {t("upcomingTitle")}
          </h2>
          {upcoming.length === 0 ? (
            <div className="glass-surface rounded-3xl border p-8 text-center">
              <CalendarDays className="mx-auto h-7 w-7 text-gold" aria-hidden="true" />
              <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-muted sm:text-base">
                {t("emptyUpcoming")}
              </p>
              <Link
                href="/volunteer"
                className="motion-lift glass-btn-gold mt-5 inline-flex min-h-[44px] items-center rounded-xl px-5 text-sm font-extrabold text-ink"
              >
                {navT("volunteer")}
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((ev) => (
                <article
                  key={ev.id}
                  className="card-interactive glass-card flex flex-col justify-between overflow-hidden rounded-3xl border"
                >
                  <div>
                    {ev.coverImageUrl ? (
                      <div className="aspect-[16/9] w-full bg-surface">
                        {/* eslint-disable-next-line @next/next/no-img-element -- dynamic Supabase upload URL */}
                        <img
                          src={ev.coverImageUrl}
                          alt={ev.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : null}
                    <div className="p-6">
                      <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-pink">
                        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{formatIstDate(ev.startsAt, locale)}</span>
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-extrabold text-ink">
                        {ev.title}
                      </h3>
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-bold text-muted">
                        <MapPin className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
                        <span>{ev.location}</span>
                      </p>
                      {ev.summary ? <p className="mt-3 text-sm text-muted">{ev.summary}</p> : null}
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <Link
                      href={`/events/${ev.slug}`}
                      className="motion-lift glass-btn-gold inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-extrabold text-ink"
                    >
                      <span>{t("viewDetails")}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {past.length > 0 ? (
          <section className="space-y-5">
            <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
              {t("pastTitle")}
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {past.map((ev) => (
                <article
                  key={ev.id}
                  className="card-interactive glass-surface flex flex-col justify-between overflow-hidden rounded-3xl border"
                >
                  <div>
                    {ev.coverImageUrl ? (
                      <div className="aspect-[16/9] w-full bg-surface">
                        {/* eslint-disable-next-line @next/next/no-img-element -- dynamic Supabase upload URL */}
                        <img
                          src={ev.coverImageUrl}
                          alt={ev.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : null}
                    <div className="p-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-muted">
                        {formatIstDate(ev.startsAt, locale)} · {ev.location}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-extrabold text-ink">
                        {ev.title}
                      </h3>
                      {ev.summary ? <p className="mt-2 text-sm text-muted">{ev.summary}</p> : null}
                      {ev.impact &&
                      (ev.impact.collectedKg > 0 || ev.impact.beneficiariesReached > 0) ? (
                        <p className="mt-3 rounded-xl bg-card/80 px-3 py-2 text-xs font-bold text-ink">
                          {ev.impact.collectedKg} kg collected · {ev.impact.beneficiariesReached}{" "}
                          beneficiaries
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <div className="px-6 pb-6">
                    <Link
                      href={`/events/${ev.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-extrabold text-pink hover:underline"
                    >
                      <span>{t("viewDetails")}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
