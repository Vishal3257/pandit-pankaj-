﻿import { LocalizedString } from "@/context/LanguageContext";

export interface HavanPackage {
  id: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  totalAmount: string;
  havanFeeSummary: LocalizedString;
  duration: LocalizedString;
  image: string;
  featured?: boolean;
  highlights: LocalizedString[];
}

export interface PujaServiceItem {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
  image: string;
}

export interface GalleryMediaItem {
  id: string;
  type: "image" | "video";
  category: "mandir" | "puja" | "havan" | "vishesh";
  title: LocalizedString;
  src: string;
  poster?: string;
}

export const PANDIT_INFO = {
  name: {
    hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤ªà¤‚à¤•à¤œ à¤¶à¤°à¥à¤®à¤¾",
    en: "Pandit Pankaj Sharma",
  },
  fatherName: {
    hi: "à¤¶à¥à¤°à¥€ à¤µà¤¿à¤·à¥à¤£à¥ à¤ªà¥à¤°à¤¸à¤¾à¤¦ à¤¶à¤°à¥à¤®à¤¾",
    en: "Shri Vishnu Prasad Sharma",
  },
  experience: {
    hi: "7+ à¤µà¤°à¥à¤·à¥‹à¤‚ à¤•à¤¾ à¤µà¥ˆà¤¦à¤¿à¤• à¤…à¤¨à¥à¤­à¤µ",
    en: "7+ Years of Vedic Experience",
  },
  education: {
    hi: "à¤‰à¤œà¥à¤œà¥ˆà¤¨ à¤¸à¥‡ à¤µà¥ˆà¤¦à¤¿à¤• à¤•à¤°à¥à¤®à¤•à¤¾à¤‚à¤¡ à¤à¤µà¤‚ à¤¶à¤¾à¤¸à¥à¤¤à¥à¤° à¤…à¤§à¥à¤¯à¤¯à¤¨",
    en: "Vedic Karmakand & Shastra Training from Ujjain",
  },
  templeName: {
    hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤®à¤‚à¤¦à¤¿à¤°, à¤¨à¤²à¤–à¥‡à¤¡à¤¼à¤¾",
    en: "Maa Baglamukhi Temple, Nalkheda",
  },
  location: {
    hi: "à¤¨à¤²à¤–à¥‡à¤¡à¤¼à¤¾, à¤œà¤¿à¤²à¤¾ à¤†à¤—à¤° à¤®à¤¾à¤²à¤µà¤¾ (à¤®.à¤ªà¥à¤°.)",
    en: "Nalkheda, Dist. Agar Malwa (M.P.)",
  },
  primaryPhone: "+919644182421",
  displayPrimaryPhone: "+91 96441 82421",
  secondaryPhone: "+919584885408",
  displaySecondaryPhone: "+91 95848 85408",
  whatsappNumber: "919644182421",
  instagram:
    "https://www.instagram.com/pt.pankajsharma_?utm_source=qr&bqrl=MXY2NHVidmhyZzNpNQ==",
  tagline: {
    hi: "à¤†à¤¸à¥à¤¥à¤¾, à¤­à¤•à¥à¤¤à¤¿ à¤”à¤° à¤¦à¤¿à¤µà¥à¤¯ à¤¶à¤•à¥à¤¤à¤¿à¤¯à¥‹à¤‚ à¤•à¤¾ à¤¸à¤‚à¤—à¤®",
    en: "A Confluence of Faith, Devotion & Divine Energies",
  },
  media: {
    panditPortrait: "/media/pandit/pandit-1.jpg",
    panditSecond: "/media/pandit/pandit-2.jpg",
    panditThird: "/media/pandit/pandit-3.jpg",
    mandirBanner: "/media/mandir/mandir-banner.jpg",
    havanBanner: "/media/havan/havan-1.jpg",
  },
};

export const MANDIR_DATA = {
  heading: {
    hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤®à¤‚à¤¦à¤¿à¤°, à¤¨à¤²à¤–à¥‡à¤¡à¤¼à¤¾",
    en: "Maa Baglamukhi Temple, Nalkheda",
  },
  subHeading: {
    hi: "à¤¸à¤¿à¤¦à¥à¤§ à¤ªà¥€à¤  à¤à¤µà¤‚ à¤¦à¤¿à¤µà¥à¤¯ à¤†à¤¸à¥à¤¥à¤¾ à¤•à¤¾ à¤ªà¤¾à¤µà¤¨ à¤§à¤¾à¤®",
    en: "Sacred Siddhapeeth & Abode of Divine Grace",
  },
  address: {
    hi: "à¤¨à¤²à¤–à¥‡à¤¡à¤¼à¤¾, à¤œà¤¿à¤²à¤¾ à¤†à¤—à¤° à¤®à¤¾à¤²à¤µà¤¾ (à¤®à¤§à¥à¤¯ à¤ªà¥à¤°à¤¦à¥‡à¤¶)",
    en: "Nalkheda, District Agar Malwa (Madhya Pradesh)",
  },
  overview: {
    hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤®à¤‚à¤¦à¤¿à¤°, à¤¨à¤²à¤–à¥‡à¤¡à¤¼à¤¾ à¤ªà¥à¤°à¤¾à¤šà¥€à¤¨ à¤µà¥ˆà¤¦à¤¿à¤• à¤ªà¤°à¤‚à¤ªà¤°à¤¾, à¤†à¤§à¥à¤¯à¤¾à¤¤à¥à¤®à¤¿à¤• à¤¶à¤•à¥à¤¤à¤¿ à¤à¤µà¤‚ à¤¸à¤¾à¤§à¤¨à¤¾ à¤•à¤¾ à¤ªà¥à¤°à¤®à¥à¤– à¤•à¥‡à¤‚à¤¦à¥à¤° à¤¹à¥ˆà¥¤ à¤¯à¤¹à¤¾à¤ à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤•à¥€ à¤•à¥ƒà¤ªà¤¾ à¤¸à¥‡ à¤­à¤•à¥à¤¤à¥‹à¤‚ à¤•à¥‹ à¤¸à¥à¤–, à¤¶à¤¾à¤‚à¤¤à¤¿, à¤¸à¥à¤°à¤•à¥à¤·à¤¾ à¤à¤µà¤‚ à¤†à¤¤à¥à¤®à¤¬à¤² à¤•à¥€ à¤ªà¥à¤°à¤¾à¤ªà¥à¤¤à¤¿ à¤¹à¥‹à¤¤à¥€ à¤¹à¥ˆà¥¤",
    en: "Maa Baglamukhi Temple in Nalkheda is a revered center of Vedic tradition, spiritual strength, and devotion where devotees seek peace, protection, and blessings.",
  },
  highlights: [
    {
      icon: "ðŸª·",
      title: {
        hi: "à¤ªà¤¾à¤µà¤¨ à¤¸à¤¿à¤¦à¥à¤§à¤ªà¥€à¤  à¤®à¤¹à¤¤à¥à¤µ",
        en: "Sacred Siddhapeeth Significance",
      },
      desc: {
        hi: "à¤¨à¤²à¤–à¥‡à¤¡à¤¼à¤¾ à¤¸à¥à¤¥à¤¿à¤¤ à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤®à¤‚à¤¦à¤¿à¤° à¤®à¥‡à¤‚ à¤¦à¤°à¥à¤¶à¤¨ à¤”à¤° à¤ªà¥‚à¤œà¤¨ à¤¹à¥‡à¤¤à¥ à¤¦à¥‚à¤°-à¤¦à¥‚à¤° à¤¸à¥‡ à¤¶à¥à¤°à¤¦à¥à¤§à¤¾à¤²à¥ à¤†à¤¤à¥‡ à¤¹à¥ˆà¤‚à¥¤",
        en: "Devotees visit Maa Baglamukhi Temple in Nalkheda for darshan, worship, and blessings.",
      },
    },
    {
      icon: "ðŸ”¥",
      title: {
        hi: "à¤¯à¤œà¥à¤ž à¤à¤µà¤‚ à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨ à¤¸à¥à¤¥à¤²",
        en: "Yagya & Ritual Sanctuary",
      },
      desc: {
        hi: "à¤¯à¤¹à¤¾à¤ à¤¸à¤¾à¤®à¤¾à¤¨à¥à¤¯ à¤¹à¤µà¤¨, à¤µà¤¿à¤¶à¥‡à¤· à¤¹à¤µà¤¨, à¤®à¤¹à¤¾à¤µà¤¿à¤¶à¥‡à¤· à¤²à¤²à¤¿à¤¤à¤¾ à¤¤à¥à¤°à¤¿à¤ªà¥à¤°à¤¸à¥à¤‚à¤¦à¤°à¥€ à¤¹à¤µà¤¨ à¤à¤µà¤‚ 108 à¤œà¤¡à¤¼à¥€-à¤¬à¥‚à¤Ÿà¥€ à¤²à¤¾à¤² à¤®à¤¿à¤°à¥à¤š à¤¹à¤µà¤¨ à¤¸à¤‚à¤ªà¤¨à¥à¤¨ à¤•à¤°à¤¾à¤ à¤œà¤¾à¤¤à¥‡ à¤¹à¥ˆà¤‚à¥¤",
        en: "Samanya Havan, Vishesh Havan, Lalita Tripurasundari Havan, and 108-herb Mirchi Havan are conducted here.",
      },
    },
    {
      icon: "ðŸ•‰ï¸",
      title: {
        hi: "à¤µà¥ˆà¤¦à¤¿à¤• à¤®à¤¾à¤°à¥à¤—à¤¦à¤°à¥à¤¶à¤¨",
        en: "Vedic Karmakand Guidance",
      },
      desc: {
        hi: "à¤‰à¤œà¥à¤œà¥ˆà¤¨ à¤¸à¥‡ à¤µà¥ˆà¤¦à¤¿à¤• à¤•à¤°à¥à¤®à¤•à¤¾à¤‚à¤¡ à¤ªà¥à¤°à¤¶à¤¿à¤•à¥à¤·à¤¿à¤¤ à¤ªà¤‚à¤¡à¤¿à¤¤ à¤ªà¤‚à¤•à¤œ à¤¶à¤°à¥à¤®à¤¾ à¤œà¥€ à¤¦à¥à¤µà¤¾à¤°à¤¾ à¤¶à¤¾à¤¸à¥à¤¤à¥à¤°à¤¸à¤®à¥à¤®à¤¤ à¤µà¤¿à¤§à¤¿ à¤¸à¥‡ à¤ªà¥‚à¤œà¤¨à¥¤",
        en: "Performed with traditional Vedic vidhi by Ujjain-trained Pandit Pankaj Sharma Ji.",
      },
    },
  ],
  darshanInfo: [
    {
      label: { hi: "à¤®à¤‚à¤¦à¤¿à¤° à¤¸à¥à¤¥à¤¾à¤¨", en: "Temple Location" },
      value: {
        hi: "à¤¨à¤²à¤–à¥‡à¤¡à¤¼à¤¾, à¤œà¤¿à¤²à¤¾ à¤†à¤—à¤° à¤®à¤¾à¤²à¤µà¤¾ (à¤®.à¤ªà¥à¤°.)",
        en: "Nalkheda, Dist. Agar Malwa (M.P.)",
      },
    },
    {
      label: { hi: "à¤†à¤°à¤¾à¤§à¥à¤¯ à¤¶à¤•à¥à¤¤à¤¿", en: "Presiding Deity" },
      value: {
        hi: "à¤®à¤¾à¤ à¤ªà¥€à¤¤à¤¾à¤®à¥à¤¬à¤°à¤¾ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤¦à¥‡à¤µà¥€",
        en: "Maa Pitambara Baglamukhi Devi",
      },
    },
    {
      label: { hi: "à¤®à¥à¤–à¥à¤¯ à¤•à¤°à¥à¤®à¤•à¤¾à¤‚à¤¡ à¤†à¤šà¤¾à¤°à¥à¤¯", en: "Karmakand Acharya" },
      value: {
        hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤ªà¤‚à¤•à¤œ à¤¶à¤°à¥à¤®à¤¾ (7+ à¤µà¤°à¥à¤· à¤…à¤¨à¥à¤­à¤µ)",
        en: "Pandit Pankaj Sharma (7+ Yrs Exp.)",
      },
    },
  ],
};

export const UI_LABELS = {
  jaiMataDi: {
    hi: "à¥¥ à¤œà¤¯ à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¥¥",
    en: "|| Jai Maa Baglamukhi ||",
  },
  nav: {
    home: { hi: "à¤¹à¥‹à¤®", en: "Home" },
    about: { hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€", en: "Pandit Ji" },
    services: { hi: "à¤ªà¥‚à¤œà¤¾", en: "Puja" },
    mandir: { hi: "à¤®à¤‚à¤¦à¤¿à¤°", en: "Mandir" },
    gallery: { hi: "à¤—à¥ˆà¤²à¤°à¥€", en: "Gallery" },
    testimonials: { hi: "à¤…à¤¨à¥à¤­à¤µ", en: "Reviews" },
    contact: { hi: "à¤¸à¤‚à¤ªà¤°à¥à¤• à¤•à¤°à¥‡à¤‚", en: "Contact" },
  },
  bookNow: { hi: "à¤…à¤­à¥€ à¤¬à¥à¤• à¤•à¤°à¥‡à¤‚", en: "Book Now" },
  whatsappConnect: { hi: "WhatsApp à¤ªà¤° à¤œà¥à¤¡à¤¼à¥‡à¤‚", en: "Connect on WhatsApp" },
  callNow: { hi: "à¤•à¥‰à¤² à¤•à¤°à¥‡à¤‚", en: "Call Now" },
  totalLabel: { hi: "à¤•à¥à¤² à¤¹à¤µà¤¨ à¤¶à¥à¤²à¥à¤•", en: "Total Havan Fee" },
};

export const EIGHT_SANKALP: LocalizedString[] = [
  { hi: "à¤¸à¤­à¥€ à¤•à¥‡ à¤²à¤¿à¤ à¤¸à¥à¤–-à¤¶à¤¾à¤‚à¤¤à¤¿", en: "Peace & well-being for all" },
  { hi: "à¤§à¤°à¥à¤® à¤”à¤° à¤¸à¤‚à¤¸à¥à¤•à¥ƒà¤¤à¤¿ à¤•à¤¾ à¤¸à¤‚à¤°à¤•à¥à¤·à¤£", en: "Preservation of Dharma & culture" },
  { hi: "à¤¸à¤¤à¥à¤¯ à¤”à¤° à¤¸à¥‡à¤µà¤¾ à¤•à¤¾ à¤®à¤¾à¤°à¥à¤—", en: "Path of truth & selfless service" },
  { hi: "à¤¸à¤®à¤¾à¤œ à¤®à¥‡à¤‚ à¤¸à¤¦à¥à¤­à¤¾à¤µ à¤”à¤° à¤ªà¥à¤°à¥‡à¤®", en: "Harmony & love in society" },
  { hi: "à¤†à¤§à¥à¤¯à¤¾à¤¤à¥à¤®à¤¿à¤• à¤œà¤¾à¤—à¤°à¤£", en: "Spiritual awakening" },
  { hi: "à¤ªà¤°à¥à¤¯à¤¾à¤µà¤°à¤£ à¤¸à¤‚à¤°à¤•à¥à¤·à¤£", en: "Environmental care" },
  { hi: "à¤¸à¤•à¤¾à¤°à¤¾à¤¤à¥à¤®à¤• à¤¸à¤®à¤¾à¤œ à¤¨à¤¿à¤°à¥à¤®à¤¾à¤£", en: "Building a positive community" },
  { hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤•à¥€ à¤•à¥ƒà¤ªà¤¾ à¤¸à¤¬ à¤ªà¤° à¤¬à¤¨à¥€ à¤°à¤¹à¥‡", en: "Maa Baglamukhi's grace upon all" },
];

export const PUJA_SERVICES: PujaServiceItem[] = [
  {
    id: "baglamukhi-puja",
    title: { hi: "à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤ªà¥‚à¤œà¤¾", en: "Baglamukhi Puja" },
    description: {
      hi: "à¤¶à¤•à¥à¤¤à¤¿, à¤µà¤¿à¤œà¤¯ à¤à¤µà¤‚ à¤¬à¤¾à¤§à¤¾ à¤¨à¤¿à¤µà¤¾à¤°à¤£ à¤•à¥‡ à¤²à¤¿à¤ à¤¶à¤¾à¤¸à¥à¤¤à¥à¤°à¥‹à¤•à¥à¤¤ à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤ªà¥‚à¤œà¤¾à¥¤",
      en: "Traditional Maa Baglamukhi Puja for strength, victory, and obstacle relief.",
    },
    image: "/media/services/mata-baglamukhi.jpg",
  },
  {
    id: "havan-yagya",
    title: { hi: "à¤¹à¤µà¤¨ à¤à¤µà¤‚ à¤¯à¤œà¥à¤ž", en: "Havan & Yagya" },
    description: {
      hi: "à¤¸à¤°à¥à¤µà¤•à¤²à¥à¤¯à¤¾à¤£, à¤¶à¥à¤¦à¥à¤§à¤¿ à¤”à¤° à¤¸à¤•à¤¾à¤°à¤¾à¤¤à¥à¤®à¤• à¤Šà¤°à¥à¤œà¤¾ à¤•à¥‡ à¤²à¤¿à¤ à¤µà¥ˆà¤¦à¤¿à¤• à¤¹à¤µà¤¨ à¤¯à¤œà¥à¤žà¥¤",
      en: "Vedic Havan Yagya for purification, harmony, and positive energy.",
    },
    image: "/media/havan/havan-1.jpg",
  },
  {
    id: "vishesh-anushthan",
    title: { hi: "à¤µà¤¿à¤¶à¥‡à¤· à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨", en: "Special Anushthan" },
    description: {
      hi: "à¤µà¤¿à¤¶à¤¿à¤·à¥à¤Ÿ à¤¸à¤‚à¤•à¤²à¥à¤ª à¤à¤µà¤‚ à¤®à¤¨à¥‹à¤•à¤¾à¤®à¤¨à¤¾ à¤ªà¥‚à¤°à¥à¤¤à¤¿ à¤¹à¥‡à¤¤à¥ à¤µà¤¿à¤¶à¥‡à¤· à¤µà¥ˆà¤¦à¤¿à¤• à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨à¥¤",
      en: "Dedicated Vedic rituals for sacred Sankalp and specific intentions.",
    },
    image: "/media/services/vishesh-anushthan.jpg",
  },
  {
    id: "puja-samagri",
    title: { hi: "à¤ªà¥‚à¤œà¤¾ à¤¸à¤¾à¤®à¤—à¥à¤°à¥€", en: "Puja Samagri" },
    description: {
      hi: "à¤¶à¥à¤¦à¥à¤§ à¤”à¤° à¤ªà¤µà¤¿à¤¤à¥à¤° à¤µà¥ˆà¤¦à¤¿à¤• à¤ªà¥‚à¤œà¤¾ à¤¸à¤¾à¤®à¤—à¥à¤°à¥€ à¤à¤• à¤¹à¥€ à¤¸à¥à¤¥à¤¾à¤¨ à¤ªà¤°à¥¤",
      en: "Pure and authentic sacred Puja items at one place.",
    },
    image: "/media/services/puja-samagri.jpg",
  },
  {
    id: "kundli-vishleshan",
    title: { hi: "à¤œà¤¨à¥à¤®à¤•à¥à¤‚à¤¡à¤²à¥€ à¤µà¤¿à¤¶à¥à¤²à¥‡à¤·à¤£", en: "Kundli Analysis" },
    description: {
      hi: "à¤œà¥€à¤µà¤¨ à¤•à¥‡ à¤®à¤¹à¤¤à¥à¤µà¤ªà¥‚à¤°à¥à¤£ à¤¨à¤¿à¤°à¥à¤£à¤¯à¥‹à¤‚ à¤à¤µà¤‚ à¤¶à¥à¤­ à¤®à¥à¤¹à¥‚à¤°à¥à¤¤ à¤•à¥‡ à¤²à¤¿à¤ à¤¶à¤¾à¤¸à¥à¤¤à¥à¤°à¤¾à¤¨à¥à¤¸à¤¾à¤° à¤®à¤¾à¤°à¥à¤—à¤¦à¤°à¥à¤¶à¤¨à¥¤",
      en: "Shastra-based guidance for life decisions and auspicious Muhurat.",
    },
    image: "/media/services/kundli-vishleshan.jpg",
  },
];

export const HAVAN_PACKAGES: HavanPackage[] = [
  {
    id: "samanya-havan",
    title: {
      hi: "à¤¸à¤¾à¤®à¤¾à¤¨à¥à¤¯ à¤¹à¤µà¤¨",
      en: "Samanya Havan",
    },
    subtitle: {
      hi: "à¤¸à¥à¤–-à¤¶à¤¾à¤‚à¤¤à¤¿ à¤à¤µà¤‚ à¤¸à¤•à¤¾à¤°à¤¾à¤¤à¥à¤®à¤• à¤Šà¤°à¥à¤œà¤¾ à¤•à¥‡ à¤²à¤¿à¤",
      en: "For peace, harmony & positive energy",
    },
    totalAmount: "â‚¹2,500",
    havanFeeSummary: {
      hi: "à¤•à¥à¤² à¤¹à¤µà¤¨ à¤¶à¥à¤²à¥à¤•: â‚¹2,500",
      en: "Total Havan Fee: â‚¹2,500",
    },
    duration: {
      hi: "à¤²à¤—à¤­à¤— 45 - 60 à¤®à¤¿à¤¨à¤Ÿ",
      en: "Approx. 45 - 60 Mins",
    },
    image: "/media/havan/havan-1.jpg",
    highlights: [
      {
        hi: "à¤•à¥à¤² à¤¹à¤µà¤¨ à¤¶à¥à¤²à¥à¤• â‚¹2,500 (à¤¸à¤‚à¤ªà¥‚à¤°à¥à¤£ à¤¹à¤µà¤¨ à¤µà¥à¤¯à¤µà¤¸à¥à¤¥à¤¾ à¤¸à¤¹à¤¿à¤¤)",
        en: "Total Havan fee â‚¹2,500 (complete Havan arrangement)",
      },
      {
        hi: "à¤µà¥ˆà¤¦à¤¿à¤• à¤®à¤‚à¤¤à¥à¤°à¥‹à¤šà¥à¤šà¤¾à¤° à¤•à¥‡ à¤¸à¤¾à¤¥ à¤ªà¥‚à¤°à¥à¤£ à¤µà¤¿à¤§à¤¿-à¤µà¤¿à¤§à¤¾à¤¨",
        en: "Complete Vedic rituals with sacred chanting",
      },
    ],
  },
  {
    id: "vishesh-havan",
    title: {
      hi: "à¤µà¤¿à¤¶à¥‡à¤· à¤¹à¤µà¤¨",
      en: "Vishesh Havan",
    },
    subtitle: {
      hi: "à¤•à¤¾à¤°à¥à¤¯ à¤¸à¤¿à¤¦à¥à¤§à¤¿, à¤‰à¤¨à¥à¤¨à¤¤à¤¿ à¤à¤µà¤‚ à¤¬à¤¾à¤§à¤¾ à¤¨à¤¿à¤µà¤¾à¤°à¤£ à¤¹à¥‡à¤¤à¥",
      en: "For obstacle relief & progress",
    },
    totalAmount: "â‚¹5,600",
    havanFeeSummary: {
      hi: "à¤•à¥à¤² à¤¹à¤µà¤¨ à¤¶à¥à¤²à¥à¤•: â‚¹5,600",
      en: "Total Havan Fee: â‚¹5,600",
    },
    duration: {
      hi: "à¤²à¤—à¤­à¤— 1.5 à¤˜à¤‚à¤Ÿà¥‡",
      en: "Approx. 1.5 Hours",
    },
    image: "/media/havan/havan-2.jpg",
    highlights: [
      {
        hi: "à¤•à¥à¤² à¤¹à¤µà¤¨ à¤¶à¥à¤²à¥à¤• â‚¹5,600 (à¤µà¤¿à¤¶à¥‡à¤· à¤¸à¤‚à¤•à¤²à¥à¤ª à¤à¤µà¤‚ à¤¹à¤µà¤¨ à¤¸à¤¹à¤¿à¤¤)",
        en: "Total Havan fee â‚¹5,600 (includes special Sankalp & Havan)",
      },
      {
        hi: "à¤¶à¤¾à¤¸à¥à¤¤à¥à¤°à¤¾à¤¨à¥à¤¸à¤¾à¤° à¤†à¤¹à¥à¤¤à¤¿ à¤à¤µà¤‚ à¤µà¥ˆà¤¦à¤¿à¤• à¤ªà¥‚à¤œà¤¨",
        en: "Traditional offerings & Vedic worship",
      },
    ],
  },
  {
    id: "mahavishesh-havan",
    title: {
      hi: "à¤®à¤¹à¤¾à¤µà¤¿à¤¶à¥‡à¤· à¤¹à¤µà¤¨ (à¤²à¤²à¤¿à¤¤à¤¾ à¤¤à¥à¤°à¤¿à¤ªà¥à¤°à¤¸à¥à¤‚à¤¦à¤°à¥€ à¤¹à¤µà¤¨)",
      en: "Mahavishesh Havan (Lalita Tripurasundari)",
    },
    subtitle: {
      hi: "2 à¤˜à¤‚à¤Ÿà¥‡ à¤•à¤¾ à¤®à¤¹à¤¾à¤µà¤¿à¤¶à¥‡à¤· à¤²à¤²à¤¿à¤¤à¤¾ à¤¤à¥à¤°à¤¿à¤ªà¥à¤°à¤¸à¥à¤‚à¤¦à¤°à¥€ à¤¹à¤µà¤¨",
      en: "2-Hour Lalita Tripurasundari Havan",
    },
    totalAmount: "â‚¹11,700",
    havanFeeSummary: {
      hi: "à¤•à¥à¤² à¤¹à¤µà¤¨ à¤¶à¥à¤²à¥à¤•: â‚¹11,700 (2 à¤˜à¤‚à¤Ÿà¥‡)",
      en: "Total Havan Fee: â‚¹11,700 (2 Hours)",
    },
    duration: {
      hi: "2 à¤˜à¤‚à¤Ÿà¥‡ à¤•à¤¾ à¤µà¤¿à¤¶à¥‡à¤· à¤¹à¤µà¤¨",
      en: "2 Hours Havan",
    },
    featured: true,
    image: "/media/havan/havan-3.jpg",
    highlights: [
      {
        hi: "2 à¤˜à¤‚à¤Ÿà¥‡ à¤²à¤²à¤¿à¤¤à¤¾ à¤¤à¥à¤°à¤¿à¤ªà¥à¤°à¤¸à¥à¤‚à¤¦à¤°à¥€ à¤¹à¤µà¤¨ â€” à¤•à¥à¤² à¤¶à¥à¤²à¥à¤• â‚¹11,700",
        en: "2-hr Lalita Tripurasundari Havan â€” Total fee â‚¹11,700",
      },
      {
        hi: "à¤¸à¤°à¥à¤µà¤•à¤²à¥à¤¯à¤¾à¤£, à¤à¤¶à¥à¤µà¤°à¥à¤¯ à¤à¤µà¤‚ à¤µà¤¿à¤¶à¥‡à¤· à¤•à¥ƒà¤ªà¤¾ à¤¹à¥‡à¤¤à¥",
        en: "For holistic well-being & divine grace",
      },
    ],
  },
  {
    id: "lal-mirch-havan",
    title: {
      hi: "à¤µà¤¿à¤¶à¥‡à¤· à¤²à¤¾à¤² à¤®à¤¿à¤°à¥à¤š à¤¹à¤µà¤¨ (108 à¤œà¤¡à¤¼à¥€-à¤¬à¥‚à¤Ÿà¥€ à¤¸à¤¹à¤¿à¤¤)",
      en: "Special Lal Mirch Havan (With 108 Herbs)",
    },
    subtitle: {
      hi: "à¤¸à¤¾à¤®à¤¾à¤¨à¥à¤¯ à¤¹à¤µà¤¨ à¤¸à¤¹à¤¿à¤¤ à¤µà¤¿à¤¶à¥‡à¤· à¤²à¤¾à¤² à¤®à¤¿à¤°à¥à¤š 108 à¤œà¤¡à¤¼à¥€-à¤¬à¥‚à¤Ÿà¥€ à¤•à¥‡ à¤¸à¤¾à¤¥",
      en: "General Havan + Special Red Chilli & 108 Herbs",
    },
    totalAmount: "â‚¹11,700",
    havanFeeSummary: {
      hi: "à¤•à¥à¤² à¤¹à¤µà¤¨ à¤¶à¥à¤²à¥à¤•: â‚¹11,700",
      en: "Total Havan Fee: â‚¹11,700",
    },
    duration: {
      hi: "à¤²à¤—à¤­à¤— 2 à¤˜à¤‚à¤Ÿà¥‡",
      en: "Approx. 2 Hours",
    },
    featured: true,
    image: "/media/havan/havan-4.jpg",
    highlights: [
      {
        hi: "à¤¸à¤¾à¤®à¤¾à¤¨à¥à¤¯ à¤¹à¤µà¤¨ à¤¸à¤¹à¤¿à¤¤ à¤µà¤¿à¤¶à¥‡à¤· à¤²à¤¾à¤² à¤®à¤¿à¤°à¥à¤š 108 à¤œà¤¡à¤¼à¥€-à¤¬à¥‚à¤Ÿà¥€ à¤•à¥‡ à¤¸à¤¾à¤¥",
        en: "General Havan with Special Red Chilli & 108 herbs",
      },
      {
        hi: "à¤•à¥à¤² à¤¹à¤µà¤¨ à¤¶à¥à¤²à¥à¤• â‚¹11,700",
        en: "Total Havan fee â‚¹11,700",
      },
    ],
  },
];

export const GALLERY_ITEMS: GalleryMediaItem[] = [
  {
    id: "mandir-1",
    type: "image",
    category: "mandir",
    title: { hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤®à¤‚à¤¦à¤¿à¤° à¤¦à¤°à¥à¤¶à¤¨ 1", en: "Maa Baglamukhi Temple Darshan 1" },
    src: "/media/mandir/mandir-1.jpg",
  },
  {
    id: "mandir-2",
    type: "image",
    category: "mandir",
    title: { hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤®à¤‚à¤¦à¤¿à¤° à¤¦à¤°à¥à¤¶à¤¨ 2", en: "Maa Baglamukhi Temple Darshan 2" },
    src: "/media/mandir/mandir-2.jpg",
  },
  {
    id: "mandir-3",
    type: "image",
    category: "mandir",
    title: { hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤®à¤‚à¤¦à¤¿à¤° à¤¦à¤°à¥à¤¶à¤¨ 3", en: "Maa Baglamukhi Temple Darshan 3" },
    src: "/media/mandir/mandir-3.jpg",
  },
  {
    id: "pandit-1",
    type: "image",
    category: "puja",
    title: { hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤ªà¤‚à¤•à¤œ à¤¶à¤°à¥à¤®à¤¾ à¤œà¥€", en: "Pandit Pankaj Sharma Ji" },
    src: "/media/pandit/pandit-1.jpg",
  },
  {
    id: "pandit-2",
    type: "image",
    category: "puja",
    title: { hi: "à¤µà¥ˆà¤¦à¤¿à¤• à¤¸à¥‡à¤µà¤¾ à¤à¤µà¤‚ à¤®à¤¾à¤°à¥à¤—à¤¦à¤°à¥à¤¶à¤¨", en: "Vedic Service & Guidance" },
    src: "/media/pandit/pandit-2.jpg",
  },
  {
    id: "pandit-3",
    type: "image",
    category: "puja",
    title: { hi: "à¤ªà¥‚à¤œà¤¾ à¤à¤µà¤‚ à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨", en: "Puja & Rituals" },
    src: "/media/pandit/pandit-3.jpg",
  },
  {
    id: "havan-1",
    type: "image",
    category: "havan",
    title: { hi: "à¤¹à¤µà¤¨ à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨ 1", en: "Havan Ritual 1" },
    src: "/media/havan/havan-1.jpg",
  },
  {
    id: "havan-2",
    type: "image",
    category: "havan",
    title: { hi: "à¤¹à¤µà¤¨ à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨ 2", en: "Havan Ritual 2" },
    src: "/media/havan/havan-2.jpg",
  },
  {
    id: "havan-3",
    type: "image",
    category: "vishesh",
    title: { hi: "à¤µà¤¿à¤¶à¥‡à¤· à¤¹à¤µà¤¨ à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨ 3", en: "Special Havan Ritual 3" },
    src: "/media/havan/havan-3.jpg",
  },
  {
    id: "havan-4",
    type: "image",
    category: "vishesh",
    title: { hi: "à¤µà¤¿à¤¶à¥‡à¤· à¤¹à¤µà¤¨ à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨ 4", en: "Special Havan Ritual 4" },
    src: "/media/havan/havan-4.jpg",
  },
  {
    id: "havan-5",
    type: "image",
    category: "vishesh",
    title: { hi: "à¤µà¤¿à¤¶à¥‡à¤· à¤¹à¤µà¤¨ à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨ 5", en: "Special Havan Ritual 5" },
    src: "/media/havan/havan-5.jpg",
  },
  {
    id: "vid-1",
    type: "video",
    category: "havan",
    title: { hi: "à¤®à¤‚à¤¦à¤¿à¤° à¤à¤µà¤‚ à¤¹à¤µà¤¨ à¤µà¥€à¤¡à¤¿à¤¯à¥‹ à¤à¤²à¤•", en: "Temple & Havan Video Glimpse" },
    src: "/media/videos/video-1.mp4",
    poster: "/media/havan/havan-1.jpg",
  },
];