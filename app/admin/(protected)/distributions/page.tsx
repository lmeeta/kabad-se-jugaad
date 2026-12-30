import type { CategoryChoice } from "@/components/admin/CollectionLogClient";
import {
  DistributionLogClient,
  type DistributionRowItem,
} from "@/components/admin/DistributionLogClient";
import { requireStaffRole } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function AdminDistributionsPage() {
  const staff = await requireStaffRole(["team", "admin"]);
  const supabase = await createServerSupabaseClient();

  let categories: CategoryChoice[] = [];
  let initialRows: DistributionRowItem[] = [];
  let events: { id: string; titleEn: string }[] = [];

  if (supabase) {
    const [catRes, distRes, eventsRes] = await Promise.all([
      supabase
        .from("item_categories")
        .select("slug, name_en, default_unit")
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("distributions")
        .select(
          "id, occurred_on, recipient_type, area, category_slug, unit, weight_kg, item_count, beneficiaries_count, event_label, event_id, recipient_contact, notes, source",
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

    initialRows = (distRes.data ?? []).map((r) => ({
      id: r.id,
      occurredOn: r.occurred_on,
      recipientType: r.recipient_type,
      area: r.area,
      categorySlug: r.category_slug,
      unit: r.unit,
      weightKg: r.weight_kg,
      itemCount: r.item_count,
      beneficiariesCount: r.beneficiaries_count,
      eventLabel: r.event_label,
      eventId: r.event_id,
      recipientContact: r.recipient_contact,
      notes: r.notes,
      source: r.source,
    }));
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-3xl font-extrabold text-ink">Distribution Log</h1>
        <p className="text-sm text-muted">
          Record handovers to individuals, schools, partner NGOs, and drives.
        </p>
      </div>

      <DistributionLogClient
        categories={categories}
        initialRows={initialRows}
        events={events}
        role={staff.role}
      />
    </div>
  );
}
