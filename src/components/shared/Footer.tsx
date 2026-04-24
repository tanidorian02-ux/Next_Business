import type { ReactNode } from 'react';
import { latestBusinessNews } from '@/components/home/homeData';

function ContactIcon({ children }: { children: ReactNode }) {
  return (
    <span className="mt-1 inline-flex h-4 w-4 items-center justify-center text-[#8f96a3]">
      {children}
    </span>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      className="inline-flex h-10 w-10 items-center justify-center border border-[#3a3a3a] text-[#9ca3af] transition-colors duration-300 hover:border-[#C9A84C] hover:text-[#C9A84C]"
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        {children}
      </svg>
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-[#3a3a3a] bg-[#242424] py-20">
      <div className="grid w-full items-start gap-12 px-10 lg:grid-cols-[1fr_1.6fr_1.4fr] lg:px-20">
        <div>
          <p className="font-display text-[21px] leading-[1.28] tracking-[-0.04em] text-white md:text-[24px]">
            Exclusieve Locatie
            <br />
            Voor Al Uw Bedrijfsevenementen,
            <br />
            DD2 Netwerk
            <br />
            en Media Creatie.
          </p>
        </div>

        <div className="space-y-14">
          <div>
            <h3 className="font-display text-[22px] uppercase tracking-[-0.03em] text-[#C9A84C] md:text-[24px]">
              Contactgegevens
            </h3>
            <div className="mt-10 space-y-4 text-[13px] leading-[1.55] text-[#8f96a3]">
              <div className="flex items-start gap-4">
                <ContactIcon>
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[1.8]">
                    <path d="M4 11.5 12 5l8 6.5" />
                    <path d="M6.5 10.5V19h11v-8.5" />
                  </svg>
                </ContactIcon>
                <div>
                  <p>DD2</p>
                  <p>Gerard Mercatorstraat 10</p>
                  <p>3920 Lommel</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <ContactIcon>
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[1.8]">
                    <path d="M6 4h4l2 5-2.5 2.5a16 16 0 0 0 3 3L15 12l5 2v4c0 1.1-.9 2-2 2C10.82 20 4 13.18 4 5c0-1.1.9-2 2-2Z" />
                  </svg>
                </ContactIcon>
                <a href="tel:+32496732195" className="transition-colors duration-300 hover:text-[#C9A84C]">
                  +32 496 73 21 95
                </a>
              </div>
              <div className="flex items-start gap-4">
                <ContactIcon>
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[1.8]">
                    <rect x="3" y="5" width="18" height="14" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                </ContactIcon>
                <a href="mailto:esther@dd2.be" className="transition-colors duration-300 hover:text-[#C9A84C]">
                  esther@dd2.be
                </a>
              </div>
              <div className="flex items-start gap-4">
                <ContactIcon>
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[1.8]">
                    <circle cx="12" cy="12" r="8" />
                    <path d="M12 8v5l3 2" />
                  </svg>
                </ContactIcon>
                <p>Maandag - Vrijdag: 9:00 AM - 18:00 PM</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-display text-[22px] uppercase tracking-[-0.03em] text-[#C9A84C] md:text-[24px]">
              Volg ons online
            </h4>
            <div className="mt-8 flex items-center gap-3">
              <SocialIcon href="https://www.facebook.com/DD2businessgroup" label="Facebook">
                <path d="M14 8h2V4h-2c-2.2 0-4 1.8-4 4v2H7v4h3v6h4v-6h3l1-4h-4V8z" />
              </SocialIcon>
              <SocialIcon href="https://www.instagram.com/dd2_business_group_lommel/" label="Instagram">
                <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5zm6.25-3.25a1.25 1.25 0 1 1-1.25 1.25 1.25 1.25 0 0 1 1.25-1.25z" />
              </SocialIcon>
              <SocialIcon href="https://www.linkedin.com/company/dd2-business-group/" label="LinkedIn">
                <path d="M6.94 8.5H3.56V20h3.38V8.5zM5.25 3A1.97 1.97 0 1 0 5.3 6.94 1.97 1.97 0 0 0 5.25 3zM20.44 12.47c0-3.15-1.68-4.61-3.92-4.61a3.4 3.4 0 0 0-3.06 1.69V8.5H10.1c.04.69 0 11.5 0 11.5h3.37v-6.42c0-.34.02-.68.13-.92a1.84 1.84 0 0 1 1.72-1.23c1.22 0 1.7.93 1.7 2.3V20h3.38z" />
              </SocialIcon>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-display text-[22px] uppercase tracking-[-0.03em] text-[#C9A84C] md:text-[24px]">
            Laatste business news
          </h3>
          <ul className="mt-10">
            {latestBusinessNews.map((item) => (
              <li key={item.label} className="border-b border-[#4a4a4a] py-5">
                <a
                  href={item.href}
                  className="group flex items-start gap-3 text-[13px] leading-[1.7] text-[#8f96a3] transition-colors duration-300 hover:text-[#C9A84C]"
                >
                  <span className="mt-0.5 text-[#8f96a3] transition-colors duration-300 group-hover:text-[#C9A84C]">
                    {'>'}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
