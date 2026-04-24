'use client';

import { useEffect, useState } from 'react';

export default function IntroOverlay() {
  const [hidden, setHidden] = useState(false);
  const [alreadySeen, setAlreadySeen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('dd2-intro-seen')) {
      setAlreadySeen(true);
      setHidden(true);
      return;
    }
    const timer = setTimeout(() => {
      setHidden(true);
      sessionStorage.setItem('dd2-intro-seen', '1');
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
        src="/logos/DD2-LOGO-NORM.png"
        alt="DD2"
        className="w-[120px] animate-intro-logo"
      />
    </div>
  );
}
