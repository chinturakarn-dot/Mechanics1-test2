import {
  ArrowUpRight,
  Boxes,
  Compass,
  Gauge,
  Layers,
  RotateCw,
  Ruler,
  Scale,
  TrendingUp,
  Triangle,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  ArrowUpRight,
  Boxes,
  Compass,
  Gauge,
  Layers,
  RotateCw,
  Ruler,
  Scale,
  TrendingUp,
  Triangle,
};

export default function ModuleIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? Compass;
  return <Icon className={className} />;
}
