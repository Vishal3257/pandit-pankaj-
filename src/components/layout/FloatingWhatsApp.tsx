"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

export function FloatingWhatsApp() {
  const { locale, t } = useLanguage();
  const whatsappUrl = getWhatsAppBookingUrl(locale);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t({ hi: "WhatsApp पर संपर्क करें", en: "Chat on WhatsApp" })}
      className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full bg-temple-whatsapp px-4 py-3 font-hindi text-xs font-bold text-white shadow-lg transition hover:scale-105 hover:brightness-95 sm:text-sm"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="hidden sm:inline">
        {t({ hi: "WhatsApp परामर्श", en: "WhatsApp Chat" })}
      </span>
    </a>
  );
}