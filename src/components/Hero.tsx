'use client';

import { useCallback, useEffect, useRef } from 'react';
import ParticleCanvas, { ParticleCanvasHandle } from './ParticleCanvas';
import { useMagnetic } from '@/hooks/useMagnetic';

export default function Hero() {
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const particlesRef = useRef<ParticleCanvasHandle>(null);
  const heroRef = useRef<HTMLElement>(null);
  const { ref: magneticRef, handleMouseMove: magneticMove, handleMouseLeave: magneticLeave } = useMagnetic<HTMLAnchorElement>();

  useEffect(() => {
    const el = subtitleRef.current;
    if (!el) return;
    const text = 'Opportuniteiten Ontdekken en Verzilveren';
    let i = 0;
    let timeout: ReturnType<typeof setTimeout>;

    function type() {
      if (i <= text.length) {
        el!.innerHTML =
          text.substring(0, i) +
          '<span style="display:inline-block;width:2px;height:1.1em;background:#c8981f;margin-left:2px;vertical-align:text-bottom;animation:blink 0.8s step-end infinite"></span>';
        i++;
        timeout = setTimeout(type, 50 + Math.random() * 40);
      }
    }

    const startTimeout = setTimeout(type, 1300);
    return () => {
      clearTimeout(startTimeout);
      clearTimeout(timeout);
    };
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (rect && particlesRef.current) {
      particlesRef.current.setMouse(e.clientX - rect.left, e.clientY - rect.top);
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    particlesRef.current?.resetMouse();
  }, []);

  return (
    <header
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center text-center overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source src="/videos/website-banner.mp4" type="video/mp4" />
      </video>

      {/* Overlay to keep text readable */}
      <div className="absolute inset-0 z-[0] bg-[#f8f7f3]/50" />

      <ParticleCanvas ref={particlesRef} />

      {/* Content */}
      <div className="relative z-[2] max-w-[700px] px-6">
        <span className="inline-block bg-accent/[0.10] text-accent px-[18px] py-1.5 rounded-full text-[0.8rem] font-semibold tracking-[0.1em] uppercase mb-6 border border-accent/20 opacity-0 animate-fade-in-up [animation-delay:0.3s]">
          Business Network
        </span>

        <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-black text-primary leading-[1.1] mb-4 tracking-tight flex flex-wrap justify-center gap-x-[0.3em]">
          {['NEXUS', 'Business', 'Partners'].map((word, i) => (
            <span
              key={word}
              className="inline-block opacity-0 translate-y-10 blur-[8px] animate-word-reveal"
              style={{ animationDelay: `${0.5 + i * 0.2}s` }}
            >
              {word}
            </span>
          ))}
        </h1>

        <p
          ref={subtitleRef}
          className="text-[clamp(1rem,2.5vw,1.4rem)] text-accent font-semibold mb-3 tracking-[0.02em] min-h-[1.6em]"
        />

        <p className="text-[1.1rem] text-text-light mb-9 opacity-0 animate-fade-in-up [animation-delay:1.6s]">
          Ontdek de TOPbedrijven waar u direct mee kan connecteren.
        </p>

        <a
          ref={magneticRef}
          href="#partners"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-[0.9rem] font-semibold bg-accent text-white hover:bg-accent-hover hover:shadow-[0_8px_30px_rgba(200,152,31,0.3)] transition-all duration-300 tracking-[0.02em]"
          onMouseMove={magneticMove}
          onMouseLeave={magneticLeave}
        >
          Ontdek Partners
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[2] flex flex-col items-center gap-2">
        <span className="text-primary/30 text-[0.75rem] uppercase tracking-[0.15em]">
          Scroll
        </span>
        <div className="w-px h-[50px] bg-gradient-to-b from-accent to-transparent animate-scroll-down" />
      </div>
    </header>
  );
}
