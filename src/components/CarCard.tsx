"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  buildWhatsAppUrl,
  Car,
  carInquiryMessage,
  formatAedPrice,
} from "@/lib/whatsapp";

interface CarCardProps {
  car: Car;
  onSelect: (car: Car) => void;
}

export function CarCard({ car, onSelect }: CarCardProps) {
  const { lang, t } = useLanguage();

  const make = car.make[lang];
  const model = car.model[lang];
  const engine = car.engine[lang];
  const transmission = car.transmission[lang];
  const formattedPrice = formatAedPrice(car.priceAed);
  const mileageDisplay = `${car.mileageKm.toLocaleString("en-US")} ${
    t.inventory.kmUnit
  }`;
  const whatsappUrl = buildWhatsAppUrl(carInquiryMessage(car, lang));

  return (
    <article className="group flex h-full flex-col border border-white/[0.07] bg-[#0F0F12]/80 p-4 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-gold/75 hover:bg-[#141418] hover:shadow-[0_0_36px_-6px_rgba(212,175,55,0.32),0_18px_40px_-20px_rgba(0,0,0,0.9)] sm:p-5">
      {/* Large Studio Photograph */}
      <button
        type="button"
        onClick={() => onSelect(car)}
        aria-label={`${car.year} ${make} ${model} — ${t.inventory.viewDetails}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-charcoal text-start focus:outline-none"
      >
        <img
          src={car.images[0]}
          alt={`${car.year} ${make} ${model}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent" />

        <div className="absolute start-4 top-4 flex items-center gap-2">
          <span
            className={`glass-tag px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] ${
              car.condition === "new" ? "border-gold/50 text-gold" : "text-white"
            }`}
          >
            {car.condition === "new"
              ? t.inventory.badgeNew
              : t.inventory.badgePreOwned}
          </span>
          {car.gccSpecs && (
            <span className="glass-tag px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-silver">
              {t.inventory.badgeGcc}
            </span>
          )}
        </div>
      </button>

      {/* Open Editorial Typography */}
      <div className="flex flex-1 flex-col pt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
            {car.year} • {make}
          </p>
          <p className="text-lg font-semibold tracking-tight text-gold sm:text-xl">
            {lang === "en"
              ? `${t.inventory.currency} ${formattedPrice}`
              : `${formattedPrice} ${t.inventory.currency}`}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelect(car)}
          className="mt-1.5 w-fit text-start"
        >
          <h3 className="font-editorial text-2xl font-normal tracking-tight text-white transition-colors group-hover:text-gold sm:text-[2rem]">
            {model}
          </h3>
        </button>

        {/* Clean Unboxed Technical Metadata Line */}
        <p className="mt-3 text-xs leading-relaxed tracking-wide text-silver sm:text-sm">
          <span>{mileageDisplay}</span>
          <span className="mx-2.5 text-white/25">·</span>
          <span>{engine}</span>
          <span className="mx-2.5 text-white/25">·</span>
          <span>
            {car.horsepower} {t.inventory.hpUnit}
          </span>
          <span className="mx-2.5 text-white/25">·</span>
          <span>{transmission}</span>
        </p>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onSelect(car)}
              className="group/btn inline-flex items-center gap-2.5 border border-white/15 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold/10 hover:text-gold"
            >
            <span>{t.inventory.viewDetails}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1 rtl:rotate-180 rtl:group-hover/btn:-translate-x-1"
              aria-hidden="true"
            />
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-whatsapp px-5 py-2.5 text-xs font-semibold text-obsidian transition-all duration-300 hover:-translate-y-0.5 hover:bg-whatsapp-hover hover:shadow-[0_8px_22px_-6px_rgba(37,211,102,0.5)]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.inventory.inquireWhatsapp}</span>
          </a>
        </div>
      </div>
    </article>
  );
}
