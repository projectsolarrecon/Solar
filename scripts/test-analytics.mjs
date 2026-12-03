import { readFile } from "node:fs/promises";
import test from "node:test";
import assert from "node:assert/strict";
import ts from "typescript";

const policy = await readFile(new URL("../src/utils/analyticsPolicy.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(policy, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 } });
const p = await import("data:text/javascript;base64," + Buffer.from(outputText).toString("base64"));
const allowed = new Set(["/", "/resources/employment-directory", "/advocacy/action-hub"]);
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
  function harness({ origin = p.ORIGIN, gpc = false, storageFails = false } = {}) {
    const storage = new Map(), scripts = [], handlers = new Map();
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
    vm.runInNewContext(runtime, { exports, window, document, localStorage, navigator: { globalPrivacyControl: gpc }, Event: class { constructor(type) { this.type = type; } }, require: (id) => id.includes("analyticsRoutes") ? { ANALYTICS_PATHS: [...allowed] } : p });
    const views = () => (window.dataLayer ?? []).map(a => Array.from(a)).filter(a => a[0] === "event" && a[1] === "page_view");
    return { api: exports, location, window, scripts, views };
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
