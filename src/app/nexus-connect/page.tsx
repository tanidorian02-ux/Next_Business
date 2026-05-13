import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import PageHeader from '@/components/shared/PageHeader';
import CtaSection from '@/components/shared/CtaSection';
import SummarySlab from '@/components/shared/SummarySlab';

export const metadata = { title: 'NEXUS Connect | Het Netwerk Dat Werkt' };

const benefits = [
  'B2B business platform in een unieke en exclusieve omgeving',
  '4 high-level thema events inclusief volledige catering per jaar (2 personen)',
  '4 intieme afterwork netwerk events (NEXUS-Café) inclusief fingerfood en drank per jaar',
  'Reeds meer dan 175 succesvolle business partners die u graag willen leren kennen',
  'Unieke exposure van uw bedrijf op digitale en on-site communicatiekanalen',
  'In-house creatieve en professionele event-, marketing-, photo- & videopartner tegen gereduceerd tarief',
  'Diverse kortingen op producten en/of diensten van aangesloten NEXUS partners',
];

const networkImages = [
  'network', 'network-2', 'network-3', 'network-4', 'network-5',
  'network-6', 'network-7', 'network-8', 'network-9', 'network-10', 'network-11',
];

const networkSummary = [
  {
    title: 'Ontmoeten',
    text: 'Regelmatige events brengen ondernemers samen in een informele maar doelgerichte setting.',
  },
  {
    title: 'Vertrouwen opbouwen',
    text: 'Door elkaar beter te leren kennen ontstaat sneller vertrouwen en meer zakelijke gunfactor.',
  },
  {
    title: 'Business activeren',
    text: 'Het netwerk helpt opportuniteiten zichtbaar maken, delen en omzetten naar concrete contacten.',
  },
];

export default function NEXUSConnectPage() {
  return (
    <div className="bg-[#080808] text-white">
      <Navbar activePath="/nexus-connect" />

      <PageHeader
        eyebrow="NEXUS Netwerk"
        titleWhite="Het netwerk"
        titleGold="dat werkt"
        description="Begrijp hoe het NEXUS netwerk werkt: wie u ontmoet, welke events u meemaakt en waarom de juiste contacten sneller tot concrete business leiden."
        primaryCta={{ label: 'Partner worden', href: '/info-partner' }}
        secondaryCta={{ label: 'Bekijk partners', href: '/partners' }}
      />

      <SummarySlab items={networkSummary} />

      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <div className="border-l-2 border-[#C9A84C] pl-8 md:pl-12">
            <p className="font-display text-[22px] uppercase leading-[1.2] tracking-[-0.03em] text-[#C9A84C] md:text-[32px]">
              &ldquo;Of je stapt mee in de toekomst,<br />of je wordt een dinosaurus.&rdquo;
            </p>
            <p className="mt-6 max-w-3xl text-[15px] leading-[1.7] text-[#a3a3a3]">
              Het NEXUS netwerk is uniek. Maximaal connecteren met andere ondernemers en bedrijven in een unieke en exclusieve locatie vormt het fundament van het NEXUS netwerk. Een combinatie van high-end party&apos;s en gezellige afterwork events zorgen ervoor dat u de andere NEXUS partners snel en op een aangename manier kan leren kennen.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <h2 className="font-display text-[36px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[52px]">
            <span className="text-white">Wat maakt het</span>{' '}
            <span className="text-[#C9A84C]">netwerk waardevol?</span>
          </h2>
          <p className="mt-5 max-w-3xl text-[15px] leading-[1.7] text-[#a3a3a3]">
            Deze pagina legt de waarde van het netwerk uit. Wie de volledige
            formule, prijs en voorwaarden wil bekijken, kan daarna gericht
            doorgaan naar Partner Worden.
          </p>

          <div className="mt-12 space-y-3">
            {benefits.map((benefit, i) => (
              <div
                key={benefit}
                className="flex items-start gap-6 border border-[#262626] bg-[#0d0d0d] px-6 py-5 transition-colors duration-300 hover:border-[rgba(201,168,76,0.3)]"
              >
                <span className="font-display text-[28px] leading-none tracking-[-0.04em] text-[#C9A84C] md:text-[36px]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="mt-1 text-[14px] leading-[1.65] text-[#a3a3a3] md:text-[15px]">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <h2 className="font-display text-[36px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[52px]">
            <span className="text-white">Het NEXUS Netwerk</span>{' '}
            <span className="text-[#C9A84C]">in Beeld</span>
          </h2>

          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {networkImages.map((img) => (
              <div key={img} className="overflow-hidden border border-[#262626]">
                <img
                  src={`/gallery/network/${img}.jpg`}
                  alt="NEXUS netwerk"
                  className="h-40 w-full object-cover transition-transform duration-500 hover:scale-105 md:h-52"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#C9A84C]">Waarom NEXUS?</p>
              <h2 className="mt-4 font-display text-[36px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[52px]">
                <span className="block text-white">Uniek in zijn</span>
                <span className="block text-[#C9A84C]">combinatie</span>
              </h2>
            </div>
            <div className="space-y-5 text-[15px] leading-[1.7] text-[#a3a3a3]">
              <p>
                Bij NEXUS combineren we een eigen netwerk, een eigen locatie én een eigen intern eventbureau. Wenst u als bedrijf een productlancering te organiseren? Dat kan perfect bij NEXUS… en in stijl!
              </p>
              <p>
                Bij NEXUS geloven we dat het makkelijker is om zaken te doen als je de andere partij beter kent. Vandaar dat wij bij het NEXUS netwerk inzetten om op elk event de juiste vibe te creëren zodat het leuk én interessant is om te netwerken.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        heading={<>Wil je weten wat het<br />partnership concreet inhoudt?</>}
        ctaLabel="Bekijk Partner Worden"
        ctaHref="/info-partner"
      />

      <Footer />
    </div>
  );
}
