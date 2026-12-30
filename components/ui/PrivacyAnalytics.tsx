import Script from "next/script";

const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim();
const UMAMI_WEBSITE_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim();
const UMAMI_SRC = process.env.NEXT_PUBLIC_UMAMI_SRC?.trim() || "https://cloud.umami.is/script.js";

/** Loads cookie-free analytics (Plausible or Umami) only when explicitly configured via env. */
export function PrivacyAnalytics() {
  return (
    <>
      {PLAUSIBLE_DOMAIN ? (
        <Script
          defer
          data-domain={PLAUSIBLE_DOMAIN}
          src="https://plausible.io/js/script.js"
          strategy="afterInteractive"
        />
      ) : null}
      {UMAMI_WEBSITE_ID ? (
        <Script
          defer
          data-website-id={UMAMI_WEBSITE_ID}
          src={UMAMI_SRC}
          strategy="afterInteractive"
        />
      ) : null}
    </>
  );
}
