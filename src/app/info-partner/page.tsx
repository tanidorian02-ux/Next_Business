import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import PageHeader from '@/components/shared/PageHeader';
import CtaSection from '@/components/shared/CtaSection';
import { CheckIcon } from '@/components/shared/icons';

export const metadata = { title: 'Partner Worden | NEXUS Business Partner' };

const networkingBenefits = [
  { title: 'Vergroot uw kansen', text: 'De beste kansen worden vaak binnen eigen netwerk gedeeld, vaak voor ze zelfs naar buiten komen.' },
  { title: 'Win-Win', text: 'Iemand anders helpen op termijn heeft ook een positief effect op uw eigen voordelen op lange termijn.' },
  { title: 'Zichtbaarheid', text: 'Zien en gezien worden door de juiste mensen. Via uw contacten wordt u de persoon die iedereen kent.' },
  { title: 'Kennis', text: 'Een netwerk is een uitstekende bron van ideeën en opportuniteiten. Blijf op de hoogte van wat er speelt.' },
  { title: 'Advies', text: 'Kom in contact met succesvolle mensen die TOP zijn in hun vakgebied. Advies inwinnen is van onschatbare waarde.' },
];

const partnerships = [
  {
    title: '3 Grote Thema Netwerkevents',
    subtitle: 'Steeds verrassend, uniek en vooral doeltreffend.',
    text: 'Per jaar organiseert NEXUS 3 grote thema netwerkevents waar u en uw (business)partner worden uitgenodigd om de andere NEXUS partners op diverse manieren beter kan leren kennen.',
    items: [
      'Toegang tot 3 grote thema events per jaar',
      'Steeds voor 2 (business)personen',
      'Verrassende en unieke thematische events',
      'Heerlijk eten en drinken inbegrepen',
    ],
  },
  {
    title: '24H Circuit Racing VIP Experience',
    subtitle: 'Snelheid, actie en duizelingwekkende acceleraties vanop de 1e rij.',
    text: 'Als NEXUS partner heeft u het privilege om dit spektakel vanop de eerste rij te beleven. In samenwerking met onze Key-Partner Apex+ wordt u gedurende het hele weekend in de watten gelegd.',
    items: [
      'NEXUS On Tour netwerkavond tijdens de avondtrainingen',
      'Behind-the-scenes experience bij het racing team',
      '2 VIP tickets in de exclusieve hospitality tent van Apex+',
      'Heerlijk eten en drinken inbegrepen',
    ],
  },
  {
    title: '4 × NEXUS Café per jaar',
    subtitle: 'Gezellig, persoonlijk en ongedwongen zaken doen.',
    text: 'In onze NEXUS Man Cave organiseren we 4x per jaar een NEXUS netwerkcafe. Ondernemers zijn vrij om aanwezig te zijn in een losse, aangename maar vooral persoonlijke sfeer.',
    items: [
      "Toegang tot 4 NEXUS Café's per jaar",
      'Steeds voor 2 (business)personen',
      'Speciale edities: Garden Edition / Key-note Edition',
      'Table bites, finger food & drinks inbegrepen',
    ],
  },
  {
    title: '3 × NEXUS On Tour',
    subtitle: 'Het NEXUS netwerk bij u op bezoek.',
    text: 'Met NEXUS On Tour brengen we het NEXUS netwerk naar uw bedrijf. De focus is om u als partner nog beter te leren kennen en te ontdekken wat u als ondernemer drijft.',
    items: [
      '3 NEXUS On Tour events per jaar',
      'Steeds verrassend, leerrijk en boeiend',
      'Leer een ondernemer en zijn bedrijf volledig kennen',
      'NEXUS zorgt voor de volledige organisatie',
    ],
  },
  {
    title: 'NEXUS Start 2 Connect',
    subtitle: 'Een vliegende start voor u en uw bedrijf.',
    text: 'De snelste, makkelijkste en meest efficiënte manier om uzelf en uw bedrijf voor te stellen aan andere NEXUS partners. Voor aanvang van elk NEXUS Café.',
    items: [
      '4 Start 2 Connect events per jaar',
      'Stel uw bedrijf voor aan max. 20 ondernemers',
      'Toegang tot aansluitend NEXUS Café',
      'Ondersteuning van het NEXUS Media Team',
    ],
  },
  {
    title: 'Visibiliteit voor uw bedrijf',
    subtitle: 'Offline en online zichtbaar voor een maximale impact.',
    text: 'Bij NEXUS laten we zien wie u bent. Niet alleen het bedrijf, maar ook de drijvende kracht achter die top-producten en/of diensten.',
    items: [
      'Uw bedrijfslogo op het interne NEXUS videosysteem',
      'Mogelijkheid tot 1 min. bedrijfsvideo op 2 schermen',
      'Persoonlijke online bedrijfspagina op NEXUS platform',
      'Bedrijfsexposure via Social Media van NEXUS',
    ],
  },
];

const partnerSummary = [
  {
    label: 'Events',
    value: '10+',
    text: 'Thema-events, NEXUS Cafe, On Tour momenten en partner events per jaar.',
  },
  {
    label: 'Toegang',
    value: '2',
    text: 'De formule is voorzien voor twee business personen per partnerbedrijf.',
  },
  {
    label: 'Investering',
    value: 'EUR 4.000',
    text: 'Jaarlijkse partnerbijdrage, exclusief BTW.',
  },
];

const partnerSteps = [
  'U vraagt info aan via contact.',
  'NEXUS bekijkt samen met u of het netwerk bij uw bedrijf past.',
  'Na bevestiging wordt uw bedrijf zichtbaar binnen het netwerk en de events.',
];

export default function InfoPartnerPage() {
  return (
    <div className="bg-[#080808] text-white">
      <Navbar activePath="/info-partner" />

      <PageHeader
        eyebrow="Partner Worden"
        titleWhite="Word NEXUS"
        titleGold="Business Partner"
        description="Alles wat u moet weten om NEXUS business partner te worden: wat er inbegrepen is, welke events u krijgt, hoeveel het kost en hoe u de volgende stap zet."
        primaryCta={{ label: 'Bekijk formule', href: '#partnership' }}
        secondaryCta={{ label: 'Eerst netwerk begrijpen', href: '/nexus-connect' }}
      />

      <section className="border-b border-[#262626] bg-[#0b0b0b]">
        <div className="mx-auto max-w-[1400px] px-6 py-14 md:py-20">
          <div className="grid gap-4 md:grid-cols-3">
            {partnerSummary.map((item) => (
              <article key={item.label} className="border border-[#262626] bg-[#080808] p-6">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#737373]">
                  {item.label}
                </p>
                <div className="mt-3 font-display text-[34px] uppercase leading-none tracking-[-0.04em] text-[#C9A84C]">
                  {item.value}
                </div>
                <p className="mt-4 text-[13px] leading-[1.65] text-[#a3a3a3]">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="partnership" className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
                <span className="text-white">Netwerken is meer dan</span>
                <br />
                <span className="text-[#C9A84C]">contacten verzamelen</span>
              </h2>
            </div>
            <p className="text-[15px] leading-[1.7] text-[#a3a3a3]">
              Beste ondernemer, netwerken is duurzame relaties opbouwen met andere bedrijven zodat je steeds top-of-mind blijft. Bij NEXUS zetten wij als netwerkorganisatie maximaal in om uw bedrijf te connecteren met tal van opportuniteiten in ons NEXUS netwerk.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
            <span className="text-white">Voordelen van</span>{' '}
            <span className="text-[#C9A84C]">netwerken</span>
          </h2>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {networkingBenefits.map((item, i) => (
              <div
                key={item.title}
                className="border border-[#262626] bg-[#0d0d0d] p-6 transition-colors duration-300 hover:border-[rgba(201,168,76,0.3)]"
              >
                <span className="font-display text-[40px] leading-none tracking-[-0.04em] text-[rgba(201,168,76,0.2)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-[18px] uppercase tracking-[-0.02em] text-[#C9A84C]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[13px] leading-[1.65] text-[#a3a3a3]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
              <span className="text-white">Het NEXUS Connect</span>
              <br />
              <span className="text-[#C9A84C]">Partnership</span>
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#a3a3a3]">
              Dit is de concrete partnerformule: de contactmomenten, zichtbaarheid
              en ondersteuning die inbegrepen zijn in het NEXUS partnership.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {partnerships.map((p) => (
              <div
                key={p.title}
                className="border border-[#262626] bg-[#0d0d0d] p-6 transition-colors duration-300 hover:border-[rgba(201,168,76,0.3)] md:p-8"
              >
                <h3 className="font-display text-[22px] uppercase tracking-[-0.03em] text-white md:text-[26px]">
                  {p.title}
                </h3>
                <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#C9A84C]">
                  {p.subtitle}
                </p>
                <p className="mt-4 text-[13px] leading-[1.65] text-[#a3a3a3]">{p.text}</p>
                <ul className="mt-5 space-y-2">
                  {p.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[13px] leading-[1.55] text-[#737373]">
                      <CheckIcon />
                      {item}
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
          <div className="border border-[#C9A84C] bg-[#0d0d0d] p-8 md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#C9A84C]">Investering</p>
                <h2 className="mt-3 font-display text-[28px] uppercase leading-[1.02] tracking-[-0.04em] text-white md:text-[38px]">
                  Een investering met rentabiliteit
                </h2>
                <p className="mt-4 max-w-xl text-[14px] leading-[1.7] text-[#a3a3a3]">
                  De grootste kost is het NIET investeren in opportuniteiten. Bij NEXUS sparen wij kosten noch moeite om u als ondernemers op een unieke, leuke maar ook doordachte manier samen te brengen.
                </p>
              </div>
              <div className="text-center lg:text-right">
                <p className="font-display text-[52px] leading-none tracking-[-0.04em] text-[#C9A84C] md:text-[64px]">
                  €4.000
                </p>
                <p className="mt-2 text-[12px] uppercase tracking-[0.14em] text-[#737373]">
                  excl. BTW / jaar / 2 personen
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#C9A84C]">Zo wordt u partner</p>
              <h2 className="mt-4 font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
                Een duidelijk traject naar deelname
              </h2>
            </div>
            <div className="space-y-3">
              {partnerSteps.map((step, index) => (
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
        heading={<>Ja, ik wil NEXUS business<br />partner worden.</>}
        subtitle="Bent u overtuigd? Neem contact op en onze medewerkers nemen spoedig contact met u op. We heten u alvast WELKOM."
        ctaLabel="Neem contact op"
        ctaHref="/contact"
      />

      <Footer />
    </div>
  );
}
