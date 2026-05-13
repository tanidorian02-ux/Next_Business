import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import PageHeader from '@/components/shared/PageHeader';

export const metadata = { title: 'NEXUS Eventsgalerij | Onze Events in Beeld' };

const events = [
  { title: 'NEXUS Outdoor Festival – Lakeside Beach Club', date: 'Juni 2025', img: '/gallery/events/plasage-beachbar-2025.jpg' },
  { title: 'NEXUS Around The World In 80 Minutes', date: 'April 2025', img: '/gallery/events/around-the-world-2025.jpg' },
  { title: 'NEXUS On Tour – Craft Brewery', date: 'December 2024', img: '/gallery/events/brouwerij-martens-2024.jpg' },
  { title: 'NEXUS Future Forward 2042', date: 'November 2024', img: '/gallery/events/future-forward-2024.jpg' },
  { title: 'NEXUS On Tour – Racing Circuit', date: 'Augustus 2024', img: '/gallery/events/zolder-2024.jpg' },
  { title: 'NEXUS Cafe XXL Outdoor', date: 'Juli 2024', img: '/gallery/events/cafe-xxl-2024.jpg' },
  { title: 'Executive Dining Experience', date: 'Juni 2024', img: '/gallery/events/tafel-van-johan-2024.jpg' },
  { title: 'NEXUS On Tour – Logistics Hub', date: 'April 2024', img: '/gallery/events/segers-ltc-2024.jpg' },
  { title: 'NEXUS Wonder Women 2024', date: 'Maart 2024', img: '/gallery/events/wonder-women-2024.jpg' },
  { title: 'NEXUS Valentine Connections 2024', date: 'Februari 2024', img: '/gallery/events/valentine-2024.jpg' },
  { title: 'NEXUS Halloween Connection 2023', date: 'Oktober 2023', img: '/gallery/events/halloween-2023.jpg' },
  { title: 'NEXUS Summer Fusion', date: 'Juni 2023', img: '/gallery/events/summer-fusion-2023.jpg' },
  { title: 'NEXUS On Tour – Production Studio', date: 'Juni 2023', img: '/gallery/events/on-tour-melis-2023.jpg' },
  { title: 'NEXUS Wonder Women', date: 'April 2023', img: '/gallery/events/wonder-women-2023.jpg' },
  { title: 'NEXUS Time Connections', date: 'Maart 2023', img: '/gallery/events/time-connections-2023.jpg' },
  { title: 'NEXUS On Tour – Heritage Venue', date: 'Februari 2023', img: '/gallery/events/on-tour-noust-2023.jpg' },
  { title: 'NEXUS On Tour – Innovation Lab', date: 'Februari 2023', img: '/gallery/events/on-tour-sleep-design-2022.jpg' },
  { title: 'Table Connections 2022', date: 'November 2022', img: '/gallery/events/table-connections-2022.jpg' },
  { title: 'Winter Edition 2022', date: 'December 2022', img: '/gallery/events/winter-2022.jpg' },
  { title: 'NEXUS Cafe Garden', date: 'April 2022', img: '/gallery/events/cafe-garden-2022.jpg' },
  { title: 'NEXUS Cafe', date: 'Mei 2022', img: '/gallery/events/cafe-mei-2022.jpg' },
  { title: 'Industry Workshop', date: 'Maart 2022', img: '/gallery/events/gielen-workshop-2022.jpg' },
  { title: 'Circuit Racing Experience', date: 'Juni 2022', img: '/gallery/events/zolder-2022.jpg' },
  { title: 'Business Networking Evening 2022', date: 'Oktober 2022', img: '/gallery/events/rotary-dining-2022.jpg' },
];

export default function EventsgalerijPage() {
  return (
    <div className="bg-[#080808] text-white">
      <Navbar activePath="/eventsgalerij" />

      <PageHeader
        eyebrow="NEXUS Gallerij"
        titleWhite="Onze events"
        titleGold="in beeld"
        description="NEXUS events: gezellig, mooi, lekker en... mét rendement voor iedere netwerker."
        primaryCta={{ label: 'Bekijk kalender', href: '/kalender' }}
        secondaryCta={{ label: 'Lees eventnieuws', href: '/nieuws' }}
      />

      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event.title}
                className="group overflow-hidden border border-[#262626] bg-[#0d0d0d] transition-colors duration-300 hover:border-[rgba(201,168,76,0.4)]"
              >
                <div className="overflow-hidden">
                  <img
                    src={event.img}
                    alt={event.title}
                    className="h-52 w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#C9A84C]">
                    {event.date}
                  </p>
                  <h3 className="mt-2 font-display text-[18px] uppercase leading-[1.1] tracking-[-0.02em] text-white">
                    {event.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
