import { useEffect } from "react";
import { useLocation } from "@/lib/router-compat";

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

export const usePageViews = () => {
  const location = useLocation();
  useEffect(() => {
    // Browser-only: loads the tag on the first page view, then reports every navigation.
    initAnalytics();
    if (!initialized || !window.gtag) return;
    const path = location.pathname + location.search;
    if (path === lastReportedPath) return;
    lastReportedPath = path;
    // The router writes the new page's <title> after this effect runs, so wait one tick
    // before reading it; otherwise a navigation is reported with the previous page's title.
    window.setTimeout(() => {
      window.gtag?.("event", "page_view", {
        page_path: path,
        page_location: window.location.href,
        page_title: document.title,
      });
    }, 0);
  }, [location.pathname, location.search]);
};
