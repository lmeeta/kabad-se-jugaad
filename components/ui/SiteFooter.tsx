import { ArrowUpRight, Mail, MapPin, Phone, ShieldCheck, Truck } from "lucide-react";
import NextLink from "next/link";
import { useLocale, useTranslations } from "next-intl";

import { Link } from "@/lib/i18n/routing";

export function SiteFooter() {
  const locale = useLocale();
  const t = useTranslations("footer");
  const navT = useTranslations("nav");
  const siteT = useTranslations("site");
  const whatsappChannel = process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL;

  const exploreLinks = [
    { href: "/", label: navT("home") },
    { href: "/impact", label: navT("fullDashboard") },
    { href: "/pickup", label: navT("requestPickup") },
    { href: "/how-it-works", label: navT("howItWorks") },
    { href: "/events", label: navT("events") },
    { href: "/gallery", label: navT("gallery") },
    { href: "/volunteer", label: navT("volunteer") },
    { href: "/reports", label: navT("reports") },
    { href: "/initiatives", label: navT("initiatives") },
    { href: "/about", label: navT("about") },
  ] as const;

  const policyLinks = [
    { href: "/policies/privacy", label: t("privacy") },
    { href: "/policies/terms", label: t("terms") },
    { href: "/policies/refund-and-cancellation", label: t("refund") },
    { href: "/contact", label: navT("contact") },
  ] as const;

  return (
    <footer className="relative overflow-hidden border-t border-white/15 bg-footer pb-24 text-[#FFFDF7] md:pb-8">
      {/* Subtle Night Blue & warm sand-gold wave accents */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M 0 95 C 360 150, 820 35, 1440 90 L 1440 320 L 0 320 Z"
          fill="rgb(45, 84, 94)"
          fillOpacity="0.45"
        />
        <path
          d="M 0 215 C 480 250, 980 150, 1440 190 L 1440 320 L 0 320 Z"
          fill="rgb(var(--color-sand))"
          fillOpacity="0.08"
        />
        <path
          d="M 620 320 C 920 275, 1180 245, 1440 230 L 1440 320 Z"
          fill="rgb(var(--color-gold))"
          fillOpacity="0.09"
        />
      </svg>

      {/* Top accent hairline */}
      <div
        aria-hidden="true"
        className="relative z-10 h-0.5 w-full bg-gradient-to-r from-coral/70 via-gold/80 to-grass/70"
      />

      <div className="relative z-10 mx-auto max-w-[1840px] px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Direct Contact */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3.5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-gold backdrop-blur-md">
                <Truck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-2xl font-extrabold leading-none text-[#FFFDF7] sm:text-3xl">
                  {siteT("brandName")}
                </p>
                <p className="mt-1.5 text-sm font-bold text-gold">{t("trustLine")}</p>
              </div>
            </div>

            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#F5E7CE]">
              {siteT("tagline")}
            </p>

            <div className="mt-5 space-y-3 text-base font-medium text-[#FFFDF7]">
              <p className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-blush" aria-hidden="true" />
                <a
                  href="mailto:amarswarupfoundation.org@gmail.com"
                  className="transition-colors hover:text-gold"
                >
                  amarswarupfoundation.org@gmail.com
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-blush" aria-hidden="true" />
                <a href="tel:+919226364553" className="transition-colors hover:text-gold">
                  +91 92263 64553
                </a>
              </p>
              <p className="flex items-center gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-blush" aria-hidden="true" />
                <span>{locale === "hi" ? "नागपुर, महाराष्ट्र" : "Nagpur, Maharashtra"}</span>
              </p>
            </div>

            {whatsappChannel ? (
              <a
                href={whatsappChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 text-sm font-bold text-[#FFFDF7] backdrop-blur-md transition-colors hover:border-gold/60 hover:text-gold"
              >
                <span>{navT("whatsappChannel")}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>

          {/* Explore Links */}
          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-extrabold uppercase tracking-widest text-blush">
              {t("quickLinks")}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-base font-semibold text-[#FFFDF7]">
              {exploreLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex min-h-[38px] items-center gap-2.5 transition-colors hover:text-gold"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-gold/60 transition-all duration-200 group-hover:w-3 group-hover:bg-gold"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies & Dark Smoked-Glass Team Portal */}
          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-extrabold uppercase tracking-widest text-blush">
              {t("policies")}
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-base font-semibold text-[#FFFDF7]">
              {policyLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[38px] items-center transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <NextLink
              href="/admin/login"
              className="group mt-6 flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-white/10 px-5 py-4 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/60 hover:bg-white/15"
            >
              <div className="flex items-center gap-3.5">
                <span className="icon-spring flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/15 text-gold">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold text-[#F5E7CE]">
                    {locale === "hi" ? "फाउंडेशन संचालन" : "Foundation Operations"}
                  </p>
                  <p className="text-base font-extrabold text-[#FFFDF7] transition-colors group-hover:text-gold">
                    {t("admin")}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-5 w-5 shrink-0 text-gold transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </NextLink>
          </div>
        </div>

        {/* Bottom Registration Strip */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-5 text-sm text-[#F5E7CE]">
          <span className="inline-flex items-center gap-2 font-semibold text-[#FFFDF7]">
            <span
              className="h-2.5 w-2.5 rounded-full bg-grass shadow-[0_0_8px_rgb(var(--color-grass))]"
              aria-hidden="true"
            />
            <span>{siteT("regBadge")}</span>
          </span>
          {locale !== "en" ? <p>{siteT("translationNotice")}</p> : <p>{siteT("foundationName")}</p>}
        </div>
      </div>
    </footer>
  );
}
