"use client";

import {
  Check,
  ChevronDown,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { useLocale } from "next-intl";
import { useState } from "react";

import { ContactForm } from "@/components/forms/ContactForm";

type ContactWorkspaceProps = {
  directTitle: string;
  emailLabel: string;
  phoneLabel: string;
  locationLabel: string;
  locationValue: string;
  whatsappChannel?: string;
};

const FAQ_ITEMS = [
  {
    q: "Do you charge any fee for doorstep pickup in Nagpur?",
    a: "No. Household pickups coordinated by Amar Swarup Foundation are 100% voluntary and free of charge across Nagpur neighbourhoods.",
  },
  {
    q: "How can our college, housing society, or corporate team host a drive?",
    a: "Select 'Corporate / College Collection Drive' in the quick topic selector and send your preferred dates and tentative ward/campus location. Our field team helps schedule tempo collection and weight logging.",
  },
  {
    q: "Can ZP schools or partner NGOs request repaired cycles or student kits?",
    a: "Yes. Write to us using the 'School / NGO Item Request' topic with school location, student count, and required items (cycles, books, bags, or uniforms).",
  },
  {
    q: "How do Medical Bank lending enquiries work right now?",
    a: "While the online Medical Bank catalogue launches in Phase 3, urgent wheelchair, walker, and home-care bed enquiries are coordinated directly over phone or via this form.",
  },
] as const;

const FAQ_ITEMS_HI = [
  {
    q: "क्या नागपुर में डोरस्टेप पिकअप के लिए कोई शुल्क लगता है?",
    a: "नहीं। अमर स्वरूप फाउंडेशन द्वारा नागपुर के सभी क्षेत्रों में घरेलू पिकअप 100% स्वैच्छिक और पूरी तरह निःशुल्क है।",
  },
  {
    q: "हमारा कॉलेज, सोसायटी या कॉर्पोरेट टीम संग्रह अभियान कैसे आयोजित कर सकती है?",
    a: "त्वरित विषय में 'कॉर्पोरेट / कॉलेज संग्रह अभियान' चुनें और अपनी संभावित तारीख व परिसर का विवरण भेजें। हमारी टीम टेम्पो संग्रह और वज़न लॉगिंग में मदद करती है।",
  },
  {
    q: "क्या जिला परिषद स्कूल या एनजीओ सुधारी गई साइकिलें या छात्र किट माँग सकते हैं?",
    a: "जी हाँ। 'स्कूल / एनजीओ सामान अनुरोध' विषय के साथ स्कूल का स्थान, छात्रों की संख्या और आवश्यक सामग्री (साइकिल, किताबें, बैग या यूनिफॉर्म) लिखकर भेजें।",
  },
  {
    q: "मेडिकल बैंक उपकरण सहायता अभी कैसे काम करती है?",
    a: "जब तक ऑनलाइन मेडिकल बैंक सूची फ़ेज़ 3 में शुरू होती है, व्हीलचेयर, वॉकर और बेड के लिए तात्कालिक अनुरोध सीधे फोन या इस फॉर्म से समन्वित किए जाते हैं।",
  },
] as const;

export function ContactWorkspace({
  directTitle,
  emailLabel,
  phoneLabel,
  locationLabel,
  locationValue,
  whatsappChannel,
}: ContactWorkspaceProps) {
  const locale = useLocale();
  const isHi = locale === "hi";
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const faqList = isHi ? FAQ_ITEMS_HI : FAQ_ITEMS;

  const copyValue = async (field: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API may be unavailable on non-HTTPS previews; ignore gracefully
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] space-y-10 px-4 sm:px-6 lg:px-8">
      {/* 1. Main Split Grid: Interactive Form + Rich Direct Contact & Hours Hub */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <aside className="space-y-6 lg:col-span-5">
          {/* Direct Channels + One-Tap Copy */}
          <div className="glass-surface rounded-[2rem] border border-t-4 border-t-gold p-6 text-ink sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-ink">{directTitle}</h2>
            <p className="mt-1 text-xs font-medium text-muted">
              {isHi
                ? "फोन, ईमेल या व्हाट्सएप के ज़रिए सीधे अमर स्वरूप फाउंडेशन से संपर्क करें।"
                : "Reach Amar Swarup Foundation directly by phone, email, or WhatsApp."}
            </p>

            <div className="mt-5 space-y-4">
              {/* Email row */}
              <div className="flex items-start justify-between gap-3 rounded-2xl border border-line/70 bg-card/75 p-4">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-pink/15 text-pink">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-muted">
                      {emailLabel}
                    </p>
                    <a
                      href="mailto:amarswarupfoundation.org@gmail.com"
                      className="break-all text-sm font-bold text-ink hover:text-pink hover:underline"
                    >
                      amarswarupfoundation.org@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void copyValue("email", "amarswarupfoundation.org@gmail.com")}
                  aria-label="Copy email address"
                  className="glass-btn inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border px-2.5 text-[11px] font-bold text-ink"
                >
                  {copiedField === "email" ? (
                    <>
                      <Check className="h-3 w-3 text-grass" aria-hidden="true" />
                      <span>{isHi ? "कॉपी हुआ" : "Copied"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>{isHi ? "कॉपी" : "Copy"}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone row */}
              <div className="flex items-start justify-between gap-3 rounded-2xl border border-line/70 bg-card/75 p-4">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold/25 text-ink">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-muted">
                      {phoneLabel}
                    </p>
                    <a
                      href="tel:+919226364553"
                      className="text-sm font-bold text-ink hover:text-pink hover:underline"
                    >
                      +91 92263 64553
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void copyValue("phone", "+91 92263 64553")}
                  aria-label="Copy phone number"
                  className="glass-btn inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border px-2.5 text-[11px] font-bold text-ink"
                >
                  {copiedField === "phone" ? (
                    <>
                      <Check className="h-3 w-3 text-grass" aria-hidden="true" />
                      <span>{isHi ? "कॉपी हुआ" : "Copied"}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>{isHi ? "कॉपी" : "Copy"}</span>
                    </>
                  )}
                </button>
              </div>

              {/* City & Coverage */}
              <div className="flex items-start gap-3 rounded-2xl border border-line/70 bg-card/75 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal/15 text-teal">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-muted">
                    {locationLabel}
                  </p>
                  <p className="text-sm font-bold text-ink">{locationValue}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {isHi
                      ? "नागपुर शहर के सभी वार्ड तथा गड़चिरोली ग्रामीण क्षेत्र"
                      : "Serving Nagpur city wards & rural outreach in Gadchiroli"}
                  </p>
                </div>
              </div>
            </div>

            {whatsappChannel ? (
              <a
                href={whatsappChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="motion-lift glass-btn-pink mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl px-4 text-sm font-extrabold"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>
                  {isHi ? "व्हाट्सएप ब्रॉडकास्ट चैनल से जुड़ें" : "Join WhatsApp Broadcast Channel"}
                </span>
              </a>
            ) : null}
          </div>

          {/* Pickup Slots & Trust Strip */}
          <div className="glass-card rounded-[2rem] border p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <Clock className="h-5 w-5 text-teal" aria-hidden="true" />
              <h3 className="font-display text-lg font-extrabold text-ink">
                {isHi ? "संग्रह और समन्वय समय" : "Collection & Coordination Hours"}
              </h3>
            </div>
            <ul className="mt-3 space-y-2 text-xs font-medium text-muted">
              <li className="flex items-center justify-between border-b border-line/60 pb-2">
                <span>{isHi ? "साप्ताहिक पिकअप समय" : "Weekday Pickup Windows"}</span>
                <strong className="text-ink">9:00 AM – 7:00 PM</strong>
              </li>
              <li className="flex items-center justify-between border-b border-line/60 pb-2">
                <span>{isHi ? "सप्ताहांत सोसायटी अभियान" : "Weekend Society Drives"}</span>
                <strong className="text-ink">{isHi ? "शनि व रवि स्लॉट" : "Sat & Sun Slots"}</strong>
              </li>
              <li className="flex items-center justify-between">
                <span>{isHi ? "डोरस्टेप सेवा शुल्क" : "Doorstep Service Fee"}</span>
                <strong className="text-grass">{isHi ? "100% निःशुल्क" : "100% Free"}</strong>
              </li>
            </ul>

            <div className="mt-4 flex items-center gap-2.5 rounded-2xl bg-surface/80 px-4 py-3 text-xs font-bold text-ink">
              <ShieldCheck className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
              <span>
                {isHi
                  ? "पब्लिक ट्रस्ट पंजीयन F-0037667(NGP) · मुंबई पब्लिक ट्रस्ट्स एक्ट, 1950"
                  : "Public Trust Reg. F-0037667(NGP) · Mumbai Public Trusts Act, 1950"}
              </span>
            </div>
          </div>
        </aside>
      </div>

      {/* 3. Expandable FAQ Accordion */}
      <section
        aria-labelledby="contact-faq-heading"
        className="glass-surface rounded-[2rem] border p-6 sm:p-9"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-wider text-pink">
            {isHi ? "त्वरित उत्तर" : "Quick Answers"}
          </p>
          <h2
            id="contact-faq-heading"
            className="mt-1 font-display text-2xl font-extrabold text-ink sm:text-3xl"
          >
            {isHi ? "संपर्क करने से पहले अक्सर पूछे जाने वाले प्रश्न" : "Frequently Asked Before Reaching Out"}
          </h2>
        </div>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {faqList.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={item.q}
                className="glass-card overflow-hidden rounded-2xl border transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIdx((prev) => (prev === idx ? null : idx))}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                >
                  <span className="font-display text-sm font-extrabold text-ink sm:text-base">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-pink transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen ? (
                  <p className="border-t border-line/60 px-5 pb-4 pt-3 text-sm leading-relaxed text-muted">
                    {item.a}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
