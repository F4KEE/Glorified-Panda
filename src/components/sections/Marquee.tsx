const ITEMS = ["Skyforge", "Windows PC", "Independent", "Simulation", "Glorified Panda", "We build worlds", "You play them"];

/** Animated ticker used as a cinematic divider between sections. */
export function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div aria-hidden className="relative overflow-hidden border-y border-white/[0.06] bg-ink py-5">
      <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
        {[...row, ...row].map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-sm font-bold tracking-[0.4em] text-white/50 uppercase">
            {t}
            <span className="h-1.5 w-1.5 rotate-45 bg-gradient-to-br from-neon to-cyan" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
    </div>
  );
}
