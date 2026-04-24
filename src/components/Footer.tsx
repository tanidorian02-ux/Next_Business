export default function Footer() {
  return (
    <footer id="contact" className="bg-[#1a1a2a] pt-12 md:pt-20 text-white/60 border-t border-black/[0.06]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr] gap-8 lg:gap-[60px] pb-10 md:pb-[60px] border-b border-white/[0.08]">
          {/* Brand */}
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/DD2-LOGO-NORM.png"
              alt="DD2 Logo"
              className="h-10 mb-4 opacity-90"
            />
            <p className="text-[0.9rem] leading-[1.7] mb-6">
              Exclusieve Locatie Voor Al Uw Bedrijfsevenementen, DD2 Netwerk en Media Creatie.
            </p>
            <div className="flex gap-3">
              <SocialLink href="https://www.facebook.com/DD2businessgroup" label="Facebook">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </SocialLink>
              <SocialLink href="https://www.instagram.com/dd2_business_group_lommel/" label="Instagram">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </SocialLink>
              <SocialLink href="https://www.linkedin.com/company/dd2-business-group/" label="LinkedIn">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </SocialLink>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-[0.9rem] font-bold mb-5 uppercase tracking-[0.05em]">
              Contact
            </h4>
            <ul className="list-none space-y-3.5">
              <ContactItem icon="location">
                DD2, Gerard Mercatorstraat 10, 3920 Lommel
              </ContactItem>
              <ContactItem icon="phone">
                <a href="tel:+32496732195" className="text-white/60 no-underline hover:text-accent transition-colors duration-300">
                  +32 496 73 21 95
                </a>
              </ContactItem>
              <ContactItem icon="email">
                <a href="mailto:esther@dd2.be" className="text-white/60 no-underline hover:text-accent transition-colors duration-300">
                  esther@dd2.be
                </a>
              </ContactItem>
              <ContactItem icon="clock">
                Ma - Vr: 9:00 - 18:00
              </ContactItem>
            </ul>
          </div>

          {/* News */}
          <div>
            <h4 className="text-white text-[0.9rem] font-bold mb-5 uppercase tracking-[0.05em]">
              Laatste Nieuws
            </h4>
            <ul className="list-none space-y-2.5">
              {[
                'DD2 Outdoor Festival - Plasage Beachbar',
                'DD2 Around The World In 80 Minutes',
                'DD2 On Tour Brouwerij Martens',
                'DD2 Future Forward 2042',
                'DD2 On Tour Zolder',
              ].map((item) => (
                <li key={item}>
                  <a
                    href="/nieuws"
                    className="block text-white/60 no-underline text-[0.85rem] py-1.5 hover:text-accent hover:pl-2 transition-all duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="py-6 text-center text-[0.8rem] text-white/30">
          <p>Copyright 2021 - 2026 DD2 | All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      aria-label={label}
      className="w-10 h-10 rounded-[10px] bg-white/[0.06] border border-white/[0.08] flex items-center justify-center hover:bg-accent hover:border-accent hover:-translate-y-0.5 transition-all duration-300 group"
    >
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-white/50 group-hover:fill-white transition-colors duration-300">
        {children}
      </svg>
    </a>
  );
}

function ContactItem({ icon, children }: { icon: string; children: React.ReactNode }) {
  const icons: Record<string, React.ReactNode> = {
    location: (
      <>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    phone: (
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    ),
    email: (
      <>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </>
    ),
  };

  return (
    <li className="flex items-start gap-2.5 text-[0.88rem] leading-[1.5]">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="w-[18px] h-[18px] flex-shrink-0 mt-0.5 stroke-accent"
      >
        {icons[icon]}
      </svg>
      <span>{children}</span>
    </li>
  );
}
