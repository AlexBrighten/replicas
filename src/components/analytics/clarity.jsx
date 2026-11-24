"use client";

import { useEffect } from "react";

export default function ClarityAnalytics() {
  useEffect(() => {
    const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;
    const isProduction =
      process.env.NODE_ENV === "production" ||
      process.env.VERCEL_ENV === "production";

    if (
      clarityId &&
      (isProduction || process.env.NEXT_PUBLIC_CLARITY_DEV === "true")
    ) {
      import("@microsoft/clarity")
        .then((clarityModule) => {
          clarityModule.default?.init?.(clarityId);
        })
        .catch((err) => {
          console.warn("[Clarity] Initialization notice:", err);
        });
    }
  }, []);

  return null;
}
