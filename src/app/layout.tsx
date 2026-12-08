import type { Metadata } from "next";
import { Noto_Sans_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";

const devanagariFont = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hindi",
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "पंडित पंकज शर्मा | माँ बगलामुखी मंदिर, नलखेड़ा",
    template: "%s | पंडित पंकज शर्मा",
  },
  description:
    "माँ बगलामुखी मंदिर, नलखेड़ा में पंडित पंकज शर्मा जी द्वारा पूजा, हवन, विशेष अनुष्ठान एवं वैदिक मार्गदर्शन।",
  icons: {
    icon: [
      { url: "/logo.jpg", type: "image/jpeg" },
      { url: "/logo.jpg", rel: "shortcut icon" },
    ],
    apple: [{ url: "/logo.jpg" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hi"
      className={`${devanagariFont.variable} ${sansFont.variable}`}
    >
      <body className="min-h-screen overflow-x-hidden bg-temple-bg font-sans text-temple-text antialiased selection:bg-temple-gold/30 selection:text-temple-maroon">
        <LanguageProvider>
          <div className="flex min-h-screen w-full max-w-full flex-col overflow-x-hidden">
            <TopBar />
            <Navbar />
            <main className="w-full max-w-full flex-1 overflow-x-hidden">
              {children}
            </main>
            <Footer />
          </div>
          <FloatingWhatsApp />
        </LanguageProvider>
      </body>
    </html>
  );
}