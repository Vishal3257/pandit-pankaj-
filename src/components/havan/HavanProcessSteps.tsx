"use client";

import { LocalizedString, useLanguage } from "@/context/LanguageContext";
import { SectionHeading } from "@/components/shared/SectionHeading";

interface StepItem {
  step: string;
  title: LocalizedString;
  desc: LocalizedString;
}

const STEPS: StepItem[] = [
  {
    step: "1",
    title: { hi: "संकल्प", en: "Sankalp" },
    desc: {
      hi: "भक्त के नाम, गोत्र एवं मनोकामना के साथ संकल्प लिया जाता है।",
      en: "Vow taken with devotee's name, gotra, and intention.",
    },
  },
  {
    step: "2",
    title: { hi: "मंत्रोच्चार एवं आहुति", en: "Mantras & Offerings" },
    desc: {
      hi: "वैदिक मंत्रों के साथ अग्नि में पवित्र आहुतियां दी जाती हैं।",
      en: "Sacred offerings made into the fire with Vedic chants.",
    },
  },
  {
    step: "3",
    title: { hi: "पूर्णाहुति", en: "Purnahuti" },
    desc: {
      hi: "संपूर्ण विधि-विधान के साथ पूर्णाहुति दी जाती है।",
      en: "Culmination of the Havan with sacred Purnahuti.",
    },
  },
  {
    step: "4",
    title: { hi: "प्रसाद वितरण", en: "Prasad" },
    desc: {
      hi: "माँ बगलामुखी का आशीर्वाद एवं प्रसाद ग्रहण किया जाता है।",
      en: "Receiving Maa Baglamukhi's blessings and prasad.",
    },
  },
];

export function HavanProcessSteps() {
  const { t } = useLanguage();

  return (
    <div className="mt-14">
      <SectionHeading
        title={{ hi: "हवन की प्रक्रिया", en: "Havan Process" }}
        subtitle={{
          hi: "शास्त्रानुसार 4 सरल चरणों में संपन्न होने वाला वैदिक अनुष्ठान",
          en: "Sacred Vedic ritual completed in 4 traditional steps",
        }}
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((item) => (
          <div
            key={item.step}
            className="rounded-2xl border border-temple-border bg-temple-surface p-5 text-center shadow-2xs"
          >
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-temple-saffron text-base font-bold text-white">
              {item.step}
            </div>
            <h3 className="mt-3 font-hindi text-lg font-bold text-temple-maroon">
              {t(item.title)}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-temple-text/80 sm:text-sm">
              {t(item.desc)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}