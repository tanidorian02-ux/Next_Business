'use client';

import { useState, useEffect } from 'react';
import { navItems } from '@/components/home/homeData';

export default function Navbar({ activePath }: { activePath?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[rgba(201,168,76,0.2)] bg-[rgba(8,8,8,0.95)]">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4">
        <a href="/">
          <img
            src="/logos/SVG/dd2-logo.svg"
            alt="DD2"
            className="h-10 w-auto"
          />
        </a>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-label="Open navigatie"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={`h-px w-5 bg-white transition-transform duration-300 ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`h-px w-5 bg-white transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`h-px w-5 bg-white transition-transform duration-300 ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>

        <nav className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`dd2-nav-link text-xs uppercase tracking-[0.18em] transition-colors duration-300 ${
                    activePath === item.href
                      ? 'text-[#C9A84C]'
                      : 'text-[#a3a3a3] hover:text-[#C9A84C]'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className={`${menuOpen ? 'block' : 'hidden'} border-t border-[rgba(201,168,76,0.2)] bg-[rgba(8,8,8,0.98)] lg:hidden`}>
        <nav className="mx-auto max-w-[1400px] px-6 py-6">
          <ul className="flex flex-col gap-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`block border px-4 py-3 text-xs uppercase tracking-[0.18em] transition-colors duration-300 ${
                    activePath === item.href
                      ? 'border-[#C9A84C] text-[#C9A84C]'
                      : 'border-[#262626] text-white hover:border-[#C9A84C] hover:text-[#C9A84C]'
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
