import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Navigation, Search, Clock, IndianRupee, ArrowLeft, ArrowDownUp } from "lucide-react";
import { Route, generateRoutes } from "@/lib/routeData";
import RouteCard from "@/components/RouteCard";
import LocationAutocomplete from "@/components/LocationAutocomplete";
import searchBg from "@/assets/chennai-search-bg.jpg";
import resultsBg from "@/assets/results-bg.jpg";

type SortKey = "time" | "cost";
type SortDir = "asc" | "desc";

const Index = () => {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [routes, setRoutes] = useState<Route[] | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("time");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [searching, setSearching] = useState(false);

  const handleSearch = () => {
    if (!source.trim() || !destination.trim()) return;
    setSearching(true);
    setTimeout(() => {
      setRoutes(generateRoutes(source, destination));
      setSearching(false);
    }, 800);
  };

  const handleBack = () => {
    setRoutes(null);
  };

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(d => d === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const sortedRoutes = useMemo(() => {
    if (!routes) return [];
    const sorted = [...routes].sort((a, b) => {
      const val = sortKey === "time" ? a.totalDuration - b.totalDuration : a.totalCost - b.totalCost;
      return sortDir === "asc" ? val : -val;
    });
    return sorted;
  }, [routes, sortKey, sortDir]);

  const swapLocations = () => {
    setSource(destination);
    setDestination(source);
  };

  // Search View
  if (!routes) {
    return (
      <div className="min-h-screen flex flex-col relative">
        {/* Full-screen background */}
        <div className="absolute inset-0 z-0">
          <img src={searchBg} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex-1 flex flex-col justify-center px-5 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-md mx-auto w-full"
          >
            <div className="flex items-center gap-2 mb-2">
              <Navigation size={20} className="text-accent" />
              <span className="text-white/70 text-xs font-semibold tracking-widest uppercase">Chennai Transit</span>
            </div>
            <h1 className="text-4xl font-bold text-white font-display leading-tight mb-2">
              Navigate<br />Chennai Smarter
            </h1>
            <p className="text-white/60 text-sm mb-8">
              Metro · Bus · Cab · Auto · Bike — all in one search
            </p>

            {/* Search Card */}
            <div className="bg-card/95 backdrop-blur-md rounded-xl card-elevated p-5 border border-border/50">
              <div className="space-y-3 relative">
                <LocationAutocomplete
                  value={source}
                  onChange={setSource}
                  placeholder="Where are you?"
                  icon={<div className="w-3 h-3 rounded-full bg-primary animate-pulse-dot" />}
                />

                {/* Swap Button */}
                <button
                  onClick={swapLocations}
                  className="absolute right-3 top-[52px] z-10 w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center hover:bg-secondary transition-colors"
                >
                  <ArrowDownUp size={14} className="text-muted-foreground" />
                </button>

                <LocationAutocomplete
                  value={destination}
                  onChange={setDestination}
                  placeholder="Where to?"
                  icon={<MapPin size={14} className="text-accent" />}
                />

                <button
                  onClick={handleSearch}
                  disabled={!source.trim() || !destination.trim() || searching}
                  className="w-full py-3.5 rounded-md bg-primary text-primary-foreground font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {searching ? (
                    <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  ) : (
                    <>
                      <Search size={16} />
                      Find Routes
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Results View
  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <img src={resultsBg} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-background/80 to-background/95 backdrop-blur-[2px]" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col">
        {/* Top bar with editable source/destination */}
        <div className="hero-gradient px-4 pt-12 pb-5">
          <div className="max-w-md mx-auto">
            <button onClick={handleBack} className="flex items-center gap-1.5 text-primary-foreground/80 text-sm font-medium mb-3 hover:text-primary-foreground transition-colors">
              <ArrowLeft size={16} />
              New search
            </button>

            <div className="bg-card/90 backdrop-blur-md rounded-lg p-3 border border-border/40 space-y-2 relative">
              <LocationAutocomplete
                value={source}
                onChange={setSource}
                placeholder="Source"
                icon={<div className="w-2.5 h-2.5 rounded-full bg-primary" />}
              />
              <button
                onClick={swapLocations}
                className="absolute right-3 top-[40px] z-10 w-7 h-7 rounded-full bg-card border border-border flex items-center justify-center hover:bg-secondary transition-colors"
              >
                <ArrowDownUp size={12} className="text-muted-foreground" />
              </button>
              <LocationAutocomplete
                value={destination}
                onChange={setDestination}
                placeholder="Destination"
                icon={<MapPin size={12} className="text-accent" />}
              />
              <button
                onClick={handleSearch}
                className="w-full py-2.5 rounded-md bg-primary text-primary-foreground font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity"
              >
                <Search size={14} />
                Update Route
              </button>
            </div>
          </div>
        </div>

        {/* Sort bar */}
        <div className="px-4 py-3 border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-30">
          <div className="max-w-md mx-auto flex items-center gap-2">
            <span className="text-xs text-muted-foreground font-medium mr-1">Sort:</span>
            <button
              onClick={() => toggleSort("time")}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                sortKey === "time" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
              }`}
            >
              <Clock size={12} />
              Time {sortKey === "time" && (sortDir === "asc" ? "↑" : "↓")}
            </button>
            <button
              onClick={() => toggleSort("cost")}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                sortKey === "cost" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
              }`}
            >
              <IndianRupee size={12} />
              Price {sortKey === "cost" && (sortDir === "asc" ? "↑" : "↓")}
            </button>
            <span className="ml-auto text-xs text-muted-foreground">{routes.length} routes</span>
          </div>
        </div>

        {/* Route list */}
        <div className="flex-1 px-4 py-4">
          <div className="max-w-md mx-auto space-y-3">
            {sortedRoutes.map((route, i) => (
              <RouteCard key={route.id} route={route} index={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
