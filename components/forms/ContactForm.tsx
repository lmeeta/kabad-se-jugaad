"use client";

import { useTranslations } from "next-intl";
import { type FormEvent, useState } from "react";

import { TurnstileField } from "@/components/forms/TurnstileField";
import { useRouter } from "@/lib/i18n/routing";

export function ContactForm() {
  const t = useTranslations("contact.form");
  const router = useRouter();

  const [senderName, setSenderName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [hasConsent, setHasConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) {
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          senderName,
          email,
          phone,
          subject,
          message,
          hasConsent,
          website,
          turnstileToken,
        }),
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        setError(data.error ?? "Unable to send message.");
        setTurnstileResetKey((prev) => prev + 1);
        setSubmitting(false);
        return;
      }

      router.push("/thank-you?type=contact");
    } catch {
      setError("Network error. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card space-y-5 rounded-3xl border p-6 sm:p-8">
      {error ? (
        <div
          role="alert"
          aria-live="polite"
          className="rounded-2xl border border-danger/40 bg-danger/10 p-4 text-sm font-semibold text-danger"
        >
          {error}
        </div>
      ) : null}

      <div className="hidden" aria-hidden="true">
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="contact-name" className="block text-sm font-bold text-ink">
          {t("name")} <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-name"
          name="senderName"
          type="text"
          autoComplete="name"
          enterKeyHint="next"
          required
          value={senderName}
          onChange={(e) => setSenderName(e.target.value)}
          className="mt-1.5 min-h-[48px] w-full rounded-xl border border-line bg-bg px-3.5 text-base text-ink"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="block text-sm font-bold text-ink">
            {t("email")}
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-xl border border-line bg-bg px-3.5 text-base text-ink"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-bold text-ink">
            {t("phone")}
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="next"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-xl border border-line bg-bg px-3.5 text-base text-ink"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-sm font-bold text-ink">
          {t("subject")} <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          enterKeyHint="next"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="mt-1.5 min-h-[48px] w-full rounded-xl border border-line bg-bg px-3.5 text-base text-ink"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-bold text-ink">
          {t("message")} <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-line bg-bg p-3.5 text-base text-ink"
        />
      </div>

      <label className="flex min-h-[48px] cursor-pointer items-start gap-3 rounded-2xl border border-line bg-surface/60 p-4 text-sm font-medium text-ink">
        <input
          type="checkbox"
          required
          checked={hasConsent}
          onChange={(e) => setHasConsent(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 accent-pink"
        />
        <span>{t("consent")}</span>
      </label>

      <TurnstileField onTokenChange={setTurnstileToken} resetKey={turnstileResetKey} />

      <button
        type="submit"
        disabled={submitting}
        className="motion-lift glass-btn-gold min-h-[52px] w-full rounded-2xl px-5 text-base font-extrabold text-ink disabled:opacity-60"
      >
        {submitting ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}
