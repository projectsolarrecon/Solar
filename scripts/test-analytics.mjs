import { readFile } from "node:fs/promises";
import test from "node:test";
import assert from "node:assert/strict";
import ts from "typescript";

const policy = await readFile(new URL("../src/utils/analyticsPolicy.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(policy, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } });
const p = await import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));
const allowed = new Set(["/", "/resources/employment-directory", "/advocacy/action-hub"]);
const eventsSource = await readFile(new URL("../src/utils/analyticsEvents.ts", import.meta.url), "utf8");
const events = await import("data:text/javascript;base64," + Buffer.from(ts.transpileModule(eventsSource, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } }).outputText).toString("base64"));
test("only fixed categories and allowed parameters enter mission events", () => {
  assert.deepEqual(events.searchPayload("site", "passport jane@example.test", 0), {search_surface:"site",search_topic:"international_travel",result_band:"none"});
  assert.deepEqual(events.searchPayload("state_registry", "Oregon", 1), {search_surface:"state_registry",search_topic:"state_lookup",state_code:"or",result_band:"one"});
  assert.deepEqual(events.searchPayload("site", "Jane Doe case 123456", 0), {search_surface:"site",search_topic:"other",result_band:"none"});
  assert.deepEqual(events.validateEvent("solar_search", {search_surface:"site",search_topic:"other",result_band:"none",raw_query:"private"},allowed), {search_surface:"site",search_topic:"other",result_band:"none"});
  assert.equal(events.validateEvent("solar_search",{search_surface:"site",search_topic:"Jane Doe",result_band:"none"},allowed),null);
  assert.equal(events.validateEvent("solar_resource_select",{target_path:"/advocacy/action-hub?context=secret"},allowed),null);
  assert.equal(events.validateEvent("solar_advocacy",{advocacy_action:"copy",policy_topic:"private"},allowed),null);
  assert.deepEqual(events.validateEvent("solar_advocacy",{advocacy_action:"copy",policy_topic:"recon",draft:"secret"},allowed),{advocacy_action:"copy",policy_topic:"recon"});
  assert.equal(events.validateEvent("page_view",{},allowed),null);
  assert.equal(events.validateEvent("solar_outbound",{resource_domain:"private.example"},allowed),null);
  assert.equal(events.classifyLink("mailto:private@example.test",p.ORIGIN,allowed),null);
  assert.deepEqual(events.classifyLink(p.ORIGIN+"/advocacy/action-hub?context=private",p.ORIGIN,allowed),{name:"solar_resource_select",params:{target_path:"/advocacy/action-hub"}});
  assert.deepEqual(events.classifyLink("https://www.honestjobs.com/for-job-seekers?email=private",p.ORIGIN,allowed),{name:"solar_outbound",params:{resource_id:"honestJobs"}});
});
const edge = await import("../netlify/edge-functions/analytics-policy.js");

test("regional policy defaults to US only, fails closed, and is never cached", async () => {
  for (const [country, expected] of [["US", "default-on"], ["DE", "opt-in"], ["GB", "opt-in"], ["CH", "opt-in"], ["CA", "opt-in"], [undefined, "opt-in"], ["", "opt-in"], ["us", "opt-in"]]) {
    const response = edge.default(new Request("https://thesolarproject.org/_solar/analytics-policy"), { geo: { country: { code: country } } });
    assert.deepEqual(await response.json(), { mode: expected });
    assert.match(response.headers.get("cache-control"), /no-store/);
    assert.equal(response.headers.get("netlify-cdn-cache-control"), "no-store");
    assert.equal(response.headers.get("set-cookie"), null);
  }
  const missing = edge.default(new Request("https://thesolarproject.org/_solar/analytics-policy"), {});
  assert.deepEqual(await missing.json(), { mode: "opt-in" });
  const invalid = edge.default(new Request("https://thesolarproject.org/_solar/analytics-policy", { method: "POST" }), {});
  assert.equal(invalid.status, 405);
  assert.equal(edge.config.path, "/_solar/analytics-policy");
});
test("explicit preference overrides regional defaults; pending never permits measurement", () => {
  for (const mode of ["pending", "opt-in", "default-on"]) {
    assert.equal(p.effectiveState("denied", mode), "denied");
    assert.equal(p.effectiveState("granted", mode), "granted");
  }
  assert.equal(p.effectiveState("unset", "default-on"), "default-enabled");
  assert.equal(p.effectiveState("unset", "pending"), "pending");
  assert.equal(p.effectiveState("unset", "opt-in"), "unset");
  for (const state of ["denied", "pending", "unset"]) assert.equal(p.permitsMeasurement(state), false);
  assert.equal(p.permitsMeasurement("default-enabled"), true);
});
test("only exact production origin and non-development builds qualify", () => {
  assert.equal(p.productionOrigin(p.ORIGIN, false), true);
  assert.equal(p.productionOrigin(p.ORIGIN, true), false);
  assert.equal(p.productionOrigin("https://deploy-preview-88--the-solar-project.netlify.app", false), false);
  assert.equal(p.productionOrigin("http://localhost:5173", false), false);
});
test("consent defaults to unset and browser privacy signals override", () => {
  assert.equal(p.readPreference(null), "unset");
  assert.equal(p.readPreference("invalid"), "unset");
  assert.equal(p.readPreference("granted"), "granted");
  assert.equal(p.readPreference("denied"), "denied");
  assert.equal(p.privacySignal(true, null), true);
  assert.equal(p.privacySignal(false, "1"), true);
  assert.equal(p.privacySignal(false, "0"), false);
});
test("published paths only; no arbitrary identifiers or query/fragment values", () => {
  assert.equal(p.safePath("/", allowed), "/");
  assert.equal(p.safePath("/resources/employment-directory/", allowed), "/resources/employment-directory");
  for (const value of ["/unknown", "/advocacy/action-hub?context=private", "/advocacy/action-hub#draft", "/user@example.com", "/%2F"]) assert.equal(p.safePath(value, allowed), null);
});
test("referrers drop paths on other domains and remove queries, hashes and credentials", () => {
  assert.equal(p.safeReferrer("https://www.google.com/search?q=private", allowed), "https://www.google.com");
  assert.equal(p.safeReferrer("https://thesolarproject.org/advocacy/action-hub?context=private#draft", allowed), p.ORIGIN + "/advocacy/action-hub");
  assert.equal(p.safeReferrer("https://thesolarproject.org/unknown", allowed), p.ORIGIN);
  assert.equal(p.safeReferrer("javascript:alert(1)", allowed), "");
  assert.equal(p.safeReferrer("", allowed), "");
});
test("static tag removed and only centralized configuration owns page views", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
  const analytics = await readFile(new URL("../src/utils/analytics.ts", import.meta.url), "utf8");
  assert.doesNotMatch(html, /googletagmanager|gtag\(/);
  assert.equal((analytics.match(/gtag\("config"/g) || []).length, 1);
  assert.match(analytics, /send_page_view: false/);
  assert.match(analytics, /"event", "page_view", params/);
});

test("router and consent integration using isolated browser doubles", async () => {
  const vm = await import("node:vm");
  const source = await readFile(new URL("../src/utils/analytics.ts", import.meta.url), "utf8");
  const runtime = ts.transpileModule(source.replaceAll("import.meta.env.DEV", "false"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
  function harness({ origin = p.ORIGIN, gpc = false, storageFails = false, region = "opt-in", fetchFails = false, savedPreference = null } = {}) {
    const storage = new Map(), scripts = [], handlers = new Map(), requests = [];
    if (savedPreference !== null) storage.set(p.PREFERENCE_KEY, savedPreference);
    const location = { origin, pathname: "/", reload() {} };
    const window = {
      location,
      addEventListener(n, fn) { handlers.set(n, fn); },
      removeEventListener(n) { handlers.delete(n); },
      dispatchEvent(e) { handlers.get(e.type)?.(e); },
    };
    const localStorage = {
      getItem(k) { return storage.get(k) ?? null; },
      setItem(k,v) { if (storageFails) throw Error("storage disabled"); storage.set(k,v); }
    };
    const document = { referrer: "https://www.bing.com/search?q=private", cookie: "", createElement: () => ({}), head: { appendChild(el) { scripts.push(el); } } };
    const exports = {};
    const fetch = async (url, options) => {
      requests.push({ url, options });
      if (fetchFails) throw Error("offline");
      return new Response(JSON.stringify({ mode: region }), { headers: { "Content-Type": "application/json" } });
    };
    vm.runInNewContext(runtime, { exports, window, document, localStorage, fetch, AbortController, setTimeout, clearTimeout, navigator: { globalPrivacyControl: gpc }, Event: class { constructor(type) { this.type = type; } }, require: (id) => id.includes("analyticsRoutes") ? { ANALYTICS_PATHS: [...allowed] } : id.includes("analyticsEvents") ? events : p });
    const views = () => (window.dataLayer ?? []).map(a => Array.from(a)).filter(a => a[0] === "event" && a[1] === "page_view");
    return { api: exports, location, window, scripts, views, storage, requests };
  }
  const us = harness({ region: "default-on" });
  us.api.publishPageMetadata("/", "Home");
  assert.equal(us.api.getAnalyticsState(), "pending");
  assert.equal(us.scripts.length, 0);
  assert.equal(us.api.trackEvent("solar_share",{share_method:"email"}),false);
  await Promise.all([us.api.resolveAnalyticsRegion(), us.api.resolveAnalyticsRegion()]);
  assert.equal(us.api.getAnalyticsState(), "default-enabled");
  assert.equal(us.views().length, 1);
  assert.equal(us.scripts.length, 1);
  assert.equal(us.requests.length, 1);
  assert.equal(us.requests[0].url, "/_solar/analytics-policy");
  assert.equal(us.requests[0].options.credentials, "omit");
  assert.equal(us.requests[0].options.referrerPolicy, "no-referrer");
  assert.equal(us.storage.has(p.PREFERENCE_KEY), false);
  assert.equal(us.api.trackEvent("solar_share",{share_method:"email",text:"secret"}),true);
  const share = Array.from(us.window.dataLayer.at(-1));
  assert.equal(share[1],"solar_share");
  assert.equal(share[2].text,undefined);
  assert.equal(share[2].page_location,p.ORIGIN+"/");
  us.api.setPreference("denied");
  assert.equal(us.api.trackEvent("solar_share",{share_method:"email"}),false);
  assert.equal(us.api.getAnalyticsState(), "denied");
  assert.equal(us.window["ga-disable-G-T257LDLPRB"], true);
  const optedOut = harness({ region: "default-on", savedPreference: "denied" });
  optedOut.api.publishPageMetadata("/", "Home");
  await optedOut.api.resolveAnalyticsRegion();
  assert.equal(optedOut.views().length, 0);
  const abroad = harness();
  abroad.api.publishPageMetadata("/", "Home");
  await abroad.api.resolveAnalyticsRegion();
  assert.equal(abroad.api.getAnalyticsState(), "unset");
  assert.equal(abroad.scripts.length, 0);
  abroad.api.setPreference("granted");
  assert.equal(abroad.views().length, 1);
  for (const opts of [{ fetchFails: true }, { region: "unexpected" }, { gpc: true, region: "default-on" }, { origin: "https://deploy-preview-95--the-solar-project.netlify.app", region: "default-on" }]) {
    const x = harness(opts);
    x.api.publishPageMetadata("/", "Home");
    await x.api.resolveAnalyticsRegion();
    assert.equal(x.scripts.length, 0);
    assert.equal(x.views().length, 0);
  }
  const h = harness();
  h.api.publishPageMetadata("/", "Home");
  assert.equal(h.scripts.length, 0);
  h.api.setPreference("granted");
  assert.equal(h.scripts.length, 1);
  assert.equal(h.views().length, 1);
  assert.equal(h.views()[0][2].page_referrer, "https://www.bing.com");
  h.api.observeRoute("/");
  h.api.publishPageMetadata("/", "Home");
  assert.equal(h.views().length, 1);
  h.location.pathname = "/resources/employment-directory";
  h.api.observeRoute(h.location.pathname);
  assert.equal(h.views().length, 1);
  h.api.publishPageMetadata(h.location.pathname, "Employment Directory");
  assert.equal(h.views().length, 2);
  assert.equal(h.views()[1][2].page_title, "Employment Directory");
  h.api.publishPageMetadata(h.location.pathname, "Employment Directory");
  assert.equal(h.views().length, 2);
  h.location.pathname = "/advocacy/action-hub";
  h.api.observeRoute(h.location.pathname);
  h.api.publishPageMetadata(h.location.pathname, "Action Hub");
  assert.equal(h.views().length, 3);
  assert.equal(h.views()[2][2].page_location, p.ORIGIN + "/advocacy/action-hub");
  h.location.pathname = "/unknown";
  h.api.observeRoute(h.location.pathname);
  h.api.publishPageMetadata(h.location.pathname, "Page not found");
  assert.equal(h.views().length, 3);
  h.location.pathname = "/";
  h.api.observeRoute("/");
  h.api.publishPageMetadata("/", "Home");
  assert.equal(h.views().length, 4);
  assert.equal(h.scripts.length, 1);
  assert.equal(h.window.dataLayer.filter(a => a[0] === "config").length, 1);
  h.api.setPreference("denied");
  assert.equal(h.window["ga-disable-G-T257LDLPRB"], true);
  h.location.pathname = "/resources/employment-directory";
  h.api.observeRoute(h.location.pathname);
  h.api.publishPageMetadata(h.location.pathname, "Employment Directory");
  assert.equal(h.views().length, 4);
  for (const opts of [{origin:"https://deploy-preview-88--the-solar-project.netlify.app"}, {gpc:true}]) {
    const x = harness(opts);
    x.api.publishPageMetadata("/", "Home");
    x.api.setPreference("granted");
    assert.equal(x.scripts.length, 0);
    assert.equal(x.views().length, 0);
  }
  const memory = harness({storageFails:true});
  memory.api.publishPageMetadata("/", "Home");
  memory.api.setPreference("granted");
  assert.equal(memory.views().length, 1);
  memory.api.setPreference("denied");
  assert.equal(memory.window["ga-disable-G-T257LDLPRB"], true);
});
