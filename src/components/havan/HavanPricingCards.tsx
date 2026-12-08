"use client";

import React, { useState } from "react";
import { LocalizedString, useLanguage } from "@/context/LanguageContext";
import { HAVAN_PACKAGES, HavanPackage, UI_LABELS } from "@/data/templeData";
import { getHavanWhatsAppUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

const PACKAGE_TAGS: Record<string, LocalizedString> = {
  "samanya-havan": {
    hi: "सुख-शांति हेतु",
    en: "For Peace & Harmony",
  },
  "vishesh-havan": {
    hi: "कष्ट व बाधा निवारण",
    en: "For Obstacle Relief",
  },
  "mahavishesh-havan": {
    hi: "सर्वाधिक लोकप्रिय • 2 घंटे",
    en: "Most Popular • 2 Hours",
  },
  "lal-mirch-havan": {
    hi: "108 जड़ी-बूटी विशेष",
    en: "108 Herbs Special",
  },
};

export function HavanPricingCards() {
  const { locale, t } = useLanguage();
  const [selectedPkg, setSelectedPkg] = useState<HavanPackage | null>(null);
  const [devoteeName, setDevoteeName] = useState("");
  const [gotra, setGotra] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [notes, setNotes] = useState("");

  const handleConfirmWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPkg) return;

    const url = getHavanWhatsAppUrl(locale, {
      packageTitle: t(selectedPkg.title),
      totalAmount: selectedPkg.totalAmount,
      devoteeName: devoteeName.trim() || undefined,
      gotra: gotra.trim() || undefined,
      preferredDate: preferredDate.trim() || undefined,
      notes: notes.trim() || undefined,
    });

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {HAVAN_PACKAGES.map((pkg) => {
          const tag = PACKAGE_TAGS[pkg.id] || {
            hi: "वैदिक अनुष्ठान",
            en: "Vedic Ritual",
          };

          return (
            <div
              key={pkg.id}
              className={`flex flex-col justify-between rounded-2xl border-2 bg-temple-surface p-5 shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md sm:p-6 ${
                pkg.featured
                  ? "border-temple-saffron bg-gradient-to-b from-[#FFF9E6] to-temple-card"
                  : "border-temple-border"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-block rounded-md border border-temple-border bg-temple-card px-2.5 py-1 text-xs font-bold text-temple-saffron-dark">
                    {t(tag)}
                  </span>
                  {pkg.featured && (
                    <span className="rounded-md bg-temple-saffron px-2.5 py-0.5 text-[11px] font-bold text-white">
                      {t({ hi: "विशेष अनुशंसित", en: "Recommended" })}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-2xl">
                  {t(pkg.title)}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-temple-text/80 sm:text-sm">
                  {t(pkg.subtitle)}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-temple-border bg-temple-card px-4 py-3">
                  <div>
                    <p className="text-[11px] font-semibold text-temple-text/75">
                      {t(UI_LABELS.totalLabel)}
                    </p>
                    <p className="font-hindi text-2xl font-bold text-temple-maroon sm:text-3xl">
                      {pkg.totalAmount}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-semibold text-temple-saffron-dark">
                      🕒 {t({ hi: "अनुमानित समय", en: "Duration" })}
                    </p>
                    <p className="text-xs font-bold text-temple-maroon sm:text-sm">
                      {t(pkg.duration)}
                    </p>
                  </div>
                </div>

                <p className="mt-3 flex items-center gap-2 text-xs font-bold text-temple-maroon sm:text-sm">
                  <span className="text-temple-saffron">🔥</span>
                  <span>{t(pkg.havanFeeSummary)}</span>
                </p>

                <ul className="mt-3 space-y-1.5 border-t border-temple-border/70 pt-3 text-xs text-temple-text/90 sm:text-sm">
                  {pkg.highlights.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-0.5 text-temple-saffron-dark">✔</span>
                      <span>{t(point)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedPkg(pkg)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-95"
                >
                  <span>🪔</span>
                  <span>
                    {t(pkg.title)} — {t(UI_LABELS.bookNow)}
                  </span>
                </button>

                <a
                  href={getHavanWhatsAppUrl(locale, {
                    packageTitle: t(pkg.title),
                    totalAmount: pkg.totalAmount,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-temple-gold bg-white px-4 py-2.5 text-xs font-bold text-temple-maroon transition hover:bg-temple-card sm:text-sm"
                >
                  <WhatsAppIcon className="h-4 w-4 text-temple-whatsapp" />
                  <span>
                    {t({
                      hi: "WhatsApp परामर्श",
                      en: "WhatsApp Consultation",
                    })}
                  </span>
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {selectedPkg && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
          <div className="w-full max-w-md rounded-2xl border-2 border-temple-gold bg-temple-bg p-5 shadow-xl sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-temple-saffron-dark">
                  {t({ hi: "हवन बुकिंग विवरण", en: "Havan Booking Details" })}
                </p>
                <h3 className="font-hindi text-xl font-bold text-temple-maroon">
                  {t(selectedPkg.title)} ({selectedPkg.totalAmount})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPkg(null)}
                className="rounded-lg border border-temple-border bg-temple-card px-2.5 py-1 text-sm font-bold text-temple-maroon"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleConfirmWhatsApp} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-temple-maroon">
                  {t({ hi: "भक्त का नाम", en: "Devotee Name" })}
                </label>
                <input
                  type="text"
                  value={devoteeName}
                  onChange={(e) => setDevoteeName(e.target.value)}
                  placeholder={t({ hi: "अपना नाम लिखें", en: "Enter your name" })}
                  className="mt-1 w-full rounded-xl border border-temple-border bg-white px-3.5 py-2 text-sm text-temple-text outline-none focus:border-temple-saffron"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-temple-maroon">
                  {t({ hi: "गोत्र (यदि ज्ञात हो)", en: "Gotra (Optional)" })}
                </label>
                <input
                  type="text"
                  value={gotra}
                  onChange={(e) => setGotra(e.target.value)}
                  placeholder={t({ hi: "अपना गोत्र लिखें", en: "Enter Gotra" })}
                  className="mt-1 w-full rounded-xl border border-temple-border bg-white px-3.5 py-2 text-sm text-temple-text outline-none focus:border-temple-saffron"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-temple-maroon">
                  {t({ hi: "इच्छित तिथि", en: "Preferred Date" })}
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-temple-border bg-white px-3.5 py-2 text-sm text-temple-text outline-none focus:border-temple-saffron"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-temple-maroon">
                  {t({ hi: "विशेष संकल्प / संदेश", en: "Special Sankalp / Note" })}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t({
                    hi: "कोई विशेष मनोकामना या प्रश्न हो तो लिखें",
                    en: "Any specific Sankalp or note",
                  })}
                  className="mt-1 w-full rounded-xl border border-temple-border bg-white px-3.5 py-2 text-sm text-temple-text outline-none focus:border-temple-saffron"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-95"
              >
                <WhatsAppIcon className="h-5 w-5" />
                <span>
                  {t({
                    hi: "WhatsApp पर बुकिंग भेजें →",
                    en: "Send Booking on WhatsApp →",
                  })}
                </span>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}