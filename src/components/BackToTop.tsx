"use client";

import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useScrollPosition } from "@/components/ui/useScroll";

export function BackToTop() {
  const { t } = useLanguage();
  const { y } = useScrollPosition();
  const visible = y > 600;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={t.backToTop}
      className={`fixed bottom-6 start-6 z-40 flex h-10 w-10 items-center justify-center rounded-sm border border-charcoal-border bg-charcoal/90 text-silver backdrop-blur-md transition-all duration-300 hover:border-gold hover:text-gold ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
