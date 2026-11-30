import { BarChart3, Building2, Compass, Globe2, Music, Plane, Sparkles, Trophy, Users, Wrench } from "lucide-react";
import type { FeatureIcon as Name } from "@/config/skyforge";

const map = {
  globe: Globe2,
  plane: Plane,
  building: Building2,
  trophy: Trophy,
  users: Users,
  wrench: Wrench,
  chart: BarChart3,
  sparkles: Sparkles,
  compass: Compass,
  music: Music,
} as const;

export function FeatureIcon({ name, className = "h-5 w-5" }: { name: Name; className?: string }) {
  const Icon = map[name];
  return <Icon aria-hidden className={className} />;
}
