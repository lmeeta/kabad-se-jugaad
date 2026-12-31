import { getTranslations } from "next-intl/server";

import { ContactWorkspace } from "@/components/forms/ContactWorkspace";
import { PageHero } from "@/components/ui/PageHero";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isHi = locale === "hi";
  const t = await getTranslations({ locale, namespace: "contact" });
  const navT = await getTranslations({ locale, namespace: "nav" });
  const whatsappChannel = process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL;

  return (
    <div className="space-y-10 pb-12">
      <PageHero
        eyebrow={isHi ? "फाउंडेशन टीम से संपर्क · नागपुर" : "Reach the Foundation Team · Nagpur"}
        title={t("title")}
        subtitle={t("subtitle")}
        homeLabel={navT("home")}
        breadcrumbCurrent={navT("contact")}
      />

      <ContactWorkspace
        directTitle={t("directTitle")}
        emailLabel={t("emailLabel")}
        phoneLabel={t("phoneLabel")}
        locationLabel={t("locationLabel")}
        locationValue={t("locationValue")}
        whatsappChannel={whatsappChannel}
      />
    </div>
  );
}
