import { useEffect, useRef } from "react";
import { searchPayload } from "../utils/analyticsEvents";
import { trackEvent } from "../utils/analytics";

// Count a settled search, not individual keystrokes. Deduplicate within
// a continuous query interaction; clearing starts a new search.
export function useSearchAnalytics(surface: string, query: string, resultCount: number, active = true) {
  const last = useRef("");
  useEffect(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) { last.current = ""; return; }
    if (!active || normalized === last.current) return;
    const timer = window.setTimeout(() => {
      const payload = searchPayload(surface, normalized, resultCount);
      if (payload && trackEvent("solar_search", payload)) last.current = normalized;
    }, 900);
    return () => window.clearTimeout(timer);
  }, [surface, query, resultCount, active]);
}
