"use client";

import { CheckCircle2, Pencil, Trash2, Users, X } from "lucide-react";
import { type FormEvent, useState } from "react";

import { ImageUploadField } from "@/components/admin/ImageUploadField";

export type AdminEventRow = {
  id: string;
  slug: string;
  titleEn: string;
  titleHi: string;
  titleMr: string;
  summaryEn: string;
  summaryHi: string;
  summaryMr: string;
  descriptionEn: string;
  descriptionHi: string;
  descriptionMr: string;
  location: string;
  startsAt: string;
  endsAt: string | null;
  coverImageUrl: string | null;
  galleryUrls: string[];
  isPublished: boolean;
  isPast: boolean;
  registrationCount: number;
};

type EventsManagerClientProps = {
  initialEvents: AdminEventRow[];
};

function slugifyTitle(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function EventsManagerClient({ initialEvents }: EventsManagerClientProps) {
  const [rows, setRows] = useState<AdminEventRow[]>(initialEvents);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [slug, setSlug] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [titleHi, setTitleHi] = useState("");
  const [titleMr, setTitleMr] = useState("");
  const [summaryEn, setSummaryEn] = useState("");
  const [descriptionEn, setDescriptionEn] = useState("");
  const [descriptionHi, setDescriptionHi] = useState("");
  const [descriptionMr, setDescriptionMr] = useState("");
  const [location, setLocation] = useState("Nagpur");
  const [startsAt, setStartsAt] = useState("");
  const [endsAt, setEndsAt] = useState("");
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [galleryUrlsText, setGalleryUrlsText] = useState("");
  const [isPublished, setIsPublished] = useState(true);
  const [isPast, setIsPast] = useState(false);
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
    setDescriptionEn("");
    setDescriptionHi("");
    setDescriptionMr("");
    setLocation("Nagpur");
    setStartsAt("");
    setEndsAt("");
    setCoverImageUrl("");
    setGalleryUrlsText("");
    setIsPublished(true);
    setIsPast(false);
  }

  function startEdit(item: AdminEventRow) {
    setEditingId(item.id);
    setSlug(item.slug);
    setTitleEn(item.titleEn);
    setTitleHi(item.titleHi);
    setTitleMr(item.titleMr);
    setSummaryEn(item.summaryEn);
    setDescriptionEn(item.descriptionEn);
    setDescriptionHi(item.descriptionHi);
    setDescriptionMr(item.descriptionMr);
    setLocation(item.location);
    setStartsAt(item.startsAt.slice(0, 16));
    setEndsAt(item.endsAt ? item.endsAt.slice(0, 16) : "");
    setCoverImageUrl(item.coverImageUrl ?? "");
    setGalleryUrlsText(item.galleryUrls.join("\n"));
    setIsPublished(item.isPublished);
    setIsPast(item.isPast);
    setError(null);
    setNotice(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setError(null);
    setNotice(null);

    const galleryUrls = galleryUrlsText
      .split(/\r?\n/)
      .map((u) => u.trim())
      .filter((u) => u.length > 0);

    try {
      const response = await fetch("/api/admin/events", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(editingId ? { id: editingId } : {}),
          slug: slug || slugifyTitle(titleEn),
          titleEn,
          titleHi,
          titleMr,
          summaryEn,
          descriptionEn,
          descriptionHi,
          descriptionMr,
          location,
          startsAt: startsAt ? new Date(startsAt).toISOString() : new Date().toISOString(),
          endsAt: endsAt ? new Date(endsAt).toISOString() : null,
          coverImageUrl: coverImageUrl || null,
          galleryUrls,
          isPublished,
          isPast,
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
          summary_hi: string;
          summary_mr: string;
          description_en: string;
          description_hi: string;
          description_mr: string;
          location: string;
          starts_at: string;
          ends_at: string | null;
          cover_image_url: string | null;
          gallery_urls: string[];
          is_published: boolean;
          is_past: boolean;
        };
      };

      if (!response.ok || !payload.item) {
        setError(payload.error ?? "Could not save event.");
        setSaving(false);
        return;
      }

      const mapped: AdminEventRow = {
        id: payload.item.id,
        slug: payload.item.slug,
        titleEn: payload.item.title_en,
        titleHi: payload.item.title_hi,
        titleMr: payload.item.title_mr,
        summaryEn: payload.item.summary_en,
        summaryHi: payload.item.summary_hi,
        summaryMr: payload.item.summary_mr,
        descriptionEn: payload.item.description_en,
        descriptionHi: payload.item.description_hi,
        descriptionMr: payload.item.description_mr,
        location: payload.item.location,
        startsAt: payload.item.starts_at,
        endsAt: payload.item.ends_at,
        coverImageUrl: payload.item.cover_image_url,
        galleryUrls: Array.isArray(payload.item.gallery_urls) ? payload.item.gallery_urls : [],
        isPublished: payload.item.is_published,
        isPast: payload.item.is_past,
        registrationCount: editingId
          ? (rows.find((r) => r.id === editingId)?.registrationCount ?? 0)
          : 0,
      };

      if (editingId) {
        setRows((prev) => prev.map((r) => (r.id === editingId ? mapped : r)));
        setNotice("Event updated.");
      } else {
        setRows((prev) => [mapped, ...prev]);
        setNotice("Event saved.");
      }
      resetForm();
    } catch {
      setError("Network error while saving event.");
    } finally {
      setSaving(false);
    }
  }

  async function togglePublish(row: AdminEventRow) {
    const res = await fetch("/api/admin/events", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: row.id,
        slug: row.slug,
        titleEn: row.titleEn,
        titleHi: row.titleHi,
        titleMr: row.titleMr,
        summaryEn: row.summaryEn,
        descriptionEn: row.descriptionEn,
        descriptionHi: row.descriptionHi,
        descriptionMr: row.descriptionMr,
        location: row.location,
        startsAt: row.startsAt,
        endsAt: row.endsAt,
        coverImageUrl: row.coverImageUrl,
        galleryUrls: row.galleryUrls,
        isPublished: !row.isPublished,
        isPast: row.isPast,
      }),
    });
    if (res.ok) {
      setRows((prev) =>
        prev.map((r) => (r.id === row.id ? { ...r, isPublished: !r.isPublished } : r)),
      );
    }
  }

  async function handleDelete(id: string) {
    const res = await fetch("/api/admin/events", {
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
            {editingId ? "Edit Event" : "Create Event / Drive"}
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
            placeholder="e.g., Khushiyon Ki Diwali Camp"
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

        <label className="block text-sm font-bold text-ink">
          URL Slug *
          <input
            type="text"
            required
            value={slug}
            onChange={(e) => setSlug(slugifyTitle(e.target.value))}
            className="mt-1 min-h-[42px] w-full rounded-xl border border-line bg-bg px-3 font-mono text-sm"
          />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm font-bold text-ink">
            Starts At *
            <input
              type="datetime-local"
              required
              value={startsAt}
              onChange={(e) => setStartsAt(e.target.value)}
              className="mt-1 min-h-[42px] w-full rounded-xl border border-line bg-bg px-2.5 text-xs"
            />
          </label>
          <label className="block text-sm font-bold text-ink">
            Ends At
            <input
              type="datetime-local"
              value={endsAt}
              onChange={(e) => setEndsAt(e.target.value)}
              className="mt-1 min-h-[42px] w-full rounded-xl border border-line bg-bg px-2.5 text-xs"
            />
          </label>
        </div>

        <label className="block text-sm font-bold text-ink">
          Location *
          <input
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="mt-1 min-h-[42px] w-full rounded-xl border border-line bg-bg px-3 text-sm"
          />
        </label>

        <label className="block text-sm font-bold text-ink">
          Short Summary
          <input
            type="text"
            value={summaryEn}
            onChange={(e) => setSummaryEn(e.target.value)}
            className="mt-1 min-h-[42px] w-full rounded-xl border border-line bg-bg px-3 text-sm"
          />
        </label>

        <label className="block text-sm font-bold text-ink">
          Full Description (English)
          <textarea
            rows={3}
            value={descriptionEn}
            onChange={(e) => setDescriptionEn(e.target.value)}
            className="mt-1 w-full rounded-xl border border-line bg-bg p-3 text-sm"
          />
        </label>

        <ImageUploadField
          label="Cover Photo"
          folder="events"
          value={coverImageUrl}
          onChange={setCoverImageUrl}
        />

        <label className="block text-xs font-bold text-ink">
          Additional Event Photos (one URL per line)
          <textarea
            rows={2}
            value={galleryUrlsText}
            onChange={(e) => setGalleryUrlsText(e.target.value)}
            className="mt-1 w-full rounded-xl border border-line bg-bg p-2.5 text-xs"
          />
        </label>

        <div className="flex flex-wrap gap-4 pt-1">
          <label className="flex items-center gap-2 text-sm font-bold text-ink">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="h-4 w-4 accent-pink"
            />
            <span>Published</span>
          </label>
          <label className="flex items-center gap-2 text-sm font-bold text-ink">
            <input
              type="checkbox"
              checked={isPast}
              onChange={(e) => setIsPast(e.target.checked)}
              className="h-4 w-4 accent-gold"
            />
            <span>Mark as Past Event</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="min-h-[46px] w-full rounded-xl border-2 border-ink bg-gold px-4 text-sm font-bold text-ink disabled:opacity-60"
        >
          {saving ? "Saving..." : editingId ? "Update Event" : "Save Event"}
        </button>
      </form>

      <section className="space-y-3 rounded-2xl border border-line bg-card p-5 shadow-card lg:col-span-3">
        <h2 className="font-display text-xl font-bold text-ink">All Events ({rows.length})</h2>
        {rows.map((ev) => (
          <article
            key={ev.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-bg/50 p-4"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-lg font-bold text-ink">{ev.titleEn}</h3>
                <button
                  type="button"
                  onClick={() => void togglePublish(ev)}
                  className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                    ev.isPublished ? "bg-success/15 text-success" : "bg-line text-muted"
                  }`}
                >
                  {ev.isPublished ? "Published" : "Draft"}
                </button>
                {ev.isPast ? (
                  <span className="rounded-full bg-surface px-2.5 py-0.5 text-xs font-bold text-muted">
                    Past
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-xs text-muted">
                {ev.startsAt.slice(0, 10)} · {ev.location} ·{" "}
                <span className="inline-flex items-center gap-1 font-bold text-ink">
                  <Users className="h-3 w-3" aria-hidden="true" />
                  {ev.registrationCount} RSVPs
                </span>
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => startEdit(ev)}
                aria-label={`Edit ${ev.titleEn}`}
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-ink hover:bg-card"
              >
                <Pencil className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => void handleDelete(ev.id)}
                aria-label={`Delete ${ev.titleEn}`}
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-danger hover:bg-danger/10"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}

        {rows.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line p-6 text-center text-sm text-muted">
            No events created yet. Create upcoming drives or archive past drives here.
          </p>
        ) : null}
      </section>
    </div>
  );
}
