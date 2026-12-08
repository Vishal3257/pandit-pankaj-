import { LocalizedString } from "@/context/LanguageContext";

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
    hi: "पंडित पंकज शर्मा",
    en: "Pandit Pankaj Sharma",
  },
  fatherName: {
    hi: "श्री विष्णु प्रसाद शर्मा",
    en: "Shri Vishnu Prasad Sharma",
  },
  experience: {
    hi: "7+ वर्षों का वैदिक अनुभव",
    en: "7+ Years of Vedic Experience",
  },
  education: {
    hi: "उज्जैन से वैदिक कर्मकांड एवं शास्त्र अध्ययन",
    en: "Vedic Karmakand & Shastra Training from Ujjain",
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
  displayPrimaryPhone: "+91 96441 82421",
  secondaryPhone: "+919584885408",
  displaySecondaryPhone: "+91 95848 85408",
  whatsappNumber: "919644182421",
  instagram:
    "https://www.instagram.com/pt.pankajsharma_?utm_source=qr&bqrl=MXY2NHVidmhyZzNpNQ==",
  tagline: {
    hi: "आस्था, भक्ति और दिव्य शक्तियों का संगम",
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
    hi: "माँ बगलामुखी मंदिर, नलखेड़ा",
    en: "Maa Baglamukhi Temple, Nalkheda",
  },
  subHeading: {
    hi: "सिद्ध पीठ एवं दिव्य आस्था का पावन धाम",
    en: "Sacred Siddhapeeth & Abode of Divine Grace",
  },
  address: {
    hi: "नलखेड़ा, जिला आगर मालवा (मध्य प्रदेश)",
    en: "Nalkheda, District Agar Malwa (Madhya Pradesh)",
  },
  overview: {
    hi: "माँ बगलामुखी मंदिर, नलखेड़ा प्राचीन वैदिक परंपरा, आध्यात्मिक शक्ति एवं साधना का प्रमुख केंद्र है। यहाँ माँ बगलामुखी की कृपा से भक्तों को सुख, शांति, सुरक्षा एवं आत्मबल की प्राप्ति होती है।",
    en: "Maa Baglamukhi Temple in Nalkheda is a revered center of Vedic tradition, spiritual strength, and devotion where devotees seek peace, protection, and blessings.",
  },
  highlights: [
    {
      icon: "🪷",
      title: {
        hi: "पावन सिद्धपीठ महत्व",
        en: "Sacred Siddhapeeth Significance",
      },
      desc: {
        hi: "नलखेड़ा स्थित माँ बगलामुखी मंदिर में दर्शन और पूजन हेतु दूर-दूर से श्रद्धालु आते हैं।",
        en: "Devotees visit Maa Baglamukhi Temple in Nalkheda for darshan, worship, and blessings.",
      },
    },
    {
      icon: "🔥",
      title: {
        hi: "यज्ञ एवं अनुष्ठान स्थल",
        en: "Yagya & Ritual Sanctuary",
      },
      desc: {
        hi: "यहाँ सामान्य हवन, विशेष हवन, महाविशेष ललिता त्रिपुरसुंदरी हवन एवं 108 जड़ी-बूटी लाल मिर्च हवन संपन्न कराए जाते हैं।",
        en: "Samanya Havan, Vishesh Havan, Lalita Tripurasundari Havan, and 108-herb Mirchi Havan are conducted here.",
      },
    },
    {
      icon: "🕉️",
      title: {
        hi: "वैदिक मार्गदर्शन",
        en: "Vedic Karmakand Guidance",
      },
      desc: {
        hi: "उज्जैन से वैदिक कर्मकांड प्रशिक्षित पंडित पंकज शर्मा जी द्वारा शास्त्रसम्मत विधि से पूजन।",
        en: "Performed with traditional Vedic vidhi by Ujjain-trained Pandit Pankaj Sharma Ji.",
      },
    },
  ],
  darshanInfo: [
    {
      label: { hi: "मंदिर स्थान", en: "Temple Location" },
      value: {
        hi: "नलखेड़ा, जिला आगर मालवा (म.प्र.)",
        en: "Nalkheda, Dist. Agar Malwa (M.P.)",
      },
    },
    {
      label: { hi: "आराध्य शक्ति", en: "Presiding Deity" },
      value: {
        hi: "माँ पीताम्बरा बगलामुखी देवी",
        en: "Maa Pitambara Baglamukhi Devi",
      },
    },
    {
      label: { hi: "मुख्य कर्मकांड आचार्य", en: "Karmakand Acharya" },
      value: {
        hi: "पंडित पंकज शर्मा (7+ वर्ष अनुभव)",
        en: "Pandit Pankaj Sharma (7+ Yrs Exp.)",
      },
    },
  ],
};

export const UI_LABELS = {
  jaiMataDi: {
    hi: "॥ जय माँ बगलामुखी ॥",
    en: "|| Jai Maa Baglamukhi ||",
  },
  nav: {
    home: { hi: "होम", en: "Home" },
    about: { hi: "पंडित जी", en: "Pandit Ji" },
    services: { hi: "पूजा", en: "Puja" },
    mandir: { hi: "मंदिर", en: "Mandir" },
    gallery: { hi: "गैलरी", en: "Gallery" },
    testimonials: { hi: "अनुभव", en: "Reviews" },
    contact: { hi: "संपर्क करें", en: "Contact" },
  },
  bookNow: { hi: "अभी बुक करें", en: "Book Now" },
  whatsappConnect: { hi: "WhatsApp पर जुड़ें", en: "Connect on WhatsApp" },
  callNow: { hi: "कॉल करें", en: "Call Now" },
  totalLabel: { hi: "कुल हवन शुल्क", en: "Total Havan Fee" },
};

export const EIGHT_SANKALP: LocalizedString[] = [
  { hi: "सभी के लिए सुख-शांति", en: "Peace & well-being for all" },
  { hi: "धर्म और संस्कृति का संरक्षण", en: "Preservation of Dharma & culture" },
  { hi: "सत्य और सेवा का मार्ग", en: "Path of truth & selfless service" },
  { hi: "समाज में सद्भाव और प्रेम", en: "Harmony & love in society" },
  { hi: "आध्यात्मिक जागरण", en: "Spiritual awakening" },
  { hi: "पर्यावरण संरक्षण", en: "Environmental care" },
  { hi: "सकारात्मक समाज निर्माण", en: "Building a positive community" },
  { hi: "माँ बगलामुखी की कृपा सब पर बनी रहे", en: "Maa Baglamukhi's grace upon all" },
];

export const PUJA_SERVICES: PujaServiceItem[] = [
  {
    id: "baglamukhi-puja",
    title: { hi: "बगलामुखी पूजा", en: "Baglamukhi Puja" },
    description: {
      hi: "शक्ति, विजय एवं बाधा निवारण के लिए शास्त्रोक्त माँ बगलामुखी पूजा।",
      en: "Traditional Maa Baglamukhi Puja for strength, victory, and obstacle relief.",
    },
    image: "/media/services/mata-baglamukhi.jpg",
  },
  {
    id: "havan-yagya",
    title: { hi: "हवन एवं यज्ञ", en: "Havan & Yagya" },
    description: {
      hi: "सर्वकल्याण, शुद्धि और सकारात्मक ऊर्जा के लिए वैदिक हवन यज्ञ।",
      en: "Vedic Havan Yagya for purification, harmony, and positive energy.",
    },
    image: "/media/havan/havan-1.jpg",
  },
  {
    id: "vishesh-anushthan",
    title: { hi: "विशेष अनुष्ठान", en: "Special Anushthan" },
    description: {
      hi: "विशिष्ट संकल्प एवं मनोकामना पूर्ति हेतु विशेष वैदिक अनुष्ठान।",
      en: "Dedicated Vedic rituals for sacred Sankalp and specific intentions.",
    },
    image: "/media/services/vishesh-anushthan.jpg",
  },
  {
    id: "puja-samagri",
    title: { hi: "पूजा सामग्री", en: "Puja Samagri" },
    description: {
      hi: "शुद्ध और पवित्र वैदिक पूजा सामग्री एक ही स्थान पर।",
      en: "Pure and authentic sacred Puja items at one place.",
    },
    image: "/media/services/puja-samagri.jpg",
  },
  {
    id: "kundli-vishleshan",
    title: { hi: "जन्मकुंडली विश्लेषण", en: "Kundli Analysis" },
    description: {
      hi: "जीवन के महत्वपूर्ण निर्णयों एवं शुभ मुहूर्त के लिए शास्त्रानुसार मार्गदर्शन।",
      en: "Shastra-based guidance for life decisions and auspicious Muhurat.",
    },
    image: "/media/services/kundli-vishleshan.jpg",
  },
];

export const HAVAN_PACKAGES: HavanPackage[] = [
  {
    id: "samanya-havan",
    title: {
      hi: "सामान्य हवन",
      en: "Samanya Havan",
    },
    subtitle: {
      hi: "सुख-शांति एवं सकारात्मक ऊर्जा के लिए",
      en: "For peace, harmony & positive energy",
    },
    totalAmount: "₹2,500",
    havanFeeSummary: {
      hi: "कुल हवन शुल्क: ₹2,500",
      en: "Total Havan Fee: ₹2,500",
    },
    duration: {
      hi: "लगभग 45 - 60 मिनट",
      en: "Approx. 45 - 60 Mins",
    },
    image: "/media/havan/havan-1.jpg",
    highlights: [
      {
        hi: "कुल हवन शुल्क ₹2,500 (संपूर्ण हवन व्यवस्था सहित)",
        en: "Total Havan fee ₹2,500 (complete Havan arrangement)",
      },
      {
        hi: "वैदिक मंत्रोच्चार के साथ पूर्ण विधि-विधान",
        en: "Complete Vedic rituals with sacred chanting",
      },
    ],
  },
  {
    id: "vishesh-havan",
    title: {
      hi: "विशेष हवन",
      en: "Vishesh Havan",
    },
    subtitle: {
      hi: "कार्य सिद्धि, उन्नति एवं बाधा निवारण हेतु",
      en: "For obstacle relief & progress",
    },
    totalAmount: "₹5,600",
    havanFeeSummary: {
      hi: "कुल हवन शुल्क: ₹5,600",
      en: "Total Havan Fee: ₹5,600",
    },
    duration: {
      hi: "लगभग 1.5 घंटे",
      en: "Approx. 1.5 Hours",
    },
    image: "/media/havan/havan-2.jpg",
    highlights: [
      {
        hi: "कुल हवन शुल्क ₹5,600 (विशेष संकल्प एवं हवन सहित)",
        en: "Total Havan fee ₹5,600 (includes special Sankalp & Havan)",
      },
      {
        hi: "शास्त्रानुसार आहुति एवं वैदिक पूजन",
        en: "Traditional offerings & Vedic worship",
      },
    ],
  },
  {
    id: "mahavishesh-havan",
    title: {
      hi: "महाविशेष हवन (ललिता त्रिपुरसुंदरी हवन)",
      en: "Mahavishesh Havan (Lalita Tripurasundari)",
    },
    subtitle: {
      hi: "2 घंटे का महाविशेष ललिता त्रिपुरसुंदरी हवन",
      en: "2-Hour Lalita Tripurasundari Havan",
    },
    totalAmount: "₹11,700",
    havanFeeSummary: {
      hi: "कुल हवन शुल्क: ₹11,700 (2 घंटे)",
      en: "Total Havan Fee: ₹11,700 (2 Hours)",
    },
    duration: {
      hi: "2 घंटे का विशेष हवन",
      en: "2 Hours Havan",
    },
    featured: true,
    image: "/media/havan/havan-3.jpg",
    highlights: [
      {
        hi: "2 घंटे ललिता त्रिपुरसुंदरी हवन — कुल शुल्क ₹11,700",
        en: "2-hr Lalita Tripurasundari Havan — Total fee ₹11,700",
      },
      {
        hi: "सर्वकल्याण, ऐश्वर्य एवं विशेष कृपा हेतु",
        en: "For holistic well-being & divine grace",
      },
    ],
  },
  {
    id: "lal-mirch-havan",
    title: {
      hi: "विशेष लाल मिर्च हवन (108 जड़ी-बूटी सहित)",
      en: "Special Lal Mirch Havan (With 108 Herbs)",
    },
    subtitle: {
      hi: "सामान्य हवन सहित विशेष लाल मिर्च 108 जड़ी-बूटी के साथ",
      en: "General Havan + Special Red Chilli & 108 Herbs",
    },
    totalAmount: "₹11,700",
    havanFeeSummary: {
      hi: "कुल हवन शुल्क: ₹11,700",
      en: "Total Havan Fee: ₹11,700",
    },
    duration: {
      hi: "लगभग 2 घंटे",
      en: "Approx. 2 Hours",
    },
    featured: true,
    image: "/media/havan/havan-4.jpg",
    highlights: [
      {
        hi: "सामान्य हवन सहित विशेष लाल मिर्च 108 जड़ी-बूटी के साथ",
        en: "General Havan with Special Red Chilli & 108 herbs",
      },
      {
        hi: "कुल हवन शुल्क ₹11,700",
        en: "Total Havan fee ₹11,700",
      },
    ],
  },
];

export const GALLERY_ITEMS: GalleryMediaItem[] = [
  {
    id: "mandir-1",
    type: "image",
    category: "mandir",
    title: { hi: "माँ बगलामुखी मंदिर दर्शन 1", en: "Maa Baglamukhi Temple Darshan 1" },
    src: "/media/mandir/mandir-1.jpg",
  },
  {
    id: "mandir-2",
    type: "image",
    category: "mandir",
    title: { hi: "माँ बगलामुखी मंदिर दर्शन 2", en: "Maa Baglamukhi Temple Darshan 2" },
    src: "/media/mandir/mandir-2.jpg",
  },
  {
    id: "mandir-3",
    type: "image",
    category: "mandir",
    title: { hi: "माँ बगलामुखी मंदिर दर्शन 3", en: "Maa Baglamukhi Temple Darshan 3" },
    src: "/media/mandir/mandir-3.jpg",
  },
  {
    id: "pandit-1",
    type: "image",
    category: "puja",
    title: { hi: "पंडित पंकज शर्मा जी", en: "Pandit Pankaj Sharma Ji" },
    src: "/media/pandit/pandit-1.jpg",
  },
  {
    id: "pandit-2",
    type: "image",
    category: "puja",
    title: { hi: "वैदिक सेवा एवं मार्गदर्शन", en: "Vedic Service & Guidance" },
    src: "/media/pandit/pandit-2.jpg",
  },
  {
    id: "pandit-3",
    type: "image",
    category: "puja",
    title: { hi: "पूजा एवं अनुष्ठान", en: "Puja & Rituals" },
    src: "/media/pandit/pandit-3.jpg",
  },
  {
    id: "havan-1",
    type: "image",
    category: "havan",
    title: { hi: "हवन अनुष्ठान 1", en: "Havan Ritual 1" },
    src: "/media/havan/havan-1.jpg",
  },
  {
    id: "havan-2",
    type: "image",
    category: "havan",
    title: { hi: "हवन अनुष्ठान 2", en: "Havan Ritual 2" },
    src: "/media/havan/havan-2.jpg",
  },
  {
    id: "havan-3",
    type: "image",
    category: "vishesh",
    title: { hi: "विशेष हवन अनुष्ठान 3", en: "Special Havan Ritual 3" },
    src: "/media/havan/havan-3.jpg",
  },
  {
    id: "havan-4",
    type: "image",
    category: "vishesh",
    title: { hi: "विशेष हवन अनुष्ठान 4", en: "Special Havan Ritual 4" },
    src: "/media/havan/havan-4.jpg",
  },
  {
    id: "havan-5",
    type: "image",
    category: "vishesh",
    title: { hi: "विशेष हवन अनुष्ठान 5", en: "Special Havan Ritual 5" },
    src: "/media/havan/havan-5.jpg",
  },
  {
    id: "vid-1",
    type: "video",
    category: "havan",
    title: { hi: "मंदिर एवं हवन वीडियो झलक", en: "Temple & Havan Video Glimpse" },
    src: "/media/videos/video-1.mp4",
    poster: "/media/havan/havan-1.jpg",
  },
];