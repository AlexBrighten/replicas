"use client";

import Script from "next/script";

/**
 * Google Analytics (GA4) integration using official gtag.js and next/script.
 *
 * Rules:
 * - Reads measurement ID from NEXT_PUBLIC_GA_MEASUREMENT_ID or NEXT_PUBLIC_GA_ID (or prop).
 * - Safe fallback: does not output script tags if measurement ID is empty.
 * - Uses strategy="afterInteractive" to optimize Core Web Vitals.
 * - Automatically tracks page views and SPA history changes in GA4.
 */
export default function GoogleAnalytics({ gaId }) {
  const measurementId =
    gaId ||
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ||
    process.env.NEXT_PUBLIC_GA_ID;

  if (!measurementId) {
    return null;
  }

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      />
      <Script
        id="google-analytics-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${measurementId}', {
              page_path: window.location.pathname,
            });
          `,
        }}
      />
    </>
  );
}

/**
 * Helper to dispatch custom events to Google Analytics
 * Example: sendGAEvent('event', 'button_click', { button_name: 'contact_me' })
 */
export function sendGAEvent(...args) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag(...args);
  }
}
