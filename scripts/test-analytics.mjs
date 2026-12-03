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
