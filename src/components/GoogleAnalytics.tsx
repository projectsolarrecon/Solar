import AnalyticsInteractions from "./AnalyticsInteractions";
import { useEffect, useLayoutEffect, useSyncExternalStore } from "react";
import { Link, useLocation } from "react-router-dom";
import { getAnalyticsState, hasPrivacySignal, isProduction, observeRoute, resolveAnalyticsRegion, setPreference, subscribePreference } from "../utils/analytics";

export function useAnalyticsPreference() {
  return useSyncExternalStore(subscribePreference, getAnalyticsState, () => "pending" as const);
}

export default function GoogleAnalytics() {
  const { pathname } = useLocation();
  const preference = useAnalyticsPreference();
  useLayoutEffect(() => { observeRoute(pathname); }, [pathname]);
  useEffect(() => { void resolveAnalyticsRegion(); }, []);

  if (!isProduction()) return null;
  if (hasPrivacySignal() || preference !== "unset") return <AnalyticsInteractions />;
  return (
    <>
    <AnalyticsInteractions />
    <aside aria-label="Optional website analytics" className="border-b border-slate-300 bg-slate-100 text-slate-900 px-4 py-3">
      <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm max-w-2xl">
          May SOLAR use Google Analytics cookies to understand site usage and improve resources? You can browse normally without allowing analytics.
          <Link to="/privacy" className="ml-1 underline underline-offset-2">Privacy &amp; settings</Link>
        </p>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setPreference("denied")} className="rounded border border-slate-600 px-4 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">Decline analytics</button>
          <button type="button" onClick={() => setPreference("granted")} className="rounded border border-slate-600 px-4 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">Allow analytics</button>
        </div>
      </div>
    </aside>
    </>
  );
}
