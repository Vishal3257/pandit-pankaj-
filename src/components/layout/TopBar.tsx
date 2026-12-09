"use client";

import { useLanguage } from "@/context/LanguageContext";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";

export function TopBar() {
  const { t } = useLanguage();

  const mantraText = t({
    hi: "॥ ॐ ह्लीं बगलामुखी सर्वदुष्टानां वाचं मुखं पदं स्तम्भय जिह्वां कीलय बुद्धिं विनाशय ह्लीं ॐ स्वाहा ॥",
    en: "|| Om Hleem Baglamukhi Sarvadushtanam Vacham Mukham Padam Stambhaya Jihvam Keelaya Buddhim Vinashaya Hleem Om Swaha ||",
  });

  return (
    <div className="w-full overflow-hidden border-b border-temple-border/80 bg-gradient-to-r from-temple-surface via-temple-card to-temple-surface text-[11px] text-temple-maroon sm:text-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-1.5 sm:px-6">
        {/* Continuous Running Mantra */}
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="animate-mantra-marquee font-hindi font-bold text-temple-saffron-dark">
            <span className="mx-6 whitespace-nowrap">{mantraText}</span>
            <span className="mx-6 whitespace-nowrap">{mantraText}</span>
            <span className="mx-6 whitespace-nowrap">{mantraText}</span>
            <span className="mx-6 whitespace-nowrap">{mantraText}</span>
          </div>
        </div>

        <div className="shrink-0">
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  );
}