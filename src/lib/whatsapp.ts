import { CONTACT_INFO } from "@/data/contact";
import { Lang } from "@/i18n/translations";

export interface Car {
  id: string;
  year: number;
  make: {
    en: string;
    ar: string;
  };
  brandKey:
    | "ferrari"
    | "porsche"
    | "range-rover"
    | "mercedes-benz"
    | "lamborghini"
    | "land-rover";
  model: {
    en: string;
    ar: string;
  };
  condition: "new" | "pre-owned";
  gccSpecs: boolean;
  mileageKm: number;
  engine: {
    en: string;
    ar: string;
  };
  transmission: {
    en: string;
    ar: string;
  };
  horsepower: number;
  exteriorColor: {
    en: string;
    ar: string;
  };
  interiorColor: {
    en: string;
    ar: string;
  };
  priceSar: number;
  featured: number;
  images: string[];
  description: {
    en: string;
    ar: string;
  };
}

export function formatSarPrice(priceSar: number): string {
  return priceSar.toLocaleString("en-US");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function carInquiryMessage(car: Car, lang: Lang): string {
  const formattedPrice = formatSarPrice(car.priceSar);
  if (lang === "ar") {
    return `السلام عليكم رتوة موتورز، أنا مهتم بسيارة ${car.model.ar} موديل ${car.year} المعروضة بسعر ${formattedPrice} ريال على موقعكم.`;
  }
  return `Hello Ratwah Motors, I am interested in the ${car.year} ${car.make.en} ${car.model.en} listed at SAR ${formattedPrice} on your website.`;
}
