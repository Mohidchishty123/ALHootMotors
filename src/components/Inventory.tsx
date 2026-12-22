"use client";

import { useMemo, useState } from "react";
import { ChevronDown, RotateCcw, Search, X } from "lucide-react";
import carsData from "@/data/cars.json";
import { useLanguage } from "@/context/LanguageContext";
import { Car } from "@/lib/whatsapp";
import { CarCard } from "@/components/CarCard";
import { CarModal } from "@/components/CarModal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type BrandFilter =
  | "all"
  | "ferrari"
  | "porsche"
  | "range-rover"
  | "mercedes-benz"
  | "lamborghini"
  | "land-rover";

type ConditionFilter = "all" | "new" | "pre-owned";
type SortOption = "featured" | "price-asc" | "price-desc";

const BRAND_OPTIONS: {
  key: Exclude<BrandFilter, "all">;
  en: string;
  ar: string;
}[] = [
  { key: "ferrari", en: "Ferrari", ar: "فيراري" },
  { key: "porsche", en: "Porsche", ar: "بورش" },
  { key: "range-rover", en: "Range Rover", ar: "رينج روفر" },
  { key: "mercedes-benz", en: "Mercedes-Benz", ar: "مرسيدس-بنز" },
  { key: "lamborghini", en: "Lamborghini", ar: "لامبورغيني" },
  { key: "land-rover", en: "Land Rover", ar: "لاند روفر" },
];

const selectClass =
  "w-full appearance-none border-b border-white/15 bg-transparent py-2.5 pe-8 ps-1 text-xs text-white transition-colors hover:border-white/40 focus:border-gold focus:outline-none sm:text-sm";

export function Inventory() {
  const { lang, t } = useLanguage();
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState<BrandFilter>("all");
  const [condition, setCondition] = useState<ConditionFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  const cars = carsData as Car[];

  const filteredCars = useMemo(() => {
    const query = search.trim().toLowerCase();
    const matches = cars.filter((car) => {
      if (brand !== "all" && car.brandKey !== brand) return false;
      if (condition !== "all" && car.condition !== condition) return false;
      if (query.length > 0) {
        const haystack = [
          car.make.en,
          car.make.ar,
          car.model.en,
          car.model.ar,
          String(car.year),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
    return [...matches].sort((a, b) => {
      if (sortBy === "price-asc") return a.priceAed - b.priceAed;
      if (sortBy === "price-desc") return b.priceAed - a.priceAed;
      return a.featured - b.featured;
    });
  }, [cars, search, brand, condition, sortBy]);

  const hasActiveFilters =
    search.trim() !== "" ||
    brand !== "all" ||
    condition !== "all" ||
    sortBy !== "featured";

  const resetFilters = () => {
    setSearch("");
    setBrand("all");
    setCondition("all");
    setSortBy("featured");
  };

  const gridKey = `${brand}|${condition}|${sortBy}|${search.trim()}`;

  const tabClass = (active: boolean) =>
    `shrink-0 border-b pb-3 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
      active
        ? "border-gold text-white"
        : "border-transparent text-silver hover:text-white"
    }`;

  return (
    <section id="inventory" className="bg-obsidian py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={t.inventory.eyebrow}
            title={t.inventory.title}
            subtitle={t.inventory.subtitle}
          />
          <p className="mb-12 text-xs uppercase tracking-[0.2em] text-silver">
            {t.inventory.showingCount.replace(
              "{count}",
              String(filteredCars.length)
            )}
          </p>
        </div>

        {/* Unboxed Editorial Filter Bar */}
        <Reveal delay={60}>
          <div className="mb-14 space-y-6">
            {/* Brand Tabs */}
            <div className="no-scrollbar flex gap-7 overflow-x-auto border-b border-white/10">
              <button
                type="button"
                onClick={() => setBrand("all")}
                className={tabClass(brand === "all")}
              >
                {t.inventory.allBrands}
              </button>
              {BRAND_OPTIONS.map((b) => (
                <button
                  key={b.key}
                  type="button"
                  onClick={() => setBrand(b.key)}
                  className={tabClass(brand === b.key)}
                >
                  {b[lang]}
                </button>
              ))}
            </div>

            {/* Minimalist Underline Controls */}
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
              <div className="relative md:col-span-6">
                <Search
                  className="pointer-events-none absolute start-0 top-1/2 h-4 w-4 -translate-y-1/2 text-silver"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.inventory.searchPlaceholder}
                  aria-label={t.inventory.searchPlaceholder}
                  className="w-full border-b border-white/15 bg-transparent py-2.5 pe-8 ps-7 text-xs text-white transition-colors placeholder:text-silver/60 hover:border-white/40 focus:border-gold focus:outline-none sm:text-sm"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label={t.inventory.clearSearch}
                    className="absolute end-0 top-1/2 -translate-y-1/2 p-1 text-silver transition-colors hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="relative md:col-span-3">
                <select
                  value={condition}
                  onChange={(e) =>
                    setCondition(e.target.value as ConditionFilter)
                  }
                  aria-label={t.inventory.conditionLabel}
                  className={selectClass}
                >
                  <option value="all">{t.inventory.allConditions}</option>
                  <option value="new">{t.inventory.conditionNew}</option>
                  <option value="pre-owned">
                    {t.inventory.conditionPreOwned}
                  </option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute end-1 top-1/2 h-4 w-4 -translate-y-1/2 text-silver"
                  aria-hidden="true"
                />
              </div>

              <div className="relative md:col-span-3">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label={t.inventory.sortLabel}
                  className={selectClass}
                >
                  <option value="featured">{t.inventory.sortFeatured}</option>
                  <option value="price-asc">{t.inventory.sortPriceAsc}</option>
                  <option value="price-desc">{t.inventory.sortPriceDesc}</option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute end-1 top-1/2 h-4 w-4 -translate-y-1/2 text-silver"
                  aria-hidden="true"
                />
              </div>
            </div>

            {hasActiveFilters && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-gold transition-colors hover:text-gold-hover"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.inventory.resetFilters}</span>
                </button>
              </div>
            )}
          </div>
        </Reveal>

        {/* Flagship 2-Column Editorial Gallery */}
        {filteredCars.length > 0 ? (
          <div
            key={gridKey}
            className="grid grid-cols-1 gap-x-10 gap-y-14 lg:grid-cols-2"
          >
            {filteredCars.map((car, i) => (
              <Reveal key={car.id} delay={(i % 2) * 90} className="h-full">
                <CarCard car={car} onSelect={setSelectedCar} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="border-y border-white/10 py-20 text-center">
            <h3 className="font-editorial text-3xl font-normal text-white">
              {t.inventory.noResultsTitle}
            </h3>
            <p className="mx-auto mt-3 max-w-md text-sm text-silver">
              {t.inventory.noResultsDesc}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-8 inline-flex items-center gap-2 border border-gold px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:bg-gold hover:text-obsidian"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.inventory.resetFilters}</span>
            </button>
          </div>
        )}
      </div>

      <CarModal car={selectedCar} onClose={() => setSelectedCar(null)} />
    </section>
  );
}
