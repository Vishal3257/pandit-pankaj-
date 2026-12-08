"use client";

import { useLanguage } from "@/context/LanguageContext";
import { UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

export function FloatingWhatsApp() {
  const { locale, t } = useLanguage();

  return (
    <a
      href={getWhatsAppBookingUrl(locale)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      title={t(UI_LABELS.whatsappConnect)}
      className="fixed right-4 bottom-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-temple-whatsapp text-white shadow-lg transition hover:scale-105 sm:right-5 sm:bottom-5"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}