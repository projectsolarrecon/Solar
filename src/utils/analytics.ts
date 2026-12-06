import { validateEvent } from "./analyticsEvents";
import { ANALYTICS_PATHS } from "../data/analyticsRoutes";
import { ORIGIN, MEASUREMENT_ID, PREFERENCE_KEY, readPreference, privacySignal, productionOrigin, safePath, safeReferrer, effectiveState, permitsMeasurement } from "./analyticsPolicy";
import type { AnalyticsPreference, AnalyticsMode, AnalyticsState } from "./analyticsPolicy";

type Gtag = (...args: unknown[]) => void;
type AnalyticsWindow = Window & {
  gtag?: Gtag;
  dataLayer?: unknown[];
  ["ga-disable-G-T257LDLPRB"]?: boolean;
};
type PageMetadata = { path: string; title: string };
const allowed = new Set<string>(ANALYTICS_PATHS);
const CHANGE = "solar:analytics-preference";
let initialized = false;
let route: string | null = null;
let metadata: PageMetadata | null = null;
let sent = false;
let referrer = "";
let previousPage = "";
let transientPreference: AnalyticsPreference = "unset";
let memoryOnlyPreference = false;
let regionMode: AnalyticsMode = "pending";
let regionLookup: Promise<void> | null = null;

function browser(): AnalyticsWindow {
  return window as AnalyticsWindow;
}

export function isProduction(): boolean {
  return typeof window !== "undefined" && productionOrigin(window.location.origin, import.meta.env.DEV);
}

export function hasPrivacySignal(): boolean {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  return privacySignal(nav.globalPrivacyControl, nav.doNotTrack);
}

export function getPreference(): AnalyticsPreference {
  if (typeof window === "undefined") return "unset";
  if (hasPrivacySignal()) return "denied";
  if (memoryOnlyPreference) return transientPreference;
  try {
    return readPreference(localStorage.getItem(PREFERENCE_KEY));
  } catch {
    return transientPreference;
  }
}

export function getAnalyticsState(): AnalyticsState {
  return effectiveState(getPreference(), regionMode);
}

function canCollect(): boolean {
  return permitsMeasurement(getAnalyticsState());
}

// Resolve once per document. Do not infer a location from language, timezone,
// or an earlier visit. No cross-origin requests or persistent region storage.
export function resolveAnalyticsRegion(): Promise<void> {
  if (!isProduction()) return Promise.resolve();
  if (hasPrivacySignal()) { stopCollection(); return Promise.resolve(); }
  if (regionLookup) return regionLookup;
  regionLookup = (async () => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2500);
    try {
      const response = await fetch("/_solar/analytics-policy", {
        method: "GET",
        credentials: "omit",
        cache: "no-store",
        referrerPolicy: "no-referrer",
        signal: controller.signal,
      });
      if (!response.ok || !response.headers.get("content-type")?.includes("application/json")) {
        throw new Error("Region policy unavailable");
      }
      const body: unknown = await response.json();
      regionMode = typeof body === "object" && body !== null
        && "mode" in body && body.mode === "default-on" ? "default-on" : "opt-in";
    } catch {
      regionMode = "opt-in";
    } finally {
      clearTimeout(timeout);
      if (canCollect()) sendPageIfReady();
      window.dispatchEvent(new Event(CHANGE));
    }
  })();
  return regionLookup;
}

export function subscribePreference(callback: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === PREFERENCE_KEY || event.key === null) {
      if (!canCollect()) stopCollection();
      else sendPageIfReady();
      callback();
    }
  };
  window.addEventListener(CHANGE, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE, callback);
    window.removeEventListener("storage", onStorage);
  };
}

function removeAnalyticsCookies() {
  // Best effort: clear first-party GA cookies accessible to this origin.
  for (const item of document.cookie.split(";")) {
    const name = item.split("=")[0].trim();
    if (name !== "_ga" && !name.startsWith("_ga_") && name !== "_gid" && !name.startsWith("_gat")) continue;
    for (const domain of ["", "; Domain=thesolarproject.org", "; Domain=.thesolarproject.org"]) {
      document.cookie = name + "=; Max-Age=0; Path=/; SameSite=Lax; Secure" + domain;
    }
  }
}

function stopCollection() {
  if (typeof window === "undefined") return;
  browser()["ga-disable-G-T257LDLPRB"] = true;
  sent = false;
  if (isProduction()) {
    try { removeAnalyticsCookies(); } catch { /* browser may prohibit cookie access */ }
  }
}

export function setPreference(value: "granted" | "denied") {
  const wasInitialized = initialized;
  const effective = hasPrivacySignal() ? "denied" : value;
  transientPreference = effective;
  let persisted = false;
  try {
    localStorage.setItem(PREFERENCE_KEY, effective);
    persisted = true;
    memoryOnlyPreference = false;
  } catch { memoryOnlyPreference = true; }
  if (effective === "denied") {
    stopCollection();
  } else {
    sendPageIfReady();
  }
  window.dispatchEvent(new Event(CHANGE));
  // Remove the loaded third-party runtime on withdrawal when denial can survive reload.
  if (effective === "denied" && wasInitialized && persisted) window.location.reload();
}

function pageContext(path: string, title: string) {
  return { page_location: ORIGIN + path, page_title: title, page_referrer: referrer };
}

function initialize(page: PageMetadata): boolean {
  if (!isProduction() || !canCollect()) return false;
  const w = browser();
  w["ga-disable-G-T257LDLPRB"] = false;
  if (initialized) return true;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer!.push(arguments); };
  w.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  w.gtag("js", new Date());
  w.gtag("set", pageContext(page.path, page.title));
  w.gtag("config", MEASUREMENT_ID, {
    // Context is set globally before config and updated for each route.
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_domain: "thesolarproject.org",
    cookie_expires: 60 * 60 * 24 * 60,
    cookie_update: false,
  });
  const script = document.createElement("script");
  script.id = "solar-ga4";
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + MEASUREMENT_ID;
  document.head.appendChild(script);
  initialized = true;
  return true;
}

// Called from the router's layout effect. Query/hash changes are not page visits.
export function observeRoute(pathname: string) {
  const next = safePath(pathname, allowed);
  if (next === route) return;
  referrer = previousPage || safeReferrer(document.referrer, allowed);
  route = next;
  metadata = null;
  sent = false;
  // Update automatic event context immediately; do not inherit the preceding URL.
  if (initialized && canCollect()) {
    browser().gtag?.("set", pageContext(next || "/untracked", "The SOLAR Project"));
  }
}

// Called only by the rendered page's metadata owner, including delayed lazy pages.
export function publishPageMetadata(pathname: string, title: string, noIndex = false) {
  if (typeof window === "undefined") return;
  const path = safePath(pathname, allowed);
  if (!path || noIndex || safePath(window.location.pathname, allowed) !== path) return;
  // Handles metadata effects regardless of component effect order.
  observeRoute(pathname);
  if (route !== path) return;
  metadata = { path, title };
  sendPageIfReady();
}

function sendPageIfReady() {
  if (!metadata || metadata.path !== route || sent || !isProduction() || !canCollect()) return;
  if (safePath(window.location.pathname, allowed) !== metadata.path) return;
  if (!initialize(metadata)) return;
  const params = pageContext(metadata.path, metadata.title);
  browser().gtag?.("set", params);
  browser().gtag?.("event", "page_view", params);
  previousPage = ORIGIN + metadata.path;
  sent = true;
}

// Events never initialize analytics independently, replay opted-out activity,
// or use live location/title in place of a validated metadata-ready page.
export function trackEvent(name: string, input: Record<string, unknown> = {}): boolean {
  if (typeof window === "undefined" || !isProduction() || !canCollect() || !initialized || !sent || !metadata || metadata.path !== route || safePath(window.location.pathname, allowed) !== route) return false;
  const params = validateEvent(name, input, allowed);
  if (!params) return false;
  try {
    browser().gtag?.("event", name, { ...params, ...pageContext(metadata.path, metadata.title) });
    return true;
  } catch { return false; }
}
