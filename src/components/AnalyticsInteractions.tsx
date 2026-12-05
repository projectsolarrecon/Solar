import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ANALYTICS_PATHS } from "../data/analyticsRoutes";
import { ORIGIN } from "../utils/analyticsPolicy";
import { classifyLink } from "../utils/analyticsEvents";
import { trackEvent } from "../utils/analytics";

const allowed = new Set<string>(ANALYTICS_PATHS);
// Only explicitly named form types; no values, field names or DOM text.
function formType(form: HTMLFormElement): string | null {
  if (form.name === "solar-contact") return "contact";
  if (form.name === "solar-resource-request") return "resource_request";
  if (form.name === "solar-newsletter") return "newsletter";
  return null;
}

export default function AnalyticsInteractions() {
  const { pathname } = useLocation();
  useEffect(() => {
    const started = new Set<string>();
    const depths = new Set<number>();
    const click = (e: MouseEvent) => {
      if (!e.isTrusted || !(e.target instanceof Element)) return;
      const link = e.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const event = classifyLink(link.href, ORIGIN, allowed);
      if (event) trackEvent(event.name, event.params);
    };
    const start = (e: Event) => {
      if (!e.isTrusted || !(e.target instanceof Element)) return;
      const form = e.target.closest("form");
      const marked = e.target.closest("[data-solar-form]")?.getAttribute("data-solar-form");
      const type = marked === "newsletter" || marked === "resource_request" ? marked : form instanceof HTMLFormElement ? formType(form) : null;
      if (type && !started.has(type) && trackEvent("solar_form",{form_type:type,form_stage:"start"})) started.add(type);
    };
    // The existing Netlify form handler dispatches fixed lifecycle names.
    const lifecycle = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail && typeof detail === "object") trackEvent("solar_form", { form_type: detail.form_type, form_stage: detail.form_stage });
    };
    let ticking = false;
    let frame = 0;
    const measure = () => {
      ticking = false;
      if (document.visibilityState !== "visible") return;
      const article = document.querySelector("article");
      if (!article || !/^\/(blog\/|resources\/)/.test(pathname)) return;
      const rect = article.getBoundingClientRect();
      if (rect.height < window.innerHeight * 1.5 || rect.top >= window.innerHeight) return;
      const progress = Math.max(0, Math.min(100, (window.innerHeight - rect.top) / rect.height * 100));
      for (const depth of [25,50,75,90]) {
        if (progress >= depth && !depths.has(depth) && trackEvent("solar_read_depth",{depth})) depths.add(depth);
      }
    };
    const scroll = () => {
      if (!ticking) { ticking = true; frame = window.requestAnimationFrame(measure); }
    };
    document.addEventListener("click",click,true);
    document.addEventListener("change",start,true);
    document.addEventListener("input",start,true);
    document.addEventListener("solar:form-lifecycle",lifecycle);
    window.addEventListener("scroll",scroll,{passive:true});
    return () => {
      document.removeEventListener("click",click,true);
      document.removeEventListener("change",start,true);
      document.removeEventListener("input",start,true);
      document.removeEventListener("solar:form-lifecycle",lifecycle);
      window.removeEventListener("scroll",scroll);
      window.cancelAnimationFrame(frame);
    };
  },[pathname]);
  return null;
}
