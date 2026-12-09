﻿"use client";

import React, { useEffect, useMemo, useState } from "react";
import { LocalizedString, useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

type GalleryCategory =
  | "all"
  | "pandit-ji"
  | "pandit-shrdhalu"
  | "havan"
  | "puja"
  | "mandir";

interface GalleryPhoto {
  id: string;
  src: string;
  fallbacks: string[];
  category: Exclude<GalleryCategory, "all">;
  badge: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  isPortrait?: boolean;
}

const GALLERY_ITEMS: GalleryPhoto[] = [
  {
    id: "p-1",
    src: "/media/pandit/pandit-1.jpg",
    fallbacks: ["/logo.jpg"],
    category: "pandit-ji",
    badge: { hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€", en: "Pandit Ji" },
    title: {
      hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤ªà¤‚à¤•à¤œ à¤¶à¤°à¥à¤®à¤¾ à¤œà¥€ â€” à¤µà¥ˆà¤¦à¤¿à¤• à¤¸à¤¾à¤§à¤¨à¤¾",
      en: "Pandit Pankaj Sharma Ji â€” Vedic Sadhna",
    },
    subtitle: {
      hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤®à¤‚à¤¦à¤¿à¤°, à¤¨à¤²à¤–à¥‡à¤¡à¤¼à¤¾ à¤•à¥‡ à¤ªà¥‚à¤œà¥à¤¯ à¤ªà¤‚à¤¡à¤¿à¤¤ à¤ªà¤‚à¤•à¤œ à¤¶à¤°à¥à¤®à¤¾ à¤œà¥€à¥¤",
      en: "Revered Pandit Pankaj Sharma Ji at Maa Baglamukhi Temple, Nalkheda.",
    },
    isPortrait: true,
  },
  {
    id: "p-2",
    src: "/media/pandit/pandit-2.jpg",
    fallbacks: ["/media/pandit/pandit-1.jpg", "/logo.jpg"],
    category: "pandit-ji",
    badge: { hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€", en: "Pandit Ji" },
    title: {
      hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤ªà¤‚à¤•à¤œ à¤¶à¤°à¥à¤®à¤¾ à¤œà¥€ â€” à¤ªà¥€à¤¤à¤¾à¤‚à¤¬à¤° à¤¦à¤°à¥à¤¶à¤¨",
      en: "Pandit Pankaj Sharma Ji â€” Darshan",
    },
    subtitle: {
      hi: "à¤§à¤¾à¤°à¥à¤®à¤¿à¤• à¤¸à¥‡à¤µà¤¾ à¤à¤µà¤‚ à¤¶à¤¾à¤¸à¥à¤¤à¥à¤°à¤¾à¤¨à¥à¤¸à¤¾à¤° à¤®à¤¾à¤°à¥à¤—à¤¦à¤°à¥à¤¶à¤¨ à¤•à¥‡ à¤²à¤¿à¤ à¤¸à¤®à¤°à¥à¤ªà¤¿à¤¤à¥¤",
      en: "Dedicated to spiritual service and Vedic guidance.",
    },
    isPortrait: true,
  },
  {
    id: "p-3",
    src: "/media/pandit/pandit-3.jpg",
    fallbacks: ["/media/pandit/pandit-1.jpg", "/logo.jpg"],
    category: "pandit-ji",
    badge: { hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€", en: "Pandit Ji" },
    title: {
      hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤ªà¤‚à¤•à¤œ à¤¶à¤°à¥à¤®à¤¾ à¤œà¥€ â€” à¤¨à¤²à¤–à¥‡à¤¡à¤¼à¤¾ à¤§à¤¾à¤®",
      en: "Pandit Pankaj Sharma Ji â€” Nalkheda Dham",
    },
    subtitle: {
      hi: "à¤‰à¤œà¥à¤œà¥ˆà¤¨ à¤•à¤°à¥à¤®à¤•à¤¾à¤‚à¤¡ à¤ªà¥à¤°à¤¶à¤¿à¤•à¥à¤·à¤¿à¤¤ à¤à¤µà¤‚ 7+ à¤µà¤°à¥à¤·à¥‹à¤‚ à¤•à¤¾ à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨ à¤…à¤¨à¥à¤­à¤µà¥¤",
      en: "Ujjain-trained Vedic priest with 7+ years of experience.",
    },
    isPortrait: true,
  },
  {
    id: "p-4",
    src: "/media/pandit/pandit-4.jpg",
    fallbacks: ["/media/pandit/pandit-1.jpg", "/logo.jpg"],
    category: "pandit-shrdhalu",
    badge: { hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€ à¤à¤µà¤‚ à¤¶à¥à¤°à¤¦à¥à¤§à¤¾à¤²à¥", en: "Pandit Ji & Devotees" },
    title: {
      hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤®à¤‚à¤¦à¤¿à¤° à¤ªà¤°à¤¿à¤¸à¤° à¤®à¥‡à¤‚ à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€ à¤à¤µà¤‚ à¤­à¤•à¥à¤¤à¤—à¤£",
      en: "Pandit Ji & Devotees at Temple Premises",
    },
    subtitle: {
      hi: "à¤¨à¤²à¤–à¥‡à¤¡à¤¼à¤¾ à¤®à¤‚à¤¦à¤¿à¤° à¤¦à¤°à¥à¤¶à¤¨ à¤à¤µà¤‚ à¤¶à¥à¤°à¤¦à¥à¤§à¤¾à¤²à¥à¤“à¤‚ à¤•à¥‡ à¤¸à¤¾à¤¥ à¤ªà¤¾à¤µà¤¨ à¤•à¥à¤·à¤£à¥¤",
      en: "Sacred darshan moments with devotees at Nalkheda.",
    },
  },
  {
    id: "ps-1",
    src: "/media/gallery/gallery-1.jpg",
    fallbacks: ["/media/pandit/pandit-2.jpg", "/logo.jpg"],
    category: "pandit-shrdhalu",
    badge: { hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€ à¤à¤µà¤‚ à¤¶à¥à¤°à¤¦à¥à¤§à¤¾à¤²à¥", en: "Pandit Ji & Devotees" },
    title: {
      hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤ªà¤‚à¤•à¤œ à¤¶à¤°à¥à¤®à¤¾ à¤œà¥€ à¤•à¥‡ à¤¸à¤¾à¤¥ à¤¶à¥à¤°à¤¦à¥à¤§à¤¾à¤²à¥ à¤ªà¤°à¤¿à¤µà¤¾à¤°",
      en: "Devotee Family with Pandit Pankaj Sharma Ji",
    },
    subtitle: {
      hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤†à¤¶à¥€à¤°à¥à¤µà¤¾à¤¦ à¤à¤µà¤‚ à¤¦à¤°à¥à¤¶à¤¨ à¤¸à¥à¤®à¥ƒà¤¤à¤¿à¥¤",
      en: "Sacred blessings and darshan memory.",
    },
  },
  {
    id: "ps-2",
    src: "/media/gallery/gallery-2.jpg",
    fallbacks: ["/media/pandit/pandit-3.jpg", "/logo.jpg"],
    category: "pandit-shrdhalu",
    badge: { hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€ à¤à¤µà¤‚ à¤¶à¥à¤°à¤¦à¥à¤§à¤¾à¤²à¥", en: "Pandit Ji & Devotees" },
    title: {
      hi: "à¤µà¥ˆà¤¦à¤¿à¤• à¤ªà¥à¤°à¥‹à¤¹à¤¿à¤¤à¤—à¤£ à¤à¤µà¤‚ à¤¶à¥à¤°à¤¦à¥à¤§à¤¾à¤²à¥ à¤†à¤¶à¥€à¤°à¥à¤µà¤¾à¤¦",
      en: "Vedic Priests & Devotee Blessings",
    },
    subtitle: {
      hi: "à¤ªà¥€à¤¤à¤¾à¤‚à¤¬à¤° à¤µà¤¸à¥à¤¤à¥à¤° à¤à¤µà¤‚ à¤ªà¤¾à¤°à¤‚à¤ªà¤°à¤¿à¤• à¤†à¤§à¥à¤¯à¤¾à¤¤à¥à¤®à¤¿à¤• à¤¸à¥‡à¤µà¤¾à¥¤",
      en: "Traditional attire and sacred guidance.",
    },
  },
  {
    id: "ps-3",
    src: "/media/gallery/gallery-4.jpg",
    fallbacks: ["/media/pandit/pandit-4.jpg", "/logo.jpg"],
    category: "pandit-shrdhalu",
    badge: { hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€ à¤à¤µà¤‚ à¤¶à¥à¤°à¤¦à¥à¤§à¤¾à¤²à¥", en: "Pandit Ji & Devotees" },
    title: {
      hi: "à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨ à¤‰à¤ªà¤°à¤¾à¤‚à¤¤ à¤¶à¥à¤°à¤¦à¥à¤§à¤¾à¤²à¥à¤“à¤‚ à¤•à¥‡ à¤¸à¤¾à¤¥ à¤ªà¤¾à¤µà¤¨ à¤•à¥à¤·à¤£",
      en: "Sacred Moment with Devotees After Ritual",
    },
    subtitle: {
      hi: "à¤¨à¤²à¤–à¥‡à¤¡à¤¼à¤¾ à¤®à¥‡à¤‚ à¤ªà¥‚à¤œà¤¨ à¤¸à¤‚à¤ªà¤¨à¥à¤¨ à¤¹à¥‹à¤¨à¥‡ à¤•à¥€ à¤¸à¥à¤®à¥ƒà¤¤à¤¿à¥¤",
      en: "Cherished moment after completing rituals at Nalkheda.",
    },
  },
  {
    id: "hv-1",
    src: "/media/gallery/gallery-6.jpg",
    fallbacks: ["/media/havan/havan-1.jpg", "/media/havan/havan-2.jpg"],
    category: "havan",
    badge: { hi: "à¤¹à¤µà¤¨ à¤¯à¤œà¥à¤ž", en: "Havan Yagya" },
    title: {
      hi: "à¤¹à¤µà¤¨ à¤•à¥à¤‚à¤¡, à¤…à¤—à¥à¤¨à¤¿ à¤à¤µà¤‚ à¤¦à¤¿à¤µà¥à¤¯ à¤¸à¤¾à¤®à¤—à¥à¤°à¥€",
      en: "Havan Kund, Sacred Fire & Offerings",
    },
    subtitle: {
      hi: "à¤¶à¤¾à¤¸à¥à¤¤à¥à¤°à¥‹à¤•à¥à¤¤ à¤®à¤‚à¤¤à¥à¤°à¥‹à¤šà¥à¤šà¤¾à¤° à¤à¤µà¤‚ à¤œà¤¡à¤¼à¥€-à¤¬à¥‚à¤Ÿà¤¿à¤¯à¥‹à¤‚ à¤•à¥‡ à¤¸à¤¾à¤¥ à¤¹à¤µà¤¨à¥¤",
      en: "Havan performed with Vedic chanting and sacred items.",
    },
  },
  {
    id: "hv-2",
    src: "/media/gallery/gallery-5.jpg",
    fallbacks: ["/media/havan/havan-2.jpg", "/media/havan/havan-1.jpg"],
    category: "havan",
    badge: { hi: "à¤¹à¤µà¤¨ à¤¯à¤œà¥à¤ž", en: "Havan Yagya" },
    title: {
      hi: "à¤¹à¤µà¤¨ à¤µà¥‡à¤¦à¥€ à¤à¤µà¤‚ à¤µà¤¿à¤¶à¥‡à¤· à¤¸à¤‚à¤•à¤²à¥à¤ª à¤µà¥à¤¯à¤µà¤¸à¥à¤¥à¤¾",
      en: "Havan Altar & Sacred Sankalp Setup",
    },
    subtitle: {
      hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤¸à¤¾à¤§à¤¨à¤¾ à¤¹à¥‡à¤¤à¥ à¤µà¥à¤¯à¤µà¤¸à¥à¤¥à¤¿à¤¤ à¤¹à¤µà¤¨ à¤•à¥à¤‚à¤¡à¥¤",
      en: "Structured Havan setup for Maa Baglamukhi worship.",
    },
  },
  {
    id: "hv-3",
    src: "/media/gallery/gallery-3.jpg",
    fallbacks: ["/media/havan/havan-1.jpg", "/media/mandir/mandir-1.jpg"],
    category: "havan",
    badge: { hi: "à¤¹à¤µà¤¨ à¤à¤µà¤‚ à¤¶à¥à¤°à¤¦à¥à¤§à¤¾à¤²à¥", en: "Havan & Devotees" },
    title: {
      hi: "à¤¹à¤µà¤¨ à¤•à¥à¤‚à¤¡ à¤•à¥‡ à¤¸à¤®à¥€à¤ª à¤¶à¥à¤°à¤¦à¥à¤§à¤¾à¤²à¥ à¤à¤µà¤‚ à¤†à¤¹à¥à¤¤à¤¿",
      en: "Devotees & Offerings Around Havan Kund",
    },
    subtitle: {
      hi: "à¤­à¤•à¥à¤¤à¥‹à¤‚ à¤•à¥€ à¤¶à¥à¤°à¤¦à¥à¤§à¤¾ à¤•à¥‡ à¤¸à¤¾à¤¥ à¤µà¤¿à¤¶à¥‡à¤· à¤¹à¤µà¤¨ à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨à¥¤",
      en: "Special Havan ritual with devotees.",
    },
  },
  {
    id: "pj-1",
    src: "/media/services/mata-baglamukhi.jpg",
    fallbacks: ["/media/mandir/mandir-1.jpg", "/logo.jpg"],
    category: "puja",
    badge: { hi: "à¤ªà¥‚à¤œà¤¾ à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨", en: "Puja Ritual" },
    title: {
      hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤¦à¤¿à¤µà¥à¤¯ à¤ªà¥‚à¤œà¤¨ à¤¸à¥à¤µà¤°à¥‚à¤ª",
      en: "Sacred Form of Maa Baglamukhi",
    },
    subtitle: {
      hi: "à¤¶à¤•à¥à¤¤à¤¿, à¤µà¤¿à¤œà¤¯ à¤à¤µà¤‚ à¤•à¥ƒà¤ªà¤¾ à¤¹à¥‡à¤¤à¥ à¤ªà¥‚à¤œà¤¨à¥¤",
      en: "Worship for strength and divine grace.",
    },
  },
  {
    id: "pj-2",
    src: "/media/services/puja-samagri.jpg",
    fallbacks: ["/media/havan/havan-1.jpg", "/logo.jpg"],
    category: "puja",
    badge: { hi: "à¤ªà¥‚à¤œà¤¾ à¤¸à¤¾à¤®à¤—à¥à¤°à¥€", en: "Puja Samagri" },
    title: {
      hi: "à¤¶à¥à¤¦à¥à¤§ à¤µà¥ˆà¤¦à¤¿à¤• à¤ªà¥‚à¤œà¤¾ à¤¥à¤¾à¤² à¤à¤µà¤‚ à¤¸à¤¾à¤®à¤—à¥à¤°à¥€",
      en: "Pure Vedic Puja Thali & Items",
    },
    subtitle: {
      hi: "à¤ªà¤¾à¤°à¤‚à¤ªà¤°à¤¿à¤• à¤ªà¥‚à¤œà¤¨ à¤¸à¤¾à¤®à¤—à¥à¤°à¥€ à¤à¤µà¤‚ à¤¦à¥€à¤ªà¥¤",
      en: "Traditional sacred items and lamp.",
    },
  },
  {
    id: "pj-3",
    src: "/media/services/kundli-vishleshan.jpg",
    fallbacks: ["/media/services/rudraksha-ratna.jpg", "/logo.jpg"],
    category: "puja",
    badge: { hi: "à¤œà¥à¤¯à¥‹à¤¤à¤¿à¤· à¤à¤µà¤‚ à¤°à¥à¤¦à¥à¤°à¤¾à¤•à¥à¤·", en: "Jyotish & Rudraksha" },
    title: {
      hi: "à¤œà¤¨à¥à¤®à¤•à¥à¤‚à¤¡à¤²à¥€ à¤à¤µà¤‚ à¤°à¥à¤¦à¥à¤°à¤¾à¤•à¥à¤· à¤®à¤¾à¤°à¥à¤—à¤¦à¤°à¥à¤¶à¤¨",
      en: "Kundli & Rudraksha Guidance",
    },
    subtitle: {
      hi: "à¤¶à¥à¤­ à¤®à¥à¤¹à¥‚à¤°à¥à¤¤ à¤à¤µà¤‚ à¤œà¥€à¤µà¤¨ à¤®à¤¾à¤°à¥à¤—à¤¦à¤°à¥à¤¶à¤¨à¥¤",
      en: "Auspicious Muhurat and guidance.",
    },
  },
  {
    id: "md-1",
    src: "/media/mandir/mandir-1.jpg",
    fallbacks: ["/media/mandir/mandir-2.jpg", "/logo.jpg"],
    category: "mandir",
    badge: { hi: "à¤®à¤‚à¤¦à¤¿à¤° à¤¦à¤°à¥à¤¶à¤¨", en: "Temple Darshan" },
    title: {
      hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤®à¤‚à¤¦à¤¿à¤°, à¤¨à¤²à¤–à¥‡à¤¡à¤¼à¤¾ à¤¦à¤°à¥à¤¶à¤¨",
      en: "Maa Baglamukhi Temple, Nalkheda",
    },
    subtitle: {
      hi: "à¤¨à¤²à¤–à¥‡à¤¡à¤¼à¤¾ à¤¸à¤¿à¤¦à¥à¤§à¤ªà¥€à¤  à¤®à¤‚à¤¦à¤¿à¤° à¤•à¥€ à¤ªà¤¾à¤µà¤¨ à¤à¤²à¤•à¥¤",
      en: "Sacred glimpse of Nalkheda Siddhapeeth.",
    },
  },
  {
    id: "md-2",
    src: "/media/mandir/mandir-2.jpg",
    fallbacks: ["/media/mandir/mandir-3.jpg", "/media/mandir/mandir-1.jpg"],
    category: "mandir",
    badge: { hi: "à¤®à¤‚à¤¦à¤¿à¤° à¤¦à¤°à¥à¤¶à¤¨", en: "Temple Darshan" },
    title: {
      hi: "à¤¸à¤¿à¤¦à¥à¤§à¤ªà¥€à¤  à¤ªà¥à¤°à¤¾à¤‚à¤—à¤£ à¤à¤µà¤‚ à¤¶à¤¿à¤–à¤° à¤¦à¤°à¥à¤¶à¤¨",
      en: "Siddhapeeth Courtyard & Shikhar",
    },
    subtitle: {
      hi: "à¤†à¤¸à¥à¤¥à¤¾ à¤”à¤° à¤­à¤•à¥à¤¤à¤¿ à¤•à¤¾ à¤¦à¤¿à¤µà¥à¤¯ à¤§à¤¾à¤®à¥¤",
      en: "Sacred temple premises at Nalkheda.",
    },
  },
];

const FILTER_TABS: { key: GalleryCategory; label: LocalizedString }[] = [
  { key: "all", label: { hi: "à¤¸à¤­à¥€ à¤«à¥‹à¤Ÿà¥‹", en: "All Photos" } },
  { key: "pandit-ji", label: { hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€", en: "Pandit Ji" } },
  {
    key: "pandit-shrdhalu",
    label: { hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€ à¤à¤µà¤‚ à¤¶à¥à¤°à¤¦à¥à¤§à¤¾à¤²à¥", en: "Pandit Ji & Devotees" },
  },
  { key: "havan", label: { hi: "à¤¹à¤µà¤¨ à¤¯à¤œà¥à¤ž", en: "Havan Yagya" } },
  { key: "puja", label: { hi: "à¤ªà¥‚à¤œà¤¾ à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨", en: "Puja Rituals" } },
  { key: "mandir", label: { hi: "à¤®à¤‚à¤¦à¤¿à¤° à¤¦à¤°à¥à¤¶à¤¨", en: "Temple Darshan" } },
];

function SmartGalleryImg({
  src,
  fallbacks = [],
  alt,
  className = "",
}: {
  src: string;
  fallbacks?: string[];
  alt: string;
  className?: string;
}) {
  const queue = useMemo(() => {
    const base = src.replace(/\.(jpg|jpeg|png|webp)$/i, "");
    const extVariants = [
      src,
      `${base}.jpg`,
      `${base}.jpeg`,
      `${base}.png`,
      `${base}.webp`,
      ...fallbacks,
      "/logo.jpg",
    ];
    return Array.from(new Set(extVariants.filter(Boolean)));
  }, [src, fallbacks]);

  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setIdx(0);
  }, [src]);

  const currentSrc = queue[idx] || "/logo.jpg";

  return (
    <img
      src={currentSrc}
      alt={alt}
      onError={() => {
        if (idx < queue.length - 1) {
          setIdx((prev) => prev + 1);
        }
      }}
      className={className}
    />
  );
}

export default function GalleryPage() {
  const { locale, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<GalleryCategory>("all");
  const [slideIndex, setSlideIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryPhoto | null>(null);

  const sliderPhotos = useMemo(
    () => [
      GALLERY_ITEMS[0], // pandit-1
      GALLERY_ITEMS[1], // pandit-2
      GALLERY_ITEMS[2], // pandit-3
      GALLERY_ITEMS[3], // pandit-4
      GALLERY_ITEMS[7], // havan-1
      GALLERY_ITEMS[8], // havan-2
      GALLERY_ITEMS[10], // mata-baglamukhi
      GALLERY_ITEMS[13], // mandir-1
    ],
    []
  );

  const filteredPhotos = useMemo(() => {
    if (activeTab === "all") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeTab);
  }, [activeTab]);

  const activeSlide =
    sliderPhotos[slideIndex % sliderPhotos.length] || sliderPhotos[0];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % sliderPhotos.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [sliderPhotos.length]);

  const handlePrevSlide = () => {
    setSlideIndex(
      (prev) => (prev - 1 + sliderPhotos.length) % sliderPhotos.length
    );
  };

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % sliderPhotos.length);
  };

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-temple-bg">
      {/* 1. RICH EDITORIAL HERO BANNER */}
      <section className="relative overflow-hidden border-b-2 border-temple-gold bg-gradient-to-r from-[#FFFDF7] via-[#FFF6DC] to-[#FFE7B0] py-7 sm:py-12">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-12">
          <div className="text-center lg:col-span-7 lg:text-left">
            <p className="font-hindi text-xs font-bold text-temple-saffron-dark sm:text-sm">
              {t({
                hi: "â€” à¥¥ à¤¹à¤®à¤¾à¤°à¥€ à¤¦à¤¿à¤µà¥à¤¯ à¤à¤²à¤•à¤¿à¤¯à¤¾à¤‚ à¥¥ â€”",
                en: "â€” || Our Sacred Glimpses || â€”",
              })}
            </p>

            <h1 className="mt-1 font-hindi text-3xl font-bold leading-normal text-temple-maroon sm:text-5xl">
              {t({ hi: "à¤—à¥ˆà¤²à¤°à¥€", en: "Gallery" })}
            </h1>

            <p className="mt-1.5 font-hindi text-xs font-bold leading-relaxed text-temple-text/90 sm:text-base">
              {t({
                hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤ªà¤‚à¤•à¤œ à¤¶à¤°à¥à¤®à¤¾ à¤œà¥€, à¤¶à¥à¤°à¤¦à¥à¤§à¤¾à¤²à¥ à¤ªà¤°à¤¿à¤µà¤¾à¤°, à¤¹à¤µà¤¨ à¤¯à¤œà¥à¤ž, à¤ªà¥‚à¤œà¤¾ à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨ à¤”à¤° à¤®à¤‚à¤¦à¤¿à¤° à¤¦à¤°à¥à¤¶à¤¨ à¤•à¥€ à¤¸à¤‚à¤ªà¥‚à¤°à¥à¤£ à¤à¤²à¤•à¤¿à¤¯à¤¾à¤‚à¥¤",
                en: "Complete glimpses of Pandit Pankaj Sharma Ji, devotees, Havan Yagya, Puja rituals, and temple darshan.",
              })}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
              <a
                href="#gallery-slider"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-5 py-2 text-xs font-bold text-white shadow-2xs transition hover:brightness-95 sm:text-sm"
              >
                <span>
                  {t({
                    hi: "à¤«à¥‹à¤Ÿà¥‹ à¤¸à¥à¤²à¤¾à¤‡à¤¡à¤° à¤¦à¥‡à¤–à¥‡à¤‚ â†’",
                    en: "View Photo Slider â†’",
                  })}
                </span>
              </a>
              <span className="rounded-full border border-temple-gold bg-white/90 px-3.5 py-1.5 text-xs font-bold text-temple-maroon">
                {GALLERY_ITEMS.length} {t({ hi: "à¤¦à¤¿à¤µà¥à¤¯ à¤šà¤¿à¤¤à¥à¤°", en: "Photos" })}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border-2 border-temple-gold bg-white shadow-md">
              <SmartGalleryImg
                src={PANDIT_INFO.media.mandirBanner}
                fallbacks={["/media/pandit/pandit-4.jpg", "/logo.jpg"]}
                alt={t(PANDIT_INFO.templeName)}
                className="h-52 w-full object-cover object-center saturate-110 contrast-105 sm:h-64"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#5C1D0C]/80 via-[#5C1D0C]/30 to-transparent px-4 py-2.5 text-left">
                <p className="font-hindi text-xs font-bold text-[#FFE59E] sm:text-sm">
                  {t(PANDIT_INFO.templeName)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-3 py-8 sm:px-6 sm:py-10">
        {/* 2. FULL-COVER ANIMATED SHOWCASE SLIDER */}
        <section id="gallery-slider" className="scroll-mt-24">
          <div className="overflow-hidden rounded-3xl border-2 border-temple-gold bg-temple-surface shadow-sm">
            <div className="grid items-stretch gap-0 lg:grid-cols-12">
              <div className="relative min-h-[280px] overflow-hidden bg-[#FFF4DC] sm:min-h-[390px] lg:col-span-7">
                <SmartGalleryImg
                  key={activeSlide.id}
                  src={activeSlide.src}
                  fallbacks={activeSlide.fallbacks}
                  alt={t(activeSlide.title)}
                  className={`h-72 w-full object-cover transition-all duration-700 sm:h-96 ${
                    activeSlide.isPortrait ? "object-top" : "object-center"
                  }`}
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#5C1D0C]/35 via-transparent to-transparent" />

                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Previous slide"
                  className="absolute top-1/2 left-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-temple-gold bg-white/95 text-lg font-bold text-temple-maroon shadow transition hover:scale-105"
                >
                  â€¹
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Next slide"
                  className="absolute top-1/2 right-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-temple-gold bg-white/95 text-lg font-bold text-temple-maroon shadow transition hover:scale-105"
                >
                  â€º
                </button>
              </div>

              <div className="flex flex-col justify-between bg-gradient-to-b from-[#FFFDF7] to-[#FFF6DC] p-5 sm:p-7 lg:col-span-5">
                <div>
                  <span className="inline-block rounded-full border border-temple-gold bg-white px-3 py-1 text-xs font-bold text-temple-saffron-dark shadow-2xs">
                    {t(activeSlide.badge)}
                  </span>

                  <h2 className="mt-3 font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-2xl">
                    {t(activeSlide.title)}
                  </h2>

                  <p className="mt-2 text-xs leading-relaxed text-temple-text/85 sm:text-sm">
                    {t(activeSlide.subtitle)}
                  </p>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setLightboxItem(activeSlide)}
                    className="rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-5 py-2 text-xs font-bold text-white shadow-2xs transition hover:brightness-95 sm:text-sm"
                  >
                    {t({ hi: "à¤ªà¥‚à¤°à¥€ à¤¬à¤¡à¤¼à¥€ à¤«à¥‹à¤Ÿà¥‹ à¤¦à¥‡à¤–à¥‡à¤‚", en: "View Full Photo" })}
                  </button>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {sliderPhotos.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        aria-label={`Slide ${idx + 1}`}
                        className={`h-2.5 rounded-full transition-all duration-300 ${
                          idx === slideIndex
                            ? "w-7 bg-temple-saffron"
                            : "w-2.5 bg-temple-border hover:bg-temple-gold"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. CATEGORY FILTER BAR & CLEAN GALLERY GRID */}
        <section className="mt-10">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 sm:px-5 sm:text-sm ${
                    isActive
                      ? "bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold text-white shadow-sm"
                      : "border border-temple-border bg-temple-card text-temple-maroon hover:bg-temple-surface"
                  }`}
                >
                  {t(tab.label)}
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPhotos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setLightboxItem(photo)}
                className="group cursor-pointer overflow-hidden rounded-2xl border-2 border-temple-border bg-temple-card shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-temple-gold hover:shadow-md"
              >
                <div className="relative overflow-hidden bg-[#FFFDF7]">
                  <SmartGalleryImg
                    src={photo.src}
                    fallbacks={photo.fallbacks}
                    alt={t(photo.title)}
                    className={`h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-72 ${
                      photo.isPortrait ? "object-top" : "object-center"
                    }`}
                  />
                  <span className="absolute top-2.5 left-2.5 rounded-full border border-white/80 bg-temple-maroon/85 px-2.5 py-0.5 text-[11px] font-bold text-[#FFE59E]">
                    {t(photo.badge)}
                  </span>
                </div>

                <div className="border-t border-temple-border/70 p-4">
                  <h3 className="font-hindi text-base font-bold text-temple-maroon">
                    {t(photo.title)}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-temple-text/80">
                    {t(photo.subtitle)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. BOTTOM GOLDEN CTA BAR */}
        <section className="mt-12 rounded-3xl border border-temple-gold bg-gradient-to-r from-[#FFF3D1] via-[#FFF9EA] to-[#FFE9BA] p-5 text-center shadow-xs sm:flex sm:items-center sm:justify-between sm:px-7 sm:py-5 sm:text-left">
          <div>
            <h2 className="font-hindi text-xl font-bold text-temple-maroon sm:text-2xl">
              {t({
                hi: "à¤¦à¤¿à¤µà¥à¤¯ à¤•à¥à¤·à¤£à¥‹à¤‚ à¤•à¤¾ à¤¹à¤¿à¤¸à¥à¤¸à¤¾ à¤¬à¤¨à¥‡à¤‚...",
                en: "Be a Part of Sacred Moments...",
              })}
            </h2>
            <p className="mt-1 text-xs font-medium text-temple-text/85 sm:text-sm">
              {t({
                hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤•à¥€ à¤•à¥ƒà¤ªà¤¾ à¤¸à¥‡ à¤ªà¥‚à¤œà¤¾ à¤¯à¤¾ à¤¹à¤µà¤¨ à¤¬à¥à¤•à¤¿à¤‚à¤— à¤•à¥‡ à¤²à¤¿à¤ à¤¸à¤‚à¤ªà¤°à¥à¤• à¤•à¤°à¥‡à¤‚à¥¤",
                en: "Connect for Puja or Havan booking with Maa Baglamukhi's blessings.",
              })}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:mt-0">
            <a
              href={getWhatsAppBookingUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:brightness-95 sm:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{t(UI_LABELS.whatsappConnect)}</span>
            </a>
            <a
              href={`tel:${PANDIT_INFO.primaryPhone}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-temple-saffron bg-white px-4 py-2.5 text-xs font-bold text-temple-maroon transition hover:bg-temple-card sm:text-sm"
            >
              <span>ðŸ“ž</span>
              <span>{t(UI_LABELS.callNow)}</span>
            </a>
          </div>
        </section>
      </div>

      {/* LIGHTBOX MODAL */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-3xl border-2 border-temple-gold bg-temple-bg shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-temple-border bg-temple-card px-4 py-3">
              <p className="font-hindi text-sm font-bold text-temple-maroon sm:text-base">
                {t(lightboxItem.title)}
              </p>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                className="rounded-lg border border-temple-border bg-white px-2.5 py-1 text-xs font-bold text-temple-maroon"
              >
                âœ•
              </button>
            </div>
            <div className="flex items-center justify-center bg-black/95 p-2">
              <SmartGalleryImg
                src={lightboxItem.src}
                fallbacks={lightboxItem.fallbacks}
                alt={t(lightboxItem.title)}
                className="max-h-[72vh] w-full object-contain"
              />
            </div>
            <div className="p-4 text-xs text-temple-text/90 sm:text-sm">
              {t(lightboxItem.subtitle)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}