"use client";

import React from "react";
import { LocalizedString, useLanguage } from "@/context/LanguageContext";

interface SectionHeadingProps {
  eyebrow?: LocalizedString;
  title: LocalizedString;
  subtitle?: LocalizedString;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: SectionHeadingProps) {
  const { t } = useLanguage();

  return (
    <div className="mb-6 text-center">
      {eyebrow && (
        <p className="font-hindi text-xs font-bold text-temple-saffron-dark sm:text-sm">
          {t(eyebrow)}
        </p>
      )}
      <h2 className="mt-1 font-hindi text-2xl font-bold text-temple-maroon sm:text-3xl">
        {t(title)}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-1 max-w-2xl font-hindi text-xs text-temple-text/80 sm:text-sm">
          {t(subtitle)}
        </p>
      )}
    </div>
  );
}