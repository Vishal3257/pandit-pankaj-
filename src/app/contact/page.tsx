"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

export default function ContactPage() {
  const { locale, t } = useLanguage();
  const whatsappUrl = getWhatsAppBookingUrl(locale);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("सामान्य हवन");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="rounded-3xl border-2 border-temple-gold bg-gradient-to-br from-[#FFFDF7] via-[#FFF6DC] to-[#FFEAB8] p-6 text-center shadow-xs sm:p-8">
        <p className="font-hindi text-xs font-bold text-temple-saffron-dark sm:text-sm">
          {t(UI_LABELS.jaiMataDi)} • {t(PANDIT_INFO.templeName)}
        </p>
        <h1 className="mt-2 font-hindi text-2xl font-bold text-temple-maroon sm:text-4xl">
          {t({ hi: "संपर्क एवं परामर्श", en: "Contact & Guidance" })}
        </h1>
        <p className="mx-auto mt-2 max-w-2xl font-hindi text-xs text-temple-text/85 sm:text-base">
          {t({
            hi: "पूजा, हवन, जड़ी-बूटी अनुष्ठान या मंदिर दर्शन से जुड़ी जानकारी के लिए सीधे कॉल या WhatsApp पर संपर्क करें।",
            en: "Reach out directly by call or WhatsApp for details on puja, havan, herbal rituals, or temple darshan.",
          })}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-3xl border-2 border-temple-gold bg-temple-card p-6 shadow-xs">
            <h2 className="font-hindi text-xl font-bold text-temple-maroon">
              {t(PANDIT_INFO.name)}
            </h2>
            <p className="mt-1 font-hindi text-sm text-temple-text/85">
              {t(PANDIT_INFO.templeName)}
            </p>
            <p className="mt-1 font-hindi text-xs text-temple-text/75 sm:text-sm">
              {t(PANDIT_INFO.location)}
            </p>

            <div className="mt-4 space-y-2 font-hindi text-sm font-bold text-temple-maroon">
              <p>📞 {PANDIT_INFO.displayPrimaryPhone}</p>
              <p>📞 {PANDIT_INFO.displaySecondaryPhone}</p>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={`tel:${PANDIT_INFO.primaryPhone}`}
                className="inline-flex items-center gap-1.5 rounded-2xl bg-temple-maroon px-4 py-2.5 font-hindi text-xs font-bold text-white transition hover:brightness-110 sm:text-sm"
              >
                <span>📞</span>
                <span>{t(UI_LABELS.callNow)}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-temple-whatsapp px-4 py-2.5 font-hindi text-xs font-bold text-white transition hover:brightness-95 sm:text-sm"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>{t(UI_LABELS.whatsappConnect)}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border-2 border-temple-gold bg-temple-card p-6 shadow-xs"
          >
            <h2 className="font-hindi text-xl font-bold text-temple-maroon">
              {t({ hi: "परामर्श अनुरोध भेजें", en: "Send Enquiry" })}
            </h2>

            {submitted && (
              <div className="mt-4 rounded-2xl border border-temple-gold bg-[#FFF6DC] p-3.5 font-hindi text-xs font-bold text-temple-maroon sm:text-sm">
                {t({
                  hi: "आपका अनुरोध दर्ज कर लिया गया है। त्वरित सहायता के लिए आप सीधे कॉल या WhatsApp भी कर सकते हैं।",
                  en: "Your note has been recorded. You can also call or message on WhatsApp for immediate guidance.",
                })}
              </div>
            )}

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block font-hindi text-xs font-bold text-temple-maroon sm:text-sm">
                  {t({ hi: "आपका नाम", en: "Your Name" })}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-temple-border bg-white px-3.5 py-2 text-sm text-temple-text outline-none focus:border-temple-saffron"
                />
              </div>

              <div>
                <label className="block font-hindi text-xs font-bold text-temple-maroon sm:text-sm">
                  {t({ hi: "मोबाइल नंबर", en: "Phone Number" })}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-temple-border bg-white px-3.5 py-2 text-sm text-temple-text outline-none focus:border-temple-saffron"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block font-hindi text-xs font-bold text-temple-maroon sm:text-sm">
                {t({ hi: "पूजा / हवन प्रकार", en: "Puja / Havan Type" })}
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="mt-1 w-full rounded-xl border border-temple-border bg-white px-3.5 py-2 font-hindi text-sm text-temple-text outline-none focus:border-temple-saffron"
              >
                <option value="सामान्य हवन">सामान्य हवन</option>
                <option value="विशेष हवन">विशेष हवन</option>
                <option value="महाविशेष हवन (41 औषधीय)">महाविशेष हवन (41 औषधीय)</option>
                <option value="लाल मिर्च तांत्रोक्त हवन">लाल मिर्च तांत्रोक्त हवन</option>
                <option value="ललिता त्रिपुरसुंदरी महाविशेष हवन">ललिता त्रिपुरसुंदरी महाविशेष हवन</option>
              </select>
            </div>

            <div className="mt-4">
              <label className="block font-hindi text-xs font-bold text-temple-maroon sm:text-sm">
                {t({ hi: "संदेश / संभावित तिथि", en: "Message / Preferred Date" })}
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1 w-full rounded-xl border border-temple-border bg-white px-3.5 py-2 text-sm text-temple-text outline-none focus:border-temple-saffron"
              />
            </div>

            <button
              type="submit"
              className="mt-5 rounded-2xl bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-6 py-3 font-hindi text-xs font-bold text-white shadow-sm transition hover:brightness-95 sm:text-sm"
            >
              {t({ hi: "अनुरोध भेजें", en: "Submit Enquiry" })}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}