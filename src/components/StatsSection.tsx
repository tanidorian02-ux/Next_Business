'use client';

import { useCountUp } from '@/hooks/useCountUp';

function StatCard({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const { value, ref } = useCountUp(target);

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="glass-card text-center py-10 px-6 opacity-0 translate-y-[30px] transition-[opacity,transform] duration-700 ease" data-reveal>
      <span className="text-[clamp(2.5rem,5vw,4rem)] font-black text-accent tracking-tight leading-none">
        {value}
      </span>
      <span className="text-[clamp(1.8rem,3vw,2.5rem)] font-black text-accent">
        {suffix}
      </span>
      <span className="block mt-2 text-[0.9rem] font-semibold text-text-light uppercase tracking-[0.1em]">
        {label}
      </span>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="py-[60px] bg-bg">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <StatCard target={165} suffix="+" label="Partners" />
        <StatCard target={20} suffix="+" label="Sectoren" />
        <StatCard target={3920} suffix="" label="Lommel" />
      </div>
    </section>
  );
}
