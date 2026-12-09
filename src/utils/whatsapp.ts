import { Locale } from "@/context/LanguageContext";
import { PANDIT_INFO } from "@/data/templeData";

export function getWhatsAppBookingUrl(
  locale: Locale = "hi",
  customMessage?: string
): string {
  const defaultText =
    locale === "en"
      ? "Namaste Pandit Ji, I would like guidance regarding Puja / Havan at Maa Baglamukhi Temple, Nalkheda."
      : "नमस्ते पंडित जी, माँ बगलामुखी मंदिर, नलखेड़ा में पूजा / हवन के संबंध में जानकारी व परामर्श चाहिए।";

  const text = encodeURIComponent(customMessage || defaultText);
  return `https://wa.me/${PANDIT_INFO.whatsappNumber}?text=${text}`;
}