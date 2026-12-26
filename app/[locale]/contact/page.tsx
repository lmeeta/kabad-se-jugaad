import { Mail, MapPin, Phone } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/ui/PageHero";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  const navT = await getTranslations({ locale, namespace: "nav" });

  return (
    <div className="space-y-8 pb-8">
      <PageHero
        eyebrow="Reach the Foundation Team"
        title={t("title")}
        subtitle={t("subtitle")}
        homeLabel={navT("home")}
        breadcrumbCurrent={navT("contact")}
      />

      <div className="mx-auto grid max-w-[1840px] gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-8">
          <ContactForm />
        </div>

        <aside className="glass-surface space-y-5 rounded-3xl border border-t-4 border-t-gold p-6 text-ink lg:col-span-4">
          <h2 className="font-display text-2xl font-extrabold text-ink">{t("directTitle")}</h2>
          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-pink" aria-hidden="true" />
              <div>
                <p className="font-bold text-ink">{t("emailLabel")}</p>
                <a
                  href="mailto:amarswarupfoundation.org@gmail.com"
                  className="break-all text-muted hover:underline"
                >
                  amarswarupfoundation.org@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-pink" aria-hidden="true" />
              <div>
                <p className="font-bold text-ink">{t("phoneLabel")}</p>
                <a href="tel:+919226364553" className="text-muted hover:underline">
                  +91 92263 64553
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-pink" aria-hidden="true" />
              <div>
                <p className="font-bold text-ink">{t("locationLabel")}</p>
                <p className="text-muted">{t("locationValue")}</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
