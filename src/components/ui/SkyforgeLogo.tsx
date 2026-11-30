import { skyforge } from "@/config/skyforge";

type Props = {
  /** Rendered size in CSS pixels (square). */
  size: number;
  className?: string;
  priority?: boolean;
  /** Empty alt when the logo sits next to the visible "Skyforge" name. */
  decorative?: boolean;
};

/** The Skyforge game logo, served as responsive WebP with a PNG fallback. */
export function SkyforgeLogo({ size, className = "", priority = false, decorative = false }: Props) {
  const l = skyforge.logo;
  return (
    <picture>
      <source type="image/webp" srcSet={`${l.webp128} 128w, ${l.webp256} 256w, ${l.webp512} 512w`} sizes={`${size}px`} />
      <img
        src={l.png}
        alt={decorative ? "" : l.alt}
        width={size}
        height={size}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`select-none ${className}`}
        style={{ width: size, height: size }}
      />
    </picture>
  );
}
