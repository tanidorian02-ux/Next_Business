import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import { ArrowIcon, CheckIcon } from '@/components/shared/icons';

export const metadata = { title: 'Info Partner | Word DD2 Business Partner' };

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
    text: 'Per jaar organiseert DD2 3 grote thema netwerkevents waar u en uw (business)partner worden uitgenodigd om de andere DD2 partners op diverse manieren beter kan leren kennen.',
    items: [
      'Toegang tot 3 grote thema events per jaar',
      'Steeds voor 2 (business)personen',
      'Verrassende en unieke thematische events',
      'Heerlijk eten en drinken inbegrepen',
    ],
  },
  {
    title: '24H van Zolder VIP Experience',
    subtitle: 'Snelheid, actie en duizelingwekkende acceleraties vanop de 1e rij.',
    text: 'Als DD2 partner heeft u het privilege om dit succesvolle spektakel vanop de eerste rij te beleven. In samenwerking met onze Key-Partner Derdaele+ wordt u gedurende het hele weekend in de watten gelegd.',
    items: [
      'DD2 On Tour netwerkavond tijdens de avondtrainingen',
      'Behind-the-scenes experience bij Belgium Racing',
      '2 VIP tickets in de VIP tent van Derdaele+',
      'Heerlijk eten en drinken inbegrepen',
    ],
  },
  {
    title: '4 × DD2 Café per jaar',
    subtitle: 'Gezellig, persoonlijk en ongedwongen zaken doen.',
    text: 'In onze DD2 Man Cave organiseren we 4x per jaar een DD2 netwerkcafe. Ondernemers zijn vrij om aanwezig te zijn in een losse, aangename maar vooral persoonlijke sfeer.',
    items: [
      'Toegang tot 4 DD2 Café\'s per jaar',
      'Steeds voor 2 (business)personen',
      'Speciale edities: Garden Edition / Key-note Edition',
      'Table bites, finger food & drinks inbegrepen',
    ],
  },
  {
    title: '3 × DD2 On Tour',
    subtitle: 'Het DD2 netwerk bij u op bezoek.',
    text: 'Met DD2 On Tour brengen we het DD2 netwerk naar uw bedrijf. De focus is om u als partner nog beter te leren kennen en te ontdekken wat u als ondernemer drijft.',
    items: [
      '3 DD2 On Tour events per jaar',
      'Steeds verrassend, leerrijk en boeiend',
      'Leer een ondernemer en zijn bedrijf volledig kennen',
      'DD2 zorgt voor de volledige organisatie',
    ],
  },
  {
    title: 'DD2 Start 2 Connect',
    subtitle: 'Een vliegende start voor u en uw bedrijf.',
    text: 'De snelste, makkelijkste en meest efficiënte manier om uzelf en uw bedrijf voor te stellen aan andere DD2 partners. Voor aanvang van elk DD2 Café.',
    items: [
      '4 Start 2 Connect events per jaar',
      'Stel uw bedrijf voor aan max. 20 ondernemers',
      'Toegang tot aansluitend DD2 Café',
      'Ondersteuning van het DD2 Media Team',
    ],
  },
  {
    title: 'Visibiliteit voor uw bedrijf',
    subtitle: 'Offline en online zichtbaar voor een maximale impact.',
    text: 'Bij DD2 laten we zien wie u bent. Niet alleen het bedrijf, maar ook de drijvende kracht achter die top-producten en/of diensten.',
    items: [
      'Uw bedrijfslogo op het interne DD2 videosysteem',
      'Mogelijkheid tot 1 min. bedrijfsvideo op 2 schermen',
      'Persoonlijke online bedrijfspagina op DD2 platform',
      'Bedrijfsexposure via Social Media van DD2',
    ],
  },
];

export default function InfoPartnerPage() {
  return (
    <div className="bg-[#080808] text-white">
      <Navbar activePath="/info-partner" />

      {/* Page header */}
      <section className="dd2-grid-bg border-b border-[#262626] pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="mx-auto max-w-[1400px] px-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C9A84C]">DD2 Connect</p>
          <h1 className="mt-4 font-display text-[38px] sm:text-[52px] uppercase leading-[0.96] tracking-[-0.04em] md:text-[80px] lg:text-[108px]">
            <span className="block text-white">Word DD2</span>
            <span className="block text-[#C9A84C]">Business Partner</span>
          </h1>
          <p className="mt-8 max-w-2xl text-[15px] leading-[1.7] text-[#a3a3a3]">
            Als opportuniteiten niet komen aankloppen, bouw dan een deur.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="border-b border-[#262626]">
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
              Beste ondernemer, netwerken is duurzame relaties opbouwen met andere bedrijven zodat je steeds top-of-mind blijft. Bij DD2 zetten wij als netwerkorganisatie maximaal in om uw bedrijf te connecteren met tal van opportuniteiten in ons DD2 netwerk.
            </p>
          </div>
        </div>
      </section>

      {/* Voordelen van netwerken */}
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

      {/* Het DD2 Connect Partnership */}
      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <div className="mb-16 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
              <span className="text-white">Het DD2 Connect</span>
              <br />
              <span className="text-[#C9A84C]">Partnership</span>
            </h2>
            <p className="text-[15px] leading-[1.7] text-[#a3a3a3]">
              Het Partnership bij DD2 betekent tal van interessante contactmomenten met ondernemers en ondersteuning op online- en offline visibiliteit.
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

      {/* Pricing */}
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
                  De grootste kost is het NIET investeren in opportuniteiten. Bij DD2 sparen wij kosten noch moeite om u als ondernemers op een unieke, leuke maar ook doordachte manier samen te brengen.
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

      {/* CTA */}
      <section className="bg-[#C9A84C]">
        <div className="mx-auto max-w-[1400px] px-6 py-16 md:py-20">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-display text-[28px] uppercase leading-[1.02] tracking-[-0.04em] text-[#080808] md:text-[40px]">
                Ja, ik wil DD2 business<br />partner worden.
              </h2>
              <p className="mt-3 max-w-lg text-[14px] leading-[1.6] text-[#3a3a3a]">
                Bent u overtuigd? Neem contact op en onze medewerkers nemen spoedig contact met u op. We heten u alvast WELKOM.
              </p>
            </div>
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
