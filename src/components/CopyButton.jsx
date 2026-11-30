"use client";

import { useState, useRef, useEffect } from "react";
import { Check, Copy } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  className = "",
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    let ok = false;
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        // Fall through to execCommand fallback
      }
    }

    if (!ok && typeof document !== "undefined") {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        ok = document.execCommand("copy");
      } catch (err) {
        console.error("Clipboard copy failed:", err);
      }
      document.body.removeChild(textarea);
    }

    if (ok) {
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        setCopied(false);
      }, 2000);
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleCopy}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.15 }}
      className={
        className ||
        `inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono rounded-xs transition-colors cursor-pointer shrink-0 select-none ${
          copied
            ? "bg-[#ecfdf5] text-[#047857] border border-[#3eeba3] font-semibold"
            : "bg-white hover:bg-neutral-50 text-neutral-700 hover:text-black border border-neutral-300"
        }`
      }
      aria-label={copied ? copiedLabel : label}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="copied-icon"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="inline-flex items-center"
          >
            <Check className="w-3 h-3 text-[#059669]" />
          </motion.span>
        ) : (
          <motion.span
            key="copy-icon"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="inline-flex items-center"
          >
            <Copy className="w-3 h-3 text-neutral-500" />
          </motion.span>
        )}
      </AnimatePresence>
      <span>{copied ? copiedLabel : label}</span>
    </motion.button>
  );
}
