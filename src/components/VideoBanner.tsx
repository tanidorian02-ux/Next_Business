'use client';

import { useRef, useState } from 'react';

export default function VideoBanner({ children }: { children: React.ReactNode }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <section
      className="relative w-full h-[50vh] min-h-[300px] overflow-hidden cursor-pointer"
      onClick={togglePlay}
      role="button"
      tabIndex={0}
      aria-label={paused ? 'Speel video af' : 'Pauzeer video'}
      onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); togglePlay(); } }}
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        {children}
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-bg/30 to-bg/80" />
      {paused && (
        <div className="absolute inset-0 flex items-center justify-center z-[1]">
          <svg className="w-16 h-16 text-primary/60" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      )}
    </section>
  );
}
