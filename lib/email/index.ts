type SendEmailArgs = {
  to: string;
  subject: string;
  text: string;
};

/** Sends a transactional email via Resend when configured, or logs a server warning in dev. */
export async function sendEmail({ to, subject, text }: SendEmailArgs): Promise<{ sent: boolean }> {
  const apiKey = process.env.EMAIL_API_KEY;
  const from = process.env.EMAIL_FROM ?? "Kabad Se Jugaad <noreply@amarswarupfoundation.org>";

  if (!apiKey) {
    console.warn(`[email-noop] Subject="${subject}" To="${to}" (EMAIL_API_KEY not set)`);
    return { sent: false };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        text,
      }),
    });

    if (!response.ok) {
      console.warn(`[email-failed] HTTP ${response.status} for "${subject}"`);
      return { sent: false };
    }

    return { sent: true };
  } catch (err) {
    console.error("[email-error]", err);
    return { sent: false };
  }
}
