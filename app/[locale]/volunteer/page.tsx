import { HandHeart, MessageCircle, Sparkles } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { VolunteerSignupForm } from "@/components/forms/VolunteerSignupForm";
import { PageHero } from "@/components/ui/PageHero";
import { Link } from "@/lib/i18n/routing";

export default async function VolunteerPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "volunteerPage" });
  const navT = await getTranslations({ locale, namespace: "nav" });
  const whatsappChannel = process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL;

  return (
    <div className="space-y-10 pb-10">
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        homeLabel={navT("home")}
        breadcrumbCurrent={navT("volunteer")}
      />

      <div className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <VolunteerSignupForm />
        </div>

        <aside className="space-y-5 lg:col-span-5">
          <div className="glass-surface rounded-3xl border p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/25 text-ink">
                <HandHeart className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="font-display text-xl font-extrabold text-ink">What Volunteers Do</h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>1. Weekend household collection &amp; sorting camps across Nagpur.</li>
              <li>2. Inventory checking, weighing, and smartphone entry on field drives.</li>
              <li>3. Cycle Bank prep, cloth bag workshops, and school outreach.</li>
            </ul>
          </div>

          <div className="glass-card rounded-3xl border p-6">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-pink/15 text-pink">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="font-display text-xl font-extrabold text-ink">
                {navT("events")} &amp; Updates
              </h2>
            </div>
            <p className="mt-2.5 text-sm text-muted">
              Want to jump straight into a scheduled collection camp? Explore upcoming community
              events or join our WhatsApp broadcast.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/events"
                className="motion-lift glass-btn-gold inline-flex min-h-[42px] items-center rounded-xl px-4 text-sm font-extrabold text-ink"
              >
                {navT("events")}
              </Link>
              {whatsappChannel ? (
                <a
                  href={whatsappChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-btn inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-4 text-sm font-bold text-ink"
                >
                  <MessageCircle className="h-4 w-4 text-pink" aria-hidden="true" />
                  <span>{navT("whatsappChannel")}</span>
                </a>
              ) : null}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
