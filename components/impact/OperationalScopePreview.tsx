import {
  Armchair,
  Bike,
  BookOpen,
  Building2,
  CheckCircle2,
  Cpu,
  GraduationCap,
  MapPin,
  Package,
  Recycle,
  Shirt,
  Users,
  Utensils,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

export function OperationalScopePreview() {
  const locale = useLocale();
  const isHi = locale === "hi";
  const t = useTranslations("dashboard.scopePreview");
  const destT = useTranslations("dashboard.destinations");

  const categories = [
    { label: isHi ? "कपड़े और कंबल" : "Clothes & Blankets", icon: Shirt },
    { label: isHi ? "किताबें, बैग और खिलौने" : "Books, Bags & Toys", icon: BookOpen },
    { label: isHi ? "बर्तन और रसोई सामान" : "Utensils & Kitchenware", icon: Utensils },
    { label: isHi ? "फर्नीचर और लकड़ी सामान" : "Furniture & Woodwork", icon: Armchair },
    { label: isHi ? "प्लास्टिक घरेलू सामान" : "Plastic Household Goods", icon: Recycle },
    { label: isHi ? "साइकिलें (साइकिल बैंक)" : "Bicycles (Cycle Bank)", icon: Bike },
    { label: isHi ? "छोटे विद्युत उपकरण" : "Small Appliances", icon: Cpu },
    { label: isHi ? "आवश्यक घरेलू वस्तुएँ" : "Household Essentials", icon: Package },
  ];

  const channels = [
    { key: "individual" as const, icon: Users },
    { key: "school" as const, icon: GraduationCap },
    { key: "partner_ngo" as const, icon: Building2 },
    { key: "drive" as const, icon: Package },
    { key: "remote_outreach" as const, icon: MapPin },
  ];

  return (
    <section className="glass-card rounded-3xl border p-6 sm:p-8">
      <div className="max-w-2xl">
        <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">{t("title")}</h3>
        <p className="mt-1.5 text-sm text-muted sm:text-base">{t("subtitle")}</p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-muted">
            {t("categoriesLabel")}
          </h4>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {categories.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="card-interactive glass-surface group flex flex-col justify-between rounded-2xl border p-4"
                >
                  <span className="icon-spring flex h-10 w-10 items-center justify-center rounded-xl border border-gold/40 bg-gold/25 text-ink">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="mt-3 text-sm font-bold leading-snug text-ink">{item.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-muted">
            {t("channelsLabel")}
          </h4>
          <ul className="mt-3 space-y-2.5">
            {channels.map((ch) => {
              const Icon = ch.icon;
              return (
                <li
                  key={ch.key}
                  className="motion-lift glass-surface group flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 hover:border-pink/40"
                >
                  <div className="flex items-center gap-3">
                    <span className="icon-spring flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-pink/25 bg-pink/15 text-pink">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-bold text-ink">{destT(ch.key)}</span>
                  </div>
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
