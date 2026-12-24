import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const MEASUREMENT_ID = import.meta.env.VITE_LOVABLE_CONNECTOR_GOOGLE_ANALYTICS_API_KEY as string | undefined;

// Only track visits on the real domain — not lovable.app previews or localhost.
const isProductionHost = () =>
  typeof window !== "undefined" && /(^|\.)aisolutions-n8n\.com$/i.test(window.location.hostname);

let initialized = false;
// Last path reported, so one visit to a page is never counted twice.
let lastReportedPath: string | null = null;

export const initAnalytics = () => {
  if (initialized || !MEASUREMENT_ID || !isProductionHost()) return;
  initialized = true;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag("set", "developer_id.dZjgwMW", true);
  window.gtag("js", new Date());
  window.gtag("config", MEASUREMENT_ID, { send_page_view: false });
};

// Capture clicks before menu handlers stop propagation. Never send contact
// messages, email addresses, or query parameters to Analytics.
export const handleContactClick = (event: MouseEvent) => {
  if (typeof window.gtag !== "function") return;
  const target = event.target instanceof Element
    ? event.target
    : event.target instanceof Node ? event.target.parentElement : null;
  const control = target?.closest("a[href], button[data-analytics-event]");
  if (!control || control.matches(":disabled")) return;

  let eventName: string | undefined;
  if (control instanceof HTMLAnchorElement) {
    const url = new URL(control.href, window.location.href);
    if (url.hostname === "wa.me") eventName = "whatsapp_click";
    else if (url.protocol === "mailto:") eventName = "email_click";
    else if (url.hostname === "linkedin.com" || url.hostname.endsWith(".linkedin.com") || url.hostname === "lnkd.in") eventName = "linkedin_click";
    else if (url.origin === window.location.origin && url.pathname === "/downloads/mohamed-ali-cv.pdf") eventName = "cv_download";
    else if (control.getAttribute("data-analytics-event") === "outbound_click" &&
      (url.protocol === "https:" || url.protocol === "http:") && url.origin !== window.location.origin) {
      window.gtag("event", "outbound_click", {
        page_path: window.location.pathname,
        link_url: `${url.origin}${url.pathname}`,
        project_title: control.getAttribute("data-analytics-project") ?? "",
      });
      return;
    }
  } else if (control.getAttribute("data-analytics-event") === "whatsapp_click") {
    eventName = "whatsapp_click";
  }
  if (eventName) window.gtag("event", eventName, { page_path: window.location.pathname });
};

export const useContactClickTracking = () => {
  useEffect(() => {
    document.addEventListener("click", handleContactClick, true);
    return () => document.removeEventListener("click", handleContactClick, true);
  }, []);
};

// The page's own title, read from the matched routes' head() — the deepest route that
// sets one wins. document.title is not used: on client-side navigation the router updates
// it only after this hook runs, so it would still hold the previous page's title.
const selectPageView = (s: {
  status: string;
  resolvedLocation?: { pathname: string; searchStr: string };
  matches: Array<{ meta?: unknown }>;
}) => {
  let title: string | undefined;
  for (const match of s.matches) {
    for (const tag of (match.meta as Array<{ title?: unknown } | undefined>) ?? []) {
      if (typeof tag?.title === "string") title = tag.title;
    }
  }
  const loc = s.resolvedLocation;
  return {
    idle: s.status === "idle",
    path: loc ? loc.pathname + loc.searchStr : null,
    title,
  };
};

export const usePageViews = () => {
  const { idle, path, title } = useRouterState({ select: selectPageView, structuralSharing: true });
  useEffect(() => {
    // Browser-only: loads the tag on the first page view, then reports every finished navigation.
    initAnalytics();
    if (!initialized || !window.gtag || !idle || !path) return;
    if (path === lastReportedPath) return;
    lastReportedPath = path;
    window.gtag("event", "page_view", {
      page_path: path,
      page_location: window.location.href,
      page_title: title ?? document.title,
    });
  }, [idle, path, title]);
};
