type CtaLink = { label: string; href: string };

type PageHeaderProps = {
  eyebrow: string;
  titleWhite: string;
  titleGold: string;
  description: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
};

export default function PageHeader({
  eyebrow,
  titleWhite,
  titleGold,
  description,
  primaryCta,
  secondaryCta,
}: PageHeaderProps) {
  return (
    <section className="dd2-grid-bg border-b border-[#262626] pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="mx-auto max-w-[1400px] px-6">
        <p className="text-xs uppercase tracking-[0.22em] text-[#C9A84C]">{eyebrow}</p>
        <h1 className="mt-4 font-display text-[38px] sm:text-[52px] uppercase leading-[0.96] tracking-[-0.04em] md:text-[80px] lg:text-[108px]">
          <span className="block text-white">{titleWhite}</span>
          <span className="block text-[#C9A84C]">{titleGold}</span>
        </h1>
        <p className="mt-8 max-w-2xl text-[15px] leading-[1.7] text-[#a3a3a3]">{description}</p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a href={primaryCta.href} className="dd2-button dd2-button-primary">
            {primaryCta.label}
          </a>
          <a href={secondaryCta.href} className="dd2-button dd2-button-outline">
            {secondaryCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
