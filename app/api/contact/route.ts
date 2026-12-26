import { NextResponse } from "next/server";

import { sendEmail } from "@/lib/email";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { verifyTurnstileToken } from "@/lib/security/turnstile";
import { createPublicSupabaseClient } from "@/lib/supabase/public";
import { contactMessageSchema } from "@/lib/validators/contact";

export async function POST(request: Request): Promise<NextResponse> {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown-client";
  const rate = checkRateLimit(`contact:${clientIp}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many messages sent recently. Please wait a few minutes." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = contactMessageSchema.safeParse(body);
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
          "Database is not configured yet. Please email amarswarupfoundation.org@gmail.com or call +91 92263 64553.",
      },
      { status: 503 },
    );
  }

  const { error: insertError } = await supabase.from("contact_messages").insert({
    sender_name: parsed.data.senderName,
    email: parsed.data.email || null,
    phone: parsed.data.phone || null,
    subject: parsed.data.subject,
    message: parsed.data.message,
    has_consent: true,
    consent_at: new Date().toISOString(),
  });

  if (insertError) {
    console.error("[contact-insert-error]", insertError);
    return NextResponse.json(
      { error: "Could not save your message. Please try again." },
      { status: 500 },
    );
  }

  await sendEmail({
    to: "amarswarupfoundation.org@gmail.com",
    subject: `Website Contact: ${parsed.data.subject}`,
    text: `A new website enquiry was submitted. View details in the foundation inbox/database.`,
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
