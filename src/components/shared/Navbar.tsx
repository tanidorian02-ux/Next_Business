'use client';

import { useState, useEffect } from 'react';
import { navItems } from '@/components/home/homeData';

export default function Navbar({ activePath }: { activePath?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const isItemActive = (item: (typeof navItems)[number]) => (
    activePath === item.href || item.children?.some((child) => activePath === child.href)
  );

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[rgba(201,168,76,0.2)] bg-[rgba(8,8,8,0.97)]">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5">
        <a href="/">
          <img
            src="/logos/NEXUS-LOGO-NORM.svg"
            alt="NEXUS"
            className="h-12 w-auto"
          />
        </a>

        {/* Mobile burger */}
        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-label="Open navigatie"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={`h-px w-6 bg-white transition-transform duration-300 ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
          <span className={`h-px w-6 bg-white transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`h-px w-6 bg-white transition-transform duration-300 ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
        </button>

        {/* Desktop nav */}
        <div className="hidden lg:flex lg:items-center lg:gap-8">
          <nav>
            <ul className="flex items-center gap-7">
              {navItems.map((item) => (
                <li key={item.href} className="group relative">
                  <a
                    href={item.href}
                    className={`dd2-nav-link inline-flex items-center gap-1.5 text-[13px] uppercase tracking-[0.1em] transition-colors duration-300 ${
                      isItemActive(item)
                        ? 'text-[#C9A84C]'
                        : 'text-[#c8c8c8] hover:text-[#C9A84C]'
                    }`}
                  >
                    {item.label}
                    {item.children && (
                      <svg
                        className="h-3 w-3 transition-transform duration-300 group-hover:rotate-180"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </a>
                  {item.children && (
                    <div className="invisible absolute left-0 top-full min-w-[210px] pt-4 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                      <ul className="border border-[rgba(201,168,76,0.18)] bg-[rgba(8,8,8,0.99)] p-2 shadow-[0_18px_50px_rgba(0,0,0,0.4)]">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <a
                              href={child.href}
                              className={`block px-4 py-3 text-[12px] uppercase tracking-[0.1em] transition-colors duration-300 ${
                                activePath === child.href
                                  ? 'text-[#C9A84C]'
                                  : 'text-[#c8c8c8] hover:text-[#C9A84C]'
                              }`}
                            >
                              {child.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA */}
          <a
            href="/info-partner"
            className="inline-flex items-center border border-[#C9A84C] bg-[#C9A84C] px-5 py-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-black transition-all duration-300 hover:bg-transparent hover:text-[#C9A84C]"
          >
            Partner Worden
          </a>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`${menuOpen ? 'block' : 'hidden'} border-t border-[rgba(201,168,76,0.2)] bg-[rgba(8,8,8,0.99)] lg:hidden`}>
        <nav className="mx-auto max-w-[1400px] px-6 py-6">
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`block border px-4 py-3.5 text-[13px] uppercase tracking-[0.1em] transition-colors duration-300 ${
                    isItemActive(item)
                      ? 'border-[#C9A84C] text-[#C9A84C]'
                      : 'border-[#2a2a2a] text-white hover:border-[#C9A84C] hover:text-[#C9A84C]'
                  }`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
                {item.children && (
                  <ul className="mt-1 flex flex-col gap-1 border-l border-[rgba(201,168,76,0.25)] pl-4">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <a
                          href={child.href}
                          className={`block px-4 py-2.5 text-[12px] uppercase tracking-[0.1em] transition-colors duration-300 ${
                            activePath === child.href
                              ? 'text-[#C9A84C]'
                              : 'text-[#a3a3a3] hover:text-[#C9A84C]'
                          }`}
                          onClick={() => setMenuOpen(false)}
                        >
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="pt-2">
              <a
                href="/info-partner"
                className="block border border-[#C9A84C] bg-[#C9A84C] px-4 py-3.5 text-center text-[13px] font-semibold uppercase tracking-[0.1em] text-black transition-all duration-300"
                onClick={() => setMenuOpen(false)}
              >
                Partner Worden
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
