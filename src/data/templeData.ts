﻿import { LocalizedString } from "@/context/LanguageContext";

export interface NavItem {
  href: string;
  label: LocalizedString;
}

export const PANDIT_INFO = {
  name: {
    hi: "पंडित पंकज शर्मा",
    en: "Pandit Pankaj Sharma",
  },
  templeName: {
    hi: "माँ बगलामुखी मंदिर, नलखेड़ा",
    en: "Maa Baglamukhi Temple, Nalkheda",
  },
  location: {
    hi: "नलखेड़ा, जिला आगर मालवा (म.प्र.)",
    en: "Nalkheda, Dist. Agar Malwa (M.P.)",
  },
  primaryPhone: "+919644182421",
  secondaryPhone: "+919584885408",
  displayPrimaryPhone: "+91 96441 82421",
  displaySecondaryPhone: "+91 95848 85408",
  whatsappNumber: "919644182421",
  instagram: "https://www.instagram.com/",
};

export const UI_LABELS = {
  jaiMataDi: {
    hi: "॥ जय माँ बगलामुखी ॥",
    en: "|| Jai Maa Baglamukhi ||",
  },
  mantraStrip: [
    {
      hi: "॥ ॐ ह्रीं बगलामुखी सर्वदुष्टानां वाचं मुखं पदं स्तम्भय जिह्वां कीलय बुद्धिं विनाशय ह्रीं ॐ स्वाहा ॥",
      en: "|| Om Hreem Baglamukhi Sarvadushtanam Vacham Mukham Padam Stambhaya Jihvam Keelaya Buddhim Vinashaya Hreem Om Swaha ||",
    },
    {
      hi: "॥ माँ बगलामुखी की कृपा से शत्रु बाधा, कोर्ट-कचहरी एवं संकटों का निवारण ॥",
      en: "|| Divine protection from adversaries, legal hurdles, and obstacles by Maa Baglamukhi ||",
    },
  ],
  whatsappConnect: {
    hi: "WhatsApp पर जुड़ें",
    en: "Connect on WhatsApp",
  },
  callNow: {
    hi: "कॉल करें",
    en: "Call Now",
  },
  nav: {
    home: { hi: "होम", en: "Home" },
    about: { hi: "पंडित जी", en: "About" },
    services: { hi: "पूजा एवं हवन", en: "Puja & Havan" },
    mandir: { hi: "मंदिर", en: "Mandir" },
    gallery: { hi: "गैलरी", en: "Gallery" },
    testimonials: { hi: "अनुभव", en: "Testimonials" },
    contact: { hi: "संपर्क करें", en: "Contact" },
  },
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: UI_LABELS.nav.home },
  { href: "/about", label: UI_LABELS.nav.about },
  { href: "/services", label: UI_LABELS.nav.services },
  { href: "/mandir", label: UI_LABELS.nav.mandir },
  { href: "/gallery", label: UI_LABELS.nav.gallery },
  { href: "/testimonials", label: UI_LABELS.nav.testimonials },
  { href: "/contact", label: UI_LABELS.nav.contact },
];