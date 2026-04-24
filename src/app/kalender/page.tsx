import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import { ArrowIcon, CalendarIcon } from '@/components/shared/icons';

export const metadata = { title: 'DD2 Kalender | Evenementen' };

const nextEvent = {
  title: 'DD2 Boostbusters',
  date: '23 April 2026',
  time: '21:00 - 23:30',
  tag: 'Netwerk Event',
};

const pastEvents = [
  { title: 'LOC Nieuwjaarsreceptie', date: '16 januari 2026', time: '18:30', tag: 'Partner Event' },
  { title: 'DD2 Café', date: '18 december 2025', time: '19:00', tag: 'DD2 Café' },
  { title: 'Deadly Dinner Connections', date: '6 november 2025', time: '19:00', tag: 'Thema Event' },
  { title: 'DD2 Outdoor Festival – Plasage Beachbar', date: '29 juni 2025', time: '', tag: 'Thema Event' },
  { title: 'DD2 Around The World In 80 Minutes', date: '2 april 2025', time: '', tag: 'Thema Event' },
  { title: 'DD2 On Tour Brouwerij Martens', date: 'December 2024', time: '', tag: 'On Tour' },
  { title: 'DD2 Future Forward 2042', date: '24 oktober 2024', time: '', tag: 'Thema Event' },
  { title: 'DD2 On Tour Zolder', date: '22 augustus 2024', time: '', tag: 'On Tour' },
];

export default function KalenderPage() {
  return (
    <div className="bg-[#080808] text-white">
      <Navbar activePath="/kalender" />

      {/* Page header */}
      <section className="dd2-grid-bg border-b border-[#262626] pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="mx-auto max-w-[1400px] px-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C9A84C]">DD2 Agenda</p>
          <h1 className="mt-4 font-display text-[38px] sm:text-[52px] uppercase leading-[0.96] tracking-[-0.04em] md:text-[80px] lg:text-[108px]">
            <span className="block text-white">Aanstaande</span>
            <span className="block text-[#C9A84C]">Evenementen</span>
          </h1>
          <p className="mt-8 max-w-2xl text-[15px] leading-[1.7] text-[#a3a3a3]">
            Als DD2 business partner ben je steeds van harte welkom op al onze netwerkevents.
          </p>
        </div>
      </section>

      {/* Upcoming events */}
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
                    <span className="text-[#737373]">DD2, Gerard Mercatorstraat 10, 3920 Lommel</span>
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

      {/* Past events */}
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

      {/* CTA */}
      <section className="bg-[#C9A84C]">
        <div className="mx-auto max-w-[1400px] px-6 py-16 md:py-20">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <h2 className="font-display text-[28px] uppercase leading-[1.02] tracking-[-0.04em] text-[#080808] md:text-[40px]">
              Wil je komen ervaren wat DD2<br />voor jou kan betekenen?
            </h2>
            <a
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 border-2 border-[#080808] bg-[#080808] px-8 py-4 text-xs uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-transparent hover:text-[#080808]"
            >
              Neem contact op
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
