"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutGrid,
  Search,
  Rocket,
  Users,
  User,
  Sparkles,
  Menu,
  X,
  Mail,
} from "lucide-react";

export function ReplicasLogo({ className = "w-4 h-4" }) {
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Replicas Logo"
    >
      <g transform="translate(67.5 30)">
        <path d="M0 0H75V75H0V0Z" fill="#3eeba3" />
        <path d="M75 0H150V75H75V0Z" fill="#3eeba3" />
        <path d="M150 75H225V150H150V75Z" fill="#3eeba3" />
        <path d="M0 150H75V225H0V150Z" fill="#3eeba3" />
        <path d="M75 150H150V225H75V150Z" fill="#3eeba3" />
        <path d="M0 225H75V300H0V225Z" fill="#3eeba3" />
        <path d="M150 225H225V300H150V225Z" fill="#3eeba3" />
      </g>
    </svg>
  );
}

const NAV_ITEMS = [
  {
    label: "14-Day Plan",
    href: "#what-i-would-own",
    icon: LayoutGrid,
  },
  {
    label: "AI Discovery",
    href: "#search-and-ai-discovery",
    icon: Search,
  },
  {
    label: "Distribution",
    href: "#launches",
    icon: Rocket,
  },
  {
    label: "SF & Logistics",
    href: "#experiments",
    icon: Users,
  },
  {
    label: "About Me",
    href: "#about-me",
    icon: User,
  },
  {
    label: "Pro Bono Trial",
    href: "#offer",
    icon: Sparkles,
  },
];

export default function ReplicasNav({ onOpenCommandPalette }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileMenuOpen]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full bg-[#0d0d0d]/95 backdrop-blur-md border-b border-[#222222] font-sans"
    >
      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Alex Job A X Replicas Logo */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0 min-w-0">
          <Link
            href="/"
            className="text-white hover:text-[#3eeba3] font-bold text-xs sm:text-[15px] tracking-tight transition-colors no-underline whitespace-nowrap"
            title="Alex Job A - Portfolio"
          >
            Alex Job A
          </Link>

          <span className="text-neutral-500 font-mono text-[10px] sm:text-xs select-none">
            X
          </span>

          <a
            href="https://replicas.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 sm:gap-2 group no-underline whitespace-nowrap"
            title="Replicas Official Website"
          >
            <ReplicasLogo className="w-4 h-4 sm:w-4.5 sm:h-4.5 shrink-0 transition-transform group-hover:scale-105" />
            <span className="text-white group-hover:text-[#3eeba3] font-bold text-xs sm:text-[15px] tracking-tight transition-colors">
              Replicas
            </span>
          </a>

          {/* Vertical divider after brand */}
          <div className="hidden lg:block h-4 w-[1px] bg-[#262626] ml-1 xl:ml-2" />
        </div>

        {/* Center: Desktop Navigation Links with subtle vertical hairlines */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex items-center gap-0.5 text-xs text-neutral-300"
        >
          {NAV_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center">
                <motion.a
                  href={item.href}
                  whileHover={{ y: -1 }}
                  transition={{ duration: 0.15 }}
                  className="group flex items-center gap-1.5 px-1.5 xl:px-2.5 py-1.5 text-neutral-300 hover:text-white transition-colors no-underline whitespace-nowrap text-[11.5px] xl:text-[12.5px]"
                >
                  <Icon className="hidden xl:block w-3.5 h-3.5 text-neutral-400 group-hover:text-[#3eeba3] transition-colors shrink-0" />
                  <span>{item.label}</span>
                </motion.a>

                {/* Divider between items */}
                {index < NAV_ITEMS.length - 1 && (
                  <div className="h-3.5 w-[1px] bg-[#262626]" />
                )}
              </div>
            );
          })}
        </nav>

        {/* Right: Action Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* ⌘K Index Trigger (Desktop) */}
          <motion.button
            type="button"
            onClick={onOpenCommandPalette}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.15 }}
            title="Open Document Index (⌘K or Ctrl+K)"
            className="hidden sm:inline-flex items-center gap-1.5 border border-[#383838] hover:border-[#3eeba3]/50 bg-[#141414] hover:bg-white/[0.04] text-neutral-300 hover:text-white text-[11px] font-mono px-2.5 py-1.5 transition-colors whitespace-nowrap cursor-pointer"
          >
            <kbd className="text-[#3eeba3] font-bold">⌘K</kbd>
            <span>Index</span>
          </motion.button>

          {/* PORTFOLIO */}
          <motion.a
            href="https://alexjobbrighten.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            title="Alex Job A. Portfolio"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="hidden sm:inline-flex items-center justify-center border border-[#383838] hover:border-[#3eeba3]/50 bg-transparent hover:bg-white/[0.04] text-[#ededed] hover:text-white text-xs font-mono tracking-wider font-semibold px-3 py-1.5 uppercase transition-colors whitespace-nowrap no-underline cursor-pointer"
          >
            PORTFOLIO
          </motion.a>

          {/* EMAIL -> (Signature Replicas Green Button) */}
          <motion.a
            href="mailto:alexjoba.dev@gmail.com?subject=Replicas%20Founding%20Growth%20-%20Alex%20Job%20A"
            whileHover={{ scale: 1.03, backgroundColor: "#34d399" }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="inline-flex items-center justify-center gap-1 sm:gap-1.5 bg-[#3eeba3] text-[#0d0d0d] text-[11px] sm:text-xs font-mono tracking-wider font-bold px-2.5 sm:px-3.5 py-1.5 uppercase whitespace-nowrap no-underline shadow-xs cursor-pointer"
            title="Email Alex Job A."
          >
            <Mail className="w-3.5 h-3.5" />
            <span>EMAIL</span>
          </motion.a>

          {/* Mobile Menu Hamburger */}
          <motion.button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.92 }}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="lg:hidden p-1.5 text-neutral-400 hover:text-white border border-[#383838] bg-[#141414] transition-colors cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileMenuOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="block"
                >
                  <X className="w-4 h-4" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="block"
                >
                  <Menu className="w-4 h-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      {/* Mobile Drawer (with AnimatePresence) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden border-t border-[#222222] bg-[#0d0d0d] px-4 py-4 space-y-3 font-sans"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 p-2 text-xs text-neutral-300 hover:text-white hover:bg-[#171717] transition-colors no-underline rounded-xs"
                  >
                    <Icon className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#222222] flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCommandPalette?.();
                }}
                className="w-full inline-flex items-center justify-center gap-2 border border-[#383838] hover:border-[#3eeba3]/50 bg-[#141414] text-neutral-200 text-xs font-mono tracking-wider font-semibold py-2 transition-colors cursor-pointer"
              >
                <kbd className="text-[#3eeba3] font-bold">⌘K</kbd>
                <span>Index</span>
              </button>
              <a
                href="https://alexjobbrighten.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                title="Alex Job A. Portfolio"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 inline-flex items-center justify-center border border-[#383838] hover:border-neutral-400 bg-transparent text-[#ededed] text-xs font-mono tracking-wider font-semibold py-2 uppercase transition-colors no-underline text-center"
              >
                PORTFOLIO
              </a>
              <a
                href="mailto:alexjoba.dev@gmail.com?subject=Replicas%20Founding%20Growth%20-%20Alex%20Job%20A"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#3eeba3] hover:bg-[#34d399] text-[#0d0d0d] text-xs font-mono tracking-wider font-bold py-2 uppercase transition-all no-underline text-center shadow-xs"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>EMAIL</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
