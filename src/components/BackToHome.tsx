export default function BackToHome() {
  return (
    <div className="py-16 text-center bg-bg">
      <a
        href="/"
        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-[0.9rem] font-semibold bg-accent text-primary hover:bg-accent-hover hover:shadow-[0_8px_30px_rgba(232,185,49,0.35)] transition-all duration-300"
      >
        &larr; Terug naar Home
      </a>
    </div>
  );
}
