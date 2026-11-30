import type { CSSProperties, ElementType, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  /** Direction of the entrance. */
  from?: "up" | "left" | "right" | "scale";
  delay?: number;
  className?: string;
  id?: string;
};

/**
 * Scroll-triggered entrance. Server-rendered and visible without JavaScript; the shared
 * RevealObserver adds the animation once the page is interactive.
 */
export function Reveal({ children, as: Tag = "div", from = "up", delay = 0, className, id }: RevealProps) {
  return (
    <Tag
      id={id}
      data-reveal={from === "up" ? "" : from}
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
