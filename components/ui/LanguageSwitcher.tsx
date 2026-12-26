"use client";

import { useLocale, useTranslations } from "next-intl";

import { LOCALES, usePathname, useRouter } from "@/lib/i18n/routing";

const SHORT_LABELS: Record<(typeof LOCALES)[number], string> = {
  en: "EN",
  hi: "हिं",
  mr: "म",
};

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("locales");
  const navT = useTranslations("nav");

  return (
    <div
      className="glass-btn inline-flex shrink-0 items-center gap-0.5 rounded-full border p-0.5"
      role="group"
      aria-label={navT("languageLabel")}
    >
      {LOCALES.map((item) => {
        const isActive = item === locale;
        return (
          <button
            key={item}
            type="button"
            title={t(item)}
            aria-label={t(item)}
            onClick={() => router.replace(pathname, { locale: item })}
            aria-pressed={isActive}
            className={`min-h-[32px] whitespace-nowrap rounded-full px-2.5 text-xs font-extrabold transition-all duration-200 ${
              isActive
                ? "border border-pink/25 bg-card/90 text-pink shadow-sm hover:border-pink/45"
                : "text-ink/75 hover:-translate-y-0.5 hover:bg-card/85 hover:text-ink hover:shadow-sm"
            }`}
          >
            {SHORT_LABELS[item]}
          </button>
        );
      })}
    </div>
  );
}
