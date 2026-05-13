'use client';

import { useState, useMemo } from 'react';
import { partners, CATEGORIES } from '@/data/partners';
import PartnerCard from './PartnerCard';
import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function PartnersSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const headerRef = useScrollReveal<HTMLDivElement>();
  const filterRef = useScrollReveal<HTMLDivElement>();
  const searchRef = useScrollReveal<HTMLDivElement>();

  const filtered = useMemo(() => {
    let result = partners;

    if (activeFilter !== 'all') {
      result = result.filter((p) => p.categories.includes(activeFilter));
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categories.some((c) => c.toLowerCase().includes(q))
      );
    }

    return result;
  }, [activeFilter, searchQuery]);

  return (
    <section
      id="partners"
      className="py-16 md:py-[100px] pb-16 md:pb-20 bg-gradient-to-b from-bg via-[#f0ede4] to-bg"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div ref={headerRef} className="reveal-element text-center mb-12">
          <span className="inline-block bg-accent/[0.10] text-accent px-4 py-[5px] rounded-full text-[0.78rem] font-semibold tracking-[0.1em] uppercase mb-4 border border-accent/20">
            Ons Netwerk
          </span>
          <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold text-primary mb-3 tracking-tight">
            Opportuniteiten in ons NEXUS netwerk
          </h2>
          <p className="text-[1.05rem] text-text-light max-w-[500px] mx-auto">
            Meer dan <strong className="text-accent">160 business partners</strong> verspreid over diverse sectoren
          </p>
        </div>

        {/* Filter Bar */}
        <div ref={filterRef} className="reveal-element relative mb-6">
          <div className="filter-bar overflow-x-auto">
            <div className="flex gap-2 py-1 min-w-max">
              <button
                onClick={() => setActiveFilter('all')}
                className={`px-[18px] py-2.5 rounded-full border text-[0.82rem] font-medium whitespace-nowrap transition-all duration-300 ${
                  activeFilter === 'all'
                    ? 'bg-accent text-white border-accent font-semibold'
                    : 'bg-white border-black/[0.08] text-text-light hover:border-accent hover:text-accent hover:bg-accent/[0.05]'
                }`}
              >
                Alle Partners
              </button>
              {CATEGORIES.map((cat) => {
                const labelMap: Record<string, string> = {
                  'Communicatie en Signalisatie': 'Communicatie',
                  'Architectuur en Interieur': 'Architectuur',
                  'Productie en Vakhandel': 'Productie',
                  'Drukwerk en Geschenken': 'Drukwerk',
                  'Advies en Consultancy': 'Consultancy',
                  'Events en Catering': 'Events',
                  'Logistiek en Transport': 'Logistiek',
                  'HR en Personeelsdiensten': 'HR',
                };
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={`px-[18px] py-2.5 rounded-full border text-[0.82rem] font-medium whitespace-nowrap transition-all duration-300 ${
                      activeFilter === cat
                        ? 'bg-accent text-white border-accent font-semibold'
                        : 'bg-white border-black/[0.08] text-text-light hover:border-accent hover:text-accent hover:bg-accent/[0.05]'
                    }`}
                  >
                    {labelMap[cat] || cat}
                  </button>
                );
              })}
            </div>
          </div>
          {/* Scroll fade hint on right */}
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#f0ede4] to-transparent pointer-events-none md:hidden" />
        </div>

        {/* Search */}
        <div
          ref={searchRef}
          className="reveal-element flex items-center bg-white border border-black/[0.08] rounded-card px-5 py-3 mb-8 gap-3 transition-all duration-300 shadow-sm focus-within:border-accent focus-within:shadow-[0_0_0_4px_rgba(200,152,31,0.12)]"
        >
          <svg
            className="w-5 h-5 text-text-light flex-shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Zoek een partner..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 border-none outline-none text-[0.95rem] text-text-main bg-transparent placeholder:text-primary/30"
          />
          <span className="text-[0.8rem] text-text-light whitespace-nowrap font-medium">
            {filtered.length} partner{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4">
            {filtered.map((p) => (
              <PartnerCard key={p.name} partner={p} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 px-5">
            <svg
              className="mx-auto mb-4 text-primary/20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              width="56"
              height="56"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
              <path d="M8 11h6" />
            </svg>
            <p className="text-base text-text-light mb-2">
              Geen partners gevonden voor deze zoekopdracht.
            </p>
            <button
              onClick={() => { setActiveFilter('all'); setSearchQuery(''); }}
              className="text-accent text-[0.85rem] hover:underline"
            >
              Filters wissen
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
