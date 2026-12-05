import { Reveal } from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
        {eyebrow}
      </p>
      <h2 className="font-editorial text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm leading-relaxed text-silver sm:text-base">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
