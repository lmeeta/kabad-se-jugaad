"use client";

import { CheckCircle2, Pencil, Star, Trash2, X } from "lucide-react";
import { type FormEvent, useState } from "react";

import { ImageUploadField } from "@/components/admin/ImageUploadField";

export type AdminStoryRow = {
  id: string;
  slug: string;
  titleEn: string;
  titleHi: string;
  titleMr: string;
  summaryEn: string;
  bodyEn: string;
  featuredName: string | null;
  locationLabel: string;
  imageUrl: string | null;
  imageAlt: string;
  hasFeaturedConsent: boolean;
  isFeaturedOnDashboard: boolean;
  isPublished: boolean;
};

type StoriesManagerClientProps = {
  initialStories: AdminStoryRow[];
};

function slugifyTitle(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function StoriesManagerClient({ initialStories }: StoriesManagerClientProps) {
  const [rows, setRows] = useState<AdminStoryRow[]>(initialStories);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [slug, setSlug] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [titleHi, setTitleHi] = useState("");
  const [titleMr, setTitleMr] = useState("");
  const [summaryEn, setSummaryEn] = useState("");
  const [bodyEn, setBodyEn] = useState("");
  const [featuredName, setFeaturedName] = useState("");
  const [locationLabel, setLocationLabel] = useState("Nagpur");
  const [imageUrl, setImageUrl] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [hasFeaturedConsent, setHasFeaturedConsent] = useState(false);
  const [isFeaturedOnDashboard, setIsFeaturedOnDashboard] = useState(false);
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
    setSummaryEn("");
    setBodyEn("");
    setFeaturedName("");
    setLocationLabel("Nagpur");
    setImageUrl("");
    setImageAlt("");
    setHasFeaturedConsent(false);
    setIsFeaturedOnDashboard(false);
    setIsPublished(true);
  }

  function startEdit(item: AdminStoryRow) {
    setEditingId(item.id);
    setSlug(item.slug);
    setTitleEn(item.titleEn);
    setTitleHi(item.titleHi);
    setTitleMr(item.titleMr);
    setSummaryEn(item.summaryEn);
    setBodyEn(item.bodyEn);
    setFeaturedName(item.featuredName ?? "");
    setLocationLabel(item.locationLabel);
    setImageUrl(item.imageUrl ?? "");
    setImageAlt(item.imageAlt);
    setHasFeaturedConsent(item.hasFeaturedConsent);
    setIsFeaturedOnDashboard(item.isFeaturedOnDashboard);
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
      const response = await fetch("/api/admin/stories", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(editingId ? { id: editingId } : {}),
          slug: slug || slugifyTitle(titleEn),
          titleEn,
          titleHi,
          titleMr,
          summaryEn,
          bodyEn,
          featuredName: featuredName.trim() || null,
          locationLabel,
          imageUrl: imageUrl.trim() || null,
          imageAlt,
          hasFeaturedConsent,
          isFeaturedOnDashboard,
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
          summary_en: string;
          body_en: string;
          featured_name: string | null;
          location_label: string;
          image_url: string | null;
          image_alt: string;
          has_featured_consent: boolean;
          is_featured_on_dashboard: boolean;
          is_published: boolean;
        };
      };

      if (!response.ok || !payload.item) {
        setError(payload.error ?? "Could not save story.");
        setSaving(false);
        return;
      }

      const mapped: AdminStoryRow = {
        id: payload.item.id,
        slug: payload.item.slug,
        titleEn: payload.item.title_en,
        titleHi: payload.item.title_hi,
        titleMr: payload.item.title_mr,
        summaryEn: payload.item.summary_en,
        bodyEn: payload.item.body_en,
        featuredName: payload.item.featured_name,
        locationLabel: payload.item.location_label,
        imageUrl: payload.item.image_url,
        imageAlt: payload.item.image_alt,
        hasFeaturedConsent: payload.item.has_featured_consent,
        isFeaturedOnDashboard: payload.item.is_featured_on_dashboard,
        isPublished: payload.item.is_published,
      };

      if (editingId) {
        setRows((prev) => prev.map((r) => (r.id === editingId ? mapped : r)));
        setNotice("Impact story updated.");
      } else {
        setRows((prev) => [mapped, ...prev]);
        setNotice("Impact story saved.");
      }
      resetForm();
    } catch {
      setError("Network error while saving story.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch("/api/admin/stories", {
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
            {editingId ? "Edit Story" : "Publish Impact Story"}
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
          Headline (English) *
          <input
            type="text"
            required
            value={titleEn}
            onChange={(e) => {
              setTitleEn(e.target.value);
              if (!editingId && !slug) setSlug(slugifyTitle(e.target.value));
            }}
            className="mt-1 min-h-[42px] w-full rounded-xl border border-line bg-bg px-3 text-sm"
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block text-xs font-bold text-ink">
            Featured Person Name (optional)
            <input
              type="text"
              placeholder="Leave blank for anonymous"
              value={featuredName}
              onChange={(e) => setFeaturedName(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-xl border border-line bg-bg px-3 text-sm"
            />
          </label>
          <label className="block text-xs font-bold text-ink">
            Location
            <input
              type="text"
              value={locationLabel}
              onChange={(e) => setLocationLabel(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-xl border border-line bg-bg px-3 text-sm"
            />
          </label>
        </div>

        <label className="block text-sm font-bold text-ink">
          Short Summary *
          <textarea
            rows={2}
            required
            value={summaryEn}
            onChange={(e) => setSummaryEn(e.target.value)}
            className="mt-1 w-full rounded-xl border border-line bg-bg p-3 text-sm"
          />
        </label>

        <label className="block text-sm font-bold text-ink">
          Full Story Details
          <textarea
            rows={3}
            value={bodyEn}
            onChange={(e) => setBodyEn(e.target.value)}
            className="mt-1 w-full rounded-xl border border-line bg-bg p-3 text-sm"
          />
        </label>

        <ImageUploadField
          label="Story Photo (optional)"
          folder="stories"
          value={imageUrl}
          onChange={setImageUrl}
        />

        {imageUrl ? (
          <label className="block text-xs font-bold text-ink">
            Photo Alt Text
            <input
              type="text"
              value={imageAlt}
              onChange={(e) => setImageAlt(e.target.value)}
              className="mt-1 min-h-[40px] w-full rounded-xl border border-line bg-bg px-3 text-sm"
            />
          </label>
        ) : null}

        <label className="flex items-start gap-2.5 rounded-xl border border-line bg-surface/60 p-3 text-xs font-bold text-ink">
          <input
            type="checkbox"
            required
            checked={hasFeaturedConsent}
            onChange={(e) => setHasFeaturedConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-pink"
          />
          <span>
            Informed consent from featured person(s) has been obtained to publish this story &amp;
            photo (names remain optional). *
          </span>
        </label>

        <div className="flex flex-wrap gap-4">
          <label className="flex items-center gap-2 text-sm font-bold text-ink">
            <input
              type="checkbox"
              checked={isFeaturedOnDashboard}
              onChange={(e) => setIsFeaturedOnDashboard(e.target.checked)}
              className="h-4 w-4 accent-gold"
            />
            <span>Feature beside Impact Dashboard</span>
          </label>
          <label className="flex items-center gap-2 text-sm font-bold text-ink">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="h-4 w-4 accent-pink"
            />
            <span>Published</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="min-h-[46px] w-full rounded-xl border-2 border-ink bg-gold px-4 text-sm font-bold text-ink disabled:opacity-60"
        >
          {saving ? "Saving..." : editingId ? "Update Story" : "Save Story"}
        </button>
      </form>

      <section className="space-y-3 rounded-2xl border border-line bg-card p-5 shadow-card lg:col-span-3">
        <h2 className="font-display text-xl font-bold text-ink">Published &amp; Draft Stories</h2>
        {rows.map((s) => (
          <article
            key={s.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-bg/50 p-4"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-lg font-bold text-ink">{s.titleEn}</h3>
                {s.isFeaturedOnDashboard ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-gold/25 px-2.5 py-0.5 text-xs font-extrabold text-ink">
                    <Star className="h-3 w-3" aria-hidden="true" />
                    Dashboard
                  </span>
                ) : null}
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                    s.isPublished ? "bg-success/15 text-success" : "bg-line text-muted"
                  }`}
                >
                  {s.isPublished ? "Published" : "Draft"}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted">
                {s.featuredName ? `${s.featuredName} · ` : "Anonymous · "}
                {s.locationLabel}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => startEdit(s)}
                aria-label={`Edit ${s.titleEn}`}
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-ink hover:bg-card"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(s.id)}
                aria-label={`Delete ${s.titleEn}`}
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-danger hover:bg-danger/10"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}

        {rows.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line p-6 text-center text-sm text-muted">
            No stories created yet. Add consent-verified stories here to feature beside the public
            dashboard.
          </p>
        ) : null}
      </section>
    </div>
  );
}
