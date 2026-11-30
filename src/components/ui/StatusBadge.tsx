/** Release status chip. "Available now" only appears once a real build is published. */
export function StatusBadge({ available, className = "" }: { available: boolean; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 chamfer-sm px-3 py-1.5 font-display text-[0.65rem] font-bold tracking-[0.25em] uppercase ${
        available ? "bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/40 ring-inset" : "bg-cyan/10 text-cyan ring-1 ring-cyan/35 ring-inset"
      } ${className}`}
    >
      <span aria-hidden className={`h-1.5 w-1.5 animate-pulse-glow ${available ? "bg-emerald-300" : "bg-cyan"}`} />
      {available ? "Available now" : "In development"}
    </span>
  );
}
