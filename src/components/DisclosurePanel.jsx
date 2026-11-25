"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const THEME_CLASSES = {
  dark: {
    container: "bg-[#141414] border-neutral-800 hover:border-neutral-700",
    button: "text-white hover:bg-white/[0.02]",
    subtitle: "text-neutral-400",
    badge: "bg-neutral-900 text-[#3eeba3] border-neutral-700",
    body: "border-neutral-800",
    chevron: "text-neutral-400",
  },
  light: {
    container: "bg-white border-neutral-200 hover:border-neutral-300 shadow-2xs",
    button: "text-neutral-950 hover:bg-neutral-50/70",
    subtitle: "text-neutral-600",
    badge: "bg-emerald-50 text-emerald-800 border-emerald-200",
    body: "border-neutral-200",
    chevron: "text-neutral-500",
  },
  emerald: {
    container: "bg-[#03200f] border-emerald-700/60 hover:border-emerald-500/70",
    button: "text-white hover:bg-white/[0.03]",
    subtitle: "text-emerald-200/80",
    badge: "bg-emerald-950 text-[#3eeba3] border-emerald-700/70",
    body: "border-emerald-800/70",
    chevron: "text-emerald-300",
  },
};

/**
 * Reusable accessible disclosure drawer for hiding deep evidence behind a crisp summary bar.
 */
export default function DisclosurePanel({
  title,
  subtitle,
  badge,
  theme = "dark",
  defaultOpen = false,
  id,
  children,
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const styles = THEME_CLASSES[theme] || THEME_CLASSES.dark;

  return (
    <div id={id} className={`rounded-lg border transition-colors ${styles.container}`}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className={`w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer transition-colors rounded-lg ${styles.button}`}
      >
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-sans font-semibold text-sm sm:text-[15px] tracking-tight">
              {title}
            </span>
            {badge && (
              <span className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${styles.badge}`}>
                {badge}
              </span>
            )}
          </div>
          {subtitle && (
            <p className={`text-xs m-0 font-sans leading-snug ${styles.subtitle}`}>
              {subtitle}
            </p>
          )}
        </div>

        <span className={`shrink-0 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase font-semibold ${styles.chevron}`}>
          <span className="hidden sm:inline">{isOpen ? "Hide" : "Expand"}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className={`px-5 pb-5 pt-4 border-t ${styles.body}`}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
