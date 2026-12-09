import type { Metadata } from "next";
import { Noto_Sans_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";

const hindiFont = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hindi",
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "पंडित पंकज शर्मा | माँ बगलामुखी मंदिर, नलखेड़ा",
  description:
    "नलखेड़ा स्थित माँ बगलामुखी मंदिर में पंडित पंकज शर्मा द्वारा वैदिक पूजा, हवन एवं विशेष अनुष्ठान।",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi" className={`${hindiFont.variable} ${sansFont.variable}`}>
      <body className="min-h-screen overflow-x-hidden bg-temple-bg font-sans text-temple-text antialiased">
        <LanguageProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}