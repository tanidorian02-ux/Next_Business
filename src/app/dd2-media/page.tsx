import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import { ArrowIcon } from '@/components/shared/icons';

export const metadata = { title: 'DD2 Media | by STARBIZZ' };

const services = [
  'Video Concept & Story Creation',
  'Filmproducties',
  'Video Editing & Color Grading',
  'Sprekende Fotografie',
  'Branding & Logo Design',
  'Communicatie Materiaal',
  'Webdesign',
  'DD2 Exclusieve Events',
  'Events by DD2 Media',
];

const portfolioImages = [
  { src: '/gallery/services/services-1.jpg', alt: 'DD2 Services' },
  { src: '/gallery/services/services-2.jpg', alt: 'DD2 Services' },
  { src: '/gallery/services/services-3.jpg', alt: 'DD2 Services' },
  { src: '/gallery/services/lexsellent.jpg', alt: 'Lexsellent' },
  { src: '/gallery/services/vanhees.jpg', alt: 'Vanhees' },
  { src: '/gallery/services/sleepdesign.jpg', alt: 'Sleep Design' },
];

const videos = [
  { title: 'DD2 | Grand Opening', vimeoId: '617032424' },
  { title: 'Augustijns', vimeoId: '546400510' },
  { title: 'Tomorrowland', vimeoId: '466829034' },
  { title: 'Botanic Antwerp', vimeoId: '466807292' },
  { title: 'Chipps | Tasty Wood Boards', vimeoId: '317331606' },
  { title: 'DD2 | Promofilm', vimeoId: '317330296' },
];

export default function DD2MediaPage() {
  return (
    <div className="bg-[#080808] text-white">
      <Navbar activePath="/dd2-media" />

      {/* Page header */}
      <section className="dd2-grid-bg border-b border-[#262626] pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="mx-auto max-w-[1400px] px-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C9A84C]">DD Media by STARBIZZ</p>
          <h1 className="mt-4 font-display text-[38px] sm:text-[52px] uppercase leading-[0.96] tracking-[-0.04em] md:text-[80px] lg:text-[108px]">
            <span className="block text-white">Pakkende verhalen</span>
            <span className="block text-[#C9A84C]">creëren</span>
          </h1>
          <p className="mt-8 max-w-2xl text-[15px] leading-[1.7] text-[#a3a3a3]">
            Sommige bedrijven maken films. DD2 Media creëert pakkende verhalen.
          </p>
        </div>
      </section>

      {/* Video banner */}
      <section className="border-b border-[#262626]">
        <div className="relative aspect-[21/9] w-full overflow-hidden">
          <video autoPlay muted loop playsInline className="h-full w-full object-cover opacity-80">
            <source src="/videos/intro-starbizz.mov" type="video/quicktime" />
            <source src="/videos/website-banner.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,8,8,0.3),rgba(8,8,8,0.1),rgba(8,8,8,0.3))]" />
        </div>
      </section>

      {/* Intro */}
      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
                <span className="text-white">Meer dan mooie</span>
                <br />
                <span className="text-[#C9A84C]">beelden monteren</span>
              </h2>
            </div>
            <p className="text-[15px] leading-[1.7] text-[#a3a3a3]">
              Een fantastisch verhaal vertellen is meer dan mooie beelden editen en monteren. Een intrigerend verhaal begint bij het door en door kennen van een klant en zijn bedrijf. Ook offline &amp; online marketing- en communicatiemateriaal is onze dada. DD2 Media functioneert als zowel creatief agentschap als full-service eventbureau.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
            <span className="text-white">Alles voor een geslaagde</span>
            <br />
            <span className="text-[#C9A84C]">campagne of evenement</span>
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <div
                key={service}
                className="flex items-center gap-5 border border-[#262626] bg-[#0d0d0d] px-6 py-5 transition-colors duration-300 hover:border-[rgba(201,168,76,0.3)]"
              >
                <span className="font-display text-[28px] leading-none tracking-[-0.04em] text-[rgba(201,168,76,0.25)]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-[14px] uppercase tracking-[0.08em] text-white">
                  {service}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
            <span className="text-[#C9A84C]">Portfolio</span>
          </h2>

          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
            {portfolioImages.map((img) => (
              <div key={img.src} className="group overflow-hidden border border-[#262626]">
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-40 w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0 sm:h-52"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Videos */}
      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
            <span className="text-white">Recente </span>
            <span className="text-[#C9A84C]">videoproducties</span>
          </h2>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {videos.map((v) => (
              <div key={v.vimeoId} className="border border-[#262626] bg-[#0d0d0d] overflow-hidden">
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                  <iframe
                    src={`https://player.vimeo.com/video/${v.vimeoId}?autopause=0`}
                    className="absolute inset-0 h-full w-full"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    title={v.title}
                  />
                </div>
                <div className="px-5 py-4">
                  <h3 className="font-display text-[16px] uppercase tracking-[-0.02em] text-white">
                    {v.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#C9A84C]">
        <div className="mx-auto max-w-[1400px] px-6 py-16 md:py-20">
          <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <h2 className="font-display text-[28px] uppercase leading-[1.02] tracking-[-0.04em] text-[#080808] md:text-[40px]">
              Klaar om uw verhaal te<br />laten vertellen door DD2 Media?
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
