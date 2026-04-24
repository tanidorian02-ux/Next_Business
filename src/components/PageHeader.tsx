export default function PageHeader({ tag, title, description }: { tag: string; title: string; description?: string }) {
  return (
    <div className="pt-32 pb-16 text-center bg-gradient-to-b from-[#f0ede4] via-bg to-bg">
      <div className="max-w-[800px] mx-auto px-4 sm:px-6">
        <span className="inline-block bg-accent/[0.10] text-accent px-4 py-[5px] rounded-full text-[0.78rem] font-semibold tracking-[0.1em] uppercase mb-4 border border-accent/20">
          {tag}
        </span>
        <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-black text-primary leading-[1.1] mb-4 tracking-tight">
          {title}
        </h1>
        {description && (
          <p className="text-[1.1rem] text-text-light max-w-[600px] mx-auto">{description}</p>
        )}
      </div>
    </div>
  );
}
