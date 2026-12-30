import { type AdminEventRow, EventsManagerClient } from "@/components/admin/EventsManagerClient";
import { requireStaffRole } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function AdminEventsPage() {
  await requireStaffRole(["team", "admin"]);
  const supabase = await createServerSupabaseClient();

  let events: AdminEventRow[] = [];
  if (supabase) {
    const [eventsRes, regsRes] = await Promise.all([
      supabase.from("events").select("*").order("starts_at", { ascending: false }).limit(80),
      supabase.from("event_registrations").select("event_id, guests_count"),
    ]);

    const regCounts = new Map<string, number>();
    for (const r of regsRes.data ?? []) {
      regCounts.set(r.event_id, (regCounts.get(r.event_id) ?? 0) + (r.guests_count ?? 1));
    }

    events = (eventsRes.data ?? []).map((row) => ({
      id: row.id,
      slug: row.slug,
      titleEn: row.title_en,
      titleHi: row.title_hi,
      titleMr: row.title_mr,
      summaryEn: row.summary_en,
      summaryHi: row.summary_hi,
      summaryMr: row.summary_mr,
      descriptionEn: row.description_en,
      descriptionHi: row.description_hi,
      descriptionMr: row.description_mr,
      location: row.location,
      startsAt: row.starts_at,
      endsAt: row.ends_at,
      coverImageUrl: row.cover_image_url,
      galleryUrls: Array.isArray(row.gallery_urls)
        ? row.gallery_urls.filter((u): u is string => typeof u === "string")
        : [],
      isPublished: row.is_published,
      isPast: row.is_past,
      registrationCount: regCounts.get(row.id) ?? 0,
    }));
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-ink">Events &amp; Drives</h1>
        <p className="text-sm text-muted">
          Create, edit, publish, or archive drives. Link collections &amp; distributions to an event
          from their logging forms.
        </p>
      </div>

      <EventsManagerClient initialEvents={events} />
    </div>
  );
}
