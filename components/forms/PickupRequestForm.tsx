"use client";

import { useTranslations } from "next-intl";
import { type FormEvent, useState } from "react";

import { TurnstileField } from "@/components/forms/TurnstileField";
import { useRouter } from "@/lib/i18n/routing";
import { PREFERRED_SLOTS } from "@/lib/validators/pickup";

type CategoryOption = {
  slug: string;
  label: string;
};

type PickupRequestFormProps = {
  categories: CategoryOption[];
  initialCategory?: string;
};

type ApiErrorResponse = {
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export function PickupRequestForm({ categories, initialCategory }: PickupRequestFormProps) {
  const t = useTranslations("pickup.form");
  const router = useRouter();

  const [donorName, setDonorName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("");
  const [address, setAddress] = useState("");
  const [selectedItems, setSelectedItems] = useState<string[]>(
    initialCategory ? [initialCategory] : [],
  );
  const [preferredSlot, setPreferredSlot] =
    useState<(typeof PREFERRED_SLOTS)[number]>("morning_9_12");
  const [notes, setNotes] = useState("");
  const [hasConsent, setHasConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[] | undefined>>({});

  function toggleItem(slug: string) {
    setSelectedItems((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug],
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) {
      return;
    }

    setSubmitting(true);
    setFormError(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/pickup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          donorName,
          phone,
          email,
          area,
          address,
          itemTypes: selectedItems,
          preferredSlot,
          notes,
          hasConsent,
          website,
          turnstileToken,
        }),
      });

      if (!response.ok) {
        const data = (await response.json()) as ApiErrorResponse;
        setFormError(data.error ?? t("errorGeneric"));
        setFieldErrors(data.fieldErrors ?? {});
        setTurnstileResetKey((prev) => prev + 1);
        setSubmitting(false);
        return;
      }

      router.push("/thank-you?type=pickup");
    } catch {
      setFormError(t("errorGeneric"));
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card space-y-6 rounded-3xl border p-6 sm:p-8">
      {formError ? (
        <div
          role="alert"
          aria-live="polite"
          className="rounded-2xl border border-danger/40 bg-danger/10 p-4 text-sm font-semibold text-danger"
        >
          {formError}
        </div>
      ) : null}

      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="pickup-name" className="block text-sm font-bold text-ink">
            {t("donorName")} <span aria-hidden="true">*</span>
          </label>
          <input
            id="pickup-name"
            name="donorName"
            type="text"
            autoComplete="name"
            enterKeyHint="next"
            required
            aria-invalid={Boolean(fieldErrors.donorName?.[0])}
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-xl border border-line bg-bg px-3.5 text-base text-ink"
          />
          {fieldErrors.donorName?.[0] ? (
            <p className="mt-1 text-xs font-semibold text-danger">{fieldErrors.donorName[0]}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="pickup-phone" className="block text-sm font-bold text-ink">
            {t("phone")} <span aria-hidden="true">*</span>
          </label>
          <input
            id="pickup-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            enterKeyHint="next"
            required
            aria-invalid={Boolean(fieldErrors.phone?.[0])}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-xl border border-line bg-bg px-3.5 text-base text-ink"
          />
          {fieldErrors.phone?.[0] ? (
            <p className="mt-1 text-xs font-semibold text-danger">{fieldErrors.phone[0]}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="pickup-email" className="block text-sm font-bold text-ink">
            {t("email")}
          </label>
          <input
            id="pickup-email"
            name="email"
            type="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            aria-invalid={Boolean(fieldErrors.email?.[0])}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-xl border border-line bg-bg px-3.5 text-base text-ink"
          />
          {fieldErrors.email?.[0] ? (
            <p className="mt-1 text-xs font-semibold text-danger">{fieldErrors.email[0]}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="pickup-area" className="block text-sm font-bold text-ink">
            {t("area")} <span aria-hidden="true">*</span>
          </label>
          <input
            id="pickup-area"
            name="area"
            type="text"
            autoComplete="address-level2"
            enterKeyHint="next"
            required
            placeholder={t("areaPlaceholder")}
            aria-invalid={Boolean(fieldErrors.area?.[0])}
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-xl border border-line bg-bg px-3.5 text-base text-ink"
          />
          {fieldErrors.area?.[0] ? (
            <p className="mt-1 text-xs font-semibold text-danger">{fieldErrors.area[0]}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="pickup-address" className="block text-sm font-bold text-ink">
          {t("address")} <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="pickup-address"
          name="address"
          autoComplete="street-address"
          required
          rows={2}
          aria-invalid={Boolean(fieldErrors.address?.[0])}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-line bg-bg p-3.5 text-base text-ink"
        />
        {fieldErrors.address?.[0] ? (
          <p className="mt-1 text-xs font-semibold text-danger">{fieldErrors.address[0]}</p>
        ) : null}
      </div>

      <fieldset>
        <legend className="block text-sm font-bold text-ink">
          {t("itemTypes")} <span aria-hidden="true">*</span>
        </legend>
        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
          {categories.map((cat) => {
            const checked = selectedItems.includes(cat.slug);
            return (
              <label
                key={cat.slug}
                className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm font-bold transition-colors ${
                  checked
                    ? "border-ink bg-gold/25 text-ink"
                    : "border-line bg-bg/70 text-ink hover:bg-surface"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleItem(cat.slug)}
                  className="h-4 w-4 accent-pink"
                />
                <span>{cat.label}</span>
              </label>
            );
          })}
        </div>
        {fieldErrors.itemTypes?.[0] ? (
          <p className="mt-1 text-xs font-semibold text-danger">{fieldErrors.itemTypes[0]}</p>
        ) : null}
      </fieldset>

      <fieldset>
        <legend className="block text-sm font-bold text-ink">
          {t("preferredSlot")} <span aria-hidden="true">*</span>
        </legend>
        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
          {PREFERRED_SLOTS.map((slot) => {
            const active = preferredSlot === slot;
            return (
              <label
                key={slot}
                className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm font-bold transition-colors ${
                  active
                    ? "border-ink bg-ink text-card"
                    : "border-line bg-bg/70 text-ink hover:bg-surface"
                }`}
              >
                <input
                  type="radio"
                  name="preferredSlot"
                  value={slot}
                  checked={active}
                  onChange={() => setPreferredSlot(slot)}
                  className="h-4 w-4 accent-gold"
                />
                <span>{t(`slots.${slot}`)}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="pickup-notes" className="block text-sm font-bold text-ink">
          {t("notes")}
        </label>
        <textarea
          id="pickup-notes"
          name="notes"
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
      {fieldErrors.hasConsent?.[0] ? (
        <p className="text-xs font-semibold text-danger">{fieldErrors.hasConsent[0]}</p>
      ) : null}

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
