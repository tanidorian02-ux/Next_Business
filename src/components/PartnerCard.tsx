'use client';

import { useEffect, useRef, useState } from 'react';
import { Partner } from '@/types';
import { LOGO_PATH, getAvatarColor, getInitials } from '@/data/partners';
import { useTilt } from '@/hooks/useTilt';

export default function PartnerCard({ partner }: { partner: Partner }) {
  const { ref: tiltRef, handleMouseMove, handleMouseLeave } = useTilt<HTMLDivElement>();
  const cardRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  const color = getAvatarColor(partner.name);
  const initials = getInitials(partner.name);
  const logoSrc = partner.logo ? `${LOGO_PATH}${partner.logo}` : '';

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const card = entry.target as HTMLElement;
            const parent = card.parentElement;
            if (parent) {
              const index = Array.from(parent.children).indexOf(card);
              setTimeout(() => {
                card.classList.add('revealed');
              }, Math.min(index * 30, 300));
            }
            observer.unobserve(card);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={(node) => {
        (cardRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
        (tiltRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`partner-card partner-card-reveal bg-white border border-black/[0.06] rounded-card p-7 relative overflow-hidden [transform-style:preserve-3d] will-change-transform transition-[box-shadow,border-color] duration-300 hover:border-accent/30 hover:shadow-[0_8px_32px_rgba(200,152,31,0.10),0_0_0_1px_rgba(200,152,31,0.12)] before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-0.5 before:bg-gradient-to-r before:from-transparent before:via-accent before:to-transparent before:scale-x-0 before:transition-transform before:duration-[400ms] hover:before:scale-x-100`}
    >
      <div className="flex flex-col items-center gap-3.5 mb-4 text-center">
        {logoSrc && !imgError ? (
          <div className="w-24 h-24 rounded-card flex items-center justify-center bg-[#f5f4f0] p-3 overflow-hidden flex-shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt={partner.name}
              loading="lazy"
              className="w-full h-full object-contain rounded-lg"
              onError={() => setImgError(true)}
            />
          </div>
        ) : (
          <div
            className="w-24 h-24 rounded-card flex items-center justify-center text-[1.6rem] font-extrabold text-white flex-shrink-0 tracking-tight"
            style={{ background: color }}
          >
            {initials}
          </div>
        )}
        <div className="text-[0.95rem] font-bold text-primary leading-snug">
          {partner.name}
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 justify-center">
        {partner.categories.map((cat, i) => (
          <span
            key={cat}
            className={`inline-block px-2.5 py-[3px] rounded-full text-[0.72rem] font-medium border ${
              partner.profile && i === 0
                ? 'bg-accent/[0.08] text-accent border-accent/15'
                : 'bg-[#f5f4f0] text-text-light border-black/[0.04]'
            }`}
          >
            {cat}
          </span>
        ))}
      </div>
    </div>
  );
}
