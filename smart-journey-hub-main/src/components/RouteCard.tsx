import { Route } from "@/lib/routeData";
import TransitBadge from "./TransitBadge";
import { Clock, IndianRupee, ArrowRight, Repeat, Timer, ChevronDown, ChevronUp, Zap, Wallet, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface RouteCardProps {
  route: Route;
  index: number;
}

const tagConfig = {
  fastest: { label: "Fastest", icon: Zap, className: "bg-primary text-primary-foreground" },
  cheapest: { label: "Cheapest", icon: Wallet, className: "bg-accent text-accent-foreground" },
  recommended: { label: "Recommended", icon: Star, className: "bg-foreground text-background" },
};

const RouteCard = ({ route, index }: RouteCardProps) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.35 }}
      className="bg-card rounded-lg card-shadow border border-border overflow-hidden"
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left p-4 focus:outline-none"
      >
        {/* Tags */}
        {route.tags.length > 0 && (
          <div className="flex gap-2 mb-3">
            {route.tags.map((tag) => {
              const cfg = tagConfig[tag];
              const Icon = cfg.icon;
              return (
                <span key={tag} className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${cfg.className}`}>
                  <Icon size={12} />
                  {cfg.label}
                </span>
              );
            })}
          </div>
        )}

        {/* Summary row */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-foreground font-bold text-lg font-display">
              <Clock size={18} className="text-primary" />
              {route.totalDuration} min
            </div>
            <div className="flex items-center gap-1 text-foreground font-bold text-lg font-display">
              <IndianRupee size={16} className="text-accent" />
              {route.totalCost}
            </div>
          </div>
          <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown size={20} className="text-muted-foreground" />
          </motion.div>
        </div>

        {/* Mode chain */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {route.segments.map((seg, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <TransitBadge mode={seg.mode} app={seg.app} />
              {i < route.segments.length - 1 && <ArrowRight size={12} className="text-muted-foreground" />}
            </div>
          ))}
        </div>

        {/* Meta */}
        <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Repeat size={12} /> {route.transfers} transfer{route.transfers !== 1 ? "s" : ""}</span>
          <span className="flex items-center gap-1"><Timer size={12} /> ~{route.waitTime} min wait</span>
        </div>
      </button>

      {/* Expanded details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-1 border-t border-border">
              <div className="space-y-0">
                {route.segments.map((seg, i) => (
                  <div key={i} className="flex gap-3 py-2.5">
                    <div className="flex flex-col items-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-primary mt-1.5" />
                      {i < route.segments.length - 1 && <div className="w-0.5 flex-1 bg-border mt-1" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-foreground">{seg.details}</p>
                        {seg.app && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary font-semibold">{seg.app}</span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {seg.from} → {seg.to} · {seg.distance} · {seg.duration} min
                        {seg.cost > 0 && <> · ₹{seg.cost}</>}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default RouteCard;
