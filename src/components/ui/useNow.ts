"use client";

import { useEffect, useState } from "react";

const REFRESH_MS = 30_000;

/**
 * Current time, refreshed every 30 seconds and when the visitor comes back to the page.
 * It is `null` on the server and in the first client render, so both show the official hours.
 */
export function useNow(): Date | null {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const refresh = () => setNow(new Date());
    refresh();
    const timer = setInterval(refresh, REFRESH_MS);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  return now;
}
