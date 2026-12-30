import { NextResponse } from "next/server";

import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { getCurrentStaff } from "@/lib/supabase/auth";

export async function GET(request: Request): Promise<NextResponse> {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = request.headers.get("authorization");
  const hasValidCronToken = Boolean(cronSecret && authHeader === `Bearer ${cronSecret}`);

  if (!hasValidCronToken) {
    const staff = await getCurrentStaff();
    if (!staff || staff.role !== "admin") {
      return NextResponse.json({ error: "Unauthorised backup request." }, { status: 401 });
    }
  }

  const adminClient = createAdminSupabaseClient();
  if (!adminClient) {
    return NextResponse.json(
      { error: "SUPABASE_SERVICE_ROLE_KEY is required for backups." },
      { status: 503 },
    );
  }

  const [
    categories,
    baseline,
    collections,
    distributions,
    pickups,
    contacts,
    batches,
    audit,
    volunteers,
    events,
    eventRegs,
    gallery,
    stories,
    reports,
  ] = await Promise.all([
    adminClient.from("item_categories").select("*"),
    adminClient.from("impact_baseline").select("*"),
    adminClient.from("collections").select("*"),
    adminClient.from("distributions").select("*"),
    adminClient.from("pickup_requests").select("*"),
    adminClient.from("contact_messages").select("*"),
    adminClient.from("import_batches").select("*"),
    adminClient.from("audit_log").select("*"),
    adminClient.from("volunteers").select("*"),
    adminClient.from("events").select("*"),
    adminClient.from("event_registrations").select("*"),
    adminClient.from("gallery_items").select("*"),
    adminClient.from("stories").select("*"),
    adminClient.from("report_months").select("*"),
  ]);

  const payload = {
    exportedAt: new Date().toISOString(),
    tables: {
      item_categories: categories.data ?? [],
      impact_baseline: baseline.data ?? [],
      collections: collections.data ?? [],
      distributions: distributions.data ?? [],
      pickup_requests: pickups.data ?? [],
      contact_messages: contacts.data ?? [],
      import_batches: batches.data ?? [],
      audit_log: audit.data ?? [],
      volunteers: volunteers.data ?? [],
      events: events.data ?? [],
      event_registrations: eventRegs.data ?? [],
      gallery_items: gallery.data ?? [],
      stories: stories.data ?? [],
      report_months: reports.data ?? [],
    },
  };

  return new NextResponse(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="kabad-se-jugaad-backup-${new Date().toISOString().slice(0, 10)}.json"`,
    },
  });
}
