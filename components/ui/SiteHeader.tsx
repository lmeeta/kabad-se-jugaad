"use client";

import { ArrowUpRight, ChevronDown, Menu, Truck, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Link, usePathname } from "@/lib/i18n/routing";

export function SiteHeader() {
  const locale = useLocale();
  const isHi = locale === "hi";
  const t = useTranslations("nav");
  const siteT = useTranslations("site");
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [communityOpen, setCommunityOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setCommunityOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setCommunityOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCommunityOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const navItems = [
    { href: "/", label: t("home") },
    { href: "/impact", label: t("fullDashboard") },
    { href: "/how-it-works", label: t("howItWorks") },
    { href: "/initiatives", label: t("initiatives") },
    { href: "/about", label: t("about") },
    { href: "/contact", label: t("contact") },
  ] as const;

  const communityItems = [
    { href: "/events", label: t("events") },
    { href: "/gallery", label: t("gallery") },
    { href: "/volunteer", label: t("volunteer") },
    { href: "/stories", label: t("stories") },
    { href: "/reports", label: t("reports") },
  ] as const;

  const isCommunityActive = communityItems.some((item) => pathname.startsWith(item.href));

  return (
    <header
      className={`fixed inset-x-0 z-40 px-3 transition-all duration-300 sm:px-5 lg:px-8 ${
        scrolled ? "top-2" : "top-3"
      }`}
    >
      <div
        className={`glass-card mx-auto flex max-w-[1840px] items-center justify-between gap-3 rounded-full border px-3 transition-all duration-300 sm:px-4 lg:px-5 ${
          scrolled
            ? "h-[54px] bg-card/80 shadow-elevated backdrop-blur-2xl"
            : "h-[60px] bg-card/50 backdrop-blur-2xl"
        }`}
      >
        <Link
          href="/"
          className="group flex min-h-[40px] shrink-0 items-center gap-2.5 rounded-full pr-2 text-ink transition-transform duration-200 hover:-translate-y-0.5"
          onClick={() => setMenuOpen(false)}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink via-gold to-grass p-[2px] shadow-card transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:shadow-[0_0_16px_rgb(var(--color-pink)/0.38)]">
            <span className="flex h-full w-full items-center justify-center rounded-full bg-ink text-gold transition-colors duration-200 group-hover:text-white">
              <Truck className="h-4 w-4" aria-hidden="true" />
            </span>
          </span>
          <span className="flex items-center gap-2 whitespace-nowrap">
            <span className="font-display text-base font-extrabold leading-none tracking-tight text-ink transition-colors duration-200 group-hover:text-pink sm:text-lg">
              {siteT("brandName")}
            </span>
            <span className="hidden rounded-full border border-pink/25 bg-pink/10 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-pink transition-colors duration-200 group-hover:border-pink/45 group-hover:bg-pink/20 xl:inline-flex">
              {isHi ? "नागपुर" : "Nagpur"}
            </span>
          </span>
        </Link>

        <nav
          className="glass-btn hidden items-center gap-0.5 rounded-full border p-1 lg:flex"
          aria-label="Primary"
        >
          {navItems.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group relative inline-flex min-h-[34px] items-center gap-2 whitespace-nowrap rounded-full px-3 text-[13.5px] font-bold transition-all duration-200 ${
                  active
                    ? "border border-pink/30 bg-gradient-to-r from-pink/15 via-gold/20 to-grass/15 text-ink shadow-sm hover:-translate-y-0.5 hover:border-pink/50 hover:shadow-[0_4px_14px_-2px_rgb(var(--color-pink)/0.25)]"
                    : "text-ink/75 hover:-translate-y-0.5 hover:bg-card/85 hover:text-ink hover:shadow-sm"
                }`}
              >
                {active ? (
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-pink shadow-[0_0_8px_rgb(var(--color-pink))] transition-transform duration-200 group-hover:scale-125"
                    aria-hidden="true"
                  />
                ) : null}
                <span>{item.label}</span>
                {!active ? (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-3 bottom-1 h-0.5 origin-center scale-x-0 rounded-full bg-gradient-to-r from-pink via-gold to-grass transition-transform duration-200 group-hover:scale-x-100"
                  />
                ) : null}
              </Link>
            );
          })}

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={communityOpen}
              aria-haspopup="menu"
              onClick={() => setCommunityOpen((prev) => !prev)}
              className={`inline-flex min-h-[34px] items-center gap-1 whitespace-nowrap rounded-full px-3 text-[13.5px] font-bold transition-all duration-200 ${
                isCommunityActive
                  ? "border border-pink/30 bg-gradient-to-r from-pink/15 via-gold/20 to-grass/15 text-ink shadow-sm"
                  : "text-ink/75 hover:bg-card/85 hover:text-ink"
              }`}
            >
              <span>{t("community")}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${communityOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            {communityOpen ? (
              <div
                role="menu"
                className="glass-card absolute right-0 top-[calc(100%+10px)] w-56 rounded-2xl border p-2 shadow-elevated backdrop-blur-2xl"
              >
                {communityItems.map((sub) => {
                  const subActive = pathname.startsWith(sub.href);
                  return (
                    <Link
                      key={sub.href}
                      role="menuitem"
                      href={sub.href}
                      onClick={() => setCommunityOpen(false)}
                      className={`flex min-h-[38px] items-center rounded-xl px-3 text-sm font-bold transition-colors ${
                        subActive ? "bg-pink/15 text-pink" : "text-ink hover:bg-surface/80"
                      }`}
                    >
                      {sub.label}
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <LanguageSwitcher />
          <Link
            href="/pickup"
            aria-current={pathname.startsWith("/pickup") ? "page" : undefined}
            className="motion-lift glass-btn-pink nav-cta-sheen group inline-flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-sm font-extrabold text-white transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_12px_28px_-4px_rgb(var(--color-pink)/0.55)] active:scale-[0.98]"
          >
            <span>{t("requestPickup")}</span>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <button
          type="button"
          className="glass-btn inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border text-ink transition-transform duration-200 hover:scale-105 active:scale-95 lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-site-menu"
          aria-label={t("menu")}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen ? (
        <div
          id="mobile-site-menu"
          className="glass-card mx-auto mt-2 max-w-[1840px] rounded-3xl border px-4 pb-5 pt-3 shadow-elevated lg:hidden"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <LanguageSwitcher />
            <Link
              href="/pickup"
              onClick={() => setMenuOpen(false)}
              className="glass-btn-pink inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-sm font-extrabold text-white"
            >
              <span>{t("requestPickup")}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <nav className="grid grid-cols-2 gap-2" aria-label="Mobile navigation">
            {[...navItems, ...communityItems].map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border px-3.5 text-sm font-bold transition-colors ${
                    active
                      ? "border-pink/30 bg-gradient-to-r from-pink/15 via-gold/20 to-grass/15 text-ink shadow-sm"
                      : "border-line/60 bg-card/45 text-ink hover:bg-card/75"
                  }`}
                >
                  {active ? (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-pink shadow-[0_0_8px_rgb(var(--color-pink))]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
