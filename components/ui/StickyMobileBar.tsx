import { MessageCircle, Truck } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/lib/i18n/routing";

export function StickyMobileBar() {
  const t = useTranslations("nav");
  const whatsappUrl =
    process.env.NEXT_PUBLIC_WHATSAPP_CHAT_URL || process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-card/70 px-3 py-2 backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2">
        <Link
          href="/pickup"
          className="glass-btn-gold inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-3 text-sm font-bold text-ink"
        >
          <Truck className="h-4 w-4" aria-hidden="true" />
          <span>{t("requestPickup")}</span>
        </Link>
        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-btn inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3.5 text-sm font-semibold text-ink"
          >
            <MessageCircle className="h-4 w-4 text-pink" aria-hidden="true" />
            <span>{t("whatsappChat")}</span>
          </a>
        ) : (
          <Link
            href="/contact"
            className="glass-btn inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3.5 text-sm font-semibold text-ink"
          >
            <MessageCircle className="h-4 w-4 text-pink" aria-hidden="true" />
            <span>{t("contact")}</span>
          </Link>
        )}
      </div>
    </div>
  );
}
