// The trip through the black hole: on the home page its black disc grows until it covers the screen, and
// the events page opens out of the dark. The veil lives outside React, so it stays while pages change.
let veil: HTMLElement | null = null;

const remove = () => {
  veil?.remove();
  veil = null;
};

/** Covers the screen from the point (x, y), starting as wide as the black disc. */
export const enterPortal = async (x: number, y: number, radius: number) => {
  remove();
  const cover = document.createElement("div");
  cover.style.cssText =
    "position:fixed;inset:0;z-index:70;background:#000;pointer-events:none";
  document.body.append(cover);
  veil = cover;
  const far = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y),
  );
  // If the next page never comes, the visitor is not left in the dark.
  setTimeout(() => veil === cover && leavePortal(), 6000);
  await cover.animate(
    [
      { clipPath: `circle(${radius}px at ${x}px ${y}px)` },
      { clipPath: `circle(${far}px at ${x}px ${y}px)` },
    ],
    { duration: 850, easing: "cubic-bezier(0.75, 0, 0.9, 0.4)", fill: "both" },
  ).finished;
};

export const leavePortal = () => {
  veil
    ?.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 900,
      easing: "ease-out",
      fill: "both",
    })
    .finished.then(remove, remove);
};
