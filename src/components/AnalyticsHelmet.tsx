import { Children, isValidElement, useEffect } from "react";
import type { ComponentProps, ReactNode } from "react";
import { Helmet } from "react-helmet";
import { useLocation } from "react-router-dom";
import { publishPageMetadata } from "../utils/analytics";

// Legacy Accountability Watch pages retain Helmet metadata and markup.
// The title comes from that page's own declared <title>, not a timed DOM read.
export function AnalyticsHelmet(props: ComponentProps<typeof Helmet>) {
  const { pathname } = useLocation();
  const titleElement = Children.toArray(props.children).find(
    (child) => isValidElement<{ children?: ReactNode }>(child) && child.type === "title",
  );
  const title = isValidElement<{ children?: ReactNode }>(titleElement)
    && typeof titleElement.props.children === "string" ? titleElement.props.children : "";
  useEffect(() => {
    if (title) publishPageMetadata(pathname, title);
  }, [pathname, title]);
  return <Helmet {...props} />;
}
