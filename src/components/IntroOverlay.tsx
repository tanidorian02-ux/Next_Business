'use client';

import { useEffect, useState } from 'react';

export default function IntroOverlay() {
  const [hidden, setHidden] = useState(false);
  const [alreadySeen, setAlreadySeen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('nexus-intro-seen')) {
      setAlreadySeen(true);
      setHidden(true);
      return;
    }
    const timer = setTimeout(() => {
      setHidden(true);
      sessionStorage.setItem('nexus-intro-seen', '1');
    }, 1400);
    return () => clearTimeout(timer);
  }, []);

  if (alreadySeen) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-[#f8f7f3] flex items-center justify-center transition-[opacity,visibility] duration-[600ms] ease ${
        hidden ? 'opacity-0 invisible pointer-events-none' : ''
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logos/NEXUS-LOGO-NORM.svg"
        alt="NEXUS"
        className="w-[180px] animate-intro-logo"
      />
    </div>
  );
}
