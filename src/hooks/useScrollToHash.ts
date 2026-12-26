import { useEffect, useRef } from "react";
import { useLocation } from "@/lib/router-compat";
import { scrollToSection } from "@/lib/scroll-to-section";

/**
 * Handles scroll behavior on route changes.
 *
 * 1. If `location.hash` is present: smoothly scroll to the matching element,
 *    retrying briefly while the route is still mounting.
 * 2. If `location.hash` is empty and the pathname has changed: instantly scroll
 *    to the top of the page so route navigation feels like a normal page load.
 *
 * A second click on the same link never gets here (the router ignores the address
 * already shown), so `Link` in router-compat handles it.
 */
export const useScrollToHash = () => {
  const { hash, pathname, key, keepScroll } = useLocation();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    // Disable browser scroll restoration so we control all scroll behavior.
    if (window.history.scrollRestoration) {
      window.history.scrollRestoration = "manual";
    }

    // Case 1: hash link -> smooth scroll to target element.
    if (hash && !keepScroll) {
      let frame = 0;
      let timer: number | undefined;
      let cancelled = false;

      const tryScroll = () => {
        if (cancelled || scrollToSection(hash)) return;
        if (frame++ < 40) {
          timer = window.setTimeout(tryScroll, 50);
        }
      };

      tryScroll();

      return () => {
        cancelled = true;
        if (timer) window.clearTimeout(timer);
      };
    }

    // Case 2: no hash and pathname changed -> instant scroll to top.
    if (pathname !== previousPathname.current) {
      // "instant": the stylesheet has smooth scrolling, which would otherwise glide up the new page.
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    previousPathname.current = pathname;
    return undefined;
  }, [hash, pathname, key, keepScroll]);
};

export default useScrollToHash;
