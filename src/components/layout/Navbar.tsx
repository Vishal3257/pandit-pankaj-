﻿"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { InstagramIcon, WhatsAppIcon } from "@/components/shared/SocialIcons";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const pathname = usePathname();
  const { locale, t } = useLanguage();

  const navItems = [
    { href: "/", label: UI_LABELS.nav.home },
    { href: "/about", label: UI_LABELS.nav.about },
    { href: "/services", label: UI_LABELS.nav.services },
    { href: "/mandir", label: UI_LABELS.nav.mandir },
    { href: "/gallery", label: UI_LABELS.nav.gallery },
    { href: "/testimonials", label: UI_LABELS.nav.testimonials },
    { href: "/contact", label: UI_LABELS.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-temple-border bg-gradient-to-r from-[#FFF7E2] via-[#FFFDF7] to-[#FFF7E2] shadow-2xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-2.5">
          {!logoError ? (
            <img
              src="/logo.jpg"
              alt={t(PANDIT_INFO.name)}
              onError={() => setLogoError(true)}
              className="h-10 w-10 shrink-0 rounded-full border-2 border-temple-gold object-cover shadow-2xs sm:h-12 sm:w-12"
            />
          ) : (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-temple-gold bg-temple-saffron font-hindi text-base font-bold text-white sm:h-12 sm:w-12 sm:text-lg">
              à¥
            </div>
          )}

          <div className="min-w-0 py-0.5">
            <p className="truncate font-hindi text-base font-bold leading-normal text-temple-maroon sm:text-xl">
              {t(PANDIT_INFO.name)}
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Main navigation"
        >
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href === "/mandir" && pathname === "/services");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-temple-saffron text-white shadow-2xs"
                    : "text-temple-maroon hover:bg-temple-card"
                }`}
              >
                {t(item.label)}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Right: Instagram + WhatsApp Icon */}
        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={PANDIT_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram (@pt.pankajsharma_)"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-sm transition hover:scale-105"
          >
            <InstagramIcon className="h-5 w-5" />
          </a>

          <a
            href={getWhatsAppBookingUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            title={t(UI_LABELS.whatsappConnect)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-temple-whatsapp text-white shadow-sm transition hover:scale-105"
          >
            <WhatsAppIcon className="h-5 w-5" />
          </a>
        </div>

        {/* Mobile Right: Instagram + WhatsApp + Hamburger */}
        <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
          <a
            href={PANDIT_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-2xs"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
          <a
            href={getWhatsAppBookingUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-temple-whatsapp text-white shadow-2xs"
          >
            <WhatsAppIcon className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-temple-border bg-temple-card text-temple-maroon"
            aria-label="Toggle Menu"
            aria-expanded={open}
          >
            <span className="text-base leading-none">{open ? "âœ•" : "â˜°"}</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-temple-border bg-temple-surface px-3.5 py-4 lg:hidden">
          <div className="mb-3 flex items-center justify-between rounded-xl border border-temple-border bg-temple-card px-3 py-2">
            <span className="text-xs font-bold text-temple-maroon">
              {locale === "hi" ? "à¤­à¤¾à¤·à¤¾ / Language:" : "Language / à¤­à¤¾à¤·à¤¾:"}
            </span>
            <LanguageSwitcher />
          </div>

          <div className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const active =
                pathname === item.href ||
                (item.href === "/mandir" && pathname === "/services");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-temple-saffron text-white"
                      : "text-temple-maroon hover:bg-temple-card"
                  }`}
                >
                  {t(item.label)}
                </Link>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-center gap-2.5">
            <a
              href={PANDIT_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href={getWhatsAppBookingUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-temple-whatsapp text-white"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}