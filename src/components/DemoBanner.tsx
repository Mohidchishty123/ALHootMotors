"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function DemoBanner() {
  const { t } = useLanguage();
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="relative z-50 border-b border-charcoal-border bg-charcoal px-4 py-2 text-[11px] tracking-[0.06em] text-silver sm:text-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-center pe-8 text-center">
        <p className="text-white/80">{t.demoBanner}</p>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label={t.dismissBanner}
        className="absolute end-3 top-1/2 -translate-y-1/2 p-1 text-silver transition-colors hover:text-white"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
