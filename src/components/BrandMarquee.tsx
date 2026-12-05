"use client";

import { useLanguage } from "@/context/LanguageContext";

const BRANDS = [
  { en: "Ferrari", ar: "فيراري" },
  { en: "Lamborghini", ar: "لامبورغيني" },
  { en: "Porsche", ar: "بورش" },
  { en: "Mercedes-AMG", ar: "مرسيدس AMG" },
  { en: "Range Rover", ar: "رينج روفر" },
  { en: "Land Rover", ar: "لاند روفر" },
];

export function BrandMarquee() {
  const { lang, t } = useLanguage();
  const items = [...BRANDS, ...BRANDS];

  return (
    <section
      aria-label={t.marquee.label}
      className="border-b border-charcoal-border bg-obsidian py-6"
    >
      <div className="mask-fade-x group overflow-hidden" dir="ltr">
        <div className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused]">
          {items.map((b, i) => (
            <div key={`${b.en}-${i}`} className="flex items-center">
              <span className="px-10 text-xs font-medium uppercase tracking-[0.34em] text-silver/65 transition-colors duration-300 hover:text-gold sm:text-sm">
                {b[lang]}
              </span>
              <span className="h-3 w-px bg-charcoal-border" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
