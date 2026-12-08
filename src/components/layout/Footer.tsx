"use client";

import { useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import {
  InstagramIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "@/components/shared/SocialIcons";

export function Footer() {
  const { locale, t } = useLanguage();

  return (
    <footer className="relative w-full overflow-hidden border-t border-temple-border bg-gradient-to-b from-[#FFFDF7] via-[#FFF6E0] to-[#FFEBC2] pt-8 text-temple-text">
      <div className="mx-auto max-w-7xl px-3 sm:px-6">
        {/* Top Golden CTA Card (Call Icon Button) */}
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-temple-gold/80 bg-gradient-to-r from-[#FFF3D1] via-[#FFF9EA] to-[#FFE9BA] px-5 py-4 shadow-xs sm:flex-row sm:px-7">
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <span className="text-3xl sm:text-4xl" aria-hidden="true">
              🙏
            </span>
            <div>
              <h3 className="font-hindi text-lg font-bold leading-normal text-temple-maroon sm:text-2xl">
                {t({
                  hi: "माँ बगलामुखी की कृपा प्राप्त करें...",
                  en: "Receive Maa Baglamukhi's Blessings...",
                })}
              </h3>
              <p className="text-xs font-medium text-temple-text/85 sm:text-sm">
                {t({
                  hi: "आज ही पूजा या हवन बुक करें और शुभ मुहूर्त के लिए संपर्क करें।",
                  en: "Book your Puja or Havan today and connect for Muhurat guidance.",
                })}
              </p>
            </div>
          </div>

          <a
            href={`tel:${PANDIT_INFO.primaryPhone}`}
            aria-label={t(UI_LABELS.callNow)}
            title={`${t(UI_LABELS.callNow)} (${PANDIT_INFO.displayPrimaryPhone})`}
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-white bg-gradient-to-r from-temple-saffron to-temple-gold text-xl text-white shadow-md transition hover:scale-105"
          >
            📞
          </a>
        </div>

        {/* Pandit Ji Summary & Colorful Social Icons Row */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-temple-border/80 bg-white/75 px-5 py-4 shadow-2xs sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-hindi text-base font-bold leading-normal text-temple-maroon">
              {t(PANDIT_INFO.name)}
            </p>
            <p className="mt-0.5 text-xs font-semibold text-temple-saffron-dark">
              {t({ hi: "पिता:", en: "Father:" })} {t(PANDIT_INFO.fatherName)} •{" "}
              {t(PANDIT_INFO.experience)}
            </p>
            <p className="mt-0.5 text-xs text-temple-text/80">
              {t(PANDIT_INFO.education)}
            </p>
          </div>

          {/* Colorful Instagram, YouTube & WhatsApp Icons */}
          <div className="flex items-center gap-2.5">
            <a
              href={PANDIT_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram (@pt.pankajsharma_)"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-xs transition hover:scale-105"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>

            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              title="YouTube"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#FF0000] text-white shadow-xs transition hover:scale-105"
            >
              <YouTubeIcon className="h-5 w-5" />
            </a>

            <a
              href={getWhatsAppBookingUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title={t(UI_LABELS.whatsappConnect)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-temple-whatsapp text-white shadow-xs transition hover:scale-105"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Saffron Wave Ribbon + Bottom Info Bar */}
      <div className="relative mt-6 bg-gradient-to-r from-[#FFE9B8] via-[#FFF5DC] to-[#FFE9B8]">
        <svg
          viewBox="0 0 1440 48"
          className="block h-5 w-full sm:h-7"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="#F38B1C"
            fillOpacity="0.85"
            d="M0,24 C240,48 480,0 720,24 C960,48 1200,4 1440,24 L1440,48 L0,48 Z"
          />
          <path
            fill="#F9B934"
            fillOpacity="0.7"
            d="M0,32 C320,8 640,48 960,22 C1180,6 1320,30 1440,28 L1440,48 L0,48 Z"
          />
        </svg>

        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-temple-border/80 px-4 py-4 text-center sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
          <div className="flex items-center justify-center gap-2.5 py-2 sm:px-4">
            <span className="text-lg text-temple-saffron-dark">📞</span>
            <div className="text-left">
              <p className="text-xs font-bold text-temple-saffron-dark">
                {t(UI_LABELS.callNow)}
              </p>
              <p className="text-xs font-semibold text-temple-maroon">
                <a
                  href={`tel:${PANDIT_INFO.primaryPhone}`}
                  className="hover:underline"
                >
                  {PANDIT_INFO.displayPrimaryPhone}
                </a>
                {" • "}
                <a
                  href={`tel:${PANDIT_INFO.secondaryPhone}`}
                  className="hover:underline"
                >
                  {PANDIT_INFO.displaySecondaryPhone}
                </a>
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2.5 py-2 sm:px-4">
            <span className="text-lg text-temple-saffron-dark">📍</span>
            <div className="text-left">
              <p className="text-xs font-bold text-temple-saffron-dark">
                {t({ hi: "मंदिर का पता", en: "Temple Address" })}
              </p>
              <p className="text-xs font-semibold text-temple-maroon">
                {t(PANDIT_INFO.templeName)}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center py-2 sm:px-4">
            <p className="font-hindi text-sm font-bold text-temple-maroon sm:text-base">
              {t(UI_LABELS.jaiMataDi)}
            </p>
            <p className="text-[11px] font-medium text-temple-text/80">
              {t({
                hi: "भक्ति, सेवा और विश्वास का प्रतीक",
                en: "Symbol of Devotion, Service & Faith",
              })}
            </p>
          </div>
        </div>

        <svg
          viewBox="0 0 1440 40"
          className="block h-4 w-full sm:h-6"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="#F38B1C"
            fillOpacity="0.9"
            d="M0,12 C360,38 720,0 1080,26 C1260,38 1360,18 1440,16 L1440,40 L0,40 Z"
          />
        </svg>
      </div>
    </footer>
  );
}