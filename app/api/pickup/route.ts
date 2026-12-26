import { NextResponse } from "next/server";

import { sendEmail } from "@/lib/email";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { verifyTurnstileToken } from "@/lib/security/turnstile";
import { createPublicSupabaseClient } from "@/lib/supabase/public";
import { pickupRequestSchema } from "@/lib/validators/pickup";

export async function POST(request: Request): Promise<NextResponse> {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown-client";
  const rate = checkRateLimit(`pickup:${clientIp}`);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: "Too many pickup requests from this connection. Please try again in a few minutes.",
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = pickupRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the form fields.",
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

  const { error: insertError } = await supabase.from("pickup_requests").insert({
    donor_name: parsed.data.donorName,
    phone: parsed.data.phone,
    email: parsed.data.email || null,
    area: parsed.data.area,
    address: parsed.data.address,
    item_types: parsed.data.itemTypes,
    preferred_slot: parsed.data.preferredSlot,
    notes: parsed.data.notes || null,
    has_consent: true,
    consent_at: new Date().toISOString(),
    status: "new",
  });

  if (insertError) {
    console.error("[pickup-insert-error]", insertError);
    return NextResponse.json(
      { error: "Unable to save your pickup request right now. Please try again." },
      { status: 500 },
    );
  }

  await sendEmail({
    to: "amarswarupfoundation.org@gmail.com",
    subject: `New Kabad Se Jugaad pickup request: ${parsed.data.area}`,
    text: [
      `Area: ${parsed.data.area}`,
      `Slot: ${parsed.data.preferredSlot}`,
      `Items: ${parsed.data.itemTypes.join(", ")}`,
      `Review full donor contact details in /admin/pickups.`,
    ].join("\n"),
  });

  if (parsed.data.email) {
    await sendEmail({
      to: parsed.data.email,
      subject: "Pickup request received · Kabad Se Jugaad",
      text: "Thank you! Amar Swarup Foundation has received your household pickup request. Our Nagpur team will confirm your slot by phone or WhatsApp soon.",
    });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
