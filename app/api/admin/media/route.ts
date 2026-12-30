import { NextResponse } from "next/server";

import { getCurrentStaff } from "@/lib/supabase/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const ALLOWED_MIME_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_UPLOAD_BYTES = 2_500_000;

export async function POST(request: Request): Promise<NextResponse> {
  const staff = await getCurrentStaff();
  if (!staff || (staff.role !== "team" && staff.role !== "admin")) {
    return NextResponse.json({ error: "Unauthorised." }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid multipart upload." }, { status: 400 });
  }

  const file = formData.get("file");
  const folder = String(formData.get("folder") ?? "uploads").replace(/[^a-z0-9_-]/gi, "");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Image file is required." }, { status: 400 });
  }
  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: "Only WebP, JPEG, or PNG images are supported." },
      { status: 400 },
    );
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: "Image exceeds 2.5 MB limit after compression." },
      { status: 400 },
    );
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const filename = `${folder || "uploads"}/${Date.now()}-${Math.random().toString(16).slice(2)}.${ext}`;
  const buffer = await file.arrayBuffer();

  const { error: uploadError } = await supabase.storage
    .from("public-media")
    .upload(filename, buffer, { contentType: file.type, upsert: false });

  if (uploadError) {
    console.error("[admin-media-upload]", uploadError);
    return NextResponse.json(
      { error: "Upload failed. Check public-media bucket migration." },
      { status: 500 },
    );
  }

  const { data: urlData } = supabase.storage.from("public-media").getPublicUrl(filename);
  return NextResponse.json({ url: urlData.publicUrl }, { status: 201 });
}
