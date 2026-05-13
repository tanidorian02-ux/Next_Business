import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import PageHeader from '@/components/shared/PageHeader';
import CtaSection from '@/components/shared/CtaSection';
import { ArrowIcon, CalendarIcon } from '@/components/shared/icons';

export const metadata = { title: 'NEXUS Nieuws | Laatste Nieuws' };

const articles = [
  { title: 'NEXUS Outdoor Festival – Lakeside Beach Club', date: '29 juni 2025', tag: 'Thema Event', excerpt: 'Terugblik op een zomerse netwerkavond aan de waterkant. Ondernemers samenbrengen in een unieke open-air setting.', img: '/gallery/events/plasage-beachbar-2025.jpg' },
  { title: 'NEXUS Around The World In 80 Minutes', date: '2 april 2025', tag: 'Thema Event', excerpt: 'NEXUS Around The World in 80 Minutes – Where Business Meets Adventure. Meer dan 220 zakelijke professionals.', img: '/gallery/events/around-the-world-2025.jpg' },
  { title: 'NEXUS On Tour – Craft Brewery', date: '30 december 2024', tag: 'On Tour', excerpt: 'Meer dan 100 ondernemers op exclusieve rondleiding door een historische ambachtelijke brouwerij.', img: '/gallery/events/brouwerij-martens-2024.jpg' },
  { title: 'NEXUS Future Forward 2042', date: '11 november 2024', tag: 'Thema Event', excerpt: 'Op vrijdag 24 oktober brachten we meer dan 200 visionaire ondernemers samen voor een toekomstgericht netwerkevent.', img: '/gallery/events/future-forward-2024.jpg' },
  { title: 'NEXUS On Tour – Racing Circuit', date: '26 augustus 2024', tag: 'On Tour', excerpt: 'VIP-ervaring die racen combineert met strategisch netwerken op een iconisch circuit.', img: '/gallery/events/zolder-2024.jpg' },
  { title: 'NEXUS Cafe XXL Outdoor', date: '5 juli 2024', tag: 'NEXUS Café', excerpt: 'Met 170 ondernemers beleefden we samen een onvergetelijke zomer netwerk ervaring.', img: '/gallery/events/cafe-xxl-2024.jpg' },
  { title: 'Executive Dining Experience', date: '3 juni 2024', tag: 'Partner Event', excerpt: 'Een nieuw innovatief concept. Een platform dat ondernemers verenigt tijdens belangrijke groeifases.', img: '/gallery/events/tafel-van-johan-2024.jpg' },
  { title: 'NEXUS On Tour – Logistics Hub', date: '2 april 2024', tag: 'On Tour', excerpt: 'Exclusieve kijk achter de schermen van een state-of-the-art logistiek centrum.', img: '/gallery/events/segers-ltc-2024.jpg' },
  { title: 'NEXUS Wonder Women 2024', date: '9 maart 2024', tag: 'Thema Event', excerpt: 'Een viering met meer dan 150 vrouwelijke ondernemers en business leaders.', img: '/gallery/events/wonder-women-2024.jpg' },
  { title: 'NEXUS Valentine Connections 2024', date: '28 februari 2024', tag: 'Thema Event', excerpt: 'Met meer dan 170 deelnemers bewezen we dat grootschalige events toch intiem kunnen zijn.', img: '/gallery/events/valentine-2024.jpg' },
];

export default function NieuwsPage() {
  return (
    <div className="bg-[#080808] text-white">
      <Navbar activePath="/nieuws" />

      <PageHeader
        eyebrow="NEXUS Nieuws"
        titleWhite="Laatste"
        titleGold="nieuws"
        description="Blijf op de hoogte van alle NEXUS events en activiteiten."
        primaryCta={{ label: 'Bekijk kalender', href: '/kalender' }}
        secondaryCta={{ label: 'Bekijk eventgalerij', href: '/eventsgalerij' }}
      />

      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.title}
                className="group overflow-hidden border border-[#262626] bg-[#0d0d0d] transition-colors duration-300 hover:border-[rgba(201,168,76,0.4)]"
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

      <CtaSection
        heading={<>Wil je deze events zelf<br />beleven als NEXUS partner?</>}
        ctaLabel="Word partner"
        ctaHref="/info-partner"
      />

      <Footer />
    </div>
  );
}
