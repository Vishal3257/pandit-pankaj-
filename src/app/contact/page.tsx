"use client";

import React, { useState } from "react";
import { LocalizedString, useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

interface FaqItem {
  id: string;
  question: LocalizedString;
  answer: LocalizedString;
}

const SERVICE_OPTIONS: { value: string; label: LocalizedString }[] = [
  {
    value: "puja",
    label: { hi: "पूजा सेवाएं", en: "Puja Services" },
  },
  {
    value: "samanya-havan",
    label: { hi: "सामान्य हवन (₹2,500)", en: "Samanya Havan (₹2,500)" },
  },
  {
    value: "vishesh-havan",
    label: { hi: "विशेष हवन (₹5,600)", en: "Vishesh Havan (₹5,600)" },
  },
  {
    value: "mahavishesh-havan",
    label: {
      hi: "महाविशेष ललिता त्रिपुरसुंदरी हवन (₹11,700)",
      en: "Mahavishesh Lalita Tripurasundari Havan (₹11,700)",
    },
  },
  {
    value: "lal-mirch-havan",
    label: {
      hi: "विशेष लाल मिर्च हवन — 108 जड़ी-बूटी (₹11,700)",
      en: "Special Lal Mirch Havan — 108 Herbs (₹11,700)",
    },
  },
  {
    value: "kundli-muhurat",
    label: {
      hi: "जन्मकुंडली एवं शुभ मुहूर्त मार्गदर्शन",
      en: "Kundli & Muhurat Guidance",
    },
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-1",
    question: {
      hi: "पूजा या हवन बुकिंग कैसे करें?",
      en: "How can I book a Puja or Havan?",
    },
    answer: {
      hi: "आप नीचे दिए गए फॉर्म के माध्यम से या सीधे WhatsApp / कॉल (+91 96441 82421) पर संपर्क करके शुभ तिथि व संकल्प के अनुसार बुकिंग कर सकते हैं।",
      en: "You can submit the form above or reach out directly via WhatsApp or Call (+91 96441 82421) with your preferred date and Sankalp.",
    },
  },
  {
    id: "faq-2",
    question: {
      hi: "हवन एवं अनुष्ठान के लिए क्या जानकारी आवश्यक होती है?",
      en: "What details are needed for a Havan or ritual?",
    },
    answer: {
      hi: "संकल्प के लिए भक्त का पूरा नाम, गोत्र (यदि ज्ञात हो), इच्छित तिथि तथा विशेष मनोकामना/उद्देश्य की जानकारी साझा की जाती है।",
      en: "Devotee name, Gotra (if known), preferred date, and specific Sankalp or purpose are shared for the ritual.",
    },
  },
  {
    id: "faq-3",
    question: {
      hi: "परामर्श एवं समय के लिए कब संपर्क कर सकते हैं?",
      en: "When can we contact for guidance and booking?",
    },
    answer: {
      hi: "पूजा, हवन पैकेज एवं शुभ मुहूर्त से जुड़ी जानकारी के लिए आप WhatsApp या फोन के माध्यम से प्रतिदिन संपर्क कर सकते हैं।",
      en: "You can reach out via WhatsApp or phone for Puja, Havan packages, and Muhurat guidance.",
    },
  },
];

function SafeContactImg({
  src,
  alt,
  className = "",
  fallbackText = "ॐ",
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackText?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFE5A8] via-[#FFF4DC] to-[#FFD275] p-4 text-center text-temple-maroon ${className}`}
      >
        <span className="font-hindi text-2xl font-bold text-temple-saffron-dark">
          {fallbackText}
        </span>
        <span className="mt-1 text-xs font-semibold">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function ContactPage() {
  const { locale, t } = useLanguage();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("puja");
  const [message, setMessage] = useState("");
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-1");

  const mapQuery = encodeURIComponent(
    "Maa Baglamukhi Temple Nalkheda Agar Malwa Madhya Pradesh"
  );
  const mapEmbedSrc = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
  const mapOpenUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  const selectedServiceLabel =
    SERVICE_OPTIONS.find((opt) => opt.value === service)?.label ||
    SERVICE_OPTIONS[0].label;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const lines =
      locale === "hi"
        ? [
            `जय माँ बगलामुखी!`,
            `पंडित पंकज शर्मा जी (${PANDIT_INFO.templeName.hi})`,
            name.trim() ? `नाम: ${name.trim()}` : "",
            phone.trim() ? `मोबाइल: ${phone.trim()}` : "",
            `सेवा: ${t(selectedServiceLabel)}`,
            message.trim() ? `संदेश: ${message.trim()}` : "",
          ]
        : [
            `Jai Maa Baglamukhi!`,
            `Pandit Pankaj Sharma Ji (${PANDIT_INFO.templeName.en})`,
            name.trim() ? `Name: ${name.trim()}` : "",
            phone.trim() ? `Phone: ${phone.trim()}` : "",
            `Service: ${t(selectedServiceLabel)}`,
            message.trim() ? `Message: ${message.trim()}` : "",
          ];

    const finalMsg = lines.filter(Boolean).join("\n");
    const waUrl = `https://wa.me/${PANDIT_INFO.whatsappNumber}?text=${encodeURIComponent(
      finalMsg
    )}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-temple-bg">
      {/* 1. REFERENCE-INSPIRED HERO BANNER */}
      <section className="relative overflow-hidden border-b-2 border-temple-gold bg-gradient-to-r from-[#FFFDF7] via-[#FFF6DC] to-[#FFE7B0] py-7 sm:py-12">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-12">
          <div className="text-center lg:col-span-7 lg:text-left">
            <p className="font-hindi text-xs font-bold text-temple-saffron-dark sm:text-sm">
              {t({
                hi: "— ॥ हमसे संपर्क करें ॥ —",
                en: "— || Contact Us || —",
              })}
            </p>

            <h1 className="mt-1 font-hindi text-3xl font-bold leading-normal text-temple-maroon sm:text-5xl">
              {t({
                hi: "संपर्क करें",
                en: "Contact Us",
              })}
            </h1>

            <p className="mt-1.5 font-hindi text-xs font-bold leading-relaxed text-temple-text/90 sm:text-base">
              {t({
                hi: "माँ बगलामुखी की कृपा से हमसे जुड़ें और पूजा, हवन व शुभ मुहूर्त के लिए मार्गदर्शन प्राप्त करें।",
                en: "Connect with Maa Baglamukhi's grace for Puja, Havan, and Muhurat guidance.",
              })}
            </p>

            <div className="mt-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-5 py-1.5 text-xs font-bold text-white shadow-2xs sm:text-sm">
                <span>🪷</span>
                <span>{t(UI_LABELS.jaiMataDi)}</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border-2 border-temple-gold bg-white shadow-md">
              <SafeContactImg
                src={PANDIT_INFO.media.mandirBanner}
                alt={t(PANDIT_INFO.templeName)}
                className="h-52 w-full object-cover object-center saturate-110 contrast-105 sm:h-64"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#5C1D0C]/80 via-[#5C1D0C]/30 to-transparent px-4 py-2 text-left">
                <p className="font-hindi text-xs font-bold text-[#FFE59E] sm:text-sm">
                  {t(PANDIT_INFO.templeName)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-3 py-8 sm:px-6 sm:py-10">
        {/* 2. FOUR QUICK CONTACT CARDS */}
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href={`tel:${PANDIT_INFO.primaryPhone}`}
            className="flex flex-col items-center rounded-2xl border-2 border-temple-border bg-temple-card p-5 text-center shadow-2xs transition hover:-translate-y-0.5 hover:border-temple-gold hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-temple-gold bg-white text-xl shadow-2xs">
              📞
            </div>
            <p className="mt-3 font-hindi text-sm font-bold text-temple-maroon sm:text-base">
              {t(UI_LABELS.callNow)}
            </p>
            <p className="mt-0.5 text-xs font-semibold text-temple-saffron-dark sm:text-sm">
              {PANDIT_INFO.displayPrimaryPhone}
            </p>
          </a>

          <a
            href={getWhatsAppBookingUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center rounded-2xl border-2 border-temple-border bg-temple-card p-5 text-center shadow-2xs transition hover:-translate-y-0.5 hover:border-temple-gold hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-temple-gold bg-white text-temple-whatsapp shadow-2xs">
              <WhatsAppIcon className="h-6 w-6" />
            </div>
            <p className="mt-3 font-hindi text-sm font-bold text-temple-maroon sm:text-base">
              WhatsApp
            </p>
            <p className="mt-0.5 text-xs font-semibold text-temple-saffron-dark sm:text-sm">
              {t({ hi: "सीधा चैट करें", en: "Chat Now" })}
            </p>
          </a>

          <div className="flex flex-col items-center rounded-2xl border-2 border-temple-border bg-temple-card p-5 text-center shadow-2xs">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-temple-gold bg-white text-xl shadow-2xs">
              📍
            </div>
            <p className="mt-3 font-hindi text-sm font-bold text-temple-maroon sm:text-base">
              {t({ hi: "मंदिर का पता", en: "Temple Address" })}
            </p>
            <p className="mt-0.5 text-xs font-semibold text-temple-text/85 sm:text-sm">
              {t(PANDIT_INFO.templeName)}, {t(PANDIT_INFO.location)}
            </p>
          </div>

          <a
            href={`tel:${PANDIT_INFO.secondaryPhone}`}
            className="flex flex-col items-center rounded-2xl border-2 border-temple-border bg-temple-card p-5 text-center shadow-2xs transition hover:-translate-y-0.5 hover:border-temple-gold hover:shadow-md"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-temple-gold bg-white text-xl shadow-2xs">
              🕉️
            </div>
            <p className="mt-3 font-hindi text-sm font-bold text-temple-maroon sm:text-base">
              {t({ hi: "अतिरिक्त संपर्क", en: "Additional Line" })}
            </p>
            <p className="mt-0.5 text-xs font-semibold text-temple-saffron-dark sm:text-sm">
              {PANDIT_INFO.displaySecondaryPhone}
            </p>
          </a>
        </section>

        {/* 3. FORM + PANDIT JI MESSAGE + GOOGLE MAP */}
        <section className="mt-10 grid items-start gap-6 lg:grid-cols-12">
          {/* Left: Inquiry Form */}
          <div className="rounded-3xl border-2 border-temple-border bg-temple-surface p-5 shadow-2xs sm:p-7 lg:col-span-6">
            <div className="text-center">
              <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-2xl">
                🪷 {t({ hi: "संदेश भेजें", en: "Send a Message" })} 🪷
              </h2>
              <p className="mt-1 text-xs text-temple-text/80 sm:text-sm">
                {t({
                  hi: "अपनी जानकारी और प्रश्न यहाँ लिखें, हम शीघ्र ही संपर्क करेंगे।",
                  en: "Share your details and inquiry below to connect on WhatsApp.",
                })}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-temple-maroon">
                  {t({ hi: "आपका नाम *", en: "Your Name *" })}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t({
                    hi: "अपना पूरा नाम लिखें",
                    en: "Enter your full name",
                  })}
                  className="mt-1 w-full rounded-xl border border-temple-border bg-white px-4 py-2.5 text-sm text-temple-text outline-none transition focus:border-temple-saffron"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-temple-maroon">
                  {t({ hi: "मोबाइल नंबर *", en: "Mobile Number *" })}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="mt-1 w-full rounded-xl border border-temple-border bg-white px-4 py-2.5 text-sm text-temple-text outline-none transition focus:border-temple-saffron"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-temple-maroon">
                  {t({ hi: "सेवा का चयन करें", en: "Select Service" })}
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-temple-border bg-white px-4 py-2.5 text-sm text-temple-text outline-none transition focus:border-temple-saffron"
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {t(opt.label)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-temple-maroon">
                  {t({ hi: "आपका संदेश / संकल्प", en: "Your Message / Sankalp" })}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t({
                    hi: "पूजा, हवन तिथि या अन्य प्रश्न यहाँ लिखें...",
                    en: "Write your Puja/Havan date or inquiry...",
                  })}
                  className="mt-1 w-full rounded-xl border border-temple-border bg-white px-4 py-2.5 text-sm text-temple-text outline-none transition focus:border-temple-saffron"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-95"
              >
                <span>📨</span>
                <span>
                  {t({
                    hi: "संदेश भेजें (WhatsApp)",
                    en: "Send Message (WhatsApp)",
                  })}
                </span>
              </button>
            </form>
          </div>

          {/* Right: Pandit Ji Message + Map */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-3xl border-2 border-temple-border bg-temple-card p-5 shadow-2xs sm:p-6">
              <h2 className="text-center font-hindi text-lg font-bold text-temple-maroon sm:text-xl">
                🪷{" "}
                {t({
                  hi: "पंडित पंकज शर्मा जी का संदेश",
                  en: "Message from Pandit Pankaj Sharma Ji",
                })}{" "}
                🪷
              </h2>

              <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
                <div className="h-28 w-28 shrink-0 overflow-hidden rounded-2xl border-2 border-temple-gold bg-white shadow-2xs">
                  <SafeContactImg
                    src={PANDIT_INFO.media.panditPortrait}
                    alt={t(PANDIT_INFO.name)}
                    fallbackText="पंडित जी"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="text-center sm:text-left">
                  <p className="text-xs leading-relaxed text-temple-text/90 sm:text-sm">
                    {t({
                      hi: "“माँ बगलामुखी की कृपा से आप सभी का स्वागत है। यदि आपको किसी भी प्रकार की पूजा, हवन या शुभ मुहूर्त के लिए मार्गदर्शन चाहिए तो निस्संकोच संपर्क करें।”",
                      en: "“By Maa Baglamukhi's grace, welcome to all. Feel free to reach out for guidance on Puja, Havan, or auspicious Muhurat.”",
                    })}
                  </p>
                  <p className="mt-2 font-hindi text-xs font-bold text-temple-saffron-dark sm:text-sm">
                    — {t(PANDIT_INFO.name)}
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border-2 border-temple-gold bg-temple-surface shadow-sm">
              <div className="border-b border-temple-border bg-temple-card px-5 py-3 text-center">
                <h2 className="font-hindi text-lg font-bold text-temple-maroon sm:text-xl">
                  📍 {t({ hi: "हम तक पहुँचें", en: "Reach Us on Map" })}
                </h2>
              </div>

              <div className="h-64 w-full sm:h-72">
                <iframe
                  title={t(PANDIT_INFO.templeName)}
                  src={mapEmbedSrc}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 bg-temple-card px-4 py-3">
                <p className="text-xs font-semibold text-temple-maroon">
                  {t(PANDIT_INFO.location)}
                </p>
                <a
                  href={mapOpenUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-3.5 py-1.5 text-xs font-bold text-white shadow-2xs transition hover:brightness-95"
                >
                  {t({ hi: "बड़ा मानचित्र देखें →", en: "View Larger Map →" })}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 4. FAQ + WHATSAPP CONNECT CARD */}
        <section className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border-2 border-temple-border bg-temple-surface p-5 shadow-2xs sm:p-6 lg:col-span-7">
            <h2 className="text-center font-hindi text-lg font-bold text-temple-maroon sm:text-2xl">
              🪷{" "}
              {t({
                hi: "अक्सर पूछे जाने वाले प्रश्न",
                en: "Frequently Asked Questions",
              })}{" "}
              🪷
            </h2>

            <div className="mt-4 space-y-2.5">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-2xl border border-temple-border bg-temple-card"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaqId(isOpen ? null : faq.id)
                      }
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-hindi text-xs font-bold text-temple-maroon sm:text-sm"
                    >
                      <span>▸ {t(faq.question)}</span>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-temple-saffron/15 text-sm font-bold text-temple-saffron-dark">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-temple-border/70 bg-white/80 px-4 py-3 text-xs leading-relaxed text-temple-text/90 sm:text-sm">
                        {t(faq.answer)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-temple-gold bg-gradient-to-br from-[#FFF4D6] via-[#FFF9EA] to-[#FFE7B0] p-6 text-center shadow-sm lg:col-span-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-temple-whatsapp text-white shadow-md">
              <WhatsAppIcon className="h-9 w-9" />
            </div>

            <h2 className="mt-4 font-hindi text-xl font-bold text-temple-maroon sm:text-2xl">
              {t({
                hi: "WhatsApp पर जुड़ें",
                en: "Connect on WhatsApp",
              })}
            </h2>
            <p className="mt-1 text-xs font-medium text-temple-text/85 sm:text-sm">
              {t({
                hi: "तुरंत संपर्क करें और पूजा / हवन बुकिंग की जानकारी लें।",
                en: "Connect directly for instant Puja and Havan booking guidance.",
              })}
            </p>

            <a
              href={getWhatsAppBookingUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-6 py-2.5 text-xs font-bold text-white shadow-sm transition hover:brightness-95 sm:text-sm"
            >
              <span>{t({ hi: "अभी चैट करें →", en: "Chat Now →" })}</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}