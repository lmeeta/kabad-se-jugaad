import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

import { PageHero } from "@/components/ui/PageHero";

const POLICY_SLUGS = ["privacy", "terms", "refund-and-cancellation"] as const;
type PolicySlug = (typeof POLICY_SLUGS)[number];

export function generateStaticParams() {
  return POLICY_SLUGS.map((slug) => ({ slug }));
}

const POLICY_COPY: Record<
  PolicySlug,
  { title: string; heading: string; sections: Array<{ title: string; body: string }> }
> = {
  privacy: {
    title: "Privacy Policy",
    heading: "Privacy Policy (Draft — TODO(LEGAL-REVIEW))",
    sections: [
      {
        title: "1. Who we are",
        body: "This website is operated by Amar Swarup Foundation Nagpur (Public Trust Reg. No. F-0037667(NGP), Mumbai Public Trusts Act, 1950), running Kabad Se Jugaad and allied community initiatives.",
      },
      {
        title: "2. Information we collect",
        body: "When you request a pickup or send a contact enquiry, we collect your name, phone number, optional email address, pickup area/address, and item details only with your explicit consent.",
      },
      {
        title: "3. How we use and protect data",
        body: "Contact details are accessible only to authorised foundation team members to coordinate pickups, distributions, and enquiries. Public impact dashboards display aggregate totals only and never publish donor or beneficiary personal data.",
      },
      {
        title: "4. Contact for data requests",
        body: "To update or delete your contact details, email amarswarupfoundation.org@gmail.com or call +91 92263 64553.",
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    heading: "Terms of Use (Draft — TODO(LEGAL-REVIEW))",
    sections: [
      {
        title: "1. Household item donations",
        body: "Items offered for pickup through Kabad Se Jugaad should be clean, safe, and free from hazardous, medical, or wet waste. Acceptance and pickup scheduling depend on volunteer and vehicle availability in Nagpur.",
      },
      {
        title: "2. Impact data transparency",
        body: "Published metrics reflect verified opening baselines and team logs per docs/METRICS.md. Aggregates may be revised if an entry is corrected in our audit-logged admin system.",
      },
      {
        title: "3. Trust contact",
        body: "Questions regarding these terms may be sent to amarswarupfoundation.org@gmail.com.",
      },
    ],
  },
  "refund-and-cancellation": {
    title: "Refund & Cancellation Policy",
    heading: "Refund & Cancellation Policy (Draft — TODO(LEGAL-REVIEW))",
    sections: [
      {
        title: "1. Pickup cancellations",
        body: "Families may cancel or reschedule an item pickup at no cost by contacting +91 92263 64553 or amarswarupfoundation.org@gmail.com prior to pickup arrival.",
      },
      {
        title: "2. Monetary donations (Phase 4)",
        body: "Online monetary donations are not yet enabled in Phase 1. Once enabled via Razorpay in Phase 4, duplicate or erroneous transactions may be reviewed for refund within 7 working days subject to trust verification and 80G receipt cancellation rules (TODO(CA-REVIEW)).",
      },
    ],
  },
};

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!POLICY_SLUGS.includes(slug as PolicySlug)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "policies" });
  const navT = await getTranslations({ locale, namespace: "nav" });
  const policy = POLICY_COPY[slug as PolicySlug];

  return (
    <div className="space-y-8 pb-8">
      <PageHero
        eyebrow="Governance & Policies"
        title={policy.title}
        subtitle="Amar Swarup Foundation Nagpur · Reg. F-0037667(NGP)"
        homeLabel={navT("home")}
        breadcrumbCurrent={policy.title}
      />

      <div className="mx-auto max-w-4xl space-y-6 px-4">
        <div className="rounded-2xl border border-warning/50 bg-gold/20 p-4 text-sm font-semibold text-ink">
          {t("reviewBanner")}
        </div>

        <article className="glass-card space-y-6 rounded-3xl border p-6 sm:p-8">
          <h2 className="font-display text-2xl font-extrabold text-ink">{policy.heading}</h2>
          {policy.sections.map((section) => (
            <section key={section.title} className="space-y-1.5">
              <h3 className="font-display text-xl font-bold text-ink">{section.title}</h3>
              <p className="text-base text-muted">{section.body}</p>
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
