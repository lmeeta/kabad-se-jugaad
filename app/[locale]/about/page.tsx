import { Award, Building2, ShieldCheck, Users } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PageHero } from "@/components/ui/PageHero";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  const navT = await getTranslations({ locale, namespace: "nav" });

  const detailRows = [
    { label: t("details.nameLabel"), value: t("details.nameValue") },
    { label: t("details.actLabel"), value: t("details.actValue") },
    { label: t("details.numberLabel"), value: t("details.numberValue") },
    { label: t("details.contactLabel"), value: t("details.contactValue") },
  ];

  const supporters = [
    "TCS",
    "Mahindra",
    "Nagpur Municipal Corporation (NMC)",
    "Partner NGOs & Colleges",
  ];

  return (
    <div className="space-y-10 pb-8">
      <PageHero
        eyebrow="Registered Public Trust · Nagpur"
        title={t("title")}
        subtitle={t("subtitle")}
        homeLabel={navT("home")}
        breadcrumbCurrent={navT("about")}
      />

      <div className="mx-auto max-w-5xl space-y-8 px-4">
        <section className="reveal-section card-interactive glass-card rounded-3xl border p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="icon-spring inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gold/40 bg-gold/25 text-ink">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-lg leading-relaxed text-ink">{t("overviewBody")}</p>
          </div>
        </section>

        <section className="reveal-section reveal-stagger-1 glass-surface rounded-3xl border p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="icon-spring inline-flex h-10 w-10 items-center justify-center rounded-xl border border-pink/25 bg-pink/15 text-pink">
              <Users className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-2xl font-extrabold text-ink">
              {t("supportersTitle")}
            </h2>
          </div>
          <p className="mt-3 text-base text-muted">{t("supportersBody")}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {supporters.map((name) => (
              <span
                key={name}
                className="card-interactive glass-card inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-extrabold text-ink"
              >
                <Award className="h-4 w-4 text-pink" aria-hidden="true" />
                {name}
              </span>
            ))}
          </div>
        </section>

        <section className="reveal-section reveal-stagger-2 card-interactive glass-card rounded-3xl border p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="icon-spring inline-flex h-10 w-10 items-center justify-center rounded-xl border border-teal/25 bg-teal/15 text-teal">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-2xl font-extrabold text-ink">{t("detailsTitle")}</h2>
          </div>
          <dl className="mt-4 divide-y divide-line">
            {detailRows.map((row) => (
              <div key={row.label} className="grid gap-1 py-3.5 sm:grid-cols-3">
                <dt className="text-sm font-bold text-muted">{row.label}</dt>
                <dd className="text-sm font-extrabold text-ink sm:col-span-2">{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
