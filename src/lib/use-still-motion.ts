import { useEffect, useState } from "react";

// True when the visitor asks for reduced motion. The moving strips then become lists the visitor
// scrolls, so the keyboard must be able to reach them. False on the server and on the first render.
export const useStillMotion = () => {
  const [still, setStill] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return still;
};
