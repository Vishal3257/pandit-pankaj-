﻿"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "@/components/shared/SocialIcons";

export function Footer() {
  const { locale, t } = useLanguage();
  const [logoError, setLogoError] = useState(false);
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const quickLinks = [
    { href: "/", label: UI_LABELS.nav.home },
    { href: "/about", label: UI_LABELS.nav.about },
    { href: "/services", label: { hi: "à¤ªà¥‚à¤œà¤¾ à¤à¤µà¤‚ à¤¹à¤µà¤¨", en: "Puja & Havan" } },
    { href: "/mandir", label: UI_LABELS.nav.mandir },
    { href: "/gallery", label: UI_LABELS.nav.gallery },
    { href: "/testimonials", label: UI_LABELS.nav.testimonials },
    { href: "/contact", label: UI_LABELS.nav.contact },
  ];

  return (
    <footer className="relative mt-12 w-full overflow-hidden border-t-2 border-temple-gold bg-gradient-to-b from-[#FFFDF7] via-[#FFF6DC] to-[#FFEAB8] text-temple-text">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        {/* Top Compact Blessing Strip */}
        <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-temple-gold bg-white/85 px-5 py-4 text-center shadow-2xs sm:flex-row sm:text-left">
          <div>
            <p className="font-hindi text-xs font-bold text-temple-saffron-dark">
              {t(UI_LABELS.jaiMataDi)}
            </p>
            <p className="mt-0.5 font-hindi text-base font-bold text-temple-maroon sm:text-lg">
              {t({
                hi: "à¤ªà¥‚à¤œà¤¾, à¤¹à¤µà¤¨ à¤à¤µà¤‚ à¤¶à¥à¤­ à¤®à¥à¤¹à¥‚à¤°à¥à¤¤ à¤®à¤¾à¤°à¥à¤—à¤¦à¤°à¥à¤¶à¤¨ à¤•à¥‡ à¤²à¤¿à¤ à¤¸à¤‚à¤ªà¤°à¥à¤• à¤•à¤°à¥‡à¤‚",
                en: "Connect for Puja, Havan & Muhurat Guidance",
              })}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={getWhatsAppBookingUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-4 py-2 text-xs font-bold text-white shadow-2xs transition hover:brightness-95 sm:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{t(UI_LABELS.whatsappConnect)}</span>
            </a>

            <a
              href={`tel:${PANDIT_INFO.primaryPhone}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-temple-saffron bg-temple-card px-4 py-2 text-xs font-bold text-temple-maroon transition hover:bg-temple-surface sm:text-sm"
            >
              <span>ðŸ“ž</span>
              <span>{t(UI_LABELS.callNow)}</span>
            </a>
          </div>
        </div>

        {/* Main 3-Column Footer Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Column 1: Pandit Ji & Temple Info */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              {!logoError ? (
                <img
                  src="/logo.jpg"
                  alt={t(PANDIT_INFO.name)}
                  onError={() => setLogoError(true)}
                  className="h-12 w-12 shrink-0 rounded-full border-2 border-temple-gold object-cover shadow-2xs"
                />
              ) : (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-temple-gold bg-temple-saffron font-hindi text-lg font-bold text-white">
                  à¥
                </div>
              )}

              <div>
                <h2 className="font-hindi text-lg font-bold leading-snug text-temple-maroon sm:text-xl">
                  {t(PANDIT_INFO.name)}
                </h2>
                <p className="text-xs font-semibold text-temple-saffron-dark">
                  {t(PANDIT_INFO.templeName)}
                </p>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-temple-text/85 sm:text-sm">
              {t({
                hi: "à¤¨à¤²à¤–à¥‡à¤¡à¤¼à¤¾ (à¤œà¤¿à¤²à¤¾ à¤†à¤—à¤° à¤®à¤¾à¤²à¤µà¤¾, à¤®.à¤ªà¥à¤°.) à¤®à¥‡à¤‚ à¤µà¥ˆà¤¦à¤¿à¤• à¤µà¤¿à¤§à¤¿-à¤µà¤¿à¤§à¤¾à¤¨ à¤¸à¥‡ à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤ªà¥‚à¤œà¤¾, à¤¹à¤µà¤¨, à¤µà¤¿à¤¶à¥‡à¤· à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨ à¤à¤µà¤‚ à¤œà¤¨à¥à¤®à¤•à¥à¤‚à¤¡à¤²à¥€/à¤®à¥à¤¹à¥‚à¤°à¥à¤¤ à¤®à¤¾à¤°à¥à¤—à¤¦à¤°à¥à¤¶à¤¨à¥¤",
                en: "Traditional Vedic Baglamukhi Puja, Havan, special rituals, and Muhurat guidance at Nalkheda (Dist. Agar Malwa, M.P.).",
              })}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-hindi text-base font-bold text-temple-maroon">
              {t({ hi: "à¤¤à¥à¤µà¤°à¤¿à¤¤ à¤²à¤¿à¤‚à¤•", en: "Quick Links" })}
            </h3>
            <ul className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs font-medium text-temple-maroon sm:text-sm md:grid-cols-1">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block py-0.5 transition hover:text-temple-saffron-dark hover:underline"
                  >
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Social */}
          <div className="md:col-span-4">
            <h3 className="font-hindi text-base font-bold text-temple-maroon">
              {t({ hi: "à¤¸à¤‚à¤ªà¤°à¥à¤• à¤µà¤¿à¤µà¤°à¤£", en: "Contact Details" })}
            </h3>

            <div className="mt-2.5 space-y-2 text-xs text-temple-text/90 sm:text-sm">
              <p>
                ðŸ“{" "}
                <span className="font-semibold text-temple-maroon">
                  {t(PANDIT_INFO.templeName)}, {t(PANDIT_INFO.location)}
                </span>
              </p>
              <p>
                ðŸ“ž{" "}
                <a
                  href={`tel:${PANDIT_INFO.primaryPhone}`}
                  className="font-bold text-temple-maroon hover:text-temple-saffron-dark"
                >
                  {PANDIT_INFO.displayPrimaryPhone}
                </a>
              </p>
              <p>
                ðŸ“ž{" "}
                <a
                  href={`tel:${PANDIT_INFO.secondaryPhone}`}
                  className="font-semibold text-temple-maroon hover:text-temple-saffron-dark"
                >
                  {PANDIT_INFO.displaySecondaryPhone}
                </a>
              </p>
            </div>

            <div className="mt-4 flex items-center gap-2.5">
              <a
                href={PANDIT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-2xs transition hover:scale-105"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>

              <a
                href={getWhatsAppBookingUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-temple-whatsapp text-white shadow-2xs transition hover:scale-105"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Credit Line */}
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-temple-border pt-4 pr-12 text-center text-xs text-temple-text/80 sm:flex-row sm:pr-14 sm:text-left">
          <p className="font-hindi font-semibold text-temple-maroon">
            {t(UI_LABELS.jaiMataDi)} â€” {t(PANDIT_INFO.name)}
          </p>

          <p>
            {`Copyright ${currentYear} - `}
            {t({
              hi: "à¤¸à¤°à¥à¤µà¤¾à¤§à¤¿à¤•à¤¾à¤° à¤¸à¥à¤°à¤•à¥à¤·à¤¿à¤¤",
              en: "All rights reserved",
            })}{" "}
            <span className="mx-1.5">|</span>
            <a
              href="https://www.prisminfotechsolution.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-temple-maroon underline decoration-temple-gold underline-offset-2 transition hover:text-temple-saffron-dark"
            >
              Designed by Prism Infotech Solution
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}