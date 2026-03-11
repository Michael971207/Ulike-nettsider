import {
  BadgeCheck,
  Heart,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Stars,
  Sun,
  Flower2,
  UserRound,
  Droplets,
  WandSparkles,
} from "lucide-react";
import type { IconName } from "@/lib/data";

const iconMap = {
  shield: ShieldCheck,
  sparkles: Sparkles,
  badge: BadgeCheck,
  heart: Heart,
  stars: Stars,
  scan: ScanFace,
  laser: WandSparkles,
  droplets: Droplets,
  sun: Sun,
  flower: Flower2,
  user: UserRound,
};

export function IconBadge({ icon }: { icon: IconName }) {
  const Icon = iconMap[icon];

  return (
    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff3f0] text-rose shadow-[inset_0_0_0_1px_rgba(217,119,121,0.12)]">
      <Icon className="h-5 w-5" />
    </div>
  );
}
