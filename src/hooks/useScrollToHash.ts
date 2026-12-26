import { useEffect, useRef } from "react";
import { useHistoryMove, useShownLocation } from "@/lib/router-compat";
import { scrollToSection } from "@/lib/scroll-to-section";

/**
 * Takes the visitor to the section named after "#", once the page that has it is on screen
 * (on a slow connection the old page stays up for a while, and may have a section of that name).
 * A new page opens at its section; on the same page the scroll is smooth. If the section is
 * still being rendered, it tries again for two seconds.
 *
 * The rest is the router's: a new page without "#" opens at the top, and Back and Forward
 * return to where the visitor was. A second click on the address already shown never gets
 * here, so `Link` in router-compat handles it.
 */
export const useScrollToHash = () => {
  const { hash, pathname, key, keepScroll } = useShownLocation();
  const moved = useHistoryMove();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    const newPage = pathname !== previousPathname.current;
    previousPathname.current = pathname;
    if (!hash || keepScroll || moved.current) return undefined;

    let frame = 0;
    let timer: number | undefined;
    const tryScroll = () => {
      if (scrollToSection(hash, newPage ? "instant" : "smooth")) return;
      if (frame++ < 40) timer = window.setTimeout(tryScroll, 50);
    };
    tryScroll();
    return () => window.clearTimeout(timer);
  }, [hash, pathname, key, keepScroll, moved]);
};

export default useScrollToHash;
