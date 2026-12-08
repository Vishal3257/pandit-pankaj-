import { Locale } from "@/context/LanguageContext";
import { PANDIT_INFO } from "@/data/templeData";

export function getWhatsAppBookingUrl(locale: Locale): string {
  const message =
    locale === "hi"
      ? `जय माँ बगलामुखी! पंडित पंकज शर्मा जी (${PANDIT_INFO.templeName.hi}), मुझे पूजा / हवन बुकिंग एवं शुभ मुहूर्त के लिए जानकारी चाहिए।`
      : `Jai Maa Baglamukhi! Pandit Pankaj Sharma Ji (${PANDIT_INFO.templeName.en}), I would like details for Puja / Havan booking and Muhurat guidance.`;

  return `https://wa.me/${PANDIT_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export interface HavanBookingPayload {
  packageTitle: string;
  totalAmount: string;
  devoteeName?: string;
  gotra?: string;
  preferredDate?: string;
  notes?: string;
}

export function getHavanWhatsAppUrl(
  locale: Locale,
  payload: HavanBookingPayload
): string {
  const lines =
    locale === "hi"
      ? [
          `जय माँ बगलामुखी!`,
          `पंडित पंकज शर्मा जी (${PANDIT_INFO.templeName.hi})`,
          `हवन पैकेज: ${payload.packageTitle} (${payload.totalAmount})`,
          payload.devoteeName ? `भक्त का नाम: ${payload.devoteeName}` : "",
          payload.gotra ? `गोत्र: ${payload.gotra}` : "",
          payload.preferredDate ? `इच्छित तिथि: ${payload.preferredDate}` : "",
          payload.notes ? `संदेश: ${payload.notes}` : "",
        ]
      : [
          `Jai Maa Baglamukhi!`,
          `Pandit Pankaj Sharma Ji (${PANDIT_INFO.templeName.en})`,
          `Havan Package: ${payload.packageTitle} (${payload.totalAmount})`,
          payload.devoteeName ? `Devotee Name: ${payload.devoteeName}` : "",
          payload.gotra ? `Gotra: ${payload.gotra}` : "",
          payload.preferredDate ? `Preferred Date: ${payload.preferredDate}` : "",
          payload.notes ? `Note: ${payload.notes}` : "",
        ];

  const finalText = lines.filter(Boolean).join("\n");
  return `https://wa.me/${PANDIT_INFO.whatsappNumber}?text=${encodeURIComponent(
    finalText
  )}`;
}