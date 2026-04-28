import type { ReactNode } from 'react';
import { ArrowIcon } from '@/components/shared/icons';

type CtaSectionProps = {
  heading: ReactNode;
  subtitle?: string;
  ctaLabel: string;
  ctaHref: string;
};

export default function CtaSection({ heading, subtitle, ctaLabel, ctaHref }: CtaSectionProps) {
  return (
    <section className="bg-[#C9A84C]">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:py-20">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-[28px] uppercase leading-[1.02] tracking-[-0.04em] text-[#080808] md:text-[40px]">
              {heading}
            </h2>
            {subtitle && (
              <p className="mt-3 max-w-lg text-[14px] leading-[1.6] text-[#3a3a3a]">{subtitle}</p>
            )}
          </div>
          <a
            href={ctaHref}
            className="inline-flex shrink-0 items-center gap-2 border-2 border-[#080808] bg-[#080808] px-8 py-4 text-xs uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-transparent hover:text-[#080808]"
          >
            {ctaLabel}
            <ArrowIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
