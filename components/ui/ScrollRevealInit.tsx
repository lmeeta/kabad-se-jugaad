"use client";

import { useEffect } from "react";

import { usePathname } from "@/lib/i18n/routing";

export function ScrollRevealInit() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    if (!prefersMotion) {
      return;
    }

    document.documentElement.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "true");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" },
    );

    const scanTargets = () => {
      const targets = Array.from(
        document.querySelectorAll<HTMLElement>(".reveal-section:not([data-revealed='true'])"),
      );
      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.98) {
          el.setAttribute("data-revealed", "true");
        } else {
          observer.observe(el);
        }
      }
    };

    scanTargets();
    const rafId = window.requestAnimationFrame(scanTargets);

    const mutationObserver = new MutationObserver(() => {
      scanTargets();
    });
    const rootNode = document.getElementById("main-content") ?? document.body;
    mutationObserver.observe(rootNode, { childList: true, subtree: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      mutationObserver.disconnect();
      observer.disconnect();
      document.documentElement.classList.remove("reveal-ready");
    };
  }, [pathname]);

  return null;
}
