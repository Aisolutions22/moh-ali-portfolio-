/**
 * Site background: soft blue light at the top, and thin circuit lines on both sides
 * taken from the lines and nodes inside the brain in the logo. Decorative only.
 * Lines show from 1280px up and stay inside the free margin beside the 72rem content column.
 */
type Trace = {
  d: string;
  x: number;
  y: number;
  accent?: boolean;
  pulse?: number;
};

const left: Trace[] = [
  { d: "M0 118H44L90 164H138", x: 138, y: 164, pulse: 9 },
  { d: "M0 138H36L82 184H104", x: 104, y: 184, accent: true },
  { d: "M0 158H28L74 204H80", x: 80, y: 204 },
  { d: "M0 436H58L96 398H132", x: 132, y: 398 },
  { d: "M0 456H66L104 418H110", x: 110, y: 418 },
  { d: "M0 676H38L84 722H134", x: 134, y: 722, accent: true, pulse: 12 },
  { d: "M0 696H30L76 742H100", x: 100, y: 742 },
];

const right: Trace[] = [
  { d: "M0 292H52L92 252H136", x: 136, y: 252 },
  { d: "M0 312H60L100 272H108", x: 108, y: 272, accent: true },
  { d: "M0 520H40L86 566H138", x: 138, y: 566, pulse: 10 },
  { d: "M0 540H32L78 586H102", x: 102, y: 586 },
  { d: "M0 560H24L70 606H76", x: 76, y: 606 },
];

// The drawing is 17.8vh wide (160 x 900). On narrower screens it slides outwards instead of going behind the text.
const sideOffset = "min(0px, calc((100vw - 72rem) / 2 - 17.8vh - 1rem))";

const Traces = ({
  id,
  items,
  side,
}: {
  id: string;
  items: Trace[];
  side: "left" | "right";
}) => (
  <svg
    viewBox="0 0 160 900"
    className={`absolute top-0 hidden h-full w-auto xl:block ${side === "right" ? "-scale-x-100" : ""}`}
    style={{ [side]: sideOffset }}
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient
        id={id}
        x1="0"
        y1="0"
        x2="0"
        y2="900"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0" stopColor="#1fb4ec" />
        <stop offset="1" stopColor="#1f5fae" />
      </linearGradient>
    </defs>
    <g
      fill="none"
      stroke={`url(#${id})`}
      strokeWidth="1.4"
      strokeOpacity="0.36"
      strokeLinejoin="round"
    >
      {items.map((t) => (
        <path key={t.d} d={t.d} />
      ))}
    </g>
    {items.map((t) => (
      <rect
        key={t.d}
        x={t.x}
        y={t.y - 4}
        width="8"
        height="8"
        rx="2"
        fill={t.accent ? "#f97316" : `url(#${id})`}
        fillOpacity={t.accent ? 0.75 : 0.5}
      />
    ))}
    {items.map((t) =>
      t.pulse ? (
        <circle
          key={t.d}
          r="2.4"
          fill={t.accent ? "#f97316" : "#1fb4ec"}
          className="motion-reduce:hidden"
        >
          <animateMotion
            dur={`${t.pulse}s`}
            repeatCount="indefinite"
            path={t.d}
          />
        </circle>
      ) : null,
    )}
  </svg>
);

const GeometricBackground = () => (
  <div
    className="fixed inset-0 overflow-hidden pointer-events-none"
    style={{ zIndex: -1 }}
  >
    <div
      className="absolute inset-0"
      style={{
        backgroundImage:
          "radial-gradient(70rem 34rem at 50% -12rem, rgb(31 180 236 / 0.2), transparent 72%), linear-gradient(to bottom, #f6fbfe, #ffffff 55%)",
      }}
    />
    <Traces id="traces-left" items={left} side="left" />
    <Traces id="traces-right" items={right} side="right" />
  </div>
);

export default GeometricBackground;
