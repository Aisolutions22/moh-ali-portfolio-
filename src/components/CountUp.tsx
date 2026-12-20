import { useEffect, useState } from "react";

interface CountUpProps {
  target: number;
  suffix?: string;
  active: boolean;
  duration?: number;
  className?: string;
}

/** Scroll-triggered count-up number. Respects prefers-reduced-motion. */
const CountUp = ({ target, suffix = "", active, duration = 1400, className }: CountUpProps) => {
  // The server and the first client render show the final number; the count-up
  // only runs in the browser once the stat scrolls into view.
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!active) {
      setValue(target);
      return;
    }
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);

  return (
    <span className={`font-mono tabular-nums ${className ?? ""}`}>
      {value}
      {suffix}
    </span>
  );
};

export default CountUp;
