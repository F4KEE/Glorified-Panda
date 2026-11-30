import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  id?: string;
};

/** Eyebrow label, display heading and optional intro, with a glowing rule. */
export function SectionHeading({ eyebrow, title, intro, align = "left", as: H = "h2", id }: Props) {
  const center = align === "center";
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={`eyebrow flex items-center gap-3 ${center ? "justify-center" : ""}`}>
        <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-cyan" />
        {eyebrow}
        {center && <span aria-hidden className="h-px w-8 bg-gradient-to-l from-transparent to-cyan" />}
      </p>
      <H id={id} className="mt-5 font-display text-4xl leading-[1.02] font-bold tracking-tight text-white uppercase sm:text-5xl lg:text-6xl">
        {title}
      </H>
      {intro && <div className="mt-6 text-base leading-relaxed text-muted sm:text-lg">{intro}</div>}
    </Reveal>
  );
}
