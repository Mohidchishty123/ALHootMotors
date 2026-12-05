"use client";

import { MessageCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  const { t } = useLanguage();
  const href = buildWhatsAppUrl(t.hero.genericWhatsappMsg);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.nav.whatsappBtn}
      className="group fixed bottom-6 end-6 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full bg-whatsapp text-obsidian shadow-lg transition-colors duration-200 hover:bg-whatsapp-hover"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="glass-tag pointer-events-none absolute end-full top-1/2 me-3 -translate-y-1/2 whitespace-nowrap rounded-xs px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        {t.nav.whatsappBtn}
      </span>
    </a>
  );
}
