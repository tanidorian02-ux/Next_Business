import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import { ArrowIcon } from '@/components/shared/icons';

export const metadata = { title: 'DD2 Connect | Het Netwerk Dat Werkt' };

const benefits = [
  'B2B business platform in een unieke en exclusieve omgeving',
  '4 high-level thema events inclusief volledige catering per jaar (2 personen)',
  '4 intieme afterwork netwerk events (DD2-Café) inclusief fingerfood en drank per jaar',
  'Reeds meer dan 175 succesvolle business partners die u graag willen leren kennen',
  'Unieke exposure van uw bedrijf op digitale en on-site communicatiekanalen',
  'In-house creatieve en professionele event-, marketing-, photo- & videopartner tegen gereduceerd tarief',
  'Diverse kortingen op producten en/of diensten van aangesloten DD2 partners',
];

const networkImages = [
  'network', 'network-2', 'network-3', 'network-4', 'network-5',
  'network-6', 'network-7', 'network-8', 'network-9', 'network-10', 'network-11',
];

export default function DD2ConnectPage() {
  return (
    <div className="bg-[#080808] text-white">
      <Navbar activePath="/dd2-connect" />

      {/* Page header */}
      <section className="dd2-grid-bg border-b border-[#262626] pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="mx-auto max-w-[1400px] px-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C9A84C]">DD2 Netwerk</p>
          <h1 className="mt-4 font-display text-[38px] sm:text-[52px] uppercase leading-[0.96] tracking-[-0.04em] md:text-[80px] lg:text-[108px]">
            <span className="block text-white">Het netwerk</span>
            <span className="block text-[#C9A84C]">dat werkt</span>
          </h1>
          <p className="mt-8 max-w-2xl text-[15px] leading-[1.7] text-[#a3a3a3]">
            Maximaal connecteren met andere ondernemers en bedrijven in een unieke en exclusieve locatie.
          </p>
        </div>
      </section>

      {/* Quote */}
      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <div className="border-l-2 border-[#C9A84C] pl-8 md:pl-12">
            <p className="font-display text-[22px] uppercase leading-[1.2] tracking-[-0.03em] text-[#C9A84C] md:text-[32px]">
              &ldquo;Of je stapt mee in de toekomst,<br />of je wordt een dinosaurus.&rdquo;
            </p>
            <p className="mt-6 max-w-3xl text-[15px] leading-[1.7] text-[#a3a3a3]">
              Het DD2 netwerk is uniek. Maximaal connecteren met andere ondernemers en bedrijven in een unieke en exclusieve locatie vormt het fundament van het DD2 netwerk. Een combinatie van high-end party&apos;s en gezellige afterwork events zorgen ervoor dat u de andere DD2 partners snel en op een aangename manier kan leren kennen.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <h2 className="font-display text-[36px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[52px]">
            <span className="text-white">Voordelen van het</span>{' '}
            <span className="text-[#C9A84C]">DD2 Partnership</span>
          </h2>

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

      {/* Network gallery */}
      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <h2 className="font-display text-[36px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[52px]">
            <span className="text-white">Het DD2 Netwerk</span>{' '}
            <span className="text-[#C9A84C]">in Beeld</span>
          </h2>

          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {networkImages.map((img) => (
              <div key={img} className="overflow-hidden border border-[#262626]">
                <img
                  src={`/gallery/network/${img}.jpg`}
                  alt={`DD2 netwerk`}
                  className="h-40 w-full object-cover transition-transform duration-500 hover:scale-105 md:h-52"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why DD2 */}
      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#C9A84C]">Waarom DD2?</p>
              <h2 className="mt-4 font-display text-[36px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[52px]">
                <span className="block text-white">Uniek in zijn</span>
                <span className="block text-[#C9A84C]">combinatie</span>
              </h2>
            </div>
            <div className="space-y-5 text-[15px] leading-[1.7] text-[#a3a3a3]">
              <p>
                Bij DD2 combineren we een eigen netwerk, een eigen locatie én een eigen intern eventbureau. Wenst u als bedrijf een productlancering te organiseren? Dat kan perfect bij DD2… en in stijl!
              </p>
              <p>
                Bij DD2 geloven we dat het makkelijker is om zaken te doen als je de andere partij beter kent. Vandaar dat wij bij het DD2 netwerk inzetten om op elk event de juiste vibe te creëren zodat het leuk én interessant is om te netwerken.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#C9A84C]">
        <div className="mx-auto max-w-[1400px] px-6 py-16 md:py-20">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] text-[#080808] md:text-[44px]">
              Klaar om deel uit te maken<br />van het DD2 netwerk?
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
