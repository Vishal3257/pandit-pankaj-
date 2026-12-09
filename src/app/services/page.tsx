﻿"use client";

import React, { useState } from "react";
import { LocalizedString, useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { HavanPricingCards } from "@/components/havan/HavanPricingCards";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

interface PujaCardItem {
  id: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  image: string;
  whatsappText: LocalizedString;
}

const EIGHT_PUJA_SERVICES: PujaCardItem[] = [
  {
    id: "baglamukhi-puja",
    title: { hi: "à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤ªà¥‚à¤œà¤¾", en: "Baglamukhi Puja" },
    subtitle: {
      hi: "à¤¶à¤¤à¥à¤°à¥ à¤¨à¤¾à¤¶, à¤µà¤¿à¤œà¤¯ à¤”à¤° à¤¸à¤‚à¤•à¤Ÿ à¤¨à¤¿à¤µà¤¾à¤°à¤£ à¤•à¥‡ à¤²à¤¿à¤à¥¤",
      en: "For victory, strength & obstacle relief.",
    },
    image: "/media/services/mata-baglamukhi.jpg",
    whatsappText: {
      hi: "à¤¨à¤®à¤¸à¥à¤¤à¥‡ à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€, à¤®à¥à¤à¥‡ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤ªà¥‚à¤œà¤¾ à¤•à¥‡ à¤¬à¤¾à¤°à¥‡ à¤®à¥‡à¤‚ à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€ à¤µ à¤¬à¥à¤•à¤¿à¤‚à¤— à¤šà¤¾à¤¹à¤¿à¤à¥¤",
      en: "Namaste Pandit Ji, I need details and booking for Baglamukhi Puja.",
    },
  },
  {
    id: "havan-yagya",
    title: { hi: "à¤¹à¤µà¤¨ à¤à¤µà¤‚ à¤¯à¤œà¥à¤ž", en: "Havan & Yagya" },
    subtitle: {
      hi: "à¤¸à¤°à¥à¤µà¤•à¤²à¥à¤¯à¤¾à¤£ à¤”à¤° à¤¸à¤•à¤¾à¤°à¤¾à¤¤à¥à¤®à¤• à¤Šà¤°à¥à¤œà¤¾ à¤•à¥‡ à¤²à¤¿à¤à¥¤",
      en: "For well-being & positive energy.",
    },
    image: "/media/havan/havan-1.jpg",
    whatsappText: {
      hi: "à¤¨à¤®à¤¸à¥à¤¤à¥‡ à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€, à¤®à¥à¤à¥‡ à¤¹à¤µà¤¨ à¤à¤µà¤‚ à¤¯à¤œà¥à¤ž à¤•à¥‡ à¤¬à¤¾à¤°à¥‡ à¤®à¥‡à¤‚ à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€ à¤µ à¤¬à¥à¤•à¤¿à¤‚à¤— à¤šà¤¾à¤¹à¤¿à¤à¥¤",
      en: "Namaste Pandit Ji, I need details and booking for Havan & Yagya.",
    },
  },
  {
    id: "vishesh-anushthan",
    title: { hi: "à¤µà¤¿à¤¶à¥‡à¤· à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨", en: "Special Anushthan" },
    subtitle: {
      hi: "à¤µà¤¿à¤­à¤¿à¤¨à¥à¤¨ à¤§à¤¾à¤°à¥à¤®à¤¿à¤• à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨ à¤•à¥‡ à¤²à¤¿à¤à¥¤",
      en: "For dedicated sacred rituals.",
    },
    image: "/media/services/vishesh-anushthan.jpg",
    whatsappText: {
      hi: "à¤¨à¤®à¤¸à¥à¤¤à¥‡ à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€, à¤®à¥à¤à¥‡ à¤µà¤¿à¤¶à¥‡à¤· à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨ à¤•à¥‡ à¤¬à¤¾à¤°à¥‡ à¤®à¥‡à¤‚ à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€ à¤µ à¤¬à¥à¤•à¤¿à¤‚à¤— à¤šà¤¾à¤¹à¤¿à¤à¥¤",
      en: "Namaste Pandit Ji, I need details and booking for Special Anushthan.",
    },
  },
  {
    id: "puja-samagri",
    title: { hi: "à¤ªà¥‚à¤œà¤¾ à¤¸à¤¾à¤®à¤—à¥à¤°à¥€", en: "Puja Samagri" },
    subtitle: {
      hi: "à¤ªà¥‚à¤œà¤¾ à¤•à¥€ à¤¸à¤‚à¤ªà¥‚à¤°à¥à¤£ à¤¸à¤¾à¤®à¤—à¥à¤°à¥€ à¤à¤• à¤¹à¥€ à¤¸à¥à¤¥à¤¾à¤¨ à¤ªà¤°à¥¤",
      en: "Pure & complete sacred items.",
    },
    image: "/media/services/puja-samagri.jpg",
    whatsappText: {
      hi: "à¤¨à¤®à¤¸à¥à¤¤à¥‡ à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€, à¤®à¥à¤à¥‡ à¤¶à¥à¤¦à¥à¤§ à¤ªà¥‚à¤œà¤¾ à¤¸à¤¾à¤®à¤—à¥à¤°à¥€ à¤•à¥‡ à¤¬à¤¾à¤°à¥‡ à¤®à¥‡à¤‚ à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€ à¤šà¤¾à¤¹à¤¿à¤à¥¤",
      en: "Namaste Pandit Ji, I need details about pure Puja Samagri.",
    },
  },
  {
    id: "kundli-vishleshan",
    title: { hi: "à¤œà¤¨à¥à¤®à¤•à¥à¤‚à¤¡à¤²à¥€ à¤µà¤¿à¤¶à¥à¤²à¥‡à¤·à¤£", en: "Kundli Analysis" },
    subtitle: {
      hi: "à¤œà¥€à¤µà¤¨ à¤•à¥€ à¤¸à¤®à¤¸à¥à¤¯à¤¾à¤“à¤‚ à¤•à¤¾ à¤œà¥à¤¯à¥‹à¤¤à¤¿à¤·à¥€à¤¯ à¤¸à¤®à¤¾à¤§à¤¾à¤¨à¥¤",
      en: "Astrological guidance & Muhurat.",
    },
    image: "/media/services/kundli-vishleshan.jpg",
    whatsappText: {
      hi: "à¤¨à¤®à¤¸à¥à¤¤à¥‡ à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€, à¤®à¥à¤à¥‡ à¤œà¤¨à¥à¤®à¤•à¥à¤‚à¤¡à¤²à¥€ à¤µà¤¿à¤¶à¥à¤²à¥‡à¤·à¤£ à¤à¤µà¤‚ à¤®à¥à¤¹à¥‚à¤°à¥à¤¤ à¤®à¤¾à¤°à¥à¤—à¤¦à¤°à¥à¤¶à¤¨ à¤šà¤¾à¤¹à¤¿à¤à¥¤",
      en: "Namaste Pandit Ji, I need Kundli analysis and Muhurat guidance.",
    },
  },
  {
    id: "mahamantra-sadhna",
    title: { hi: "à¤¸à¤µà¤¾ à¤²à¤¾à¤– à¤®à¤¹à¤¾à¤®à¤‚à¤¤à¥à¤° à¤¸à¤¾à¤§à¤¨à¤¾", en: "Sawa Lakh Mahamantra Sadhna" },
    subtitle: {
      hi: "à¤†à¤§à¥à¤¯à¤¾à¤¤à¥à¤®à¤¿à¤• à¤‰à¤¨à¥à¤¨à¤¤à¤¿ à¤”à¤° à¤®à¤¨ à¤•à¥€ à¤¶à¤¾à¤‚à¤¤à¤¿ à¤•à¥‡ à¤²à¤¿à¤à¥¤",
      en: "For spiritual growth & inner peace.",
    },
    image: "/media/services/mahamantra-sadhna.jpg",
    whatsappText: {
      hi: "à¤¨à¤®à¤¸à¥à¤¤à¥‡ à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€, à¤®à¥à¤à¥‡ à¤¸à¤µà¤¾ à¤²à¤¾à¤– à¤®à¤¹à¤¾à¤®à¤‚à¤¤à¥à¤° à¤¸à¤¾à¤§à¤¨à¤¾ à¤•à¥‡ à¤¬à¤¾à¤°à¥‡ à¤®à¥‡à¤‚ à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€ à¤šà¤¾à¤¹à¤¿à¤à¥¤",
      en: "Namaste Pandit Ji, I need details about Sawa Lakh Mahamantra Sadhna.",
    },
  },
  {
    id: "ashtak-havan",
    title: { hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤…à¤·à¥à¤Ÿà¤• à¤¹à¤µà¤¨", en: "Baglamukhi Ashtak Havan" },
    subtitle: {
      hi: "à¤¸à¤¿à¤¦à¥à¤§à¤¿, à¤¸à¥à¤°à¤•à¥à¤·à¤¾ à¤”à¤° à¤•à¤·à¥à¤Ÿ à¤¨à¤¿à¤µà¤¾à¤°à¤£ à¤¹à¥‡à¤¤à¥à¥¤",
      en: "For protection, Siddhi & relief.",
    },
    image: "/media/havan/havan-2.jpg",
    whatsappText: {
      hi: "à¤¨à¤®à¤¸à¥à¤¤à¥‡ à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€, à¤®à¥à¤à¥‡ à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤…à¤·à¥à¤Ÿà¤• à¤¹à¤µà¤¨ à¤•à¥‡ à¤¬à¤¾à¤°à¥‡ à¤®à¥‡à¤‚ à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€ à¤šà¤¾à¤¹à¤¿à¤à¥¤",
      en: "Namaste Pandit Ji, I need details about Baglamukhi Ashtak Havan.",
    },
  },
  {
    id: "rudraksha-ratna",
    title: { hi: "à¤°à¥à¤¦à¥à¤°à¤¾à¤•à¥à¤· à¤à¤µà¤‚ à¤°à¤¤à¥à¤¨ à¤¸à¤‚à¤—à¥à¤°à¤¹", en: "Rudraksha & Ratna" },
    subtitle: {
      hi: "à¤¶à¤•à¥à¤¤à¤¿, à¤¶à¤¾à¤‚à¤¤à¤¿ à¤”à¤° à¤¸à¤®à¥ƒà¤¦à¥à¤§à¤¿ à¤•à¥‡ à¤²à¤¿à¤ à¤‰à¤¤à¥à¤¤à¤® à¤°à¤¤à¥à¤¨à¥¤",
      en: "Sacred Rudraksha & gemstones.",
    },
    image: "/media/services/rudraksha-ratna.jpg",
    whatsappText: {
      hi: "à¤¨à¤®à¤¸à¥à¤¤à¥‡ à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€, à¤®à¥à¤à¥‡ à¤°à¥à¤¦à¥à¤°à¤¾à¤•à¥à¤· à¤à¤µà¤‚ à¤°à¤¤à¥à¤¨ à¤¸à¤‚à¤—à¥à¤°à¤¹ à¤•à¥‡ à¤¬à¤¾à¤°à¥‡ à¤®à¥‡à¤‚ à¤œà¤¾à¤¨à¤•à¤¾à¤°à¥€ à¤šà¤¾à¤¹à¤¿à¤à¥¤",
      en: "Namaste Pandit Ji, I need details about Rudraksha & Ratna.",
    },
  },
];

const BOOKING_STEPS: {
  step: string;
  icon: string;
  title: LocalizedString;
  desc: LocalizedString;
}[] = [
  {
    step: "1",
    icon: "ðŸ“…",
    title: { hi: "à¤¸à¥‡à¤µà¤¾ à¤•à¤¾ à¤šà¤¯à¤¨ à¤•à¤°à¥‡à¤‚", en: "Select Service" },
    desc: {
      hi: "à¤…à¤ªà¤¨à¥€ à¤ªà¤¸à¤‚à¤¦ à¤•à¥€ à¤ªà¥‚à¤œà¤¾ à¤¯à¤¾ à¤¹à¤µà¤¨ à¤¸à¥‡à¤µà¤¾ à¤šà¥à¤¨à¥‡à¤‚",
      en: "Choose your desired Puja or Havan",
    },
  },
  {
    step: "2",
    icon: "ðŸ“ž",
    title: { hi: "à¤¹à¤®à¤¸à¥‡ à¤¸à¤‚à¤ªà¤°à¥à¤• à¤•à¤°à¥‡à¤‚", en: "Contact Pandit Ji" },
    desc: {
      hi: "Call / WhatsApp à¤•à¥‡ à¤®à¤¾à¤§à¥à¤¯à¤® à¤¸à¥‡ à¤œà¥à¤¡à¤¼à¥‡à¤‚",
      en: "Connect via Call or WhatsApp",
    },
  },
  {
    step: "3",
    icon: "âœ…",
    title: { hi: "à¤ªà¥‚à¤œà¤¾ à¤•à¥€ à¤ªà¥à¤·à¥à¤Ÿà¤¿ à¤•à¤°à¥‡à¤‚", en: "Confirm Booking" },
    desc: {
      hi: "à¤¶à¥à¤­ à¤®à¥à¤¹à¥‚à¤°à¥à¤¤ à¤®à¥‡à¤‚ à¤ªà¥‚à¤œà¤¾ / à¤¹à¤µà¤¨ à¤¸à¤‚à¤ªà¤¨à¥à¤¨ à¤•à¤°à¤¾à¤à¤‚",
      en: "Perform ritual on auspicious Muhurat",
    },
  },
];

const WHY_CHOOSE_ITEMS: {
  icon: string;
  title: LocalizedString;
}[] = [
  {
    icon: "ðŸ›¡ï¸",
    title: {
      hi: "à¤…à¤¨à¥à¤­à¤µà¥€ à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€ à¤¦à¥à¤µà¤¾à¤°à¤¾ à¤µà¤¿à¤§à¤¿-à¤µà¤¿à¤§à¤¾à¤¨",
      en: "Vedic Vidhi by Experienced Pandit Ji",
    },
  },
  {
    icon: "ðŸ›ï¸",
    title: {
      hi: "à¤ªà¥à¤°à¤¾à¤šà¥€à¤¨ à¤à¤µà¤‚ à¤¸à¤¿à¤¦à¥à¤§ à¤®à¤‚à¤¦à¤¿à¤° à¤ªà¤°à¤¿à¤¸à¤°",
      en: "Ancient Sacred Temple Premises",
    },
  },
  {
    icon: "ðŸ™",
    title: {
      hi: "à¤¸à¤‚à¤ªà¥‚à¤°à¥à¤£ à¤¶à¥à¤°à¤¦à¥à¤§à¤¾ à¤”à¤° à¤¸à¤®à¤°à¥à¤ªà¤£ à¤­à¤¾à¤µà¤¨à¤¾",
      en: "Complete Faith & Devotion",
    },
  },
  {
    icon: "âœ¨",
    title: {
      hi: "à¤¸à¥à¤²à¤­ à¤à¤µà¤‚ à¤¸à¤°à¤² à¤¬à¥à¤•à¤¿à¤‚à¤— à¤ªà¥à¤°à¤•à¥à¤°à¤¿à¤¯à¤¾",
      en: "Simple & Transparent Booking",
    },
  },
  {
    icon: "à¥",
    title: {
      hi: "à¤¸à¤­à¥€ à¤•à¥‡ à¤²à¤¿à¤ à¤¸à¤®à¤°à¥à¤ªà¤¿à¤¤ à¤¸à¥‡à¤µà¤¾",
      en: "Dedicated Service for All",
    },
  },
];

function SafePujaThumb({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFE5A8] via-[#FFF4DC] to-[#FFD275] p-3 text-center text-temple-maroon ${className}`}
      >
        <span className="font-hindi text-2xl font-bold text-temple-saffron-dark">
          à¥
        </span>
        <span className="mt-1 line-clamp-1 text-[11px] font-semibold">
          {alt}
        </span>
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

export default function PujaAndHavanPage() {
  const { locale, t } = useLanguage();

  const getCustomWhatsAppUrl = (text: string) =>
    `https://wa.me/${PANDIT_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-temple-bg">
      {/* 1. HERO BANNER */}
      <section className="relative overflow-hidden border-b-2 border-temple-gold bg-gradient-to-r from-[#FFFDF7] via-[#FFF6DC] to-[#FFE7B0] py-7 sm:py-12">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-12">
          <div className="text-center lg:col-span-7 lg:text-left">
            <p className="font-hindi text-xs font-bold text-temple-saffron-dark sm:text-sm">
              {t({
                hi: "â€” à¥¥ à¤ªà¥‚à¤œà¤¾ à¤à¤µà¤‚ à¤¸à¥‡à¤µà¤¾à¤à¤‚ à¥¥ â€”",
                en: "â€” || Puja & Havan Services || â€”",
              })}
            </p>

            <h1 className="mt-1 font-hindi text-3xl font-bold leading-normal text-temple-maroon sm:text-5xl">
              {t({
                hi: "à¤¹à¤®à¤¾à¤°à¥€ à¤ªà¥‚à¤œà¤¾ à¤¸à¥‡à¤µà¤¾à¤à¤‚",
                en: "Puja Services & Havan Packages",
              })}
            </h1>

            <p className="mt-1.5 font-hindi text-xs font-bold leading-relaxed text-temple-text/90 sm:text-base">
              {t({
                hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤•à¥€ à¤•à¥ƒà¤ªà¤¾ à¤¸à¥‡ à¤¸à¤­à¥€ à¤ªà¥‚à¤œà¤¾-à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨ à¤à¤µà¤‚ à¤¹à¤µà¤¨ à¤µà¤¿à¤§à¤¿-à¤µà¤¿à¤§à¤¾à¤¨ à¤•à¥‡ à¤¸à¤¾à¤¥ à¤¸à¤‚à¤ªà¤¨à¥à¤¨ à¤•à¤°à¤¾à¤ à¤œà¤¾à¤¤à¥‡ à¤¹à¥ˆà¤‚à¥¤",
                en: "All Puja rituals and Havans at Maa Baglamukhi Temple, Nalkheda are performed with traditional Vedic vidhi.",
              })}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
              <a
                href="#puja-seva"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-5 py-2 text-xs font-bold text-white shadow-2xs transition hover:brightness-95 sm:text-sm"
              >
                <span>
                  {t({
                    hi: "à¤ªà¥à¤°à¤®à¥à¤– à¤ªà¥‚à¤œà¤¾ à¤¸à¥‡à¤µà¤¾à¤à¤‚ â†’",
                    en: "Major Puja Services â†’",
                  })}
                </span>
              </a>
              <a
                href="#havan-package"
                className="inline-flex items-center gap-1.5 rounded-full border border-temple-saffron bg-white px-5 py-2 text-xs font-bold text-temple-maroon transition hover:bg-temple-card sm:text-sm"
              >
                <span>ðŸ”¥</span>
                <span>{t({ hi: "à¤¹à¤µà¤¨ à¤ªà¥ˆà¤•à¥‡à¤œ", en: "Havan Packages" })}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border-2 border-temple-gold bg-white shadow-md">
              <SafePujaThumb
                src={PANDIT_INFO.media.mandirBanner}
                alt={t(PANDIT_INFO.templeName)}
                className="aspect-[16/10] w-full object-cover object-center saturate-110 contrast-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#5C1D0C]/75 via-[#5C1D0C]/25 to-transparent px-4 py-2 text-left">
                <p className="font-hindi text-xs font-bold text-[#FFE59E] sm:text-sm">
                  {t(PANDIT_INFO.templeName)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-3 py-8 sm:px-6 sm:py-10">
        {/* 2. MAJOR PUJA SERVICES (8 CARDS GRID) */}
        <section id="puja-seva" className="scroll-mt-24">
          <div className="flex items-center justify-center gap-2 text-center sm:gap-3">
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
            <span className="text-temple-saffron">ðŸª·</span>
            <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({
                hi: "à¥¥ à¤¹à¤®à¤¾à¤°à¥€ à¤ªà¥à¤°à¤®à¥à¤– à¤ªà¥‚à¤œà¤¾ à¤¸à¥‡à¤µà¤¾à¤à¤‚ à¥¥",
                en: "|| Major Puja Services ||",
              })}
            </h2>
            <span className="text-temple-saffron">ðŸª·</span>
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {EIGHT_PUJA_SERVICES.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-temple-border bg-temple-card text-center shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <SafePujaThumb
                    src={item.image}
                    alt={t(item.title)}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="p-3 sm:p-4">
                    <h3 className="font-hindi text-sm font-bold leading-snug text-temple-maroon sm:text-lg">
                      {t(item.title)}
                    </h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-temple-text/85 sm:text-xs">
                      {t(item.subtitle)}
                    </p>
                  </div>
                </div>

                <div className="px-3 pb-3.5 sm:px-4 sm:pb-4">
                  <a
                    href={getCustomWhatsAppUrl(t(item.whatsappText))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-4 py-1.5 text-xs font-bold text-white shadow-2xs transition hover:brightness-95 sm:px-5 sm:py-2"
                  >
                    <span>
                      {t({ hi: "à¤¬à¥à¤• à¤•à¤°à¥‡à¤‚ â†’", en: "Book Now â†’" })}
                    </span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. HAVAN PACKAGES SECTION */}
        <section id="havan-package" className="mt-14 scroll-mt-24">
          <div className="flex items-center justify-center gap-2 text-center sm:gap-3">
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
            <span className="text-temple-saffron">ðŸ”¥</span>
            <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({
                hi: "à¥¥ à¤¹à¤µà¤¨ à¤¸à¥‡à¤µà¤¾à¤à¤‚ à¤à¤µà¤‚ à¤ªà¥ˆà¤•à¥‡à¤œ à¥¥",
                en: "|| Havan Packages ||",
              })}
            </h2>
            <span className="text-temple-saffron">ðŸ”¥</span>
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
          </div>

          <div className="mt-6">
            <HavanPricingCards />
          </div>
        </section>

        {/* 4. BOOKING PROCESS (3 STEPS) */}
        <section className="mt-14">
          <div className="flex items-center justify-center gap-2 text-center sm:gap-3">
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
            <span className="text-temple-saffron">ðŸª·</span>
            <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({
                hi: "à¥¥ à¤ªà¥‚à¤œà¤¾ à¤¬à¥à¤•à¤¿à¤‚à¤— à¤•à¥€ à¤†à¤¸à¤¾à¤¨ à¤ªà¥à¤°à¤•à¥à¤°à¤¿à¤¯à¤¾ à¥¥",
                en: "|| Simple Booking Process ||",
              })}
            </h2>
            <span className="text-temple-saffron">ðŸª·</span>
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {BOOKING_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative flex flex-col items-center rounded-2xl border border-temple-border bg-temple-surface p-5 text-center shadow-2xs"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-temple-saffron text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <span className="text-2xl">{item.icon}</span>
                </div>
                <h3 className="mt-2.5 font-hindi text-base font-bold text-temple-maroon sm:text-lg">
                  {t(item.title)}
                </h3>
                <p className="mt-1 text-xs text-temple-text/85 sm:text-sm">
                  {t(item.desc)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. WHY CHOOSE OUR SERVICES (5 CARDS + CTA) */}
        <section className="mt-14">
          <div className="flex items-center justify-center gap-2 text-center sm:gap-3">
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
            <span className="text-temple-saffron">ðŸª·</span>
            <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({
                hi: "à¥¥ à¤¹à¤®à¤¾à¤°à¥€ à¤¸à¥‡à¤µà¤¾à¤à¤‚ à¤•à¥à¤¯à¥‹à¤‚ à¤šà¥à¤¨à¥‡à¤‚? à¥¥",
                en: "|| Why Choose Our Services? ||",
              })}
            </h2>
            <span className="text-temple-saffron">ðŸª·</span>
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center rounded-2xl border border-temple-border bg-temple-card p-4 text-center shadow-2xs transition hover:-translate-y-0.5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-temple-gold bg-white text-2xl text-temple-saffron-dark shadow-2xs">
                  {item.icon}
                </div>
                <p className="mt-3 font-hindi text-xs font-bold leading-snug text-temple-maroon sm:text-sm">
                  {t(item.title)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 text-center">
            <a
              href={getWhatsAppBookingUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-95"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>
                {t({
                  hi: "WhatsApp à¤¸à¥‡ à¤…à¤­à¥€ à¤¬à¥à¤• à¤•à¤°à¥‡à¤‚ â†’",
                  en: "Book Now on WhatsApp â†’",
                })}
              </span>
            </a>

            <a
              href={`tel:${PANDIT_INFO.primaryPhone}`}
              className="text-xs font-bold text-temple-maroon hover:text-temple-saffron-dark sm:text-sm"
            >
              ðŸ“ž {t(UI_LABELS.callNow)}: {PANDIT_INFO.displayPrimaryPhone}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}