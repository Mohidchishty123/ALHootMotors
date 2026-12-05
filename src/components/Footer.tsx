"use client";

import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT_INFO } from "@/data/contact";
import { useLanguage } from "@/context/LanguageContext";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/ui/Reveal";

export function Footer() {
  const { lang, t } = useLanguage();
  const hoursList = CONTACT_INFO.hours[lang];
  const whatsappHref = buildWhatsAppUrl(t.hero.genericWhatsappMsg);

  return (
    <footer
      id="contact"
      className="border-t border-charcoal-border bg-obsidian pt-16 pb-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex flex-col leading-none">
              <span
                className={`font-editorial font-semibold text-white ${
                  lang === "en"
                    ? "text-2xl uppercase tracking-[0.22em]"
                    : "text-2xl"
                }`}
              >
                {lang === "en" ? "RATWAH" : CONTACT_INFO.company.ar}
              </span>
              <span className="mt-1.5 text-xs text-gold">
                {lang === "en"
                  ? CONTACT_INFO.company.ar
                  : CONTACT_INFO.company.en}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-silver">
              {t.footer.about}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={CONTACT_INFO.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-charcoal-border px-3.5 py-2 text-xs font-medium text-silver transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-white"
              >
                <svg
                  className="h-3.5 w-3.5 text-gold"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span dir="ltr">{CONTACT_INFO.instagram.handle}</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.nav.whatsappBtn}
                className="inline-flex items-center gap-2 rounded-sm border border-whatsapp/40 px-3.5 py-2 text-xs font-medium text-whatsapp transition-all duration-300 hover:-translate-y-0.5 hover:bg-whatsapp hover:text-obsidian hover:shadow-[0_6px_18px_-6px_rgba(37,211,102,0.45)]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-silver">
              <li>
                <a
                  href="#inventory"
                  className="transition-colors hover:text-white"
                >
                  {t.nav.inventory}
                </a>
              </li>
              <li>
                <a href="#why" className="transition-colors hover:text-white">
                  {t.nav.why}
                </a>
              </li>
              <li>
                <a
                  href="#showroom"
                  className="transition-colors hover:text-white"
                >
                  {t.nav.showroom}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {t.showroom.getDirections}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
              {t.footer.contactInfo}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-silver">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <span>{CONTACT_INFO.address[lang]}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1" dir="ltr">
                  <a
                    href={CONTACT_INFO.phones.primarySales.href}
                    className="transition-colors hover:text-white"
                  >
                    {CONTACT_INFO.phones.primarySales.display}
                  </a>
                  <a
                    href={CONTACT_INFO.phones.secondarySales.href}
                    className="transition-colors hover:text-white"
                  >
                    {CONTACT_INFO.phones.secondarySales.display}
                  </a>
                  <a
                    href={CONTACT_INFO.phones.management.href}
                    className="transition-colors hover:text-white"
                  >
                    {CONTACT_INFO.phones.management.display} (
                    {t.showroom.managementTag})
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  {CONTACT_INFO.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="transition-colors hover:text-white"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
              {t.footer.hoursTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-silver">
              {hoursList.map((row) => (
                <li key={row.days}>
                  <p className="font-medium text-white/90">{row.days}</p>
                  <p className="text-xs text-silver">{row.time}</p>
                </li>
              ))}
            </ul>
          </div>
          </div>
        </Reveal>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-charcoal-border pt-6 text-xs text-silver sm:flex-row">
          <p>
            © {new Date().getFullYear()} {CONTACT_INFO.company[lang]}.{" "}
            {t.footer.rights}
          </p>
          <p className="text-gold/80">{t.footer.domainNote}</p>
        </div>
      </div>
    </footer>
  );
}
