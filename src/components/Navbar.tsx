'use client';

import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [currentPath, setCurrentPath] = useState('');

  useEffect(() => {
    setCurrentPath(window.location.pathname);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (label: string) => {
    setOpenDropdown((prev) => (prev === label ? null : label));
  };

  const isActive = (href: string) => {
    if (href === '/#partners') return currentPath === '/';
    return currentPath === href;
  };

  const isDropdownActive = (hrefs: string[]) => {
    return hrefs.some((h) => currentPath === h);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] border-b transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        scrolled
          ? 'bg-white/95 backdrop-blur-[20px] border-black/[0.06] shadow-[0_2px_20px_rgba(0,0,0,0.08)]'
          : 'bg-white/70 backdrop-blur-[20px] border-black/[0.04]'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex items-center justify-between h-16 md:h-[72px]">
        <a href="/" className="group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/DD2-LOGO-NORM.png"
            alt="DD2 Logo"
            className="h-8 md:h-10 transition-transform duration-300 group-hover:scale-105"
          />
        </a>

        <button
          className={`md:hidden flex flex-col gap-[5px] bg-transparent border-none p-1 ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span
            className="w-6 h-0.5 bg-primary rounded-sm transition-all duration-300 origin-center"
            style={menuOpen ? { transform: 'rotate(45deg) translate(5px, 5px)' } : undefined}
          />
          <span
            className={`w-6 h-0.5 bg-primary rounded-sm transition-all duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className="w-6 h-0.5 bg-primary rounded-sm transition-all duration-300 origin-center"
            style={menuOpen ? { transform: 'rotate(-45deg) translate(5px, -5px)' } : undefined}
          />
        </button>

        <ul
          className={`list-none gap-1 md:flex ${
            menuOpen
              ? 'flex fixed top-16 md:top-[72px] left-0 right-0 bottom-0 bg-white/98 backdrop-blur-[20px] flex-col p-6 overflow-y-auto'
              : 'hidden'
          }`}
        >
          <NavDropdown label="Ontdek DD2" items={['DD2 Connect', 'DD2 Venue', 'DD2 Media']} hrefs={['/dd2-connect', '/dd2-venue', '/dd2-media']} onClose={closeMenu} isOpen={openDropdown === 'Ontdek DD2'} onToggle={() => toggleDropdown('Ontdek DD2')} active={isDropdownActive(['/dd2-connect', '/dd2-venue', '/dd2-media'])} />
          <NavLink href="/kalender" label="DD2 Kalender" active={isActive('/kalender')} onClose={closeMenu} />
          <NavLink href="/#partners" label="DD2-Partners" active={isActive('/#partners')} onClose={closeMenu} />
          <NavDropdown label="Gallerij" items={['Locatie Fotogalerij', 'Eventsgalerij']} hrefs={['/fotogalerij', '/eventsgalerij']} onClose={closeMenu} isOpen={openDropdown === 'Gallerij'} onToggle={() => toggleDropdown('Gallerij')} active={isDropdownActive(['/fotogalerij', '/eventsgalerij'])} />
          <NavLink href="/nieuws" label="Nieuws" active={isActive('/nieuws')} onClose={closeMenu} />
          <NavLink href="/info-partner" label="Info DD2 Connect" active={isActive('/info-partner')} onClose={closeMenu} />
          <NavLink href="/contact" label="Contact" active={isActive('/contact')} onClose={closeMenu} />
        </ul>
      </div>
    </nav>
  );
}

function NavLink({ href, label, active, onClose }: { href: string; label: string; active?: boolean; onClose: () => void }) {
  return (
    <li>
      <a
        href={href}
        onClick={onClose}
        className={`block text-[0.85rem] font-medium px-3.5 py-2.5 md:py-2 rounded-lg transition-all duration-300 uppercase tracking-[0.02em] ${
          active
            ? 'text-accent bg-accent/[0.08]'
            : 'text-primary/60 hover:text-accent hover:bg-accent/[0.06]'
        }`}
      >
        {label}
      </a>
    </li>
  );
}

function NavDropdown({ label, items, hrefs, onClose, isOpen, onToggle, active }: { label: string; items: string[]; hrefs: string[]; onClose: () => void; isOpen: boolean; onToggle: () => void; active?: boolean }) {
  return (
    <li className="relative group">
      <button
        type="button"
        onClick={onToggle}
        className={`w-full text-left md:w-auto block text-[0.85rem] font-medium px-3.5 py-2.5 md:py-2 rounded-lg transition-all duration-300 uppercase tracking-[0.02em] cursor-pointer ${
          active
            ? 'text-accent bg-accent/[0.08]'
            : 'text-primary/60 hover:text-accent hover:bg-accent/[0.06]'
        }`}
      >
        {label}
        <svg className={`inline-block ml-1 w-3 h-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="2 4 6 8 10 4" /></svg>
      </button>
      <ul className={`${isOpen ? 'block' : 'hidden md:hidden'} md:group-hover:block md:absolute md:top-full md:left-0 md:bg-white md:rounded-xl md:p-2 md:min-w-[200px] md:shadow-[0_12px_40px_rgba(0,0,0,0.12)] md:border md:border-black/[0.06] list-none pl-4 md:pl-0`}>
        {items.map((item, i) => (
          <li key={item}>
            <a
              href={hrefs[i]}
              onClick={onClose}
              className="block px-3.5 py-2.5 text-primary/60 text-[0.82rem] rounded-lg hover:bg-accent/[0.08] hover:text-accent transition-all duration-300"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
}
