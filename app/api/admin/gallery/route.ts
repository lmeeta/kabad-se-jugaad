import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";

import { getCurrentStaff } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { galleryAdminSchema } from "@/lib/validators/gallery";

const deleteSchema = z.object({ id: z.string().uuid() });

function revalidateGalleryRoutes() {
  revalidatePath("/en/gallery");
  revalidatePath("/hi/gallery");
  revalidatePath("/mr/gallery");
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

  const parsed = galleryAdminSchema.safeParse(body);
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
    .from("gallery_items")
    .insert({
      slug: parsed.data.slug,
      title_en: parsed.data.titleEn,
      title_hi: parsed.data.titleHi ?? "",
      title_mr: parsed.data.titleMr ?? "",
      story_en: parsed.data.storyEn,
      story_hi: parsed.data.storyHi ?? "",
      story_mr: parsed.data.storyMr ?? "",
      category_slug: parsed.data.categorySlug,
      howto_steps_en: parsed.data.howtoStepsEn ?? "",
      howto_steps_hi: parsed.data.howtoStepsHi ?? "",
      howto_steps_mr: parsed.data.howtoStepsMr ?? "",
      image_url: parsed.data.imageUrl,
      image_alt_en: parsed.data.imageAltEn,
      image_alt_hi: parsed.data.imageAltHi ?? "",
      image_alt_mr: parsed.data.imageAltMr ?? "",
      sort_order: parsed.data.sortOrder,
      is_published: parsed.data.isPublished,
      created_by: staff.userId,
    })
    .select("*")
    .single();

  if (error) {
    console.error("[admin-gallery-insert]", error);
    return NextResponse.json({ error: "Could not save gallery item." }, { status: 500 });
  }

  revalidateGalleryRoutes();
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

  const parsed = galleryAdminSchema.extend({ id: z.string().uuid() }).safeParse(body);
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
    .from("gallery_items")
    .update({
      slug: parsed.data.slug,
      title_en: parsed.data.titleEn,
      title_hi: parsed.data.titleHi ?? "",
      title_mr: parsed.data.titleMr ?? "",
      story_en: parsed.data.storyEn,
      story_hi: parsed.data.storyHi ?? "",
      story_mr: parsed.data.storyMr ?? "",
      category_slug: parsed.data.categorySlug,
      howto_steps_en: parsed.data.howtoStepsEn ?? "",
      howto_steps_hi: parsed.data.howtoStepsHi ?? "",
      howto_steps_mr: parsed.data.howtoStepsMr ?? "",
      image_url: parsed.data.imageUrl,
      image_alt_en: parsed.data.imageAltEn,
      image_alt_hi: parsed.data.imageAltHi ?? "",
      image_alt_mr: parsed.data.imageAltMr ?? "",
      sort_order: parsed.data.sortOrder,
      is_published: parsed.data.isPublished,
      updated_at: new Date().toISOString(),
    })
    .eq("id", parsed.data.id)
    .select("*")
    .single();

  if (error) {
    console.error("[admin-gallery-update]", error);
    return NextResponse.json({ error: "Could not update gallery item." }, { status: 500 });
  }

  revalidateGalleryRoutes();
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
    return NextResponse.json({ error: "Valid gallery item id required." }, { status: 400 });
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { error } = await supabase.from("gallery_items").delete().eq("id", parsed.data.id);
  if (error) {
    console.error("[admin-gallery-delete]", error);
    return NextResponse.json({ error: "Could not delete gallery item." }, { status: 500 });
  }

  revalidateGalleryRoutes();
  return NextResponse.json({ ok: true });
}
