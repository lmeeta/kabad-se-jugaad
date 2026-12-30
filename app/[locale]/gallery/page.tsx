import { getTranslations } from "next-intl/server";

import { GalleryLightboxGrid } from "@/components/impact/GalleryLightboxGrid";
import { PageHero } from "@/components/ui/PageHero";
import { getPublicGalleryItems } from "@/lib/content/participation";

export const revalidate = 120;

export default async function GalleryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "galleryPage" });
  const navT = await getTranslations({ locale, namespace: "nav" });
  const items = await getPublicGalleryItems(locale);

  return (
    <div className="space-y-10 pb-10">
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        homeLabel={navT("home")}
        breadcrumbCurrent={navT("gallery")}
      />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <GalleryLightboxGrid items={items} />
      </div>
    </div>
  );
}
