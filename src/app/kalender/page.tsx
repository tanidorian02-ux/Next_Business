import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import PageHeader from '@/components/shared/PageHeader';
import CtaSection from '@/components/shared/CtaSection';
import { ArrowIcon, CalendarIcon } from '@/components/shared/icons';

export const metadata = { title: 'NEXUS Kalender | Evenementen' };

const nextEvent = {
  title: 'NEXUS Boostbusters',
  date: '23 April 2026',
  time: '21:00 - 23:30',
  tag: 'Netwerk Event',
};

const pastEvents = [
  { title: 'New Year\'s Business Reception', date: '16 januari 2026', time: '18:30', tag: 'Partner Event' },
  { title: 'NEXUS Café', date: '18 december 2025', time: '19:00', tag: 'NEXUS Café' },
  { title: 'Deadly Dinner Connections', date: '6 november 2025', time: '19:00', tag: 'Thema Event' },
  { title: 'NEXUS Outdoor Festival – Lakeside Beach Club', date: '29 juni 2025', time: '', tag: 'Thema Event' },
  { title: 'NEXUS Around The World In 80 Minutes', date: '2 april 2025', time: '', tag: 'Thema Event' },
  { title: 'NEXUS On Tour – Craft Brewery', date: 'December 2024', time: '', tag: 'On Tour' },
  { title: 'NEXUS Future Forward 2042', date: '24 oktober 2024', time: '', tag: 'Thema Event' },
  { title: 'NEXUS On Tour – Racing Circuit', date: '22 augustus 2024', time: '', tag: 'On Tour' },
];

export default function KalenderPage() {
  return (
    <div className="bg-[#080808] text-white">
      <Navbar activePath="/kalender" />

      <PageHeader
        eyebrow="NEXUS Agenda"
        titleWhite="Aanstaande"
        titleGold="Evenementen"
        description="Als NEXUS business partner ben je steeds van harte welkom op al onze netwerkevents."
        primaryCta={{ label: 'Lees eventnieuws', href: '/nieuws' }}
        secondaryCta={{ label: 'Bekijk eventgalerij', href: '/eventsgalerij' }}
      />

      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] text-white md:text-[44px]">
            Volgende <span className="text-[#C9A84C]">Events</span>
          </h2>

          <div className="mt-10">
            <div className="border border-[#C9A84C] bg-[#0d0d0d] p-6 md:p-8">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#C9A84C]">
                    {nextEvent.tag}
                  </span>
                  <h3 className="mt-2 font-display text-[28px] uppercase tracking-[-0.03em] text-white md:text-[36px]">
                    {nextEvent.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-[13px] text-[#a3a3a3]">
                    <span className="inline-flex items-center gap-2">
                      <CalendarIcon />
                      {nextEvent.date}
                    </span>
                    <span className="text-[#737373]">{nextEvent.time}</span>
                    <span className="text-[#737373]">NEXUS, Gerard Mercatorstraat 10, 3920 Lommel</span>
                  </div>
                </div>
                <a
                  href="/contact"
                  className="inline-flex shrink-0 items-center gap-2 border border-[#C9A84C] px-6 py-3 text-[11px] uppercase tracking-[0.18em] text-[#C9A84C] transition-colors duration-300 hover:bg-[#C9A84C] hover:text-[#080808]"
                >
                  Inschrijven
                  <ArrowIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] text-white md:text-[44px]">
            Afgelopen <span className="text-[#C9A84C]">Evenementen</span>
          </h2>

          <div className="mt-10 space-y-3">
            {pastEvents.map((event) => (
              <div
                key={event.title}
                className="flex flex-col gap-4 border border-[#262626] bg-[#0d0d0d] px-6 py-5 transition-colors duration-300 hover:border-[rgba(201,168,76,0.3)] md:flex-row md:items-center"
              >
                <div className="shrink-0 md:w-48">
                  <p className="font-display text-[15px] uppercase tracking-[-0.02em] text-[#C9A84C]">
                    {event.date}
                  </p>
                  {event.time && (
                    <p className="mt-1 text-[12px] text-[#737373]">{event.time}</p>
                  )}
                </div>
                <div className="h-px w-full bg-[#262626] md:h-10 md:w-px md:shrink-0" />
                <div className="flex flex-1 items-center justify-between gap-4">
                  <h3 className="text-[14px] uppercase tracking-[0.08em] text-white md:text-[15px]">
                    {event.title}
                  </h3>
                  <span className="shrink-0 border border-[#3a3a3a] px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-[#737373]">
                    {event.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        heading={<>Wil je komen ervaren wat NEXUS<br />voor jou kan betekenen?</>}
        ctaLabel="Neem contact op"
        ctaHref="/contact"
      />

      <Footer />
    </div>
  );
}
