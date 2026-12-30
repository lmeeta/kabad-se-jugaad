import type { CategoryChoice } from "@/components/admin/CollectionLogClient";
import {
  type AdminGalleryRow,
  GalleryManagerClient,
} from "@/components/admin/GalleryManagerClient";
import { requireStaffRole } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function AdminGalleryPage() {
  await requireStaffRole(["team", "admin"]);
  const supabase = await createServerSupabaseClient();

  let categories: CategoryChoice[] = [];
  let items: AdminGalleryRow[] = [];

  if (supabase) {
    const [catRes, galRes] = await Promise.all([
      supabase
        .from("item_categories")
        .select("slug, name_en, default_unit")
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      supabase.from("gallery_items").select("*").order("sort_order", { ascending: true }).limit(80),
    ]);

    categories = (catRes.data ?? []).map((c) => ({
      slug: c.slug,
      nameEn: c.name_en,
      defaultUnit: c.default_unit,
    }));

    items = (galRes.data ?? []).map((row) => ({
      id: row.id,
      slug: row.slug,
      titleEn: row.title_en,
      titleHi: row.title_hi,
      titleMr: row.title_mr,
      storyEn: row.story_en,
      categorySlug: row.category_slug,
      howtoStepsEn: row.howto_steps_en,
      imageUrl: row.image_url,
      imageAltEn: row.image_alt_en,
      sortOrder: row.sort_order,
      isPublished: row.is_published,
    }));
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-ink">Upcycled Gallery Admin</h1>
        <p className="text-sm text-muted">
          Upload resized workshop creations with transformation stories and optional how-to steps.
        </p>
      </div>

      <GalleryManagerClient categories={categories} initialItems={items} />
    </div>
  );
}
