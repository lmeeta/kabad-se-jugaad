"use client";

import { useTranslations } from "next-intl";
import { type FormEvent, useState } from "react";

import { TurnstileField } from "@/components/forms/TurnstileField";
import { useRouter } from "@/lib/i18n/routing";
import { VOLUNTEER_HEARD_ABOUT } from "@/lib/validators/volunteer";

export function VolunteerSignupForm() {
  const t = useTranslations("volunteerPage.form");
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [skills, setSkills] = useState("");
  const [availability, setAvailability] = useState("");
  const [affiliation, setAffiliation] = useState("");
  const [heardAbout, setHeardAbout] = useState<(typeof VOLUNTEER_HEARD_ABOUT)[number]>("whatsapp");
  const [notes, setNotes] = useState("");
  const [hasConsent, setHasConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/volunteer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          skills,
          availability,
          affiliation,
          heardAbout,
          notes,
          hasConsent,
          website,
          turnstileToken,
        }),
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        setError(data.error ?? "Could not submit volunteer sign-up.");
        setTurnstileResetKey((prev) => prev + 1);
        setSubmitting(false);
        return;
      }

      router.push("/thank-you?type=volunteer");
    } catch {
      setError("Network error while submitting. Please try again.");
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

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="vol-name" className="block text-sm font-bold text-ink">
            {t("fullName")} <span aria-hidden="true">*</span>
          </label>
          <input
            id="vol-name"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-xl border border-line bg-bg px-3.5 text-base text-ink"
          />
        </div>
        <div>
          <label htmlFor="vol-phone" className="block text-sm font-bold text-ink">
            {t("phone")} <span aria-hidden="true">*</span>
          </label>
          <input
            id="vol-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-xl border border-line bg-bg px-3.5 text-base text-ink"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="vol-email" className="block text-sm font-bold text-ink">
            {t("email")}
          </label>
          <input
            id="vol-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-xl border border-line bg-bg px-3.5 text-base text-ink"
          />
        </div>
        <div>
          <label htmlFor="vol-affiliation" className="block text-sm font-bold text-ink">
            {t("affiliation")}
          </label>
          <input
            id="vol-affiliation"
            type="text"
            value={affiliation}
            onChange={(e) => setAffiliation(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-xl border border-line bg-bg px-3.5 text-base text-ink"
          />
        </div>
      </div>

      <div>
        <label htmlFor="vol-skills" className="block text-sm font-bold text-ink">
          {t("skills")} <span aria-hidden="true">*</span>
        </label>
        <input
          id="vol-skills"
          type="text"
          required
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          className="mt-1.5 min-h-[48px] w-full rounded-xl border border-line bg-bg px-3.5 text-base text-ink"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="vol-availability" className="block text-sm font-bold text-ink">
            {t("availability")} <span aria-hidden="true">*</span>
          </label>
          <input
            id="vol-availability"
            type="text"
            required
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-xl border border-line bg-bg px-3.5 text-base text-ink"
          />
        </div>
        <div>
          <label htmlFor="vol-heard" className="block text-sm font-bold text-ink">
            {t("heardAbout")} <span aria-hidden="true">*</span>
          </label>
          <select
            id="vol-heard"
            value={heardAbout}
            onChange={(e) =>
              setHeardAbout(e.target.value as (typeof VOLUNTEER_HEARD_ABOUT)[number])
            }
            className="mt-1.5 min-h-[48px] w-full rounded-xl border border-line bg-bg px-3.5 text-base text-ink"
          >
            {VOLUNTEER_HEARD_ABOUT.map((opt) => (
              <option key={opt} value={opt}>
                {t(`heardOptions.${opt}`)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="vol-notes" className="block text-sm font-bold text-ink">
          {t("notes")}
        </label>
        <textarea
          id="vol-notes"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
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
