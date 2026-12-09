﻿import { LocalizedString } from "@/context/LanguageContext";

export interface NavItem {
  href: string;
  label: LocalizedString;
}

export interface SankalpItem {
  title: LocalizedString;
  description: LocalizedString;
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

export const EIGHT_SANKALP: SankalpItem[] = [
  {
    title: { hi: "शत्रु बाधा निवारण", en: "Relief from Adversaries" },
    description: {
      hi: "विरोधी या गुप्त शत्रुओं से उत्पन्न बाधाओं को शांत करने हेतु वैदिक संकल्प।",
      en: "Vedic sankalp to calm obstacles caused by opposition or hidden adversaries.",
    },
  },
  {
    title: { hi: "वाद-विवाद व न्याय विजय", en: "Legal & Dispute Resolution" },
    description: {
      hi: "कोर्ट-कचहरी, मुकदमे या विवादों में सत्य व न्याय की रक्षा के लिए अनुष्ठान।",
      en: "Rituals seeking truth and clarity in legal disputes and proceedings.",
    },
  },
  {
    title: { hi: "वाक् सिद्धि व वाणी संयम", en: "Speech Grace & Restraint" },
    description: {
      hi: "वाणी में प्रभाव, स्पष्टता तथा कटु वचनों से बचाव के लिए विशेष प्रार्थना।",
      en: "Focused prayers for clarity, poise, and protection in speech.",
    },
  },
  {
    title: { hi: "कार्य सिद्धि व उन्नति", en: "Task Fulfillment & Growth" },
    description: {
      hi: "व्यापार, करियर व नए कार्यों में आ रही रुकावटों को दूर करने का संकल्प।",
      en: "Sankalp for removing roadblocks in business, career, and new ventures.",
    },
  },
  {
    title: { hi: "भय व मानसिक शांति", en: "Freedom from Fear & Peace" },
    description: {
      hi: "अज्ञात भय, चिंता व अस्थिरता से मुक्त होकर आत्मविश्वास बढ़ाने हेतु।",
      en: "For inner calm, steadiness, and freedom from anxiety or fear.",
    },
  },
  {
    title: { hi: "पारिवारिक सुख व समृद्धि", en: "Family Harmony & Prosperity" },
    description: {
      hi: "परिवार में सौहार्द, मंगलकामना एवं सुख-शांति के लिए सामूहिक संकल्प।",
      en: "Collective sankalp for household harmony, goodwill, and peace.",
    },
  },
  {
    title: { hi: "जड़ी-बूटी व औषधीय अनुष्ठान", en: "Herbal & Medicinal Rituals" },
    description: {
      hi: "विशेष जड़ी-बूटियों एवं शास्त्रोक्त आहुतियों के साथ विधिवत हवन संपन्न करना।",
      en: "Performing havan with designated herbs and traditional offerings.",
    },
  },
  {
    title: { hi: "शुभ मुहूर्त व आध्यात्मिक मार्गदर्शन", en: "Muhurat & Spiritual Guidance" },
    description: {
      hi: "उचित समय, विधि व नियम के अनुसार पूजा-पाठ का शास्त्रसम्मत मार्गदर्शन।",
      en: "Scriptural guidance on auspicious timing, procedure, and observance.",
    },
  },
];