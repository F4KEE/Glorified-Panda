import { AtSign, Camera, Gamepad2, Globe, MessageCircle, Music2, Play } from "lucide-react";
import type { SocialLink } from "@/config/site";

/** Generic icons for social platforms (Lucide no longer ships brand logos). */
export function SocialIcon({ name }: { name: SocialLink["key"] }) {
  const cls = "h-4 w-4";
  switch (name) {
    case "x":
      return <AtSign aria-hidden className={cls} />;
    case "youtube":
      return <Play aria-hidden className={cls} />;
    case "discord":
      return <MessageCircle aria-hidden className={cls} />;
    case "instagram":
      return <Camera aria-hidden className={cls} />;
    case "tiktok":
      return <Music2 aria-hidden className={cls} />;
    case "steam":
    case "itch":
      return <Gamepad2 aria-hidden className={cls} />;
    default:
      return <Globe aria-hidden className={cls} />;
  }
}
