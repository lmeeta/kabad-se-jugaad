"use client";

import { Mail, MessageSquareText, Phone, Send, Sparkles, Tag, User } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { type FormEvent, useEffect, useState } from "react";

import { TurnstileField } from "@/components/forms/TurnstileField";
import { useRouter } from "@/lib/i18n/routing";

const QUICK_TOPICS = [
  "Corporate / College Collection Drive",
  "School / NGO Item Request",
  "Medical Bank Equipment Enquiry",
  "Volunteer & Workshop Timing",
  "CSR Partnership",
  "General Question",
] as const;

const QUICK_TOPICS_HI = [
  "कॉर्पोरेट / कॉलेज संग्रह अभियान",
  "स्कूल / एनजीओ सामान अनुरोध",
  "मेडिकल बैंक उपकरण पूछताछ",
  "स्वयंसेवा और वर्कशॉप समय",
  "CSR साझेदारी",
  "सामान्य प्रश्न",
] as const;

type ContactFormProps = {
  prefilledSubject?: string;
};

export function ContactForm({ prefilledSubject }: ContactFormProps) {
  const locale = useLocale();
  const isHi = locale === "hi";
  const t = useTranslations("contact.form");
  const router = useRouter();

  const [senderName, setSenderName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(prefilledSubject ?? "");
  const [message, setMessage] = useState("");
  const [hasConsent, setHasConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledSubject) {
      setSubject(prefilledSubject);
    }
  }, [prefilledSubject]);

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
    <form
      id="contact-message-form"
      onSubmit={handleSubmit}
      className="glass-card space-y-5 rounded-[2rem] border p-6 sm:p-9"
    >
      <div className="border-b border-line/70 pb-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/25 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-ink">
          <Sparkles className="h-3 w-3 text-pink" aria-hidden="true" />
          <span>{isHi ? "संदेश लिखें" : "Send a Note"}</span>
        </span>
        <h2 className="mt-2.5 font-display text-2xl font-extrabold text-ink sm:text-3xl">
          {isHi ? "अमर स्वरूप फाउंडेशन को लिखें" : "Write to Amar Swarup Foundation"}
        </h2>
        <p className="mt-1 text-sm text-muted">
          {isHi
            ? "नीचे विषय चुनें या अपना विषय लिखें — हमारी नागपुर टीम सीधे उत्तर देती है।"
            : "Pick a topic below or write your own subject — our Nagpur team replies directly."}
        </p>
      </div>

      {/* Quick Topic Pills */}
      <div>
        <p className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-teal">
          <Tag className="h-3.5 w-3.5 text-pink" aria-hidden="true" />
          <span>{isHi ? "त्वरित विषय चुनें" : "Quick Topic Selector"}</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {(isHi ? QUICK_TOPICS_HI : QUICK_TOPICS).map((topic) => {
            const isActive = subject === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setSubject(topic)}
                className={`inline-flex min-h-[34px] items-center rounded-full border px-3 text-xs font-bold transition-all ${
                  isActive
                    ? "border-ink bg-ink text-gold shadow-sm"
                    : "glass-btn text-ink hover:border-pink/40"
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>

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
        <div className="relative mt-1.5">
          <User
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            id="contact-name"
            name="senderName"
            type="text"
            autoComplete="name"
            enterKeyHint="next"
            required
            placeholder={isHi ? "उदा., प्रिया देशमुख" : "e.g., Priya Deshmukh"}
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            className="min-h-[48px] w-full rounded-xl border border-line bg-bg/90 pl-10 pr-3.5 text-base text-ink transition-colors focus:border-pink focus:outline-none focus:ring-2 focus:ring-pink/20"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="block text-sm font-bold text-ink">
            {t("email")}
          </label>
          <div className="relative mt-1.5">
            <Mail
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-line bg-bg/90 pl-10 pr-3.5 text-base text-ink transition-colors focus:border-pink focus:outline-none focus:ring-2 focus:ring-pink/20"
            />
          </div>
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-bold text-ink">
            {t("phone")}
          </label>
          <div className="relative mt-1.5">
            <Phone
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              enterKeyHint="next"
              placeholder="+91 98XXX XXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-line bg-bg/90 pl-10 pr-3.5 text-base text-ink transition-colors focus:border-pink focus:outline-none focus:ring-2 focus:ring-pink/20"
            />
          </div>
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
          placeholder={
            isHi
              ? "ऊपर त्वरित विषय चुनें या अपना विषय लिखें"
              : "Select a quick topic above or enter subject"
          }
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="mt-1.5 min-h-[48px] w-full rounded-xl border border-line bg-bg/90 px-3.5 text-base text-ink transition-colors focus:border-pink focus:outline-none focus:ring-2 focus:ring-pink/20"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-bold text-ink">
          {t("message")} <span aria-hidden="true">*</span>
        </label>
        <div className="relative mt-1.5">
          <MessageSquareText
            className="pointer-events-none absolute left-3.5 top-4 h-4 w-4 text-muted"
            aria-hidden="true"
          />
          <textarea
            id="contact-message"
            name="message"
            required
            rows={4}
            placeholder={
              isHi
                ? "नागपुर में अपना क्षेत्र, दान/अभियान विवरण या सहयोग के बारे में लिखें..."
                : "Share your area in Nagpur, items or drive details, or how you would like to collaborate..."
            }
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-xl border border-line bg-bg/90 py-3 pl-10 pr-3.5 text-base text-ink transition-colors focus:border-pink focus:outline-none focus:ring-2 focus:ring-pink/20"
          />
        </div>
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
        className="motion-lift glass-btn-gold group inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl px-5 text-base font-extrabold text-ink disabled:opacity-60"
      >
        <Send className="icon-spring h-4 w-4" aria-hidden="true" />
        <span>{submitting ? t("submitting") : t("submit")}</span>
      </button>
    </form>
  );
}
