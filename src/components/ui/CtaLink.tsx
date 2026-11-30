import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "btn-shimmer text-white bg-gradient-to-r from-violet via-neon to-electric shadow-[0_0_24px_rgb(168_85_247/0.45)] hover:shadow-[0_0_44px_rgb(168_85_247/0.75)]",
  secondary:
    "text-fg bg-white/[0.04] ring-1 ring-inset ring-white/15 hover:ring-cyan/70 hover:bg-cyan/[0.06] hover:text-white hover:shadow-[0_0_28px_rgb(34_211_238/0.25)]",
  ghost: "text-muted hover:text-white",
};

type CtaLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  icon?: ReactNode;
};

/** Animated call-to-action link with a chamfered HUD shape. */
export function CtaLink({ href, children, variant = "primary", className = "", arrow = true, icon }: CtaLinkProps) {
  const isHash = href.startsWith("#");
  const cls = `group relative inline-flex items-center justify-center gap-3 overflow-hidden chamfer-sm px-6 py-3.5 sm:px-7 sm:py-4 font-display text-[0.8rem] font-bold tracking-[0.2em] uppercase transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 ${styles[variant]} ${className}`;
  const content = (
    <>
      {icon}
      <span className="relative">{children}</span>
      {arrow && <ArrowRight aria-hidden className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  );
  return isHash ? (
    <a href={href} className={cls}>
      {content}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
