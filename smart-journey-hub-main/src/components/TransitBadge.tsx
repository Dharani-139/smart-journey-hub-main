import { TransportMode } from "@/lib/routeData";
import { Bus, TrainFront, Footprints, Car, Bike, RailSymbol } from "lucide-react";

interface TransitBadgeProps {
  mode: TransportMode;
  app?: string;
  size?: "sm" | "md";
}

const modeConfig: Record<TransportMode, { label: string; icon: typeof Bus; className: string }> = {
  bus: { label: "MTC Bus", icon: Bus, className: "transit-badge-bus" },
  metro: { label: "Chennai Metro", icon: RailSymbol, className: "transit-badge-metro" },
  train: { label: "Local Train", icon: TrainFront, className: "transit-badge-train" },
  cab: { label: "Cab", icon: Car, className: "transit-badge-cab" },
  bike: { label: "Bike", icon: Bike, className: "transit-badge-bike" },
  walk: { label: "Walk", icon: Footprints, className: "transit-badge-walk" },
  auto: { label: "Auto", icon: Car, className: "transit-badge-auto" },
};

const TransitBadge = ({ mode, app, size = "sm" }: TransitBadgeProps) => {
  const config = modeConfig[mode];
  const Icon = config.icon;
  const displayLabel = app || config.label;
  const sizeClasses = size === "sm" ? "h-6 px-2 text-xs gap-1" : "h-8 px-3 text-sm gap-1.5";
  const iconSize = size === "sm" ? 12 : 14;

  return (
    <span className={`inline-flex items-center rounded-full font-semibold ${config.className} ${sizeClasses}`}>
      <Icon size={iconSize} />
      {displayLabel}
    </span>
  );
};

export default TransitBadge;
