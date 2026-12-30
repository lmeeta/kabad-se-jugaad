import {
  type CategoryChoice,
  CollectionLogClient,
  type CollectionRowItem,
} from "@/components/admin/CollectionLogClient";
import { requireStaffRole } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function AdminCollectionsPage({
  searchParams,
}: {
  searchParams: Promise<{ area?: string; pickupId?: string }>;
}) {
  const staff = await requireStaffRole(["team", "admin"]);
  const resolved = await searchParams;
  const supabase = await createServerSupabaseClient();

  let categories: CategoryChoice[] = [];
  let initialRows: CollectionRowItem[] = [];
  let events: { id: string; titleEn: string }[] = [];

  if (supabase) {
    const [catRes, collRes, eventsRes] = await Promise.all([
      supabase
        .from("item_categories")
        .select("slug, name_en, default_unit")
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("collections")
        .select(
          "id, occurred_on, area, category_slug, unit, weight_kg, item_count, diverted_kg, donor_family_count, event_id, source, notes",
        )
        .order("occurred_on", { ascending: false })
        .order("created_at", { ascending: false })
        .limit(40),
      supabase
        .from("events")
        .select("id, title_en")
        .order("starts_at", { ascending: false })
        .limit(30),
    ]);

    categories = (catRes.data ?? []).map((c) => ({
      slug: c.slug,
      nameEn: c.name_en,
      defaultUnit: c.default_unit,
    }));

    events = (eventsRes.data ?? []).map((e) => ({ id: e.id, titleEn: e.title_en }));

    initialRows = (collRes.data ?? []).map((r) => ({
      id: r.id,
      occurredOn: r.occurred_on,
      area: r.area,
      categorySlug: r.category_slug,
      unit: r.unit,
      weightKg: r.weight_kg,
      itemCount: r.item_count,
      divertedKg: r.diverted_kg,
      donorFamilyCount: r.donor_family_count,
      eventId: r.event_id,
      source: r.source,
      notes: r.notes,
    }));
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-ink">Collection Log</h1>
        <p className="text-sm text-muted">
          Log received household items. Every edit or deletion is recorded in audit_log.
        </p>
      </div>

      <CollectionLogClient
        categories={categories}
        initialRows={initialRows}
        events={events}
        role={staff.role}
        prefillArea={resolved.area}
        prefillPickupId={resolved.pickupId}
      />
    </div>
  );
}
