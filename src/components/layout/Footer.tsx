"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_ITEMS, PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

export function Footer() {
  const { locale, t } = useLanguage();
  const whatsappUrl = getWhatsAppBookingUrl(locale);

  return (
    <footer className="mt-12 border-t-2 border-temple-gold bg-gradient-to-b from-[#FFFDF7] to-[#FFF2CE] text-temple-text">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand & Temple Info */}
          <div>
            <p className="font-hindi text-xs font-bold text-temple-saffron-dark">
              {t(UI_LABELS.jaiMataDi)}
            </p>
            <h2 className="mt-1 font-hindi text-xl font-bold text-temple-maroon">
              {t(PANDIT_INFO.name)}
            </h2>
            <p className="mt-1 font-hindi text-sm font-semibold text-temple-text/90">
              {t(PANDIT_INFO.templeName)}
            </p>
            <p className="mt-1 font-hindi text-xs text-temple-text/80">
              {t(PANDIT_INFO.location)}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-hindi text-base font-bold text-temple-maroon">
              {t({ hi: "त्वरित लिंक", en: "Quick Links" })}
            </h3>
            <ul className="mt-3 space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-hindi text-xs font-semibold text-temple-text/85 transition hover:text-temple-maroon sm:text-sm"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Actions */}
          <div>
            <h3 className="font-hindi text-base font-bold text-temple-maroon">
              {t({ hi: "संपर्क एवं परामर्श", en: "Contact & Guidance" })}
            </h3>
            <p className="mt-3 font-hindi text-xs text-temple-text/85 sm:text-sm">
              📞 {PANDIT_INFO.displayPrimaryPhone}
            </p>
            <p className="mt-1 font-hindi text-xs text-temple-text/85 sm:text-sm">
              📞 {PANDIT_INFO.displaySecondaryPhone}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-temple-whatsapp px-4 py-2 font-hindi text-xs font-bold text-white shadow-2xs transition hover:brightness-95"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{t(UI_LABELS.whatsappConnect)}</span>
              </a>

              <a
                href={`tel:${PANDIT_INFO.primaryPhone}`}
                className="inline-flex items-center gap-1.5 rounded-xl border border-temple-saffron bg-white px-4 py-2 font-hindi text-xs font-bold text-temple-maroon transition hover:bg-temple-surface"
              >
                <span>📞</span>
                <span>{t(UI_LABELS.callNow)}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-temple-border pt-5 text-center font-hindi text-xs text-temple-text/75">
          © {new Date().getFullYear()} {t(PANDIT_INFO.name)} •{" "}
          {t(PANDIT_INFO.templeName)}
        </div>
      </div>
    </footer>
  );
}