import { ArrowUpRight, Bike, HeartPulse, Recycle, Sparkles } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PageHero } from "@/components/ui/PageHero";
import { INITIATIVES } from "@/lib/content/initiatives";
import { Link } from "@/lib/i18n/routing";

const INITIATIVE_ICONS: Record<string, typeof Recycle> = {
  "kabad-se-jugaad": Recycle,
  "cycle-bank": Bike,
  "medical-bank": HeartPulse,
  "seasonal-drives": Sparkles,
};

export default async function InitiativesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "initiatives" });
  const navT = await getTranslations({ locale, namespace: "nav" });

  return (
    <div className="space-y-10 pb-8">
      <PageHero
        eyebrow="Nagpur & Gadchiroli Programmes"
        title={t("title")}
        subtitle={t("subtitle")}
        homeLabel={navT("home")}
        breadcrumbCurrent={navT("initiatives")}
      />

      <div className="mx-auto grid max-w-[1840px] gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        {INITIATIVES.map((item, idx) => {
          const Icon = INITIATIVE_ICONS[item.slug] ?? Recycle;
          return (
            <article
              key={item.slug}
              className={`card-interactive reveal-section group reveal-stagger-${Math.min(4, idx + 1)} flex flex-col justify-between rounded-3xl border p-7 ${
                idx === 0
                  ? "glass-surface border-l-4 border-l-gold text-ink md:col-span-2"
                  : "glass-card text-ink"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${
                      idx === 0 ? "bg-gold text-ink" : "bg-surface text-pink"
                    }`}
                  >
                    {item.tag}
                  </span>
                  <span className="icon-spring flex h-11 w-11 items-center justify-center rounded-2xl bg-card text-teal shadow-card">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-ink sm:text-3xl">
                  {item.title}
                </h2>
                <p className="mt-2.5 max-w-3xl text-base text-muted">{item.summary}</p>

                <ul className="mt-4 grid gap-1.5 text-sm text-ink/85 sm:grid-cols-2">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <span className="text-xs font-bold text-muted">{item.statusNote}</span>
                <Link
                  href={`/initiatives/${item.slug}`}
                  className={`motion-lift inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 text-sm font-extrabold ${
                    idx === 0 ? "glass-btn-gold text-ink" : "glass-btn border text-pink"
                  }`}
                >
                  <span>{t("readMore")}</span>
                  <ArrowUpRight className="arrow-slide h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
