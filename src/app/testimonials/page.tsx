"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

const TESTIMONIALS = [
  {
    name: { hi: "राजेश शर्मा", en: "Rajesh Sharma" },
    city: { hi: "इंदौर, म.प्र.", en: "Indore, M.P." },
    ritual: { hi: "विशेष हवन", en: "Vishesh Havan" },
    quote: {
      hi: "नलखेड़ा में माँ बगलामुखी दर्शन और हवन का अनुभव बहुत ही शांत और श्रद्धापूर्ण रहा। विधि की स्पष्ट जानकारी समय पर मिल गई।",
      en: "Our visit to Nalkheda for Maa Baglamukhi darshan and havan was peaceful and well-guided throughout.",
    },
  },
  {
    name: { hi: "सुनीता वर्मा", en: "Sunita Verma" },
    city: { hi: "भोपाल, म.प्र.", en: "Bhopal, M.P." },
    ritual: { hi: "सामान्य हवन", en: "Samanya Havan" },
    quote: {
      hi: "संकल्प से लेकर समापन तक पूरा अनुष्ठान शास्त्रोक्त विधि से संपन्न हुआ। परिवार में शांति और विश्वास का अनुभव हुआ।",
      en: "From sankalp to completion, the ritual followed traditional steps smoothly and brought peace of mind.",
    },
  },
  {
    name: { hi: "अमित जोशी", en: "Amit Joshi" },
    city: { hi: "जयपुर, राजस्थान", en: "Jaipur, Rajasthan" },
    ritual: { hi: "लाल मिर्च तांत्रोक्त हवन", en: "Lal Mirch Tantrokt Havan" },
    quote: {
      hi: "पंडित जी से फोन पर बात करके विधि और समय की पूरी स्पष्टता मिली। नलखेड़ा धाम का वातावरण अद्भुत है।",
      en: "Speaking on call gave complete clarity on timing and procedure. The atmosphere at Nalkheda Dham is uplifting.",
    },
  },
];

export default function TestimonialsPage() {
  const { locale, t } = useLanguage();
  const whatsappUrl = getWhatsAppBookingUrl(locale);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="rounded-3xl border-2 border-temple-gold bg-gradient-to-br from-[#FFFDF7] via-[#FFF6DC] to-[#FFEAB8] p-6 text-center shadow-xs sm:p-8">
        <p className="font-hindi text-xs font-bold text-temple-saffron-dark sm:text-sm">
          {t(UI_LABELS.jaiMataDi)} • {t(PANDIT_INFO.templeName)}
        </p>
        <h1 className="mt-2 font-hindi text-2xl font-bold text-temple-maroon sm:text-4xl">
          {t({ hi: "श्रद्धालुओं के अनुभव", en: "Devotee Testimonials" })}
        </h1>
        <p className="mx-auto mt-2 max-w-2xl font-hindi text-xs text-temple-text/85 sm:text-base">
          {t({
            hi: "नलखेड़ा में पूजा एवं हवन अनुष्ठान के लिए पधारे श्रद्धालुओं के अनुभव साझा किए गए हैं।",
            en: "Experiences shared by devotees who visited Nalkheda for puja and havan rituals.",
          })}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {TESTIMONIALS.map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between rounded-3xl border-2 border-temple-gold bg-temple-card p-6 shadow-xs"
          >
            <div>
              <span className="inline-block rounded-full border border-temple-gold bg-[#FFF3D1] px-3 py-0.5 font-hindi text-xs font-bold text-temple-maroon">
                {t(item.ritual)}
              </span>
              <p className="mt-3 font-hindi text-sm leading-relaxed text-temple-text/90">
                “{t(item.quote)}”
              </p>
            </div>

            <div className="mt-4 border-t border-temple-border pt-3">
              <p className="font-hindi text-sm font-bold text-temple-maroon">
                {t(item.name)}
              </p>
              <p className="font-hindi text-xs text-temple-text/75">
                {t(item.city)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3 rounded-3xl border border-temple-gold bg-[#FFF6DC] p-6 text-center">
        <Link
          href="/services"
          className="rounded-2xl bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-5 py-2.5 font-hindi text-xs font-bold text-white shadow-2xs transition hover:brightness-95 sm:text-sm"
        >
          {t({ hi: "हवन पैकेज देखें", en: "View Havan Packages" })}
        </Link>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-2xl border-2 border-temple-saffron bg-white px-5 py-2.5 font-hindi text-xs font-bold text-temple-maroon transition hover:bg-temple-surface sm:text-sm"
        >
          <WhatsAppIcon className="h-4 w-4 text-temple-whatsapp" />
          <span>{t(UI_LABELS.whatsappConnect)}</span>
        </a>
      </div>
    </main>
  );
}