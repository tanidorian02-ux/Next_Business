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
  { href: '/nexus-connect', label: 'NEXUS Netwerk' },
  { href: '/partners', label: 'Onze Partners' },
  { href: '/nexus-venue', label: 'Locatie Huren' },
  {
    href: '/kalender',
    label: 'Events & Media',
    children: [
      { href: '/kalender', label: 'Kalender' },
      { href: '/nieuws', label: 'Nieuws' },
      { href: '/eventsgalerij', label: 'Eventgalerij' },
      { href: '/nexus-media', label: 'NEXUS Media' },
    ],
  },
  { href: '/contact', label: 'Contact' },
];

export const pillars: Pillar[] = [
  {
    title: 'Connect',
    subtitle: 'Het netwerk dat werkt',
    image: '/gallery/services/services-1.jpg',
    href: '/nexus-connect',
  },
  {
    title: 'Venue',
    subtitle: 'Uniek & state-of-the-art',
    image: '/gallery/services/services-2.jpg',
    href: '/nexus-venue',
  },
  {
    title: 'Media',
    subtitle: 'Event- & filmproducties',
    image: '/gallery/services/services-3.jpg',
    href: '/nexus-media',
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
    title: 'NEXUS OUTDOOR FESTIVAL – LAKESIDE SUMMER PARTY',
    date: 'juni 29th, 2025',
    image: '/gallery/events/plasage-beachbar-2025.jpg',
    href: '/nexus-outdoor-festival-2025',
  },
  {
    title: 'NEXUS AROUND THE WORLD IN 80 MINUTES',
    date: 'april 2nd, 2025',
    image: '/gallery/events/around-the-world-2025.jpg',
    href: '/nexus-around-the-world-in-80-minutes',
  },
  {
    title: 'NEXUS ON TOUR – CRAFT BREWERY VISIT',
    date: 'december 30th, 2024',
    image: '/gallery/events/brouwerij-martens-2024.jpg',
    href: '/nexus-on-tour-brewery',
  },
];

export const featuredPartners: FeaturedPartner[] = [
  {
    title: 'Gepersonaliseerde Kleding',
    subtitle: 'februari 10th, 2022',
    image: '/gallery/services/lexsellent.jpg',
    href: '/nieuws',
  },
  {
    title: 'Belgisch leger kiest voor veilige verwerking',
    subtitle: 'februari 4th, 2022',
    image: '/gallery/services/vanhees.jpg',
    href: '/nieuws',
  },
  {
    title: 'Ergonomisch Kantoordesign',
    subtitle: 'februari 3rd, 2022',
    image: '/gallery/services/sleepdesign.jpg',
    href: '/nieuws',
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
  '/logos/CLIMAGROUP-F.png',
  '/logos/COEMANS.COM-2.png',
  '/logos/COVAMO-2.png',
  '/logos/CREATIC.png',
  '/logos/LEXSELLENT-F.png',
  '/logos/MONARD-LAW.png',
  '/logos/SD-WORX.png',
];

export const latestBusinessNews: NewsItem[] = [
  { label: 'NEXUS OUTDOOR FESTIVAL - LAKESIDE SUMMER PARTY', href: '/eventsgalerij' },
  { label: 'NEXUS AROUND THE WORLD IN 80 MINUTES', href: '/nieuws' },
  { label: 'NEXUS ON TOUR – CRAFT BREWERY VISIT', href: '/nexus-connect' },
  { label: 'NEXUS FUTURE FORWARD 2042', href: '/nieuws' },
  { label: 'NEXUS ON TOUR CIRCUIT 22 AUG 2024', href: '/kalender' },
];

export const testimonials: Testimonial[] = [
  {
    image: '/gallery/profile/VALERIE-PROFIEL.jpg',
    quote:
      '"Het NEXUS netwerk helpt ons om nieuwe contacten te leren kennen en beter te begrijpen waar iedereen dagelijks mee bezig is. Op deze manier hebben we al tal van interessante bedrijven leren kennen waar wij vandaag actief zaken mee doen."',
    name: 'Sophie Claes',
    company: 'VERTEX DESIGN',
  },
  {
    image: '/gallery/profile/NEXUS-TESTIMONIAL.jpg',
    quote:
      '"Weten wat er leeft en wat de uitdagingen en noden zijn van de bedrijfsleiders van vandaag. Zo houden wij een vinger aan de pols in het NEXUS netwerk. Via de verschillende creatieve netwerkevents van NEXUS hebben wij al enkele mooie projecten mogen binnenhalen. Het is effectief een netwerk dat werkt!"',
    name: 'Thomas Vander Auwera',
    company: 'AXIOM SOLUTIONS',
  },
];

export const countdownTarget = new Date('2026-10-12T20:00:00+02:00');
