import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import { ArrowIcon, CalendarIcon } from '@/components/shared/icons';

export const metadata = { title: 'NEXUS On Tour Craft Brewery' };

export default function BrouwerijMartensPage() {
  return (
    <div className="bg-[#080808] text-white">
      <Navbar activePath="/eventsgalerij" />

      <section className="dd2-grid-bg border-b border-[#262626] pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="mx-auto max-w-[1400px] px-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C9A84C]">NEXUS On Tour</p>
          <h1 className="mt-4 font-display text-[38px] uppercase leading-[0.96] tracking-[-0.04em] sm:text-[52px] md:text-[80px] lg:text-[100px]">
            <span className="block text-white">NEXUS On Tour</span>
            <span className="block text-[#C9A84C]">Craft Brewery</span>
          </h1>
          <p className="mt-6 inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.18em] text-[#C9A84C]">
            <CalendarIcon />
            december 30th, 2024
          </p>
          <p className="mt-8 max-w-3xl text-[15px] leading-[1.7] text-[#a3a3a3]">
            Een exclusieve blik achter de schermen bij Craft Brewery, waar
            ondernemerschap, traditie en innovatie samenkwamen.
          </p>
        </div>
      </section>

      <section className="border-b border-[#262626]">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-20 md:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="dd2-media-frame aspect-[16/11]">
            <img
              src="/gallery/events/brouwerij-martens-2024.jpg"
              alt="NEXUS On Tour Craft Brewery"
              className="dd2-media-image"
            />
          </div>
          <div>
            <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
              Achter de schermen bij ondernemers
            </h2>
            <div className="mt-6 space-y-5 text-[15px] leading-[1.7] text-[#a3a3a3]">
              <p>
                Met NEXUS On Tour brengt het netwerk ondernemers naar bijzondere
                bedrijven, zodat ze niet alleen elkaar maar ook elkaars verhaal leren kennen.
              </p>
              <p>
                Bij de Craft Brewery stond vakmanschap centraal: een familiebedrijf
                met rijke traditie, schaal en internationale ambitie.
              </p>
            </div>
            <a href="/eventsgalerij" className="dd2-link mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C9A84C]">
              Terug naar eventgalerij
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
