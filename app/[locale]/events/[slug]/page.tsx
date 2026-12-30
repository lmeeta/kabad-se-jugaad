import { CalendarDays, MapPin } from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { EventRegistrationForm } from "@/components/forms/EventRegistrationForm";
import { PageHero } from "@/components/ui/PageHero";
import { getPublicEventBySlug } from "@/lib/content/participation";
import { formatIstDate } from "@/lib/impact/metrics";

export const revalidate = 120;

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const event = await getPublicEventBySlug(slug, locale);
  if (!event) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "eventsPage" });
  const navT = await getTranslations({ locale, namespace: "nav" });
  const isUpcoming = !event.isPast && event.startsAt >= new Date().toISOString();

  return (
    <div className="space-y-10 pb-10">
      <PageHero
        eyebrow={formatIstDate(event.startsAt, locale)}
        title={event.title}
        subtitle={event.summary || event.location}
        homeLabel={navT("home")}
        breadcrumbCurrent={event.title}
      />

      <div className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {event.coverImageUrl ? (
            <div className="glass-card overflow-hidden rounded-3xl border p-2">
              {/* eslint-disable-next-line @next/next/no-img-element -- dynamic Supabase upload URL */}
              <img
                src={event.coverImageUrl}
                alt={event.title}
                className="aspect-[16/9] w-full rounded-2xl object-cover"
              />
            </div>
          ) : null}

          <div className="glass-card space-y-4 rounded-3xl border p-6">
            <div className="flex flex-wrap gap-4 text-sm font-bold text-ink">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4 text-pink" aria-hidden="true" />
                {formatIstDate(event.startsAt, locale)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-teal" aria-hidden="true" />
                {event.location}
              </span>
            </div>
            {event.description ? (
              <p className="whitespace-pre-line text-base leading-relaxed text-muted">
                {event.description}
              </p>
            ) : null}
          </div>

          {event.impact &&
          (event.impact.collectedKg > 0 ||
            event.impact.distributedKg > 0 ||
            event.impact.beneficiariesReached > 0) ? (
            <section className="glass-surface rounded-3xl border p-6">
              <h2 className="font-display text-lg font-extrabold text-ink">{t("impactNote")}</h2>
              <div className="mt-3 grid grid-cols-3 gap-3">
                <div className="glass-card rounded-2xl border p-3.5">
                  <p className="text-[11px] font-bold uppercase text-muted">Collected</p>
                  <p className="font-display text-xl font-extrabold text-ink">
                    {event.impact.collectedKg} kg
                  </p>
                </div>
                <div className="glass-card rounded-2xl border p-3.5">
                  <p className="text-[11px] font-bold uppercase text-muted">Distributed</p>
                  <p className="font-display text-xl font-extrabold text-teal">
                    {event.impact.distributedKg} kg
                  </p>
                </div>
                <div className="glass-card rounded-2xl border p-3.5">
                  <p className="text-[11px] font-bold uppercase text-muted">People Helped</p>
                  <p className="font-display text-xl font-extrabold text-pink">
                    {event.impact.beneficiariesReached}
                  </p>
                </div>
              </div>
            </section>
          ) : null}

          {event.galleryUrls.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {event.galleryUrls.map((url, idx) => (
                <div key={url} className="glass-card overflow-hidden rounded-2xl border p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element -- dynamic Supabase upload URL */}
                  <img
                    src={url}
                    alt={`${event.title} photo ${idx + 1}`}
                    loading="lazy"
                    className="aspect-[4/3] w-full rounded-xl object-cover"
                  />
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <aside className="lg:col-span-5">
          {isUpcoming ? (
            <div className="space-y-3">
              <div className="px-1">
                <h2 className="font-display text-2xl font-extrabold text-ink">{t("rsvpTitle")}</h2>
                <p className="text-sm text-muted">{t("rsvpSubtitle")}</p>
              </div>
              <EventRegistrationForm eventId={event.id} />
            </div>
          ) : (
            <div className="glass-surface rounded-3xl border p-6">
              <h2 className="font-display text-xl font-extrabold text-ink">{t("pastTitle")}</h2>
              <p className="mt-2 text-sm text-muted">{t("emptyUpcoming")}</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
