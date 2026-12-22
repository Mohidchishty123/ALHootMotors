"use client";

import { useEffect, useState } from "react";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Cog,
  Gauge,
  MessageCircle,
  Palette,
  Settings2,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  buildWhatsAppUrl,
  Car,
  carInquiryMessage,
  formatAedPrice,
} from "@/lib/whatsapp";

interface CarModalProps {
  car: Car | null;
  onClose: () => void;
}

export function CarModal({ car, onClose }: CarModalProps) {
  const { lang, dir, t } = useLanguage();
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [car?.id]);

  useEffect(() => {
    if (!car) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        setActiveImage((prev) => (prev + 1) % car.images.length);
      } else if (e.key === "ArrowLeft") {
        setActiveImage(
          (prev) => (prev - 1 + car.images.length) % car.images.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [car, onClose]);

  if (!car) return null;

  const make = car.make[lang];
  const model = car.model[lang];
  const formattedPrice = formatAedPrice(car.priceAed);
  const whatsappUrl = buildWhatsAppUrl(carInquiryMessage(car, lang));

  const specs = [
    { icon: Calendar, label: t.modal.year, value: String(car.year) },
    {
      icon: Sparkles,
      label: t.modal.condition,
      value:
        car.condition === "new"
          ? t.inventory.badgeNew
          : t.inventory.badgePreOwned,
    },
    {
      icon: Gauge,
      label: t.modal.mileage,
      value: `${car.mileageKm.toLocaleString("en-US")} ${t.inventory.kmUnit}`,
    },
    { icon: Cog, label: t.modal.engine, value: car.engine[lang] },
    {
      icon: Zap,
      label: t.modal.horsepower,
      value: `${car.horsepower} ${t.inventory.hpUnit}`,
    },
    {
      icon: Settings2,
      label: t.modal.transmission,
      value: car.transmission[lang],
    },
    {
      icon: Palette,
      label: t.modal.exterior,
      value: car.exteriorColor[lang],
    },
    {
      icon: Palette,
      label: t.modal.interior,
      value: car.interiorColor[lang],
    },
    {
      icon: ShieldCheck,
      label: t.modal.specsRegion,
      value: t.modal.gccSpecsValue,
    },
  ];

  const handlePrev = () => {
    setActiveImage(
      (prev) => (prev - 1 + car.images.length) % car.images.length
    );
  };

  const handleNext = () => {
    setActiveImage((prev) => (prev + 1) % car.images.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex animate-fade-in items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${car.year} ${make} ${model}`}
      onClick={onClose}
    >
      <div
        className="glass-modal relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-sm shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-charcoal-border bg-obsidian/95 px-5 py-4 backdrop-blur-md sm:px-7">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
              {car.year} • {make}
            </p>
            <h2 className="font-editorial mt-0.5 text-2xl font-medium text-white sm:text-3xl">
              {model}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal.close}
            className="rounded-sm border border-charcoal-border p-2 text-silver transition-colors hover:border-gold hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 sm:p-7">
          {/* Gallery */}
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-charcoal-border bg-obsidian">
            <img
              key={activeImage}
              src={car.images[activeImage]}
              alt={`${car.year} ${make} ${model} - ${activeImage + 1}`}
              className="h-full w-full animate-fade-in object-cover"
            />
            <span className="glass-tag absolute bottom-3 end-3 rounded-xs px-2.5 py-1 text-[11px] font-medium text-white">
              {activeImage + 1} / {car.images.length}
            </span>

            {car.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={t.modal.prevImage}
                  className="glass-tag absolute start-3 top-1/2 -translate-y-1/2 rounded-sm p-2 text-white transition-colors hover:border-gold hover:text-gold"
                >
                  {dir === "rtl" ? (
                    <ChevronRight className="h-5 w-5" />
                  ) : (
                    <ChevronLeft className="h-5 w-5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={t.modal.nextImage}
                  className="glass-tag absolute end-3 top-1/2 -translate-y-1/2 rounded-sm p-2 text-white transition-colors hover:border-gold hover:text-gold"
                >
                  {dir === "rtl" ? (
                    <ChevronLeft className="h-5 w-5" />
                  ) : (
                    <ChevronRight className="h-5 w-5" />
                  )}
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {car.images.length > 1 && (
            <div className="mt-3 grid grid-cols-3 gap-3">
              {car.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-[16/9] overflow-hidden border transition-opacity ${
                    activeImage === idx
                      ? "border-gold opacity-100"
                      : "border-charcoal-border opacity-55 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${model} thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Price & WhatsApp CTA */}
          <div className="mt-6 flex flex-col justify-between gap-4 border border-charcoal-border bg-obsidian p-5 sm:flex-row sm:items-center">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-silver">
                {t.modal.directLine}
              </p>
              <p className="mt-1 text-2xl font-semibold text-gold sm:text-3xl">
                {lang === "en"
                  ? `${t.inventory.currency} ${formattedPrice}`
                  : `${formattedPrice} ${t.inventory.currency}`}
              </p>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-whatsapp px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-obsidian transition-colors hover:bg-whatsapp-hover"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.inventory.inquireWhatsapp}</span>
            </a>
          </div>

          {/* Overview */}
          <div className="mt-7">
            <h3 className="mb-2 text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
              {t.modal.overview}
            </h3>
            <p className="text-sm leading-relaxed text-silver">
              {car.description[lang]}
            </p>
          </div>

          {/* Technical Specifications */}
          <div className="mt-7">
            <h3 className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
              {t.modal.specifications}
            </h3>
            <div className="grid grid-cols-1 gap-px border border-charcoal-border bg-charcoal-border sm:grid-cols-2 lg:grid-cols-3">
              {specs.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={spec.label}
                    className="flex items-start gap-3 bg-obsidian p-4"
                  >
                    <Icon
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold/80"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.1em] text-silver">
                        {spec.label}
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-white">
                        {spec.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
