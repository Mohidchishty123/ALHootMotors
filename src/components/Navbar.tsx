"use client";

import { useState } from "react";
import { Globe, Menu, MessageCircle, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useActiveSection, useScrollPosition } from "@/components/ui/useScroll";

const SECTION_IDS = ["inventory", "why", "showroom", "contact"];

export function Navbar() {
  const { lang, t, toggleLang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { y } = useScrollPosition();
  const active = useActiveSection(SECTION_IDS);
  const scrolled = y > 32;

  const navLinks = [
    { id: "inventory", label: t.nav.inventory },
    { id: "why", label: t.nav.why },
    { id: "showroom", label: t.nav.showroom },
    { id: "contact", label: t.nav.contact },
  ];

  const whatsappHref = buildWhatsAppUrl(t.hero.genericWhatsappMsg);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "glass-bar"
          : "border-b border-white/10 bg-obsidian/40 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Bespoke Wordmark */}
        <a href="#" className="group flex flex-col leading-none">
          <span
            className={`font-editorial font-semibold text-white transition-colors group-hover:text-gold ${
              lang === "en"
                ? "text-xl tracking-[0.22em] uppercase sm:text-2xl"
                : "text-xl tracking-normal sm:text-2xl"
            }`}
          >
            {lang === "en" ? "AL HOOT" : t.brandName}
          </span>
          <span
            className={`mt-1 text-[10px] text-gold/85 ${
              lang === "en" ? "uppercase tracking-[0.34em]" : "tracking-normal"
            }`}
          >
            {lang === "en" ? "MOTORS • SHARJAH" : t.brandTagline}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              data-active={active === link.id}
              className={`nav-link text-xs font-medium transition-colors duration-200 hover:text-white ${
                lang === "en" ? "uppercase tracking-[0.16em]" : "text-sm"
              } ${active === link.id ? "text-white" : "text-silver"}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1.5 rounded-sm border border-charcoal-border bg-transparent px-3 py-2 text-xs font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
          >
            <Globe className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>{t.nav.switchLang}</span>
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-sm bg-whatsapp px-4 py-2 text-xs font-semibold text-obsidian transition-all duration-300 hover:-translate-y-0.5 hover:bg-whatsapp-hover hover:shadow-[0_6px_20px_-6px_rgba(37,211,102,0.55)] sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.whatsappBtn}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-sm border border-charcoal-border p-2 text-white transition-colors hover:border-gold lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-charcoal-border bg-obsidian px-4 py-5 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMobileOpen(false)}
                className={`border-b border-charcoal-border/60 py-3 text-sm font-medium transition-colors hover:text-gold ${
                  active === link.id ? "text-gold" : "text-silver"
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-sm bg-whatsapp px-4 py-3 text-sm font-semibold text-obsidian transition-colors hover:bg-whatsapp-hover"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.whatsappBtn}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
