import type { Metadata } from "next";
import { Noto_Serif_Devanagari, Poppins } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { PANDIT_INFO } from "@/data/templeData";

const notoSerifDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-noto-serif",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: {
    default:
      "पंडित पंकज शर्मा | माँ बगलामुखी मंदिर नलखेड़ा - पूजा एवं हवन बुकिंग (Pandit Pankaj Sharma)",
    template: "%s | पंडित पंकज शर्मा - नलखेड़ा",
  },
  description:
    "माँ बगलामुखी मंदिर नलखेड़ा में पंडित पंकज शर्मा (7+ वर्ष अनुभव, उज्जैन कर्मकांड) द्वारा सामान्य हवन, विशेष हवन, महाविशेष ललिता त्रिपुरसुंदरी हवन एवं 108 जड़ी-बूटी लाल मिर्च हवन की बुकिंग।",
  keywords: [
    "Pandit Pankaj Sharma Nalkheda",
    "पंडित पंकज शर्मा नलखेड़ा",
    "Maa Baglamukhi Mandir Nalkheda Havan",
    "Lal Mirch Havan 108 Jadi Buti",
    "Lalita Tripurasundari Havan Nalkheda",
    "Ujjain Karmakand Pandit",
  ],
  openGraph: {
    title: "पंडित पंकज शर्मा | माँ बगलामुखी मंदिर नलखेड़ा",
    description:
      "वैदिक पूजा, हवन एवं विशेष अनुष्ठान — सामान्य हवन, विशेष हवन, महाविशेष हवन एवं लाल मिर्च हवन।",
    type: "website",
    locale: "hi_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HinduTemple",
    name: `${PANDIT_INFO.name.hi} - ${PANDIT_INFO.templeName.hi}`,
    alternateName: `${PANDIT_INFO.name.en} - ${PANDIT_INFO.templeName.en}`,
    telephone: [PANDIT_INFO.primaryPhone, PANDIT_INFO.secondaryPhone],
    sameAs: [PANDIT_INFO.instagram],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nalkheda",
      addressRegion: "MP",
      addressCountry: "IN",
    },
  };

  return (
    <html
      lang="hi"
      className={`${notoSerifDevanagari.variable} ${poppins.variable}`}
    >
      <body className="min-h-screen bg-temple-bg text-temple-text antialiased selection:bg-temple-saffron selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <TopBar />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}