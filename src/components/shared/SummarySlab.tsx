type SummaryItem = { title: string; text: string };

export default function SummarySlab({ items }: { items: SummaryItem[] }) {
  return (
    <section className="border-b border-[#262626] bg-[#0b0b0b]">
      <div className="mx-auto max-w-[1400px] px-6 py-14 md:py-20">
        <div className="grid gap-4 md:grid-cols-3">
          {items.map((item) => (
            <article key={item.title} className="border border-[#262626] bg-[#080808] p-6">
              <h2 className="font-display text-[22px] uppercase tracking-[-0.03em] text-[#C9A84C]">
                {item.title}
              </h2>
              <p className="mt-3 text-[13px] leading-[1.65] text-[#a3a3a3]">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
