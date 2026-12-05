"use client";

import { useEffect, useState } from "react";
import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { CONTACT_INFO } from "@/data/contact";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

function todayRowIndex(day: number) {
  if (day === 6) return 1;
  if (day === 5) return 2;
  return 0;
}

function InfoRow({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="-mx-2 flex items-start gap-4 border-b border-white/10 px-2 py-6 transition-colors duration-300 first:pt-2 last:border-b-0 hover:bg-white/[0.02]">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
      <div className="w-full">
        <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-white">
          {title}
        </h3>
        <div className="mt-2 text-sm text-silver">{children}</div>
      </div>
    </div>
  );
}

export function Showroom() {
  const { lang, t } = useLanguage();
  const hoursList = CONTACT_INFO.hours[lang];
  const [todayIdx, setTodayIdx] = useState<number | null>(null);

  useEffect(() => {
    setTodayIdx(todayRowIndex(new Date().getDay()));
  }, []);

  return (
    <section
      id="showroom"
      className="border-t border-white/10 bg-obsidian py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.showroom.eyebrow}
          title={t.showroom.title}
          subtitle={t.showroom.subtitle}
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-8">
              <div>
                <InfoRow icon={MapPin} title={t.showroom.addressLabel}>
                  <p className="leading-relaxed">{CONTACT_INFO.address[lang]}</p>
                </InfoRow>

                <InfoRow icon={Clock} title={t.showroom.hoursLabel}>
                  <ul className="space-y-2.5">
                    {hoursList.map((row, i) => {
                      const isToday = todayIdx === i;
                      return (
                        <li
                          key={row.days}
                          className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-center"
                        >
                          <span
                            className={`flex items-center gap-2 font-medium ${
                              isToday ? "text-gold" : "text-white/90"
                            }`}
                          >
                            {row.days}
                            {isToday && (
                              <span className="border border-gold/50 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-gold">
                                {t.showroom.today}
                              </span>
                            )}
                          </span>
                          <span className="text-xs sm:text-sm">{row.time}</span>
                        </li>
                      );
                    })}
                  </ul>
                </InfoRow>

                <InfoRow icon={Phone} title={t.showroom.phoneLabel}>
                  <div className="flex flex-col gap-1.5">
                    <a
                      href={CONTACT_INFO.phones.primarySales.href}
                      dir="ltr"
                      className="inline-flex w-fit items-center gap-2 transition-colors hover:text-gold"
                    >
                      <span className="font-medium text-white">
                        {CONTACT_INFO.phones.primarySales.display}
                      </span>
                      <span className="text-xs text-gold">
                        ({t.showroom.primarySalesTag})
                      </span>
                    </a>
                    <a
                      href={CONTACT_INFO.phones.secondarySales.href}
                      dir="ltr"
                      className="inline-flex w-fit items-center gap-2 transition-colors hover:text-gold"
                    >
                      <span>{CONTACT_INFO.phones.secondarySales.display}</span>
                      <span className="text-xs text-silver/70">
                        ({t.showroom.secondarySalesTag})
                      </span>
                    </a>
                  </div>
                </InfoRow>

                <InfoRow icon={Mail} title={t.showroom.emailLabel}>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    {CONTACT_INFO.emails.map((email) => (
                      <a
                        key={email}
                        href={`mailto:${email}`}
                        className="transition-colors hover:text-gold"
                      >
                        {email}
                      </a>
                    ))}
                  </div>
                </InfoRow>
              </div>

              <a
                href={CONTACT_INFO.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-gold px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-hover hover:shadow-[0_10px_28px_-8px_rgba(212,175,55,0.5)]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>{t.showroom.getDirections}</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7">
            <div className="relative h-full min-h-[400px] overflow-hidden border border-white/10 bg-charcoal lg:min-h-[540px]">
              <iframe
                title={t.showroom.mapTitle}
                src={CONTACT_INFO.maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0 contrast-95 hue-rotate-180 invert-[90%]"
                allowFullScreen
              />
              <div className="glass-tag pointer-events-none absolute bottom-4 start-4 px-4 py-2 text-xs font-medium tracking-wide text-white">
                {CONTACT_INFO.company[lang]} — {CONTACT_INFO.address[lang]}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
