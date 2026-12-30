import { createPublicSupabaseClient } from "@/lib/supabase/public";

export type PublicEventItem = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description: string;
  location: string;
  startsAt: string;
  endsAt: string | null;
  coverImageUrl: string | null;
  galleryUrls: string[];
  isPast: boolean;
  impact?: {
    collectedKg: number;
    collectedCount: number;
    distributedKg: number;
    beneficiariesReached: number;
  } | null;
};

export type PublicGalleryItem = {
  id: string;
  slug: string;
  title: string;
  story: string;
  categorySlug: string;
  howtoSteps: string;
  imageUrl: string;
  imageAlt: string;
};

export type PublicStoryItem = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  body: string;
  featuredName: string | null;
  locationLabel: string;
  imageUrl: string | null;
  imageAlt: string;
  isFeaturedOnDashboard: boolean;
  createdAt: string;
};

/** Selects locale-specific column text with clean fallback to English when missing. */
export function pickLocalizedText(en: string, hi: string, mr: string, locale: string): string {
  if (locale === "hi" && hi.trim().length > 0) {
    return hi;
  }
  if (locale === "mr" && mr.trim().length > 0) {
    return mr;
  }
  return en;
}

/** Fetches all published upcoming and past events with optional aggregate impact summaries. */
export async function getPublicEvents(locale: string): Promise<PublicEventItem[]> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return [];
  }

  const [eventsRes, impactRes] = await Promise.all([
    supabase
      .from("events")
      .select("*")
      .eq("is_published", true)
      .order("starts_at", { ascending: false }),
    supabase.from("v_event_impact").select("*"),
  ]);

  if (eventsRes.error || !eventsRes.data) {
    return [];
  }

  const impactMap = new Map(
    (impactRes.data ?? []).map((row) => [
      row.event_id,
      {
        collectedKg: Number(row.collected_kg ?? 0),
        collectedCount: Number(row.collected_count ?? 0),
        distributedKg: Number(row.distributed_kg ?? 0),
        beneficiariesReached: Number(row.beneficiaries_reached ?? 0),
      },
    ]),
  );

  return eventsRes.data.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: pickLocalizedText(row.title_en, row.title_hi, row.title_mr, locale),
    summary: pickLocalizedText(row.summary_en, row.summary_hi, row.summary_mr, locale),
    description: pickLocalizedText(
      row.description_en,
      row.description_hi,
      row.description_mr,
      locale,
    ),
    location: row.location,
    startsAt: row.starts_at,
    endsAt: row.ends_at,
    coverImageUrl: row.cover_image_url,
    galleryUrls: Array.isArray(row.gallery_urls)
      ? row.gallery_urls.filter((u): u is string => typeof u === "string")
      : [],
    isPast: row.is_past,
    impact: impactMap.get(row.id) ?? null,
  }));
}

/** Fetches a single published event by slug for detail and registration rendering. */
export async function getPublicEventBySlug(
  slug: string,
  locale: string,
): Promise<PublicEventItem | null> {
  const events = await getPublicEvents(locale);
  return events.find((e) => e.slug === slug) ?? null;
}

/** Fetches published upcycled creation items ordered for the `/gallery` grid. */
export async function getPublicGalleryItems(locale: string): Promise<PublicGalleryItem[]> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from("gallery_items")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error || !data) {
    return [];
  }

  return data.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: pickLocalizedText(row.title_en, row.title_hi, row.title_mr, locale),
    story: pickLocalizedText(row.story_en, row.story_hi, row.story_mr, locale),
    categorySlug: row.category_slug,
    howtoSteps: pickLocalizedText(
      row.howto_steps_en,
      row.howto_steps_hi,
      row.howto_steps_mr,
      locale,
    ),
    imageUrl: row.image_url,
    imageAlt:
      pickLocalizedText(row.image_alt_en, row.image_alt_hi, row.image_alt_mr, locale) ||
      row.title_en,
  }));
}

/** Fetches consent-verified published community impact stories. */
export async function getPublicStories(locale: string): Promise<PublicStoryItem[]> {
  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return [];
  }

  const { data, error } = await supabase
    .from("stories")
    .select("*")
    .eq("is_published", true)
    .eq("has_featured_consent", true)
    .order("is_featured_on_dashboard", { ascending: false })
    .order("created_at", { ascending: false });

  if (error || !data) {
    return [];
  }

  return data.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: pickLocalizedText(row.title_en, row.title_hi, row.title_mr, locale),
    summary: pickLocalizedText(row.summary_en, row.summary_hi, row.summary_mr, locale),
    body: pickLocalizedText(row.body_en, row.body_hi, row.body_mr, locale),
    featuredName: row.featured_name,
    locationLabel: row.location_label,
    imageUrl: row.image_url,
    imageAlt: row.image_alt || row.title_en,
    isFeaturedOnDashboard: row.is_featured_on_dashboard,
    createdAt: row.created_at,
  }));
}
