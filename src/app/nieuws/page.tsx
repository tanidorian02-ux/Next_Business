import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import { ArrowIcon, CalendarIcon } from '@/components/shared/icons';

export const metadata = { title: 'DD2 Nieuws | Laatste Nieuws' };

const articles = [
  { title: 'DD2 Outdoor Festival – Plasage Beachbar', date: '29 juni 2025', tag: 'Thema Event', excerpt: 'Terugblik op een legendarische avond aan Beachbar Plasage te Houthalen. Ondernemers samenbrengen in een unieke setting.', img: '/gallery/events/plasage-beachbar-2025.jpg' },
  { title: 'DD2 Around The World In 80 Minutes', date: '2 april 2025', tag: 'Thema Event', excerpt: 'DD2 Around The World in 80 Minutes – Where Business Meets Adventure. Meer dan 220 zakelijke professionals.', img: '/gallery/events/around-the-world-2025.jpg' },
  { title: 'DD2 On Tour Brouwerij Martens', date: '30 december 2024', tag: 'On Tour', excerpt: 'Meer dan 100 ondernemers op exclusieve rondleiding door de historische brouwerij sinds 1758.', img: '/gallery/events/brouwerij-martens-2024.jpg' },
  { title: 'DD2 Future Forward 2042', date: '11 november 2024', tag: 'Thema Event', excerpt: 'Op vrijdag 24 oktober brachten we meer dan 200 visionaire ondernemers samen voor een toekomstgericht netwerkevent.', img: '/gallery/events/future-forward-2024.jpg' },
  { title: 'DD2 On Tour Zolder', date: '26 augustus 2024', tag: 'On Tour', excerpt: 'VIP-ervaring die racen combineert met strategisch netwerken op het circuit van Zolder.', img: '/gallery/events/zolder-2024.jpg' },
  { title: 'DD2 Cafe XXL Outdoor', date: '5 juli 2024', tag: 'DD2 Café', excerpt: 'Met 170 ondernemers beleefden we samen een onvergetelijke zomer netwerk ervaring.', img: '/gallery/events/cafe-xxl-2024.jpg' },
  { title: 'Tafel Van Johan', date: '3 juni 2024', tag: 'Partner Event', excerpt: 'Een nieuw innovatief concept. Een platform dat ondernemers verenigt tijdens belangrijke groeifases.', img: '/gallery/events/tafel-van-johan-2024.jpg' },
  { title: 'DD2 On Tour – Segers LTC', date: '2 april 2024', tag: 'On Tour', excerpt: 'Exclusieve kijk achter de schermen van het logistiek trainingscentrum.', img: '/gallery/events/segers-ltc-2024.jpg' },
  { title: 'DD2 Wonder Women 2024', date: '9 maart 2024', tag: 'Thema Event', excerpt: 'Een viering met meer dan 150 vrouwelijke ondernemers en business leaders.', img: '/gallery/events/wonder-women-2024.jpg' },
  { title: 'DD2 Valentine Connections 2024', date: '28 februari 2024', tag: 'Thema Event', excerpt: 'Met meer dan 170 deelnemers bewezen we dat grootschalige events toch intiem kunnen zijn.', img: '/gallery/events/valentine-2024.jpg' },
];

export default function NieuwsPage() {
  return (
    <div className="bg-[#080808] text-white">
      <Navbar activePath="/nieuws" />

      {/* Page header */}
      <section className="dd2-grid-bg border-b border-[#262626] pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="mx-auto max-w-[1400px] px-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C9A84C]">DD2 Nieuws</p>
          <h1 className="mt-4 font-display text-[38px] sm:text-[52px] uppercase leading-[0.96] tracking-[-0.04em] md:text-[80px] lg:text-[108px]">
            <span className="block text-white">Laatste</span>
            <span className="block text-[#C9A84C]">nieuws</span>
          </h1>
          <p className="mt-8 max-w-2xl text-[15px] leading-[1.7] text-[#a3a3a3]">
            Blijf op de hoogte van alle DD2 events en activiteiten.
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.title}
                className="group border border-[#262626] bg-[#0d0d0d] overflow-hidden transition-colors duration-300 hover:border-[rgba(201,168,76,0.4)]"
              >
                <div className="overflow-hidden">
                  <img
                    src={article.img}
                    alt={article.title}
                    className="h-48 w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#C9A84C]">
                      <CalendarIcon />
                      {article.date}
                    </span>
                    <span className="border border-[#3a3a3a] px-2 py-1 text-[10px] uppercase tracking-[0.12em] text-[#737373]">
                      {article.tag}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-[20px] uppercase leading-[1.1] tracking-[-0.02em] text-white">
                    {article.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-[1.65] text-[#a3a3a3]">
                    {article.excerpt}
                  </p>
                  <a
                    href="/eventsgalerij"
                    className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#C9A84C] transition-opacity duration-300 hover:opacity-70"
                  >
                    Bekijk galerij
                    <ArrowIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#C9A84C]">
        <div className="mx-auto max-w-[1400px] px-6 py-16 md:py-20">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <h2 className="font-display text-[28px] uppercase leading-[1.02] tracking-[-0.04em] text-[#080808] md:text-[40px]">
              Wil je deze events zelf<br />beleven als DD2 partner?
            </h2>
            <a
              href="/info-partner"
              className="inline-flex shrink-0 items-center gap-2 border-2 border-[#080808] bg-[#080808] px-8 py-4 text-xs uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-transparent hover:text-[#080808]"
            >
              Word partner
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
