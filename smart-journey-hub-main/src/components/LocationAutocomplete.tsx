import { useState, useRef, useEffect } from "react";
import { filterLocations } from "@/lib/chennaiLocations";
import { MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface LocationAutocompleteProps {
  value: string;
  onChange: (val: string) => void;
  placeholder: string;
  icon: React.ReactNode;
}

const LocationAutocomplete = ({ value, onChange, placeholder, icon }: LocationAutocompleteProps) => {
  const [focused, setFocused] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSuggestions(filterLocations(value));
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (loc: string) => {
    onChange(loc);
    setFocused(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10">
        {icon}
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        placeholder={placeholder}
        className="w-full pl-9 pr-4 py-3.5 rounded-md bg-secondary text-foreground placeholder:text-muted-foreground text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
      />
      <AnimatePresence>
        {focused && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 top-full mt-1 bg-card border border-border rounded-lg shadow-lg z-50 max-h-56 overflow-y-auto"
          >
            {suggestions.map((loc) => (
              <button
                key={loc}
                onClick={() => handleSelect(loc)}
                className="w-full text-left px-3 py-2.5 text-sm text-foreground hover:bg-secondary flex items-center gap-2 transition-colors first:rounded-t-lg last:rounded-b-lg"
              >
                <MapPin size={14} className="text-muted-foreground shrink-0" />
                <span className="truncate">{loc}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LocationAutocomplete;
