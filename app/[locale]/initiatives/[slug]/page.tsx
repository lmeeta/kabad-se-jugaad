import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  HandHeart,
  Sparkles,
  Users,
} from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { PageHero } from "@/components/ui/PageHero";
import { getInitiativeBySlug, getInitiatives, INITIATIVES } from "@/lib/content/initiatives";
import { Link } from "@/lib/i18n/routing";

export function generateStaticParams() {
  return INITIATIVES.map((item) => ({ slug: item.slug }));
}

export default async function InitiativeDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const isHi = locale === "hi";
  const initiative = getInitiativeBySlug(slug, locale);
  if (!initiative) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "initiatives" });
  const navT = await getTranslations({ locale, namespace: "nav" });
  const siblingInitiatives = getInitiatives(locale).filter((item) => item.slug !== initiative.slug);

  return (
    <div className="space-y-10 pb-12">
      <PageHero
        eyebrow={initiative.tag}
        title={initiative.title}
        subtitle={initiative.summary}
        homeLabel={navT("home")}
        breadcrumbCurrent={initiative.title}
      />

      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6 lg:px-8">
        <Link
          href="/initiatives"
          className="glass-btn inline-flex min-h-[42px] items-center gap-2 rounded-full border px-4 text-xs font-extrabold text-pink"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t("allLink")}</span>
        </Link>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="glass-card rounded-[2rem] border p-6 sm:p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-1 text-xs font-extrabold text-ink">
              <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>{initiative.statusNote}</span>
            </span>

            <h2 className="mt-5 font-display text-2xl font-extrabold text-ink">
              {isHi ? "कार्यक्रम की मुख्य बातें" : "Programme Highlights"}
            </h2>
            <ul className="mt-4 space-y-3 text-base text-ink">
              {initiative.highlights.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-grass" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="glass-surface mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-5">
              <p className="text-sm font-bold text-ink">{t("requestHelpNote")}</p>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  href={initiative.ctaHref}
                  className="motion-lift glass-btn-gold inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 text-sm font-extrabold text-ink"
                >
                  <span>{initiative.ctaLabel}</span>
                  <ArrowRight className="arrow-slide h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="motion-lift glass-btn inline-flex min-h-[44px] items-center rounded-xl border px-4 text-sm font-bold text-ink"
                >
                  {navT("contact")}
                </Link>
              </div>
            </div>
          </article>

          <aside className="space-y-5">
            <div className="glass-surface rounded-3xl border p-6">
              <div className="flex items-center gap-2.5">
                <HandHeart className="h-5 w-5 text-pink" aria-hidden="true" />
                <h2 className="font-display text-lg font-extrabold text-ink">
                  {isHi ? "आप कैसे सहयोग कर सकते हैं" : "How You Can Contribute"}
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{initiative.howToHelp}</p>
            </div>

            <div className="glass-card rounded-3xl border p-6">
              <div className="flex items-center gap-2.5">
                <Users className="h-5 w-5 text-teal" aria-hidden="true" />
                <h2 className="font-display text-lg font-extrabold text-ink">
                  {isHi ? "किन तक लाभ पहुँचता है" : "Who It Reaches"}
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{initiative.beneficiaries}</p>
            </div>
          </aside>
        </div>

        {/* Cross-links to other Amar Swarup Foundation programmes */}
        <section className="space-y-4 pt-2">
          <h2 className="font-display text-2xl font-extrabold text-ink">
            {isHi ? "अन्य पहलें देखें" : "Explore Other Initiatives"}
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {siblingInitiatives.map((item) => (
              <Link
                key={item.slug}
                href={`/initiatives/${item.slug}`}
                className="card-interactive glass-card group flex flex-col justify-between rounded-2xl border p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal">
                      {item.tag}
                    </span>
                    <ArrowUpRight className="arrow-slide h-4 w-4 text-pink" aria-hidden="true" />
                  </div>
                  <h3 className="mt-2 font-display text-lg font-extrabold text-ink group-hover:text-pink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted">
                    {item.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
