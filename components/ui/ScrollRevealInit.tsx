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
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.96) {
            // Reset only when scrolling back above so downward transitions replay cleanly
            entry.target.removeAttribute("data-revealed");
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -64px 0px" },
    );

    const observed = new WeakSet<HTMLElement>();

    const scanTargets = () => {
      const targets = Array.from(document.querySelectorAll<HTMLElement>(".reveal-section"));
      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
          el.setAttribute("data-revealed", "true");
        }
        if (!observed.has(el)) {
          observed.add(el);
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
