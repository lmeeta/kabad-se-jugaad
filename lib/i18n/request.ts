import { getRequestConfig } from "next-intl/server";

import { type AppLocale, routing } from "@/lib/i18n/routing";
import enMessages from "@/messages/en.json";

type MessageTree = { [key: string]: string | MessageTree };

function mergeWithFallback(base: MessageTree, override: MessageTree): MessageTree {
  const result: MessageTree = { ...base };
  for (const [key, value] of Object.entries(override)) {
    const baseValue = result[key];
    if (typeof value === "string") {
      if (value.trim().length > 0) {
        result[key] = value;
      }
    } else if (value && typeof value === "object") {
      result[key] = mergeWithFallback(
        baseValue && typeof baseValue === "object" ? baseValue : {},
        value,
      );
    }
  }
  return result;
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale: AppLocale = routing.locales.includes(requested as AppLocale)
    ? (requested as AppLocale)
    : routing.defaultLocale;

  if (locale === "en") {
    return {
      locale,
      messages: enMessages,
    };
  }

  const localeModule = (await import(`@/messages/${locale}.json`)) as { default: MessageTree };
  return {
    locale,
    messages: mergeWithFallback(enMessages as MessageTree, localeModule.default),
  };
});
