import { CheckCircle2, MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Link } from "@/lib/i18n/routing";

export default async function ThankYouPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ type?: string }>;
}) {
  const { locale } = await params;
  const { type } = await searchParams;
  const t = await getTranslations({ locale, namespace: "thankYou" });
  const title =
    type === "contact"
      ? t("contactTitle")
      : type === "volunteer"
        ? t("volunteerTitle")
        : type === "event"
          ? t("eventTitle")
          : t("pickupTitle");
  const body =
    type === "contact"
      ? t("contactBody")
      : type === "volunteer"
        ? t("volunteerBody")
        : type === "event"
          ? t("eventBody")
          : t("pickupBody");
  const whatsappChannel = process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL;

  return (
    <div className="mx-auto max-w-xl px-4 pb-14 pt-28 sm:pt-32">
      <div className="glass-card rounded-3xl border p-8 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/25 text-ink">
          <CheckCircle2 className="h-8 w-8 text-pink" aria-hidden="true" />
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-ink">{title}</h1>
        <p className="mt-3 text-base text-muted">{body}</p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="motion-lift glass-btn-gold inline-flex min-h-[48px] items-center justify-center rounded-xl px-5 text-sm font-bold text-ink"
          >
            {t("backToDashboard")}
          </Link>
          {whatsappChannel ? (
            <a
              href={whatsappChannel}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-btn inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border px-5 text-sm font-bold text-ink"
            >
              <MessageCircle className="h-4 w-4 text-pink" aria-hidden="true" />
              <span>{t("joinWhatsapp")}</span>
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
