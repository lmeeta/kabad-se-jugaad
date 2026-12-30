import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";

import { getCurrentStaff } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { storyAdminSchema } from "@/lib/validators/story";

const deleteSchema = z.object({ id: z.string().uuid() });

function revalidateStoryRoutes() {
  revalidatePath("/en/stories");
  revalidatePath("/hi/stories");
  revalidatePath("/mr/stories");
  revalidatePath("/en/impact");
  revalidatePath("/hi/impact");
  revalidatePath("/mr/impact");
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

  const parsed = storyAdminSchema.safeParse(body);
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
    .from("stories")
    .insert({
      slug: parsed.data.slug,
      title_en: parsed.data.titleEn,
      title_hi: parsed.data.titleHi ?? "",
      title_mr: parsed.data.titleMr ?? "",
      summary_en: parsed.data.summaryEn,
      summary_hi: parsed.data.summaryHi ?? "",
      summary_mr: parsed.data.summaryMr ?? "",
      body_en: parsed.data.bodyEn ?? "",
      body_hi: parsed.data.bodyHi ?? "",
      body_mr: parsed.data.bodyMr ?? "",
      featured_name: parsed.data.featuredName || null,
      location_label: parsed.data.locationLabel,
      image_url: parsed.data.imageUrl || null,
      image_alt: parsed.data.imageAlt ?? "",
      has_featured_consent: true,
      consent_recorded_at: new Date().toISOString(),
      is_featured_on_dashboard: parsed.data.isFeaturedOnDashboard,
      is_published: parsed.data.isPublished,
      created_by: staff.userId,
    })
    .select("*")
    .single();

  if (error) {
    console.error("[admin-story-insert]", error);
    return NextResponse.json({ error: "Could not save impact story." }, { status: 500 });
  }

  revalidateStoryRoutes();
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

  const parsed = storyAdminSchema.extend({ id: z.string().uuid() }).safeParse(body);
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
    .from("stories")
    .update({
      slug: parsed.data.slug,
      title_en: parsed.data.titleEn,
      title_hi: parsed.data.titleHi ?? "",
      title_mr: parsed.data.titleMr ?? "",
      summary_en: parsed.data.summaryEn,
      summary_hi: parsed.data.summaryHi ?? "",
      summary_mr: parsed.data.summaryMr ?? "",
      body_en: parsed.data.bodyEn ?? "",
      body_hi: parsed.data.bodyHi ?? "",
      body_mr: parsed.data.bodyMr ?? "",
      featured_name: parsed.data.featuredName || null,
      location_label: parsed.data.locationLabel,
      image_url: parsed.data.imageUrl || null,
      image_alt: parsed.data.imageAlt ?? "",
      has_featured_consent: true,
      is_featured_on_dashboard: parsed.data.isFeaturedOnDashboard,
      is_published: parsed.data.isPublished,
      updated_at: new Date().toISOString(),
    })
    .eq("id", parsed.data.id)
    .select("*")
    .single();

  if (error) {
    console.error("[admin-story-update]", error);
    return NextResponse.json({ error: "Could not update impact story." }, { status: 500 });
  }

  revalidateStoryRoutes();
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
    return NextResponse.json({ error: "Valid story id required." }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { error } = await supabase.from("stories").delete().eq("id", parsed.data.id);
  if (error) {
    console.error("[admin-story-delete]", error);
    return NextResponse.json({ error: "Could not delete story." }, { status: 500 });
  }

  revalidateStoryRoutes();
  return NextResponse.json({ ok: true });
}
