"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.5,
      infinite: false,
      allowNestedScroll: true,
      prevent: (node) => {
        if (!node || typeof document === "undefined") return false;

        // 1. If any modal is active or body scroll is locked, never scroll the background window!
        if (
          document.body.style.overflow === "hidden" ||
          document.documentElement.style.overflow === "hidden" ||
          document.body.classList.contains("modal-open")
        ) {
          return true;
        }

        // 2. If node or any ancestor has data-lenis-prevent or is a dialog / modal / drawer
        if (
          node.hasAttribute?.("data-lenis-prevent") ||
          node.closest?.("[data-lenis-prevent]") ||
          node.closest?.('[role="dialog"]') ||
          node.closest?.('[aria-modal="true"]')
        ) {
          return true;
        }

        // 3. If node or any ancestor is a scrollable container (cards, code blocks, lists, tables)
        const scrollable = node.closest?.(
          ".overflow-y-auto, .overflow-x-auto, .overflow-y-scroll, .overflow-x-scroll, [data-scrollable]"
        );
        if (scrollable) {
          return true;
        }

        return false;
      },
    });

    lenisRef.current = lenis;

    if (typeof window !== "undefined") {
      window.__lenis = lenis;
    }

    // Automatically stop Lenis when body overflow is hidden (modal open)
    const observer = new MutationObserver(() => {
      const isLocked =
        document.body.style.overflow === "hidden" ||
        document.documentElement.style.overflow === "hidden" ||
        document.body.classList.contains("modal-open");
      if (isLocked) {
        lenis.stop();
      } else {
        lenis.start();
      }
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["style", "class"],
    });

    // Check initial body state
    if (document.body.style.overflow === "hidden") {
      lenis.stop();
    }

    const isReducedMotion = () =>
      typeof window !== "undefined" &&
      Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);

    // Handle hash links with smooth scroll safely
    const handleAnchorClick = (e) => {
      const target = e.target.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (href === "#") {
        e.preventDefault();
        lenis.scrollTo(0, { duration: 1.1, immediate: isReducedMotion() });
        return;
      }
      if (href && href.startsWith("#") && href.length > 1) {
        try {
          const id = decodeURIComponent(href.slice(1));
          const element = document.getElementById(id) || document.querySelector(href);
          if (element) {
            e.preventDefault();
            lenis.scrollTo(element, { offset: -56, duration: 1.1, immediate: isReducedMotion() });
          }
        } catch {
          // Gracefully ignore selector syntax errors if any
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);

    // Initial hash navigation
    let hashTimer = null;
    if (typeof window !== "undefined" && window.location.hash) {
      hashTimer = setTimeout(() => {
        try {
          const id = decodeURIComponent(window.location.hash.slice(1));
          const el = document.getElementById(id);
          if (el) lenis.scrollTo(el, { offset: -56, duration: 1.0, immediate: isReducedMotion() });
        } catch {}
      }, 350);
    }

    // Animation frame loop
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      if (hashTimer) clearTimeout(hashTimer);
      cancelAnimationFrame(rafId);
      document.removeEventListener("click", handleAnchorClick);
      observer.disconnect();
      if (typeof window !== "undefined" && window.__lenis === lenis) {
        delete window.__lenis;
      }
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
