import { NextResponse } from "next/server";

import { sendEmail } from "@/lib/email";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { verifyTurnstileToken } from "@/lib/security/turnstile";
import { createPublicSupabaseClient } from "@/lib/supabase/public";
import { eventRegistrationSchema } from "@/lib/validators/event";

export async function POST(request: Request): Promise<NextResponse> {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown-client";
  const rate = checkRateLimit(`event-rsvp:${clientIp}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many RSVP attempts from this connection. Please wait a few minutes." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = eventRegistrationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the registration form fields.",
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
          "Database is not configured yet. Please reach Amar Swarup Foundation on WhatsApp or +91 92263 64553.",
      },
      { status: 503 },
    );
  }

  const { data: eventRow } = await supabase
    .from("events")
    .select("id, title_en, is_published")
    .eq("id", parsed.data.eventId)
    .eq("is_published", true)
    .maybeSingle();

  if (!eventRow) {
    return NextResponse.json(
      { error: "This event is no longer open for registration." },
      { status: 404 },
    );
  }

  const { error: insertError } = await supabase.from("event_registrations").insert({
    event_id: parsed.data.eventId,
    attendee_name: parsed.data.attendeeName,
    phone: parsed.data.phone,
    email: parsed.data.email || null,
    guests_count: parsed.data.guestsCount,
    notes: parsed.data.notes || null,
    has_consent: true,
    consent_at: new Date().toISOString(),
  });

  if (insertError) {
    console.error("[event-registration-insert-error]", insertError);
    return NextResponse.json(
      { error: "Could not save your RSVP right now. Please try again." },
      { status: 500 },
    );
  }

  await sendEmail({
    to: "amarswarupfoundation.org@gmail.com",
    subject: `New Event Registration: ${eventRow.title_en}`,
    text: `Guests registered: ${parsed.data.guestsCount}. View details in Team Portal -> Events.`,
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
