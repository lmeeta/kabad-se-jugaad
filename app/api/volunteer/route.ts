import { NextResponse } from "next/server";

import { sendEmail } from "@/lib/email";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { verifyTurnstileToken } from "@/lib/security/turnstile";
import { createPublicSupabaseClient } from "@/lib/supabase/public";
import { volunteerSignupSchema } from "@/lib/validators/volunteer";

export async function POST(request: Request): Promise<NextResponse> {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown-client";
  const rate = checkRateLimit(`volunteer:${clientIp}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many sign-up attempts from this connection. Please try again shortly." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = volunteerSignupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the highlighted volunteer fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  if (parsed.data.website && parsed.data.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const turnstileOk = await verifyTurnstileToken(parsed.data.turnstileToken);
  if (!turnstileOk) {
    return NextResponse.json(
      { error: "Spam verification failed. Please reload and try again." },
      { status: 400 },
    );
  }

  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        error:
          "Database is not configured yet. Please reach Amar Swarup Foundation directly on WhatsApp or +91 92263 64553.",
      },
      { status: 503 },
    );
  }

  const { error: insertError } = await supabase.from("volunteers").insert({
    full_name: parsed.data.fullName,
    phone: parsed.data.phone,
    email: parsed.data.email || null,
    skills: parsed.data.skills,
    availability: parsed.data.availability,
    affiliation: parsed.data.affiliation || null,
    heard_about: parsed.data.heardAbout,
    notes: parsed.data.notes || null,
    has_consent: true,
    consent_at: new Date().toISOString(),
    status: "new",
  });

  if (insertError) {
    console.error("[volunteer-insert-error]", insertError);
    return NextResponse.json(
      { error: "Unable to submit volunteer sign-up right now. Please try again." },
      { status: 500 },
    );
  }

  await sendEmail({
    to: "amarswarupfoundation.org@gmail.com",
    subject: `New Kabad Se Jugaad volunteer sign-up (${parsed.data.heardAbout})`,
    text: [
      `Availability: ${parsed.data.availability}`,
      `Heard about via: ${parsed.data.heardAbout}`,
      "Open Team Portal -> Volunteers to review and coordinate.",
    ].join("\n"),
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
