import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import { ArrowIcon } from '@/components/shared/icons';

export const metadata = { title: 'DD2 Contact | Neem Contact Op' };

export default function ContactPage() {
  return (
    <div className="bg-[#080808] text-white">
      <Navbar activePath="/contact" />

      {/* Page header */}
      <section className="dd2-grid-bg border-b border-[#262626] pb-20 pt-32 md:pb-28 md:pt-40">
        <div className="mx-auto max-w-[1400px] px-6">
          <p className="text-xs uppercase tracking-[0.22em] text-[#C9A84C]">Contact</p>
          <h1 className="mt-4 font-display text-[38px] sm:text-[52px] uppercase leading-[0.96] tracking-[-0.04em] md:text-[80px] lg:text-[108px]">
            <span className="block text-white">Neem contact</span>
            <span className="block text-[#C9A84C]">op</span>
          </h1>
          <p className="mt-8 max-w-2xl text-[15px] leading-[1.7] text-[#a3a3a3]">
            Vragen of meer informatie? Wij zijn er om al uw vragen te beantwoorden.
          </p>
        </div>
      </section>

      {/* Contact content */}
      <section className="border-b border-[#262626]">
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:py-28">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">

            {/* Left — contact info */}
            <div className="space-y-4">
              <div className="border border-[#262626] bg-[#0d0d0d] p-6 md:p-8">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C9A84C]">Adres</p>
                <div className="mt-4 space-y-1 text-[14px] leading-[1.7] text-[#a3a3a3]">
                  <p className="text-white">DD2</p>
                  <p>Gerard Mercatorstraat 10</p>
                  <p>3920 Lommel</p>
                </div>
              </div>

              <div className="border border-[#262626] bg-[#0d0d0d] p-6 md:p-8">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C9A84C]">Bereikbaar</p>
                <div className="mt-4 space-y-3 text-[14px] text-[#a3a3a3]">
                  <a href="tel:+32496732195" className="flex items-center gap-3 transition-colors duration-300 hover:text-[#C9A84C]">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-none stroke-current stroke-[1.8]">
                      <path d="M6 4h4l2 5-2.5 2.5a16 16 0 0 0 3 3L15 12l5 2v4c0 1.1-.9 2-2 2C10.82 20 4 13.18 4 5c0-1.1.9-2 2-2Z" />
                    </svg>
                    +32 496 73 21 95
                  </a>
                  <a href="mailto:esther@dd2.be" className="flex items-center gap-3 transition-colors duration-300 hover:text-[#C9A84C]">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-none stroke-current stroke-[1.8]">
                      <rect x="3" y="5" width="18" height="14" />
                      <path d="m4 7 8 6 8-6" />
                    </svg>
                    esther@dd2.be
                  </a>
                  <p className="flex items-center gap-3">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-none stroke-current stroke-[1.8]">
                      <circle cx="12" cy="12" r="8" />
                      <path d="M12 8v5l3 2" />
                    </svg>
                    Ma - Vr: 9:00 - 18:00
                  </p>
                </div>
              </div>

              <div className="border border-[#262626] bg-[#0d0d0d] p-6 md:p-8">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C9A84C]">Volg ons online</p>
                <div className="mt-4 flex items-center gap-3">
                  {[
                    { href: 'https://www.facebook.com/DD2businessgroup', label: 'Facebook', path: 'M14 8h2V4h-2c-2.2 0-4 1.8-4 4v2H7v4h3v6h4v-6h3l1-4h-4V8z' },
                    { href: 'https://www.instagram.com/dd2_business_group_lommel/', label: 'Instagram', path: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5zm6.25-3.25a1.25 1.25 0 1 1-1.25 1.25 1.25 1.25 0 0 1 1.25-1.25z' },
                    { href: 'https://www.linkedin.com/company/dd2-business-group/', label: 'LinkedIn', path: 'M6.94 8.5H3.56V20h3.38V8.5zM5.25 3A1.97 1.97 0 1 0 5.3 6.94 1.97 1.97 0 0 0 5.25 3zM20.44 12.47c0-3.15-1.68-4.61-3.92-4.61a3.4 3.4 0 0 0-3.06 1.69V8.5H10.1c.04.69 0 11.5 0 11.5h3.37v-6.42c0-.34.02-.68.13-.92a1.84 1.84 0 0 1 1.72-1.23c1.22 0 1.7.93 1.7 2.3V20h3.38z' },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-10 w-10 items-center justify-center border border-[#3a3a3a] text-[#9ca3af] transition-colors duration-300 hover:border-[#C9A84C] hover:text-[#C9A84C]"
                    >
                      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                        <path d={social.path} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — form */}
            <div className="border border-[#262626] bg-[#0d0d0d] p-6 md:p-10">
              <h2 className="font-display text-[26px] uppercase tracking-[-0.03em] text-white md:text-[32px]">
                Stuur ons een <span className="text-[#C9A84C]">bericht</span>
              </h2>

              <form className="mt-8 space-y-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#737373]">
                      Naam
                    </label>
                    <input
                      type="text"
                      placeholder="Uw naam"
                      className="mt-2 w-full border border-[#262626] bg-[#080808] px-4 py-3 text-[14px] text-white placeholder-[#4a4a4a] outline-none transition-colors duration-300 focus:border-[#C9A84C]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#737373]">
                      Bedrijf
                    </label>
                    <input
                      type="text"
                      placeholder="Uw bedrijf"
                      className="mt-2 w-full border border-[#262626] bg-[#080808] px-4 py-3 text-[14px] text-white placeholder-[#4a4a4a] outline-none transition-colors duration-300 focus:border-[#C9A84C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#737373]">
                    E-mail
                  </label>
                  <input
                    type="email"
                    placeholder="uw@email.be"
                    className="mt-2 w-full border border-[#262626] bg-[#080808] px-4 py-3 text-[14px] text-white placeholder-[#4a4a4a] outline-none transition-colors duration-300 focus:border-[#C9A84C]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#737373]">
                    Telefoon
                  </label>
                  <input
                    type="tel"
                    placeholder="+32 ..."
                    className="mt-2 w-full border border-[#262626] bg-[#080808] px-4 py-3 text-[14px] text-white placeholder-[#4a4a4a] outline-none transition-colors duration-300 focus:border-[#C9A84C]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#737373]">
                    Bericht
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Uw bericht..."
                    className="mt-2 w-full resize-none border border-[#262626] bg-[#080808] px-4 py-3 text-[14px] text-white placeholder-[#4a4a4a] outline-none transition-colors duration-300 focus:border-[#C9A84C]"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#C9A84C] px-8 py-4 text-xs uppercase tracking-[0.18em] text-[#080808] transition-colors duration-300 hover:bg-white"
                >
                  Verstuur bericht
                  <ArrowIcon />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
