import { CheckCircle2, Route } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { PickupRequestForm } from "@/components/forms/PickupRequestForm";
import { PageHero } from "@/components/ui/PageHero";
import { Link } from "@/lib/i18n/routing";
import { getLocalizedCategoryName, getPublicImpactSnapshot } from "@/lib/impact/metrics";

const FALLBACK_CATEGORIES = [
  { slug: "clothes", label: "Clothes & Blankets" },
  { slug: "books_toys", label: "Books, Bags & Toys" },
  { slug: "utensils", label: "Utensils & Kitchenware" },
  { slug: "furniture", label: "Furniture & Woodwork" },
  { slug: "plastic_goods", label: "Plastic Household Goods" },
  { slug: "cycles", label: "Bicycles (Cycle Bank)" },
  { slug: "electronics", label: "Small Appliances & Electronics" },
  { slug: "household_misc", label: "Other Household Essentials" },
];

const FALLBACK_CATEGORIES_HI = [
  { slug: "clothes", label: "कपड़े और कंबल" },
  { slug: "books_toys", label: "किताबें, बैग और खिलौने" },
  { slug: "utensils", label: "बर्तन और रसोई सामान" },
  { slug: "furniture", label: "फर्नीचर और लकड़ी सामान" },
  { slug: "plastic_goods", label: "प्लास्टिक घरेलू सामान" },
  { slug: "cycles", label: "साइकिलें (साइकिल बैंक)" },
  { slug: "electronics", label: "छोटे विद्युत उपकरण" },
  { slug: "household_misc", label: "अन्य उपयोगी घरेलू सामान" },
];

export default async function PickupPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { locale } = await params;
  const isHi = locale === "hi";
  const resolved = await searchParams;
  const t = await getTranslations({ locale, namespace: "pickup" });
  const navT = await getTranslations({ locale, namespace: "nav" });
  const snapshot = await getPublicImpactSnapshot();

  const categories =
    snapshot.byCategory.length > 0
      ? snapshot.byCategory.map((cat) => ({
          slug: cat.slug,
          label: getLocalizedCategoryName(cat, locale),
        }))
      : isHi
        ? FALLBACK_CATEGORIES_HI
        : FALLBACK_CATEGORIES;

  const initialCategory = categories.some((c) => c.slug === resolved.category)
    ? resolved.category
    : undefined;

  return (
    <div className="space-y-8 pb-8">
      <PageHero
        eyebrow={isHi ? "नागपुर डोरस्टेप संग्रह" : "Nagpur Doorstep Collection"}
        title={t("title")}
        subtitle={t("subtitle")}
        homeLabel={navT("home")}
        breadcrumbCurrent={navT("requestPickup")}
      />

      <div className="mx-auto grid max-w-[1840px] gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-8">
          <PickupRequestForm categories={categories} initialCategory={initialCategory} />
        </div>

        <aside className="space-y-5 lg:col-span-4">
          <div className="glass-card rounded-3xl border p-6">
            <h2 className="flex items-center gap-2 font-display text-xl font-extrabold text-ink">
              <CheckCircle2 className="h-5 w-5 text-teal" aria-hidden="true" />
              <span>{t("whatWeAcceptTitle")}</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink">{t("whatWeAcceptItems")}</p>
            <p className="mt-4 rounded-2xl border border-danger/25 bg-danger/10 p-3.5 text-xs font-bold text-danger">
              {t("whatWeDoNotAccept")}
            </p>
          </div>

          <div className="glass-surface rounded-3xl border border-t-4 border-t-gold p-6 text-ink">
            <h2 className="flex items-center gap-2 font-display text-xl font-extrabold text-ink">
              <Route className="h-5 w-5 text-pink" aria-hidden="true" />
              <span>{t("teaserTitle")}</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">{t("teaserSteps")}</p>
            <Link
              href="/how-it-works"
              className="motion-lift glass-btn-gold mt-4 inline-flex min-h-[44px] items-center rounded-xl px-4 text-sm font-extrabold text-ink"
            >
              {t("teaserLink")} →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
