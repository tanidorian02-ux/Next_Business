export type CountdownUnit = {
  label: string;
  value: string;
};

export type NavItem = {
  href: string;
  label: string;
  children?: NavItem[];
};

export type Pillar = {
  title: string;
  subtitle: string;
  image: string;
  href: string;
};

export type ThrowbackCard = {
  title: string;
  date: string;
  image: string;
  href: string;
};

export type FeaturedPartner = {
  title: string;
  subtitle: string;
  image: string;
  href: string;
};

export type NewsItem = {
  label: string;
  href: string;
};

export type Testimonial = {
  image: string;
  quote: string;
  name: string;
  company: string;
};

export const navItems: NavItem[] = [
  { href: '/dd2-connect', label: 'DD2 Netwerk' },
  { href: '/partners', label: 'Onze Partners' },
  { href: '/dd2-venue', label: 'Locatie Huren' },
  {
    href: '/kalender',
    label: 'Events & Media',
    children: [
      { href: '/kalender', label: 'Kalender' },
      { href: '/nieuws', label: 'Nieuws' },
      { href: '/eventsgalerij', label: 'Eventgalerij' },
      { href: '/dd2-media', label: 'DD2 Media' },
    ],
  },
  { href: '/contact', label: 'Contact' },
];

export const pillars: Pillar[] = [
  {
    title: 'Connect',
    subtitle: 'Het netwerk dat werkt',
    image: '/gallery/services/services-1.jpg',
    href: '/dd2-connect',
  },
  {
    title: 'Venue',
    subtitle: 'Uniek & state-of-the-art',
    image: '/gallery/services/services-2.jpg',
    href: '/dd2-venue',
  },
  {
    title: 'Media',
    subtitle: 'Event- & filmproducties',
    image: '/gallery/services/services-3.jpg',
    href: '/dd2-media',
  },
];

export const carouselSlides = [
  '/gallery/network/network-2.jpg',
  '/gallery/network/network-3.jpg',
  '/gallery/network/network-4.jpg',
  '/gallery/network/network-5.jpg',
  '/gallery/network/network-6.jpg',
  '/gallery/network/network-7.jpg',
  '/gallery/network/network-8.jpg',
  '/gallery/network/network-9.jpg',
  '/gallery/network/network-10.jpg',
  '/gallery/network/network-11.jpg',
];

export const throwbackCards: ThrowbackCard[] = [
  {
    title: 'DD2 OUTDOOR FESTIVAL – PLASAGE BEACHBAR',
    date: 'juni 29th, 2025',
    image: '/gallery/events/plasage-beachbar-2025.jpg',
    href: '/dd2-outdoor-festival-2025',
  },
  {
    title: 'DD2 AROUND THE WORLD IN 80 MINUTES',
    date: 'april 2nd, 2025',
    image: '/gallery/events/around-the-world-2025.jpg',
    href: '/dd2-around-the-world-in-80-minutes',
  },
  {
    title: 'DD2 ON TOUR BROUWERIJ MARTENS',
    date: 'december 30th, 2024',
    image: '/gallery/events/brouwerij-martens-2024.jpg',
    href: '/dd2-on-tour-brouwerij-martens',
  },
];

export const featuredPartners: FeaturedPartner[] = [
  {
    title: 'Gepersonaliseerde Kleding',
    subtitle: 'februari 10th, 2022',
    image: '/gallery/services/lexsellent.jpg',
    href: 'https://dd2.be/gepersonaliseerde-kleding/',
  },
  {
    title: 'Belgisch leger kiest voor veilige verwerking',
    subtitle: 'februari 4th, 2022',
    image: '/gallery/services/vanhees.jpg',
    href: 'https://dd2.be/belgisch-leger-kiest-voor-veilige-verwerking/',
  },
  {
    title: 'Sleep Design Matrassenmaker',
    subtitle: 'februari 3rd, 2022',
    image: '/gallery/services/sleepdesign.jpg',
    href: 'https://dd2.be/sleep-design-matrassenmaker/',
  },
];

export const trustedLogos = [
  '/logos/ACCOUNTING-CROWS.png',
  '/logos/ACOUSTX-2.png',
  '/logos/AM-GROEP.png',
  '/logos/APK-scaled.png',
  '/logos/AREGO-2.png',
  '/logos/ARGUS-ADVOCATEN.png',
  '/logos/BANK-VAN-BREDA.png',
  '/logos/BELFIUS.png',
  '/logos/BELISOL-scaled.png',
  '/logos/BROUWERIJ-MARTENS.png',
  '/logos/CLIMAGROUP-F.png',
  '/logos/COEMANS.COM-2.png',
  '/logos/COVAMO-2.png',
  '/logos/CREATIC.png',
  '/logos/LEXSELLENT-F.png',
  '/logos/LNS-F.png',
  '/logos/MONARD-LAW.png',
  '/logos/SD-WORX.png',
];

export const latestBusinessNews: NewsItem[] = [
  { label: 'DD2 OUTDOOR FESTIVAL - PLASAGE BEACHBAR', href: '/eventsgalerij' },
  { label: 'DD2 AROUND THE WORLD IN 80 MINUTES', href: '/nieuws' },
  { label: 'DD2 ON TOUR BROUWERIJ MARTENS', href: '/dd2-connect' },
  { label: 'DD2 FUTURE FORWARD 2042', href: '/nieuws' },
  { label: 'DD2 ON TOUR ZOLDER 22 AUG 2024', href: '/kalender' },
];

export const testimonials: Testimonial[] = [
  {
    image: '/gallery/profile/VALERIE-PROFIEL.jpg',
    quote:
      '"Het DD2 netwerk helpt ons om nieuwe contacten te leren kennen en beter te begrijpen waar iedereen dagelijks mee bezig is. Op deze manier hebben we al tal van interessante bedrijven leren kennen waar wij vandaag actief zaken mee doen."',
    name: 'Valerie Haesendonckx',
    company: 'SLEEP DESIGN',
  },
  {
    image: '/gallery/profile/DD2-TESTIMONIAL-.jpg',
    quote:
      '"Weten wat er leeft en wat de uitdagingen en noden zijn van de bedrijfsleiders van vandaag. Zo houden wij een vinger aan de pols in het DD2 netwerk. Via de verschillende creatieve netwerkevents van DD2 hebben wij al enkele mooie projecten mogen binnenhalen. Het is effectief een netwerk dat werkt!"',
    name: 'Bart Lambrecht',
    company: 'LNS',
  },
];

export const countdownTarget = new Date('2026-10-12T20:00:00+02:00');
