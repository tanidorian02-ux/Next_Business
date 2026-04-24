import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';

export const metadata = { title: 'DD2 Eventsgalerij | Onze Events in Beeld' };

const events = [
  { title: 'DD2 Outdoor Festival – Plasage Beachbar', date: 'Juni 2025', img: '/gallery/events/plasage-beachbar-2025.jpg' },
  { title: 'DD2 Around The World In 80 Minutes', date: 'April 2025', img: '/gallery/events/around-the-world-2025.jpg' },
  { title: 'DD2 On Tour Brouwerij Martens', date: 'December 2024', img: '/gallery/events/brouwerij-martens-2024.jpg' },
  { title: 'DD2 Future Forward 2042', date: 'November 2024', img: '/gallery/events/future-forward-2024.jpg' },
  { title: 'DD2 On Tour Zolder', date: 'Augustus 2024', img: '/gallery/events/zolder-2024.jpg' },
  { title: 'DD2 Cafe XXL Outdoor', date: 'Juli 2024', img: '/gallery/events/cafe-xxl-2024.jpg' },
  { title: 'Tafel Van Johan', date: 'Juni 2024', img: '/gallery/events/tafel-van-johan-2024.jpg' },
  { title: 'DD2 On Tour – Segers LTC', date: 'April 2024', img: '/gallery/events/segers-ltc-2024.jpg' },
  { title: 'DD2 Wonder Women 2024', date: 'Maart 2024', img: '/gallery/events/wonder-women-2024.jpg' },
  { title: 'DD2 Valentine Connections 2024', date: 'Februari 2024', img: '/gallery/events/valentine-2024.jpg' },
  { title: 'DD2 Halloween Connection 2023', date: 'Oktober 2023', img: '/gallery/events/halloween-2023.jpg' },
  { title: 'DD2 Summer Fusion', date: 'Juni 2023', img: '/gallery/events/summer-fusion-2023.jpg' },
  { title: 'DD2 On Tour Melis Events', date: 'Juni 2023', img: '/gallery/events/on-tour-melis-2023.jpg' },
  { title: 'DD2 Wonder Women', date: 'April 2023', img: '/gallery/events/wonder-women-2023.jpg' },
  { title: 'DD2 Time Connections', date: 'Maart 2023', img: '/gallery/events/time-connections-2023.jpg' },
  { title: 'DD2 On Tour Noust', date: 'Februari 2023', img: '/gallery/events/on-tour-noust-2023.jpg' },
  { title: 'DD2 On Tour Sleep Design', date: 'Februari 2023', img: '/gallery/events/on-tour-sleep-design-2022.jpg' },
  { title: 'Table Connections 2022', date: 'November 2022', img: '/gallery/events/table-connections-2022.jpg' },
  { title: 'Winter Edition 2022', date: 'December 2022', img: '/gallery/events/winter-2022.jpg' },
  { title: 'DD2 Cafe Garden', date: 'April 2022', img: '/gallery/events/cafe-garden-2022.jpg' },
  { title: 'DD2 Cafe', date: 'Mei 2022', img: '/gallery/events/cafe-mei-2022.jpg' },
  { title: 'Gielen Workshop', date: 'Maart 2022', img: '/gallery/events/gielen-workshop-2022.jpg' },
  { title: 'Superprix Carrera Cup Zolder', date: 'Juni 2022', img: '/gallery/events/zolder-2022.jpg' },
  { title: 'Rotary Event 2022', date: 'Oktober 2022', img: '/gallery/events/rotary-dining-2022.jpg' },
];

export default function EventsgalerijPage() {
  return (
    <div className="bg-[#080808] text-white">
      <Navbar activePath="/eventsgalerij" />

      {/* Page header */}
      <section className="dd2-grid-bg border-b border-[#262626] pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="mx-auto max-w-[1400px] px-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C9A84C]">DD2 Gallerij</p>
          <h1 className="mt-4 font-display text-[38px] sm:text-[52px] uppercase leading-[0.96] tracking-[-0.04em] md:text-[80px] lg:text-[108px]">
            <span className="block text-white">Onze events</span>
            <span className="block text-[#C9A84C]">in beeld</span>
          </h1>
          <p className="mt-8 max-w-2xl text-[15px] leading-[1.7] text-[#a3a3a3]">
            DD2 events: gezellig, mooi, lekker en... mét rendement voor iedere netwerker.
          </p>
        </div>
      </section>

      {/* Gallery grid */}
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
