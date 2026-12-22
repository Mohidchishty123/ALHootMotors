"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyAlHoot() {
  const { t } = useLanguage();

  return (
    <section
      id="why"
      className="border-t border-white/10 bg-[#0D0D0F] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Column + Concierge Lounge Photo */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={t.why.eyebrow}
              title={t.why.title}
              subtitle={t.why.subtitle}
            />

            <Reveal delay={100}>
              <div className="overflow-hidden bg-charcoal">
                <img
                  src="/images/detail-showroom-lounge.jpg"
                  alt={t.brandName}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </div>

          {/* Right Numbered Editorial Pillars */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {t.why.items.map((item, i) => (
                <Reveal key={item.title} delay={i * 70}>
                  <div className="group -mx-3 grid grid-cols-1 gap-3 px-3 py-8 transition-all duration-300 hover:bg-white/[0.03] sm:grid-cols-12 sm:gap-6">
                    <div className="sm:col-span-2">
                      <span className="font-editorial text-2xl text-gold/80 transition-colors duration-300 group-hover:text-gold">
                        0{i + 1}
                      </span>
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="font-editorial text-2xl font-normal text-white transition-colors duration-300 group-hover:text-gold sm:text-3xl">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-silver">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
