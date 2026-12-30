import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";

import { getCurrentStaff } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { eventAdminSchema } from "@/lib/validators/event";

const deleteSchema = z.object({ id: z.string().uuid() });

function revalidateEventRoutes(slug?: string) {
  revalidatePath("/en/events");
  revalidatePath("/hi/events");
  revalidatePath("/mr/events");
  if (slug) {
    revalidatePath(`/en/events/${slug}`);
    revalidatePath(`/hi/events/${slug}`);
    revalidatePath(`/mr/events/${slug}`);
  }
}

export async function POST(request: Request): Promise<NextResponse> {
  const staff = await getCurrentStaff();
  if (!staff || (staff.role !== "team" && staff.role !== "admin")) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = eventAdminSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { data, error } = await supabase
    .from("events")
    .insert({
      slug: parsed.data.slug,
      title_en: parsed.data.titleEn,
      title_hi: parsed.data.titleHi ?? "",
      title_mr: parsed.data.titleMr ?? "",
      summary_en: parsed.data.summaryEn ?? "",
      summary_hi: parsed.data.summaryHi ?? "",
      summary_mr: parsed.data.summaryMr ?? "",
      description_en: parsed.data.descriptionEn ?? "",
      description_hi: parsed.data.descriptionHi ?? "",
      description_mr: parsed.data.descriptionMr ?? "",
      location: parsed.data.location,
      starts_at: parsed.data.startsAt,
      ends_at: parsed.data.endsAt || null,
      cover_image_url: parsed.data.coverImageUrl || null,
      gallery_urls: parsed.data.galleryUrls ?? [],
      is_published: parsed.data.isPublished,
      is_past: parsed.data.isPast,
      created_by: staff.userId,
    })
    .select("*")
    .single();

  if (error) {
    console.error("[admin-event-insert]", error);
    return NextResponse.json(
      { error: "Could not save event. Ensure slug is unique." },
      { status: 500 },
    );
  }

  revalidateEventRoutes(data.slug);
  return NextResponse.json({ item: data }, { status: 201 });
}

export async function PATCH(request: Request): Promise<NextResponse> {
  const staff = await getCurrentStaff();
  if (!staff || (staff.role !== "team" && staff.role !== "admin")) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = eventAdminSchema.extend({ id: z.string().uuid() }).safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { data, error } = await supabase
    .from("events")
    .update({
      slug: parsed.data.slug,
      title_en: parsed.data.titleEn,
      title_hi: parsed.data.titleHi ?? "",
      title_mr: parsed.data.titleMr ?? "",
      summary_en: parsed.data.summaryEn ?? "",
      summary_hi: parsed.data.summaryHi ?? "",
      summary_mr: parsed.data.summaryMr ?? "",
      description_en: parsed.data.descriptionEn ?? "",
      description_hi: parsed.data.descriptionHi ?? "",
      description_mr: parsed.data.descriptionMr ?? "",
      location: parsed.data.location,
      starts_at: parsed.data.startsAt,
      ends_at: parsed.data.endsAt || null,
      cover_image_url: parsed.data.coverImageUrl || null,
      gallery_urls: parsed.data.galleryUrls ?? [],
      is_published: parsed.data.isPublished,
      is_past: parsed.data.isPast,
      updated_at: new Date().toISOString(),
    })
    .eq("id", parsed.data.id)
    .select("*")
    .single();

  if (error) {
    console.error("[admin-event-update]", error);
    return NextResponse.json({ error: "Could not update event." }, { status: 500 });
  }

  revalidateEventRoutes(data.slug);
  return NextResponse.json({ item: data });
}

export async function DELETE(request: Request): Promise<NextResponse> {
  const staff = await getCurrentStaff();
  if (!staff || (staff.role !== "team" && staff.role !== "admin")) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = deleteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Valid event id required." }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { error } = await supabase.from("events").delete().eq("id", parsed.data.id);
  if (error) {
    console.error("[admin-event-delete]", error);
    return NextResponse.json({ error: "Could not delete event." }, { status: 500 });
  }

  revalidateEventRoutes();
  return NextResponse.json({ ok: true });
}
