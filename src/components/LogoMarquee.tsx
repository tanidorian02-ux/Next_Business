'use client';

import { partners, LOGO_PATH } from '@/data/partners';

export default function LogoMarquee() {
  const half = Math.ceil(partners.length / 2);
  const set1 = partners.slice(0, half);
  const set2 = partners.slice(half);

  const renderLogos = (set: typeof partners) =>
    set
      .filter((p) => p.logo)
      .map((p, i) => (
        <div
          key={`${p.name}-${i}`}
          className="flex-shrink-0 w-20 h-[50px] flex items-center justify-center opacity-40 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${LOGO_PATH}${p.logo}`}
            alt={p.name}
            loading="lazy"
            className="max-w-full max-h-full object-contain"
          />
        </div>
      ));

  return (
    <section className="py-10 overflow-hidden bg-gradient-to-b from-[#f0ede4] to-bg border-t border-b border-black/[0.04]">
      <div className="marquee-track animate-marquee-left mb-5">
        {renderLogos(set1)}
        {renderLogos(set1)}
      </div>
      <div className="marquee-track animate-marquee-right">
        {renderLogos(set2)}
        {renderLogos(set2)}
      </div>
    </section>
  );
}
