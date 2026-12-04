// Pure policy helpers; no browser side effects.
export const ORIGIN = "https://thesolarproject.org";
export const MEASUREMENT_ID = "G-T257LDLPRB";
export const PREFERENCE_KEY = "solar.analytics.preference.v2";
export type AnalyticsPreference = "granted" | "denied" | "unset";
export type AnalyticsMode = "pending" | "default-on" | "opt-in";
export type AnalyticsState = AnalyticsPreference | "pending" | "default-enabled";

export function effectiveState(preference: AnalyticsPreference, mode: AnalyticsMode): AnalyticsState {
  if (preference !== "unset") return preference;
  if (mode === "default-on") return "default-enabled";
  return mode === "pending" ? "pending" : "unset";
}

export function permitsMeasurement(state: AnalyticsState): boolean {
  return state === "granted" || state === "default-enabled";
}

export function readPreference(value: string | null): AnalyticsPreference {
  return value === "granted" || value === "denied" ? value : "unset";
}

export function privacySignal(gpc: boolean | undefined, dnt: string | null | undefined): boolean {
  return gpc === true || dnt === "1" || dnt === "yes";
}

export function productionOrigin(origin: string, dev: boolean): boolean {
  return !dev && origin === ORIGIN;
}

export function safePath(pathname: string, allowed: ReadonlySet<string>): string | null {
  // No decoding, arbitrary slugs, case text, search strings or fragments.
  const normalized = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  return allowed.has(normalized) ? normalized : null;
}

export function safeReferrer(raw: string, allowed: ReadonlySet<string>): string {
  if (!raw) return "";
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    if (url.origin === ORIGIN) {
      const pathname = safePath(url.pathname, allowed);
      return pathname ? ORIGIN + pathname : ORIGIN;
    }
    // Keep only the public referring origin, never its path or parameters.
    return url.origin;
  } catch {
    return "";
  }
}
