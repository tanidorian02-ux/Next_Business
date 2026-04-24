import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import { ArrowIcon, CheckIcon } from '@/components/shared/icons';

export const metadata = { title: 'DD2 Venue | There Is No Place Like DD2' };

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
    text: 'De Main Room is het hart van DD2. De grote en volledige met high-end audiovisueel materiaal uitgeruste zaal maakt DD2 ideaal voor al uw business activiteiten. Meer dan voldoende ruimte om succesvol zaken te doen.',
    highlights: [
      'Plaats voor 800 personen',
      'Bar aanwezig in de zaal',
      'In hoogte verstelbare DJ booth',
      'Professionele licht- en geluidsinstallatie',
    ],
  },
  {
    name: 'VIP Bar',
    text: 'Gasten ontvangen doen we bij DD2 in stijl. Kosten noch moeite worden gespaard om elke gast een unieke beleving te garanderen. Naast onze Main Room beschikken we over een afzonderlijke VIP bar en een hypermoderne keuken.',
    highlights: [
      'Luxe VIP bar met aanpasbare verlichting',
      'Volledig uitgeruste bar met frigo\'s en koelruimte',
      'Gezellig lounge gedeelte aan de bar',
      'Mogelijkheid om VIP bar af te scheiden van de Main Room',
    ],
  },
  {
    name: 'Man Cave',
    text: 'Zaken doen is meer dan vergaderen alleen. De Man Cave is onze plek bij uitstek voor gezellige DD2 afterwork events. Elkaar beter leren kennen in een ontspannen sfeer zorgt voor die extra gunfactor die nodig is in de zakenwereld.',
    highlights: [
      'Gezellige bar met een unieke vibe',
      'Diverse ontspanningsmogelijkheden voorzien',
      'Volledig uitgeruste bar met frigo\'s',
      'DD2 afterwork bar voor ontspannen netwerken',
    ],
  },
  {
    name: 'Meeting Room',
    text: 'Brainstormen of vergaderen? Met of zonder ontbijt of lunch? Bij DD2 zorgen we ervoor dat u in de beste omstandigheden kan werken. Het unieke kader maakt van uw sessie een exclusieve ervaring.',
    highlights: [
      'High-end audiovisuele faciliteiten',
      'Zowel voor klein als groot aantal deelnemers',
      'Diverse cateringmogelijkheden (ontbijt/lunch/brunch)',
      'Free Wifi overal aanwezig',
    ],
  },
  {
    name: 'Outdoor',
    text: 'Een stijlvolle receptie of culinair genieten van een barbecue in buitenlucht? Bij DD2 kan het. In onze mooi aangelegde outdoor area maken we van elk moment een puur belevingsmoment.',
    highlights: [
      'Mooi aangelegde buitenomgeving',
      'Verschillende vuurkorven voor een stijlvolle BBQ',
      'Buitenmuziek aanwezig voor een gezellige sfeer',
      'Geïntegreerde zitbanken',
    ],
  },
];

export default function DD2VenuePage() {
  return (
    <div className="bg-[#080808] text-white">
      <Navbar activePath="/dd2-venue" />

      {/* Page header */}
      <section className="dd2-grid-bg border-b border-[#262626] pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="mx-auto max-w-[1400px] px-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C9A84C]">DD2 Locatie</p>
          <h1 className="mt-4 font-display text-[38px] sm:text-[52px] uppercase leading-[0.96] tracking-[-0.04em] md:text-[80px] lg:text-[108px]">
            <span className="block text-white">There is no</span>
            <span className="block text-[#C9A84C]">place like DD2</span>
          </h1>
          <p className="mt-8 max-w-3xl text-[15px] leading-[1.7] text-[#a3a3a3]">
            Een unieke en inspirerende gloednieuwe business event locatie in Lommel met alle modernste technische en audiovisuele faciliteiten. Een all-in concept dat ieder bedrijfsevenement omtovert tot een succesvolle happening.
          </p>
        </div>
      </section>

      {/* Event types */}
      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
            <span className="text-white">Welke events kan u bij</span>
            <br />
            <span className="text-[#C9A84C]">DD2 organiseren?</span>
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
              Wist u dat onze DD2 business partners de DD2 locatie kunnen huren voor al hun bedrijfsevenementen met een <span className="text-[#C9A84C]">grote korting</span>? Nog een van de vele voordelen van ons DD2 Netwerk Partnership.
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

      {/* Venue photos */}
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
                  alt={`DD2 venue`}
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

      {/* Spaces */}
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

      {/* Video */}
      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
            <span className="text-white">DD2 in </span>
            <span className="text-[#C9A84C]">vogelvlucht</span>
          </h2>
          <div className="mt-10 border border-[#262626] overflow-hidden">
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                src="https://www.youtube.com/embed/lMv5B-qVcDQ?wmode=transparent"
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="DD2 Bedrijfsvoorstelling"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#C9A84C]">
        <div className="mx-auto max-w-[1400px] px-6 py-16 md:py-20">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <h2 className="font-display text-[28px] uppercase leading-[1.02] tracking-[-0.04em] text-[#080808] md:text-[40px]">
              Interesse in onze locatie<br />voor uw volgend event?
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
