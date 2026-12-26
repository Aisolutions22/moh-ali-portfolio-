/**
 * Scrolls to the section a hash points at, or to the top without one.
 * Returns false when that section is not on the page (yet).
 */
export const scrollToSection = (
  hash: string,
  behavior: ScrollBehavior = "smooth",
) => {
  const id = decodeURIComponent(hash.replace(/^#/, ""));
  const el = id ? document.getElementById(id) : document.documentElement;
  if (!el) return false;
  // The section's own scroll margin keeps its heading clear of the fixed header.
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const top = id ? el.getBoundingClientRect().top + window.scrollY - margin : 0;
  window.scrollTo({ top: top <= 120 ? 0 : top, behavior });
  return true;
};
