'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useMagnetic } from '@/hooks/useMagnetic';

export default function CtaSection() {
  const contentRef = useScrollReveal<HTMLDivElement>();
  const imageRef = useScrollReveal<HTMLDivElement>();
  const { ref: magneticRef, handleMouseMove: magneticMove, handleMouseLeave: magneticLeave } = useMagnetic<HTMLAnchorElement>();

  return (
    <section className="bg-gradient-to-b from-bg to-[#f0ede4] py-16 md:py-[100px] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center gap-10 lg:gap-[60px]">
        <div ref={contentRef} className="reveal-element flex-1 text-center lg:text-left">
          <span className="inline-block bg-accent/[0.10] text-accent px-4 py-[5px] rounded-full text-[0.78rem] font-semibold tracking-[0.1em] uppercase mb-4 border border-accent/20">
            Word Partner
          </span>
          <h2 className="text-[clamp(1.8rem,3.5vw,2.6rem)] font-extrabold text-primary mb-4 tracking-tight leading-[1.2]">
            <span className="bg-[length:200%_100%] bg-clip-text [-webkit-text-fill-color:transparent] animate-shimmer" style={{ backgroundImage: 'linear-gradient(90deg, #1a1a2a 0%, #1a1a2a 40%, #c8981f 50%, #1a1a2a 60%, #1a1a2a 100%)' }}>
              Sluit je ook aan bij het DD2 netwerk
            </span>
          </h2>
          <p className="text-[1.05rem] text-text-light mb-8 leading-[1.7]">
            Geniet van de vele zakelijke opportuniteiten en connecteer vandaag nog met meer dan 140 DD2 businesspartners.
          </p>
          <a
            ref={magneticRef}
            href="/info-partner"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-[0.9rem] font-semibold bg-accent text-white hover:bg-accent-hover hover:shadow-[0_8px_30px_rgba(200,152,31,0.3)] transition-all duration-300 tracking-[0.02em]"
            onMouseMove={magneticMove}
            onMouseLeave={magneticLeave}
          >
            Info Partner Worden
          </a>
        </div>

        <div ref={imageRef} className="reveal-element flex-shrink-0 w-full max-w-[300px] lg:max-w-none lg:w-[360px] relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-[radial-gradient(circle,rgba(200,152,31,0.12)_0%,transparent_70%)] rounded-full animate-cta-glow-pulse z-0" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/DINO-NETWERK-DD2.png"
            alt="DD2 Netwerk"
            className="relative z-[1] w-full drop-shadow-[0_20px_60px_rgba(200,152,31,0.15)] animate-float"
          />
        </div>
      </div>
    </section>
  );
}
