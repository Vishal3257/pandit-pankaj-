"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export function BookingModal({
  isOpen,
  onClose,
  defaultService = "सामान्य हवन",
}: BookingModalProps) {
  const { locale, t } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(defaultService);

  if (!isOpen) return null;

  const whatsappUrl = getWhatsAppBookingUrl(locale);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-3xl border-2 border-temple-gold bg-[#FFFDF7] p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h3 className="font-hindi text-xl font-bold text-temple-maroon">
            {t({ hi: "पूजा / हवन परामर्श", en: "Puja / Havan Guidance" })}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-temple-border bg-white px-2.5 py-1 text-xs font-bold text-temple-maroon"
          >
            ✕
          </button>
        </div>

        <p className="mt-2 font-hindi text-xs text-temple-text/85 sm:text-sm">
          {t({
            hi: "सही विधि, समय और संकल्प की जानकारी के लिए सीधे कॉल या WhatsApp पर संपर्क करें।",
            en: "Contact by call or WhatsApp for guidance on ritual procedure, timing, and sankalp.",
          })}
        </p>

        <div className="mt-4 space-y-3">
          <div>
            <label className="block font-hindi text-xs font-bold text-temple-maroon">
              {t({ hi: "नाम", en: "Name" })}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-temple-border bg-white px-3 py-2 text-sm text-temple-text"
            />
          </div>

          <div>
            <label className="block font-hindi text-xs font-bold text-temple-maroon">
              {t({ hi: "मोबाइल नंबर", en: "Phone" })}
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 w-full rounded-xl border border-temple-border bg-white px-3 py-2 text-sm text-temple-text"
            />
          </div>

          <div>
            <label className="block font-hindi text-xs font-bold text-temple-maroon">
              {t({ hi: "चयनित सेवा", en: "Selected Service" })}
            </label>
            <input
              type="text"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="mt-1 w-full rounded-xl border border-temple-border bg-white px-3 py-2 font-hindi text-sm text-temple-text"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-temple-whatsapp px-4 py-2.5 font-hindi text-xs font-bold text-white transition hover:brightness-95 sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          <a
            href={`tel:${PANDIT_INFO.primaryPhone}`}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-2xl border-2 border-temple-saffron bg-white px-4 py-2.5 font-hindi text-xs font-bold text-temple-maroon transition hover:bg-temple-surface sm:text-sm"
          >
            <span>📞</span>
            <span>{PANDIT_INFO.displayPrimaryPhone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}