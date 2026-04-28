'use client';

import { useEffect, useMemo, useState } from 'react';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import { ArrowIcon, CalendarIcon } from '@/components/shared/icons';
import { HomeTestimonials } from '@/components/home/HomeTestimonials';
import {
  carouselSlides,
  countdownTarget,
  featuredPartners,
  pillars,
  testimonials,
  throwbackCards,
  trustedLogos,
  type CountdownUnit,
} from '@/components/home/homeData';
import { partners } from '@/data/partners';

function getCountdown(target: Date): CountdownUnit[] {
  const diff = Math.max(target.getTime() - Date.now(), 0);
  const weeks = Math.floor(diff / (1000 * 60 * 60 * 24 * 7));
  const days = Math.floor((diff / (1000 * 60 * 60 * 24)) % 7);
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return [
    { label: 'Weeks', value: String(weeks).padStart(2, '0') },
    { label: 'Days', value: String(days).padStart(2, '0') },
    { label: 'Hrs', value: String(hours).padStart(2, '0') },
    { label: 'Min', value: String(minutes).padStart(2, '0') },
    { label: 'Sec', value: String(seconds).padStart(2, '0') },
  ];
}

const quickActions = [
  {
    title: 'Ik wil partner worden',
    text: 'Bekijk de formule, voordelen, events en investering.',
    href: '/info-partner',
  },
  {
    title: 'Ik wil een event organiseren',
    text: 'Ontdek de ruimtes, mogelijkheden en sfeer van DD2 Venue.',
    href: '/dd2-venue',
  },
  {
    title: 'Ik zoek een DD2 partner',
    text: 'Zoek gericht in het netwerk op naam, sector of expertise.',
    href: '/partners',
  },
  {
    title: 'Ik wil events bekijken',
    text: 'Bekijk de kalender, nieuwsberichten en eventgalerijen.',
    href: '/kalender',
  },
];

export default function HomeExperience() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [countdown, setCountdown] = useState<CountdownUnit[]>([
    { label: 'Weeks', value: '00' },
    { label: 'Days', value: '00' },
    { label: 'Hrs', value: '00' },
    { label: 'Min', value: '00' },
    { label: 'Sec', value: '00' },
  ]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % carouselSlides.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    setCountdown(getCountdown(countdownTarget));
    const timer = window.setInterval(() => {
      setCountdown(getCountdown(countdownTarget));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveTestimonial((current) => (current + 1) % testimonials.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  const spotlightPartners = useMemo(
    () => partners.filter((partner) => partner.profile).slice(0, 3),
    []
  );

  return (
    <div className="bg-[#080808] text-white">
      <Navbar activePath="/" />

      <main>
        <section className="dd2-grid-bg relative overflow-hidden border-b border-[#262626] pt-24 md:pt-28">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <video autoPlay muted loop playsInline className="h-full w-full object-cover opacity-[0.34]">
              <source src="/videos/website-banner.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,8,8,0.72)_0%,rgba(8,8,8,0.52)_42%,rgba(8,8,8,0.3)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_42%,rgba(201,168,76,0.12),transparent_34%)]" />
          </div>

          <div className="relative z-10 mx-auto grid min-h-[calc(100vh-96px)] max-w-[1400px] items-center gap-12 px-6 pb-12 pt-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 lg:pb-0 lg:pt-12">
            <div className="max-w-[720px]">
              <h1 className="font-display text-[44px] leading-[0.98] tracking-[-0.04em] md:text-[72px] lg:text-[92px]">
                <span className="dd2-hero-line block text-white">
                  DD2: <span className="text-[#C9A84C]">Het</span>
                </span>
                <span className="dd2-hero-line block text-[#C9A84C]">business</span>
                <span className="dd2-hero-line block text-[#737373]">netwerk dat</span>
                <span className="dd2-hero-line block text-[#737373]">werkt!</span>
              </h1>

              <p className="dd2-hero-copy mt-10 max-w-2xl text-[15px] leading-[1.7] text-[#d4d4d4] md:text-base">
                DD2 combineert een krachtig business netwerk, een unieke eventlocatie
                en een creatief media-team. Kies meteen wat u zoekt.
              </p>

              <div className="dd2-hero-actions mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a href="/info-partner" className="dd2-button dd2-button-primary">
                  Partner worden
                </a>
                <a href="/dd2-venue" className="dd2-button dd2-button-outline">
                  Locatie huren
                </a>
              </div>
            </div>

            <div className="dd2-hero-brochure relative min-h-[320px] lg:min-h-[680px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_55%_48%,rgba(201,168,76,0.18),transparent_34%)]" />
              <img
                src="/gallery/services/cover-3d.png"
                alt="DD2 emblem"
                className="absolute left-[55%] top-[54%] w-[138%] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[0.72] mix-blend-screen md:w-[120%] lg:left-[58%] lg:top-[53%] lg:w-[125%]"
              />
            </div>
          </div>
        </section>

        <section className="border-b border-[#262626] bg-[#0b0b0b] px-6 py-14 md:py-20">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
              <div>
                <p className="dd2-eyebrow text-[#C9A84C]">Snel naar de juiste info</p>
                <h2 className="mt-4 font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] text-white md:text-[46px]">
                  Wat zoekt u vandaag?
                </h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {quickActions.map((action) => (
                  <a
                    key={action.href}
                    href={action.href}
                    className="group border border-[#262626] bg-[#080808] p-5 transition-colors duration-300 hover:border-[#C9A84C]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-display text-[20px] uppercase leading-[1.08] tracking-[-0.03em] text-white md:text-[24px]">
                        {action.title}
                      </h3>
                      <span className="mt-1 text-[#C9A84C] transition-transform duration-300 group-hover:translate-x-1">
                        <ArrowIcon />
                      </span>
                    </div>
                    <p className="mt-4 text-[13px] leading-[1.6] text-[#a3a3a3]">
                      {action.text}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1400px] px-6 py-24 md:py-32">
          <div className="grid gap-10 border-b border-[#262626] pb-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 className="font-display text-[40px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[54px] lg:text-[70px]">
                <span className="block lg:whitespace-nowrap">
                  <span className="text-white">DD2:</span>{' '}
                  <span className="text-[#C9A84C]">Veel meer dan een unieke</span>
                </span>
                <span className="block text-[#C9A84C]">business locatie</span>
              </h2>
              <p className="dd2-section-copy mt-6 max-w-[800px]">
                Bij DD2 kan u genieten van een unieke combinatie van een
                state-of-the-art business event locatie, een dynamisch netwerk dat
                werkt en een in-house DD Media event- en productiebureau. Stuk voor
                stuk strategisch gekozen om uw (online) zichtbaarheid en
                netwerkmogelijkheden te maximaliseren. Ontdek wat wij ook voor u
                kunnen betekenen.
              </p>
            </div>
            <a
              href="/dd2-connect"
              className="dd2-link inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C9A84C]"
            >
              Ontdek de drie pijlers
              <ArrowIcon />
            </a>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-[1.28fr_0.92fr]">
            <div className="dd2-media-frame aspect-[4/5] lg:aspect-[1.05/0.9]">
              <img src="/gallery/network/network-11.jpg" alt="DD2 networking" className="dd2-media-image" />
            </div>
            <div className="dd2-media-frame aspect-[3/4] lg:aspect-[0.76/1]">
              <img src="/gallery/venue/interior-023.jpg" alt="DD2 venue" className="dd2-media-image" />
            </div>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {pillars.map((pillar) => (
              <a key={pillar.title} href={pillar.href} className="dd2-card group block">
                <div className="dd2-media-frame aspect-[16/9] border-0 border-b border-[#262626] md:aspect-[16/8.7]">
                  <img src={pillar.image} alt={pillar.title} className="dd2-media-image" />
                </div>
                <div className="bg-[#C9A84C] px-6 py-5 text-center text-[#080808] md:px-8 md:py-6">
                  <h3 className="font-display text-[28px] uppercase tracking-[-0.03em] md:text-[38px]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[10px] uppercase tracking-[0.18em] md:text-[11px]">
                    {pillar.subtitle}
                  </p>
                </div>
              </a>
            ))}

            <div className="relative flex min-h-[240px] flex-col justify-between overflow-hidden border-[1.5px] border-[#262626] bg-[#C9A84C] p-6 text-[#080808] transition-colors duration-500 hover:border-[#C9A84C] md:min-h-[278px] md:p-8">
              <div className="absolute inset-y-0 left-[18%] w-[22px] bg-[rgba(255,255,255,0.12)]" />
              <div className="absolute right-[10%] top-[18%] h-[130px] w-[90px] rotate-[13deg] border border-[rgba(8,8,8,0.08)] bg-[rgba(255,255,255,0.08)]" />
              <div className="relative font-display text-[64px] uppercase leading-none tracking-[-0.04em] md:text-[96px]">
                +165
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] md:text-[11px]">
                  Topbedrijven
                </p>
                <p className="mt-4 max-w-[320px] text-sm leading-[1.625]">
                  Bedrijven en ondernemers die samen het DD2 netwerk vormen.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1400px] px-6 py-24 md:py-32">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div className="max-w-[780px]">
              <p className="dd2-eyebrow mb-5 text-[#C9A84C]">DD2 network</p>
              <h2 className="font-display text-[38px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[52px] lg:text-[68px]">
                <span className="block text-white">
                  Connecteer <span className="text-[#C9A84C]">met meer</span>
                </span>
                <span className="block text-[#C9A84C]">dan 165 topbedrijven</span>
              </h2>
            </div>

            <div className="border-l border-[rgba(201,168,76,0.2)] pl-0 text-left text-sm leading-[1.7] text-[#a3a3a3] md:text-[15px] lg:pl-8">
              <div className="max-w-[580px] space-y-5">
                <p>
                  DD2 is meer dan een unieke locatie. Het is ook een zakelijk
                  platform waar we het ideale evenement organiseren om uw netwerk uit
                  te breiden en/of te versterken. Elk jaar organiseren we 3 grote
                  thema-events, 4 DD2 Cafe&apos;s in onze eigen DD2 Man Cave en gaan we
                  met DD2 Cafe On Tour 3 x op bezoek bij een ondernemer voor een glimp
                  achter de schermen en de ondernemer nog beter te leren kennen.
                </p>
                <p>
                  Voorts bent u als DD2 partner ook van harte welkom op 2 exclusieve
                  Partner Events per jaar: de nieuwjaarsreceptie van de LOC en de
                  vibes op het circuit van Zolder.
                </p>
                <p>
                  Elk event is zorgvuldig georganiseerd met oog op het leggen van de
                  juiste contacten en het genereren van meer business.
                </p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto mt-16 max-w-[980px]">
            <div className="dd2-card overflow-hidden">
              <div className="relative aspect-[16/9] md:aspect-[16/7.8]">
                {carouselSlides.map((slide, index) => (
                  <img
                    key={slide}
                    src={slide}
                    alt={`DD2 slide ${index + 1}`}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                      activeSlide === index ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                    }`}
                  />
                ))}
                <div className="absolute inset-0 bg-[rgba(8,8,8,0.2)]" />
              </div>
            </div>

            <button
              type="button"
              className="absolute left-2 top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center border-[1.5px] border-[#C9A84C] bg-[rgba(8,8,8,0.9)] text-[#C9A84C] transition-colors duration-300 hover:bg-[#C9A84C] hover:text-[#080808] md:left-0 md:-translate-x-1/2"
              onClick={() =>
                setActiveSlide((activeSlide + carouselSlides.length - 1) % carouselSlides.length)
              }
              aria-label="Slide precedente"
            >
              <span className="rotate-180">
                <ArrowIcon />
              </span>
            </button>
            <button
              type="button"
              className="absolute right-2 top-1/2 flex h-14 w-14 -translate-y-1/2 items-center justify-center border-[1.5px] border-[#C9A84C] bg-[rgba(8,8,8,0.9)] text-[#C9A84C] transition-colors duration-300 hover:bg-[#C9A84C] hover:text-[#080808] md:right-0 md:translate-x-1/2"
              onClick={() => setActiveSlide((activeSlide + 1) % carouselSlides.length)}
              aria-label="Slide suivante"
            >
              <ArrowIcon />
            </button>

            <div className="mt-6 flex items-center justify-center gap-3">
              {carouselSlides.map((slide, index) => (
                <button
                  key={slide}
                  type="button"
                  className={`h-px w-10 transition-colors duration-300 ${
                    activeSlide === index ? 'bg-[#C9A84C]' : 'bg-[#262626]'
                  }`}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Aller au slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="mt-16 overflow-hidden border-y border-[#262626] py-10">
            <div className="dd2-trust-track flex w-max items-center whitespace-nowrap">
              {[0, 1].map((groupIndex) => (
                <div
                  key={groupIndex}
                  className="flex shrink-0 items-center gap-12 pr-12"
                  aria-hidden={groupIndex === 1}
                >
                  {trustedLogos.map((logo) => (
                    <div
                      key={`${groupIndex}-${logo}`}
                      role="img"
                      aria-label={
                        logo.split('/').pop()?.replace('.png', '').replace(/-/g, ' ') ||
                        'Partner logo'
                      }
                      className="flex h-16 w-[190px] shrink-0 items-center justify-center md:h-20 md:w-[220px]"
                    >
                      <div
                        className="h-full w-full shrink-0 bg-contain bg-center bg-no-repeat"
                        style={{ backgroundImage: `url(${logo})` }}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <p className="mt-6 text-center text-[11px] uppercase tracking-[0.18em] text-[#C9A84C]">
              Trusted by industry leaders
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[1240px] px-6 py-24 md:py-32">
          <h2 className="font-display text-[38px] uppercase leading-[1.02] tracking-[-0.04em] text-white md:text-[52px] lg:text-[68px]">
            Aankomende evenementen
          </h2>
          <p className="dd2-section-copy mt-6 max-w-3xl">
            Als DD2 business partner ben je steeds van harte welkom op al onze
            netwerkevents. Wil je graag eens komen ervaren wat het DD2 netwerk
            voor jou kan betekenen? Bekijk de kalender of lees meer over partner worden.
          </p>

          <div className="mt-10 border-[1.5px] border-[#262626] bg-[#C9A84C] p-6 text-[#080808] md:p-8">
            <div className="text-[11px] uppercase tracking-[0.18em]">
              Het aftellen is begonnen
            </div>
            <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="font-display text-[30px] uppercase leading-[1.02] tracking-[-0.03em] md:text-[44px]">
                Het volgende DD2 netwerk event begint over:
              </div>
              <div className="grid grid-cols-5 gap-1 md:gap-3">
                {countdown.map((item) => (
                  <div
                    key={item.label}
                    className="border-[1.5px] border-[#080808] bg-[#050505] px-1 py-2 text-center text-white md:px-3 md:py-3"
                  >
                    <div className="font-display text-[18px] uppercase tracking-[-0.03em] md:text-[24px]">
                      {item.value}
                    </div>
                    <div className="mt-1 text-[9px] uppercase tracking-[0.1em] text-[#a3a3a3] md:text-[10px] md:tracking-[0.18em]">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <article className="dd2-card mt-6 overflow-hidden">
            <div className="dd2-media-frame aspect-[21/9] border-0 border-b border-[#262626]">
              <img
                src="/gallery/events/BOOSTBUSTERS-EMAIL-2-1024x767.jpg"
                alt="DD2 Boostbusters"
                className="dd2-media-image object-cover object-[center_14%]"
              />
            </div>
            <div className="p-6 md:p-8">
              <h3 className="font-display text-[32px] uppercase tracking-[-0.03em] text-white md:text-[42px]">
                DD2-Boostbusters-
              </h3>
              <p className="mt-3 font-display text-xl uppercase tracking-[-0.03em] text-[#C9A84C] md:text-[28px]">
                23-April-2026
              </p>
              <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-[#737373]">
                21:00 Networking - 23:30
              </p>
            </div>
          </article>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a href="/kalender" className="dd2-button dd2-button-primary inline-flex">
              <span className="inline-flex items-center gap-2">
                <CalendarIcon />
                Bekijk eventskalender
              </span>
            </a>
            <a href="/info-partner" className="dd2-button dd2-button-outline inline-flex">
              <span className="inline-flex items-center gap-2">
                Partner worden
              </span>
            </a>
          </div>
        </section>

        <section className="dd2-grid-bg border-y border-[#262626] py-24 md:py-32">
          <div className="mx-auto max-w-[1400px] px-6">
            <div className="mx-auto max-w-[1020px] text-center">
              <h2 className="font-display text-[38px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[52px] lg:text-[68px]">
                <span className="text-white">Throwback naar </span>
                <span className="text-[#C9A84C]">DD2 events</span>
              </h2>
              <p className="dd2-section-copy mx-auto mt-6 max-w-3xl">
                Ondernemers connecteren op een leuke, creatieve en doelgerichte
                manier. Daarvoor halen we alles uit de kast bij DD2. En met
                resultaat. Graag nemen we u nog even mee om te genieten van enkele
                recente events.
              </p>
            </div>

            <div className="mt-16 grid gap-10 lg:grid-cols-3 lg:items-start">
              {throwbackCards.map((card, index) => (
                <a
                  key={card.title}
                  href={card.href}
                  className={`group relative bg-white px-4 pb-6 pt-4 text-[#080808] transition-transform duration-300 ease-out ${
                    index === 0
                      ? '-rotate-[5deg] hover:-rotate-[7deg] lg:mt-6'
                      : index === 2
                        ? 'rotate-[3deg] hover:rotate-[5deg] lg:mt-5'
                        : '-rotate-[1deg] hover:rotate-[1deg]'
                  } hover:scale-[1.015]`}
                >
                  <div className="absolute left-1/2 top-0 z-10 h-6 w-24 -translate-x-1/2 -translate-y-[35%] bg-gradient-to-b from-[rgba(255,255,255,0.8)] to-[rgba(220,220,220,0.55)] opacity-95" />
                  <div className="overflow-hidden border border-[#d4d4d4]">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-[280px] w-full object-cover grayscale transition duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0 md:h-[300px]"
                    />
                  </div>
                  <div className="px-2 pb-2 pt-6 text-center">
                    <h3 className="font-display text-[26px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[32px]">
                      {card.title}
                    </h3>
                    <div className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#C9A84C]">
                      <CalendarIcon />
                      {card.date}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="partners-spotlight" className="mx-auto max-w-[1400px] px-6 py-24 md:py-32">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 className="font-display text-[38px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[52px] lg:text-[64px]">
                <span className="text-[#C9A84C]">DD2 business partners in de kijker</span>
              </h2>
              <p className="dd2-section-copy mt-6 max-w-3xl">
                Dagelijks zijn onze DD2 Business Partners in de weer om hun
                TOP-bedrijven te runnen en opportuniteiten te ontdekken en
                verzilveren. Via ons platform geven we u een overzicht van wie
                onze ondernemers zijn en waar ze zo mee bezig zijn.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {featuredPartners.map((partner) => (
              <a key={partner.title} href={partner.href} className="dd2-card group block overflow-hidden">
                <div className="dd2-media-frame aspect-[16/10] border-0 border-b border-[#262626]">
                  <img src={partner.image} alt={partner.title} className="dd2-media-image" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-[28px] uppercase leading-[1.02] tracking-[-0.03em] md:text-[34px]">
                    {partner.title}
                  </h3>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-[#737373]">
                    {partner.subtitle}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="/partners"
              className="dd2-link inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C9A84C]"
            >
              Ontdek al onze partners
              <ArrowIcon />
            </a>
            {spotlightPartners.length > 0 && (
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#737373]">
                {spotlightPartners.map((partner) => partner.name).join(' / ')}
              </p>
            )}
          </div>
        </section>

        <HomeTestimonials
          activeTestimonial={activeTestimonial}
          onSelect={setActiveTestimonial}
        />

        <section className="bg-[#ececec] px-6 py-24 text-[#080808] md:py-32">
          <div className="mx-auto grid max-w-[1240px] items-center gap-16 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="flex justify-center lg:justify-start">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border-[1.5px] border-[#C9A84C] bg-[#C9A84C] font-display text-2xl uppercase text-[#080808]">
                DD2
              </div>
            </div>
            <div className="max-w-2xl">
              <h2 className="font-display text-4xl uppercase leading-[1.02] tracking-[-0.03em] md:text-[56px]">
                <span className="text-[#080808]">Sluit je ook aan bij het </span>
                <span className="text-[#C9A84C]">DD2 netwerk</span>
              </h2>
              <p className="mt-6 max-w-xl text-sm leading-[1.625] text-[#525252] md:text-base">
                Geniet van de vele zakelijke opportuniteiten en connecteer vandaag
                nog met meer dan 140 DD2 businesspartners.
              </p>
              <a href="/info-partner" className="dd2-button dd2-button-primary mt-8 inline-flex">
                Info partner worden
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
