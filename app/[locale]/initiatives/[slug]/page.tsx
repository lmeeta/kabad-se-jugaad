import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { PageHero } from "@/components/ui/PageHero";
import { getInitiativeBySlug, INITIATIVES } from "@/lib/content/initiatives";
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
  const initiative = getInitiativeBySlug(slug);
  if (!initiative) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "initiatives" });
  const navT = await getTranslations({ locale, namespace: "nav" });

  return (
    <div className="space-y-8 pb-8">
      <PageHero
        eyebrow={initiative.tag}
        title={initiative.title}
        subtitle={initiative.summary}
        homeLabel={navT("home")}
        breadcrumbCurrent={initiative.title}
      />

      <div className="mx-auto max-w-4xl space-y-6 px-4">
        <Link
          href="/initiatives"
          className="inline-flex min-h-[44px] items-center text-sm font-bold text-pink hover:underline"
        >
          ← {t("title")}
        </Link>

        <article className="glass-card rounded-3xl border p-6 sm:p-8">
          <p className="inline-block rounded-full bg-surface px-3 py-1 text-xs font-extrabold text-ink">
            {initiative.statusNote}
          </p>

          <ul className="mt-5 space-y-3 text-base text-ink">
            {initiative.highlights.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-pink" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="glass-surface mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-5">
            <p className="text-sm font-bold text-ink">{t("requestHelpNote")}</p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/pickup"
                className="motion-lift glass-btn-gold inline-flex min-h-[44px] items-center rounded-xl px-4 text-sm font-extrabold text-ink"
              >
                {navT("requestPickup")}
              </Link>
              <Link
                href="/contact"
                className="glass-btn inline-flex min-h-[44px] items-center rounded-xl border px-4 text-sm font-bold text-ink"
              >
                {navT("contact")}
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
