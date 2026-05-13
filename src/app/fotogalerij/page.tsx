import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';

export const metadata = { title: 'NEXUS Fotogalerij | Locatie & Sfeerbeelden' };

const interiorPhotos = [
  'interior-013', 'interior-015', 'interior-019', 'interior-023', 'interior-024',
  'interior-026', 'interior-036', 'interior-038', 'interior-050', 'interior-051',
  'interior-055', 'interior-063', 'interior-075', 'interior-076', 'interior-077',
  'interior-079', 'interior-082', 'interior-088', 'interior-090', 'interior-097',
  'interior-099', 'interior-101', 'interior-104', 'interior-105', 'interior-107',
  'interior-108', 'interior-109', 'interior-110', 'interior-120', 'interior-152',
  'interior-155', 'interior-159',
];

const peoplePhotos = [
  'people-004', 'people-005', 'people-008', 'people-016', 'people-023',
  'people-028', 'people-031', 'people-033', 'people-036', 'people-044',
  'people-051', 'people-056', 'people-059', 'people-068', 'people-073',
  'people-075', 'people-077', 'people-085', 'people-092', 'people-096',
  'people-097', 'people-110', 'people-111', 'people-123', 'people-132',
  'people-139', 'people-148', 'people-150', 'people-161', 'people-172',
  'people-179', 'people-189', 'people-233', 'people-237', 'people-244',
  'people-248', 'people-254', 'people-257', 'people-284', 'people-295',
];

function PhotoGrid({ photos, basePath }: { photos: string[]; basePath: string }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
      {photos.map((p) => (
        <div key={p} className="group overflow-hidden border border-[#262626]">
          <img
            src={`${basePath}/${p}.jpg`}
            alt={`NEXUS ${p}`}
            className="h-36 w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0 sm:h-44 md:h-48"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}

export default function FotogalerijPage() {
  return (
    <div className="bg-[#080808] text-white">
      <Navbar activePath="/fotogalerij" />

      {/* Page header */}
      <section className="dd2-grid-bg border-b border-[#262626] pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="mx-auto max-w-[1400px] px-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C9A84C]">NEXUS Locatie</p>
          <h1 className="mt-4 font-display text-[38px] sm:text-[52px] uppercase leading-[0.96] tracking-[-0.04em] md:text-[80px] lg:text-[108px]">
            <span className="block text-white">Adembenemend</span>
            <span className="block text-[#C9A84C]">mooi</span>
          </h1>
          <p className="mt-8 max-w-2xl text-[15px] leading-[1.7] text-[#a3a3a3]">
            NEXUS: adembenemend mooi... en dat bedoelen we letterlijk. Ontdek onze unieke event locatie.
          </p>
        </div>
      </section>

      {/* Video banner */}
      <section className="border-b border-[#262626]">
        <div className="relative aspect-[21/9] w-full overflow-hidden">
          <video autoPlay muted loop playsInline className="h-full w-full object-cover opacity-80">
            <source src="/videos/website-banner.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,8,8,0.3),rgba(8,8,8,0.1),rgba(8,8,8,0.3))]" />
        </div>
      </section>

      {/* Interior photos */}
      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
            <span className="text-white">Interieur</span>
          </h2>
          <div className="mt-10">
            <PhotoGrid photos={interiorPhotos} basePath="/gallery/venue" />
          </div>
        </div>
      </section>

      {/* People / sfeerbeelden */}
      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <h2 className="font-display text-[32px] uppercase leading-[1.02] tracking-[-0.04em] md:text-[44px]">
            <span className="text-white">Events &amp; </span>
            <span className="text-[#C9A84C]">Sfeerbeelden</span>
          </h2>
          <div className="mt-10">
            <PhotoGrid photos={peoplePhotos} basePath="/gallery/venue" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
