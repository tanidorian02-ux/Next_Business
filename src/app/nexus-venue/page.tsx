import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import PageHeader from '@/components/shared/PageHeader';
import CtaSection from '@/components/shared/CtaSection';
import SummarySlab from '@/components/shared/SummarySlab';
import { ArrowIcon, CheckIcon } from '@/components/shared/icons';

export const metadata = { title: 'NEXUS Venue | There Is No Place Like NEXUS' };

const eventTypes = [
  'Netwerkevents', 'Productlanceringen', 'Bedrijfspresentaties', 'Vergaderingen',
  'Klantenevents', 'Beurzen', 'Ontbijtvergaderingen', 'Personeelsfeesten',
  'Private dinings', 'Afterwork events', 'Seminaries', 'Congressen',
  'Proeverijen', 'Partner events',
];

const venuePhotos = [
  'interior-013', 'interior-023', 'interior-036', 'interior-050',
  'interior-075', 'interior-088', 'interior-099', 'interior-120',
];

const spaces = [
  {
    name: 'Main Room',
    text: 'De Main Room is het hart van NEXUS. De grote en volledige met high-end audiovisueel materiaal uitgeruste zaal maakt NEXUS ideaal voor al uw business activiteiten. Meer dan voldoende ruimte om succesvol zaken te doen.',
    highlights: [
      'Plaats voor 800 personen',
      'Bar aanwezig in de zaal',
      'In hoogte verstelbare DJ booth',
      'Professionele licht- en geluidsinstallatie',
    ],
  },
  {
    name: 'VIP Bar',
    text: 'Gasten ontvangen doen we bij NEXUS in stijl. Kosten noch moeite worden gespaard om elke gast een unieke beleving te garanderen. Naast onze Main Room beschikken we over een afzonderlijke VIP bar en een hypermoderne keuken.',
    highlights: [
      'Luxe VIP bar met aanpasbare verlichting',
      "Volledig uitgeruste bar met frigo's en koelruimte",
      'Gezellig lounge gedeelte aan de bar',
      'Mogelijkheid om VIP bar af te scheiden van de Main Room',
    ],
  },
  {
    name: 'Man Cave',
    text: 'Zaken doen is meer dan vergaderen alleen. De Man Cave is onze plek bij uitstek voor gezellige NEXUS afterwork events. Elkaar beter leren kennen in een ontspannen sfeer zorgt voor die extra gunfactor die nodig is in de zakenwereld.',
    highlights: [
      'Gezellige bar met een unieke vibe',
      'Diverse ontspanningsmogelijkheden voorzien',
      "Volledig uitgeruste bar met frigo's",
      'NEXUS afterwork bar voor ontspannen netwerken',
    ],
  },
  {
    name: 'Meeting Room',
    text: 'Brainstormen of vergaderen? Met of zonder ontbijt of lunch? Bij NEXUS zorgen we ervoor dat u in de beste omstandigheden kan werken. Het unieke kader maakt van uw sessie een exclusieve ervaring.',
    highlights: [
      'High-end audiovisuele faciliteiten',
      'Zowel voor klein als groot aantal deelnemers',
      'Diverse cateringmogelijkheden (ontbijt/lunch/brunch)',
      'Free Wifi overal aanwezig',
    ],
  },
  {
    name: 'Outdoor',
    text: 'Een stijlvolle receptie of culinair genieten van een barbecue in buitenlucht? Bij NEXUS kan het. In onze mooi aangelegde outdoor area maken we van elk moment een puur belevingsmoment.',
    highlights: [
      'Mooi aangelegde buitenomgeving',
      'Verschillende vuurkorven voor een stijlvolle BBQ',
      'Buitenmuziek aanwezig voor een gezellige sfeer',
      'Geïntegreerde zitbanken',
    ],
  },
];

const venueSummary = [
  {
    title: 'Voor business events',
    text: 'Ideaal voor productlanceringen, presentaties, seminars, personeelsfeesten en netwerkevents.',
  },
  {
    title: 'Alles op een plek',
    text: 'Zalen, bar, keuken, audiovisuele faciliteiten en sfeer zitten samen in een all-in locatie.',
  },
  {
    title: 'Ook voor partners',
    text: 'NEXUS business partners kunnen de locatie gebruiken met extra voordelen en kortingen.',
  },
];

const venueSteps = [
  'Vertel welk type event u wil organiseren.',
  'NEXUS bekijkt welke ruimte en opstelling het best past.',
  'U krijgt een concreet voorstel voor locatie, flow en beleving.',
];

export default function NEXUSVenuePage() {
  return (
    <div className="bg-[#080808] text-white">
      <Navbar activePath="/nexus-venue" />

      <PageHeader
        eyebrow="NEXUS Locatie"
        titleWhite="There is no"
        titleGold="place like NEXUS"
        description="Een unieke en inspirerende gloednieuwe business event locatie in Lommel met alle modernste technische en audiovisuele faciliteiten. Een all-in concept dat ieder bedrijfsevenement omtovert tot een succesvolle happening."
        primaryCta={{ label: 'Vraag info aan', href: '/contact' }}
        secondaryCta={{ label: 'Bekijk locatie', href: '/fotogalerij' }}
      />

      <SummarySlab items={venueSummary} />

      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
            <span className="text-white">Welke events kan u bij</span>
            <br />
            <span className="text-[#C9A84C]">NEXUS organiseren?</span>
          </h2>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {eventTypes.map((type) => (
              <div
                key={type}
                className="border border-[#262626] bg-[#0d0d0d] px-4 py-3 text-center text-[12px] uppercase tracking-[0.1em] text-[#a3a3a3] transition-colors duration-300 hover:border-[rgba(201,168,76,0.4)] hover:text-[#C9A84C]"
              >
                {type}
              </div>
            ))}
          </div>

          <div className="mt-10 border border-[rgba(201,168,76,0.3)] bg-[#0d0d0d] p-6 md:p-8">
            <p className="text-[14px] leading-[1.7] text-[#a3a3a3]">
              Wist u dat onze NEXUS business partners de NEXUS locatie kunnen huren voor al hun bedrijfsevenementen met een <span className="text-[#C9A84C]">grote korting</span>? Nog een van de vele voordelen van ons NEXUS Netwerk Partnership.
            </p>
            <a
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C9A84C] transition-opacity duration-300 hover:opacity-70"
            >
              Contacteer ons
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
            <span className="text-white">De </span>
            <span className="text-[#C9A84C]">locatie</span>
          </h2>

          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {venuePhotos.map((p) => (
              <div key={p} className="group overflow-hidden border border-[#262626]">
                <img
                  src={`/gallery/venue/${p}.jpg`}
                  alt="NEXUS venue"
                  className="h-36 w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0 sm:h-44"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          <a
            href="/fotogalerij"
            className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C9A84C] transition-opacity duration-300 hover:opacity-70"
          >
            Bekijk alle foto&apos;s
            <ArrowIcon />
          </a>
        </div>
      </section>

      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
            <span className="text-white">Onze </span>
            <span className="text-[#C9A84C]">ruimtes</span>
          </h2>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {spaces.map((space) => (
              <div
                key={space.name}
                className="border border-[#262626] bg-[#0d0d0d] p-6 transition-colors duration-300 hover:border-[rgba(201,168,76,0.3)] md:p-8"
              >
                <h3 className="font-display text-[24px] uppercase tracking-[-0.03em] text-[#C9A84C] md:text-[28px]">
                  {space.name}
                </h3>
                <p className="mt-4 text-[14px] leading-[1.7] text-[#a3a3a3]">{space.text}</p>
                <ul className="mt-5 space-y-2">
                  {space.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-[13px] leading-[1.55] text-[#737373]">
                      <CheckIcon />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
            <span className="text-white">NEXUS in </span>
            <span className="text-[#C9A84C]">vogelvlucht</span>
          </h2>
          <div className="mt-10 overflow-hidden border border-[#262626]">
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                src="https://www.youtube.com/embed/lMv5B-qVcDQ?wmode=transparent"
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="NEXUS Bedrijfsvoorstelling"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#C9A84C]">Volgende stap</p>
              <h2 className="mt-4 font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
                Van idee naar concreet event
              </h2>
            </div>
            <div className="space-y-3">
              {venueSteps.map((step, index) => (
                <div key={step} className="flex items-start gap-5 border border-[#262626] bg-[#0d0d0d] p-5">
                  <span className="font-display text-[28px] leading-none tracking-[-0.04em] text-[#C9A84C]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-1 text-[14px] leading-[1.65] text-[#a3a3a3]">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        heading={<>Interesse in onze locatie<br />voor uw volgend event?</>}
        ctaLabel="Neem contact op"
        ctaHref="/contact"
      />

      <Footer />
    </div>
  );
}
