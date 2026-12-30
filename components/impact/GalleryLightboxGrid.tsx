"use client";

import { Sparkles, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import type { PublicGalleryItem } from "@/lib/content/participation";

type GalleryLightboxGridProps = {
  items: PublicGalleryItem[];
};

export function GalleryLightboxGrid({ items }: GalleryLightboxGridProps) {
  const t = useTranslations("galleryPage");
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeItem, setActiveItem] = useState<PublicGalleryItem | null>(null);

  const categories = Array.from(new Set(items.map((item) => item.categorySlug)));
  const visible =
    selectedCategory === "all"
      ? items
      : items.filter((item) => item.categorySlug === selectedCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeItem) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeItem]);

  return (
    <div className="space-y-6">
      {categories.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`min-h-[40px] rounded-full border px-4 text-xs font-extrabold transition-colors ${
              selectedCategory === "all"
                ? "border-ink bg-ink text-gold"
                : "glass-btn text-ink hover:bg-card"
            }`}
          >
            {t("allCategories")} ({items.length})
          </button>
          {categories.map((slug) => (
            <button
              key={slug}
              type="button"
              onClick={() => setSelectedCategory(slug)}
              className={`min-h-[40px] rounded-full border px-4 text-xs font-extrabold capitalize transition-colors ${
                selectedCategory === slug
                  ? "border-pink bg-pink text-card"
                  : "glass-btn text-ink hover:bg-card"
              }`}
            >
              {slug.replace(/_/g, " ")}
            </button>
          ))}
        </div>
      ) : null}

      {visible.length === 0 ? (
        <div className="glass-surface rounded-3xl border p-8 text-center">
          <Sparkles className="mx-auto h-7 w-7 text-gold" aria-hidden="true" />
          <p className="mx-auto mt-3 max-w-xl text-sm font-medium text-muted sm:text-base">
            {t("empty")}
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveItem(item)}
              className="card-interactive glass-card group flex flex-col overflow-hidden rounded-3xl border text-left"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-surface">
                {/* eslint-disable-next-line @next/next/no-img-element -- external/Supabase storage URLs support arbitrary hostnames */}
                <img
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <span className="inline-block rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-pink">
                  {item.categorySlug.replace(/_/g, " ")}
                </span>
                <h2 className="mt-2 font-display text-xl font-extrabold text-ink">{item.title}</h2>
                <p className="mt-1.5 line-clamp-2 text-sm text-muted">{item.story}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialogRef}
        onClose={() => setActiveItem(null)}
        aria-label={activeItem?.title ?? t("title")}
        className="w-[min(92vw,760px)] rounded-3xl border border-line bg-card p-0 text-ink shadow-elevated backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
      >
        {activeItem ? (
          <div>
            <div className="relative aspect-[16/10] w-full bg-surface">
              {/* eslint-disable-next-line @next/next/no-img-element -- dynamic Supabase upload URL */}
              <img
                src={activeItem.imageUrl}
                alt={activeItem.imageAlt}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label={t("closeModal")}
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card/90 text-ink shadow-md hover:bg-card"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="space-y-4 p-6 sm:p-8">
              <div>
                <span className="inline-block rounded-full bg-surface px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-pink">
                  {activeItem.categorySlug.replace(/_/g, " ")}
                </span>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-ink sm:text-3xl">
                  {activeItem.title}
                </h3>
              </div>
              <p className="text-base leading-relaxed text-muted">{activeItem.story}</p>
              {activeItem.howtoSteps.trim().length > 0 ? (
                <div className="rounded-2xl border border-line bg-bg/70 p-4">
                  <h4 className="font-display text-base font-extrabold text-ink">
                    {t("howtoTitle")}
                  </h4>
                  <ol className="mt-2 list-inside list-decimal space-y-1 text-sm text-muted">
                    {activeItem.howtoSteps
                      .split(/\r?\n/)
                      .map((line) => line.trim())
                      .filter(Boolean)
                      .map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                  </ol>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
