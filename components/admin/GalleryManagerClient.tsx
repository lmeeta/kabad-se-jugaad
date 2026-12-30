"use client";

import { CheckCircle2, Pencil, Trash2, X } from "lucide-react";
import { type FormEvent, useState } from "react";

import type { CategoryChoice } from "@/components/admin/CollectionLogClient";
import { ImageUploadField } from "@/components/admin/ImageUploadField";

export type AdminGalleryRow = {
  id: string;
  slug: string;
  titleEn: string;
  titleHi: string;
  titleMr: string;
  storyEn: string;
  categorySlug: string;
  howtoStepsEn: string;
  imageUrl: string;
  imageAltEn: string;
  sortOrder: number;
  isPublished: boolean;
};

type GalleryManagerClientProps = {
  categories: CategoryChoice[];
  initialItems: AdminGalleryRow[];
};

function slugifyTitle(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function GalleryManagerClient({ categories, initialItems }: GalleryManagerClientProps) {
  const [rows, setRows] = useState<AdminGalleryRow[]>(initialItems);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [slug, setSlug] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [titleHi, setTitleHi] = useState("");
  const [titleMr, setTitleMr] = useState("");
  const [storyEn, setStoryEn] = useState("");
  const [categorySlug, setCategorySlug] = useState(categories[0]?.slug ?? "clothes");
  const [howtoStepsEn, setHowtoStepsEn] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [imageAltEn, setImageAltEn] = useState("");
  const [sortOrder, setSortOrder] = useState("0");
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  function resetForm() {
    setEditingId(null);
    setSlug("");
    setTitleEn("");
    setTitleHi("");
    setTitleMr("");
    setStoryEn("");
    setCategorySlug(categories[0]?.slug ?? "clothes");
    setHowtoStepsEn("");
    setImageUrl("");
    setImageAltEn("");
    setSortOrder("0");
    setIsPublished(true);
  }

  function startEdit(item: AdminGalleryRow) {
    setEditingId(item.id);
    setSlug(item.slug);
    setTitleEn(item.titleEn);
    setTitleHi(item.titleHi);
    setTitleMr(item.titleMr);
    setStoryEn(item.storyEn);
    setCategorySlug(item.categorySlug);
    setHowtoStepsEn(item.howtoStepsEn);
    setImageUrl(item.imageUrl);
    setImageAltEn(item.imageAltEn);
    setSortOrder(String(item.sortOrder));
    setIsPublished(item.isPublished);
    setError(null);
    setNotice(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setError(null);
    setNotice(null);

    try {
      const response = await fetch("/api/admin/gallery", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(editingId ? { id: editingId } : {}),
          slug: slug || slugifyTitle(titleEn),
          titleEn,
          titleHi,
          titleMr,
          storyEn,
          categorySlug,
          howtoStepsEn,
          imageUrl,
          imageAltEn,
          sortOrder: Number(sortOrder) || 0,
          isPublished,
        }),
      });

      const payload = (await response.json()) as {
        error?: string;
        item?: {
          id: string;
          slug: string;
          title_en: string;
          title_hi: string;
          title_mr: string;
          story_en: string;
          category_slug: string;
          howto_steps_en: string;
          image_url: string;
          image_alt_en: string;
          sort_order: number;
          is_published: boolean;
        };
      };

      if (!response.ok || !payload.item) {
        setError(payload.error ?? "Could not save gallery item.");
        setSaving(false);
        return;
      }

      const mapped: AdminGalleryRow = {
        id: payload.item.id,
        slug: payload.item.slug,
        titleEn: payload.item.title_en,
        titleHi: payload.item.title_hi,
        titleMr: payload.item.title_mr,
        storyEn: payload.item.story_en,
        categorySlug: payload.item.category_slug,
        howtoStepsEn: payload.item.howto_steps_en,
        imageUrl: payload.item.image_url,
        imageAltEn: payload.item.image_alt_en,
        sortOrder: payload.item.sort_order,
        isPublished: payload.item.is_published,
      };

      if (editingId) {
        setRows((prev) => prev.map((r) => (r.id === editingId ? mapped : r)));
        setNotice("Gallery item updated.");
      } else {
        setRows((prev) => [mapped, ...prev]);
        setNotice("Upcycled creation saved.");
      }
      resetForm();
    } catch {
      setError("Network error while saving gallery item.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch("/api/admin/gallery", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setRows((prev) => prev.filter((r) => r.id !== id));
      if (editingId === id) resetForm();
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-line bg-card p-5 shadow-card lg:col-span-2"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-xl font-bold text-ink">
            {editingId ? "Edit Creation" : "Add Upcycled Creation"}
          </h2>
          {editingId ? (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-line bg-bg px-2.5 text-xs font-bold text-muted"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cancel</span>
            </button>
          ) : null}
        </div>

        {error ? (
          <div
            role="alert"
            className="rounded-xl bg-danger/10 p-3 text-sm font-semibold text-danger"
          >
            {error}
          </div>
        ) : null}

        {notice ? (
          <div className="flex items-center gap-2 rounded-xl bg-success/15 p-3 text-sm font-semibold text-success">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{notice}</span>
          </div>
        ) : null}

        <label className="block text-sm font-bold text-ink">
          Title (English) *
          <input
            type="text"
            required
            placeholder="e.g., Upcycled Cotton Tote Bag"
            value={titleEn}
            onChange={(e) => {
              setTitleEn(e.target.value);
              if (!editingId && !slug) setSlug(slugifyTitle(e.target.value));
            }}
            className="mt-1 min-h-[44px] w-full rounded-xl border border-line bg-bg px-3 text-sm"
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block text-xs font-bold text-ink">
            Title (Hindi)
            <input
              type="text"
              value={titleHi}
              onChange={(e) => setTitleHi(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-xl border border-line bg-bg px-3 text-sm"
            />
          </label>
          <label className="block text-xs font-bold text-ink">
            Title (Marathi)
            <input
              type="text"
              value={titleMr}
              onChange={(e) => setTitleMr(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-xl border border-line bg-bg px-3 text-sm"
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm font-bold text-ink">
            Category *
            <select
              value={categorySlug}
              onChange={(e) => setCategorySlug(e.target.value)}
              className="mt-1 min-h-[42px] w-full rounded-xl border border-line bg-bg px-3 text-sm"
            >
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.nameEn}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm font-bold text-ink">
            Sort Order
            <input
              type="number"
              min={0}
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="mt-1 min-h-[42px] w-full rounded-xl border border-line bg-bg px-3 text-sm"
            />
          </label>
        </div>

        <ImageUploadField
          label="Creation Photo *"
          folder="gallery"
          value={imageUrl}
          onChange={setImageUrl}
        />

        <label className="block text-sm font-bold text-ink">
          Photo Alt Text (Accessibility) *
          <input
            type="text"
            required
            placeholder="Describe what the photo shows"
            value={imageAltEn}
            onChange={(e) => setImageAltEn(e.target.value)}
            className="mt-1 min-h-[42px] w-full rounded-xl border border-line bg-bg px-3 text-sm"
          />
        </label>

        <label className="block text-sm font-bold text-ink">
          Transformation Story *
          <textarea
            rows={3}
            required
            value={storyEn}
            onChange={(e) => setStoryEn(e.target.value)}
            className="mt-1 w-full rounded-xl border border-line bg-bg p-3 text-sm"
          />
        </label>

        <label className="block text-sm font-bold text-ink">
          Optional How-To Steps (one step per line)
          <textarea
            rows={3}
            value={howtoStepsEn}
            onChange={(e) => setHowtoStepsEn(e.target.value)}
            className="mt-1 w-full rounded-xl border border-line bg-bg p-3 text-sm"
          />
        </label>

        <label className="flex items-center gap-2 text-sm font-bold text-ink">
          <input
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
            className="h-4 w-4 accent-pink"
          />
          <span>Published in Public Gallery</span>
        </label>

        <button
          type="submit"
          disabled={saving}
          className="min-h-[46px] w-full rounded-xl border-2 border-ink bg-gold px-4 text-sm font-bold text-ink disabled:opacity-60"
        >
          {saving ? "Saving..." : editingId ? "Update Creation" : "Save Creation"}
        </button>
      </form>

      <section className="space-y-3 rounded-2xl border border-line bg-card p-5 shadow-card lg:col-span-3">
        <h2 className="font-display text-xl font-bold text-ink">Gallery Items ({rows.length})</h2>
        {rows.map((item) => (
          <article
            key={item.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-bg/50 p-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-lg font-bold text-ink">{item.titleEn}</h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                    item.isPublished ? "bg-success/15 text-success" : "bg-line text-muted"
                  }`}
                >
                  {item.isPublished ? "Published" : "Draft"}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted">
                Category: <strong>{item.categorySlug}</strong> · Sort #{item.sortOrder}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => startEdit(item)}
                aria-label={`Edit ${item.titleEn}`}
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-ink hover:bg-card"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(item.id)}
                aria-label={`Delete ${item.titleEn}`}
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-danger hover:bg-danger/10"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}

        {rows.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line p-6 text-center text-sm text-muted">
            No upcycled creations added yet.
          </p>
        ) : null}
      </section>
    </div>
  );
}
