import { Children, isValidElement, useEffect } from "react";
import type { ComponentProps, ReactNode } from "react";
import { Helmet } from "react-helmet";
import { useLocation } from "react-router-dom";
import { publishPageMetadata } from "../utils/analytics";
import { ANALYTICS_PATHS } from "../data/analyticsRoutes";

const publishedPaths = new Set<string>(ANALYTICS_PATHS);

// Legacy Accountability Watch pages retain Helmet metadata and markup.
// The title comes from that page's own declared <title>, not a timed DOM read.
export function AnalyticsHelmet(props: ComponentProps<typeof Helmet>) {
  const { pathname } = useLocation();
  const titleElement = Children.toArray(props.children).find(
    (child) => isValidElement<{ children?: ReactNode }>(child) && child.type === "title",
  );
  const titleParts = isValidElement<{ children?: ReactNode }>(titleElement)
    ? Children.toArray(titleElement.props.children) : [];
  const title = titleParts.every((part) => typeof part === "string" || typeof part === "number")
    ? titleParts.join("") : "";
  useEffect(() => {
    // Use the same unmanaged head tags as SEO.tsx so React Helmet cannot
    // remove the canonical when navigating between the two metadata systems.
    if (publishedPaths.has(pathname) && (pathname === "/resources/accountability-watch" || pathname.startsWith("/resources/accountability-watch/"))) {
      let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }
      canonical.href = "https://thesolarproject.org" + pathname;
      let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
      if (!robots) {
        robots = document.createElement("meta");
        robots.name = "robots";
        document.head.appendChild(robots);
      }
      robots.content = "index, follow";
    }
    if (title) publishPageMetadata(pathname, title);
  }, [pathname, title]);
  return <Helmet {...props} />;
}
