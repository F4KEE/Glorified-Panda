import { skyforge } from "@/config/skyforge";

type Props = {
  className?: string;
  /** Above-the-fold art should load eagerly with high priority. */
  priority?: boolean;
  sizes?: string;
  alt?: string;
};

/** The Skyforge key art as a responsive, pre-optimised WebP picture. */
export function KeyArt({ className = "", priority = false, sizes = "100vw", alt = skyforge.keyArt.alt }: Props) {
  const art = skyforge.keyArt;
  return (
    <picture>
      <source type="image/webp" srcSet={art.sources.map((s) => `${s.src} ${s.width}w`).join(", ")} sizes={sizes} />
      <img
        src={art.fallback}
        alt={alt}
        width={art.width}
        height={art.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
