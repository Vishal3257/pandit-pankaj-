"use client";

import { LocalizedString, useLanguage } from "@/context/LanguageContext";

interface SectionHeadingProps {
  title: LocalizedString;
  subtitle?: LocalizedString;
  centered?: boolean;
}

export function SectionHeading({
  title,
  subtitle,
  centered = true,
}: SectionHeadingProps) {
  const { t } = useLanguage();

  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <div
        className={`flex items-center gap-3 ${
          centered ? "justify-center" : "justify-start"
        }`}
      >
        <span className="h-0.5 w-8 rounded-full bg-temple-gold sm:w-12" />
        <span className="text-lg text-temple-saffron" aria-hidden="true">
          🪷
        </span>
        <h2 className="font-hindi text-2xl font-bold text-temple-maroon sm:text-3xl">
          {t(title)}
        </h2>
        <span className="text-lg text-temple-saffron" aria-hidden="true">
          🪷
        </span>
        <span className="h-0.5 w-8 rounded-full bg-temple-gold sm:w-12" />
      </div>

      {subtitle && (
        <p className="mt-2.5 text-sm text-temple-text/85 sm:text-base">
          {t(subtitle)}
        </p>
      )}
    </div>
  );
}