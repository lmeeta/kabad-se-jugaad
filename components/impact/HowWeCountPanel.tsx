import { ArrowRight, BookOpenCheck, Database, Scale, ShieldCheck, Users } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/lib/i18n/routing";

type HowWeCountPanelProps = {
  showFullLink?: boolean;
};

export function HowWeCountPanel({ showFullLink = true }: HowWeCountPanelProps) {
  const t = useTranslations("dashboard.howWeCount");

  const items = [
    { num: "01", icon: Scale, title: t("collectedTitle"), body: t("collectedBody") },
    { num: "02", icon: Database, title: t("baselineTitle"), body: t("baselineBody") },
    { num: "03", icon: Users, title: t("beneficiaryTitle"), body: t("beneficiaryBody") },
  ];

  return (
    <section id="how-we-count" className="glass-card rounded-3xl border p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-gold">
            <BookOpenCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
              {t("title")}
            </h2>
            <p className="mt-1 text-sm text-muted sm:text-base">{t("subtitle")}</p>
          </div>
        </div>
        {showFullLink ? (
          <Link
            href="/impact#how-we-count"
            className="glass-btn group inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 text-sm font-bold text-pink"
          >
            <span>{t("readFullLink")}</span>
            <ArrowRight className="arrow-slide h-4 w-4" aria-hidden="true" />
          </Link>
        ) : null}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.num}
              className="card-interactive glass-surface group rounded-2xl border p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-xs font-extrabold uppercase tracking-widest text-pink">
                  Rule {item.num}
                </span>
                <span className="icon-spring flex h-9 w-9 items-center justify-center rounded-xl bg-card text-ink shadow-card">
                  <Icon className="h-4 w-4 text-teal" aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-2 font-display text-lg font-extrabold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-center gap-2.5 rounded-2xl border border-teal/30 bg-teal/10 px-4 py-3 text-sm font-semibold text-ink">
        <ShieldCheck className="h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
        <p>{t("methodNote")}</p>
      </div>
    </section>
  );
}
