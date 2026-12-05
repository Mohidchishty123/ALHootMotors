"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import carsData from "@/data/cars.json";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Hero() {
  const { t, lang } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(t.hero.genericWhatsappMsg);

  const vehicleCount = String(carsData.length).padStart(2, "0");
  const brandCount = String(
    new Set(carsData.map((c) => c.brandKey)).size
  ).padStart(2, "0");

  const headline: string = t.hero.headline;
  const accent: string = t.hero.headlineAccent;
  const accentIndex = headline.indexOf(accent);
  const before = accentIndex >= 0 ? headline.slice(0, accentIndex) : headline;
  const after =
    accentIndex >= 0 ? headline.slice(accentIndex + accent.length) : "";

  const facts = [
    { value: vehicleCount, label: t.hero.stats.vehicles },
    { value: brandCount, label: t.hero.stats.brands },
    { value: "100%", label: t.hero.stats.gcc },
  ];

  return (
    <section className="relative -mt-18 flex min-h-[100svh] flex-col justify-end overflow-hidden bg-obsidian pt-28">
      {/* Bespoke studio showroom hero image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/hero-showroom.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full animate-ken-burns object-cover object-center"
        />
      </div>

      {/* Editorial scrims engineered for depth & readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-obsidian/30" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/40 to-transparent rtl:bg-gradient-to-l" />

      {/* Bottom-anchored editorial hero composition */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-24 sm:px-6 sm:pb-20 lg:px-8">
        <div className="max-w-3xl text-start" key={lang}>
          <p
            className="mb-5 animate-fade-up text-[11px] font-medium uppercase tracking-[0.3em] text-gold"
            style={{ animationDelay: "60ms" }}
          >
            {t.hero.eyebrow}
          </p>

          <h1
            className="font-editorial animate-fade-up text-4xl font-normal leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[4.85rem]"
            style={{ animationDelay: "150ms" }}
          >
            {before}
            {accentIndex >= 0 && <span className="text-gold">{accent}</span>}
            {after}
          </h1>

          <p
            className="mt-6 max-w-xl animate-fade-up text-sm leading-relaxed text-white/75 sm:text-base"
            style={{ animationDelay: "240ms" }}
          >
            {t.hero.subheadline}
          </p>

          <div
            className="mt-10 flex animate-fade-up flex-col gap-3.5 sm:flex-row sm:items-center"
            style={{ animationDelay: "330ms" }}
          >
            <a
              href="#inventory"
              className="group inline-flex items-center justify-center gap-3 bg-gold px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-hover hover:shadow-[0_10px_28px_-8px_rgba(212,175,55,0.55)]"
            >
              <span>{t.hero.ctaInventory}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-whatsapp px-8 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian transition-all duration-300 hover:-translate-y-0.5 hover:bg-whatsapp-hover hover:shadow-[0_10px_28px_-8px_rgba(37,211,102,0.5)]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.hero.ctaWhatsapp}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Architectural bottom metadata strip */}
      <div className="relative z-10 border-t border-white/10 bg-obsidian/75 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-white/10 px-4 sm:px-6 lg:px-8 rtl:divide-x-reverse">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="px-3 py-5 transition-colors duration-300 hover:bg-white/[0.03] sm:px-6"
            >
              <p className="font-editorial text-2xl font-medium text-gold sm:text-3xl">
                {fact.value}
              </p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-silver sm:text-[11px]">
                {fact.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
