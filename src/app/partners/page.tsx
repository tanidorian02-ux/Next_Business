import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import PartnersSection from '@/components/PartnersSection';

export const metadata = { title: 'NEXUS Partners | Bedrijvengids' };

export default function PartnersPage() {
  return (
    <div className="bg-[#080808] text-white">
      <Navbar activePath="/partners" />

      <section className="dd2-grid-bg border-b border-[#262626] pb-16 pt-32 md:pb-24 md:pt-40">
        <div className="mx-auto max-w-[1400px] px-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C9A84C]">NEXUS Partners</p>
          <h1 className="mt-4 font-display text-[38px] uppercase leading-[0.96] tracking-[-0.04em] sm:text-[52px] md:text-[80px] lg:text-[108px]">
            <span className="block text-white">Vind de juiste</span>
            <span className="block text-[#C9A84C]">ondernemer</span>
          </h1>
          <p className="mt-8 max-w-3xl text-[15px] leading-[1.7] text-[#a3a3a3]">
            Zoek gericht in het NEXUS netwerk op naam, sector of expertise. Zo wordt
            de partnerslijst geen lange muur van logo&apos;s, maar een bruikbaar
            vertrekpunt om de juiste bedrijven sneller te vinden.
          </p>
        </div>
      </section>

      <PartnersSection />

      <Footer />
    </div>
  );
}
