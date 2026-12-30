import { type AdminStoryRow, StoriesManagerClient } from "@/components/admin/StoriesManagerClient";
import { requireStaffRole } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function AdminStoriesPage() {
  await requireStaffRole(["team", "admin"]);
  const supabase = await createServerSupabaseClient();

  let stories: AdminStoryRow[] = [];
  if (supabase) {
    const { data } = await supabase
      .from("stories")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(60);

    stories = (data ?? []).map((row) => ({
      id: row.id,
      slug: row.slug,
      titleEn: row.title_en,
      titleHi: row.title_hi,
      titleMr: row.title_mr,
      summaryEn: row.summary_en,
      bodyEn: row.body_en,
      featuredName: row.featured_name,
      locationLabel: row.location_label,
      imageUrl: row.image_url,
      imageAlt: row.image_alt,
      hasFeaturedConsent: row.has_featured_consent,
      isFeaturedOnDashboard: row.is_featured_on_dashboard,
      isPublished: row.is_published,
    }));
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-ink">Impact Stories</h1>
        <p className="text-sm text-muted">
          Publish short consent-verified field stories beside the Impact Dashboard and on /stories.
        </p>
      </div>

      <StoriesManagerClient initialStories={stories} />
    </div>
  );
}
