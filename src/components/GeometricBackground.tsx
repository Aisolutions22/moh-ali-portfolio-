/**
 * Site background: soft blue light at the top, and a neural network down both sides of every page, in the
 * blue and orange of the brain in the logo. Decorative only.
 * The network fills whatever is free beside the 72rem content column and fades out before it, so it never
 * runs behind the text: wide on a desktop, a thin strip of neurons on a phone.
 */
type Point = [x: number, y: number];

const HEIGHT = 900;
// Layers of neurons, from the edge of the window inwards.
const LAYERS: [x: number, neurons: number][] = [
  [9, 13],
  [58, 10],
  [112, 11],
  [172, 9],
  [238, 8],
  [306, 7],
];

/** The same "random" numbers on the server and in the browser. */
const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const round = (n: number) => Math.round(n * 10) / 10;

const network = (seed: number) => {
  const random = seeded(seed);
  const layers = LAYERS.map(([x, count], depth) =>
    Array.from({ length: count }, (_, i): Point => {
      const step = HEIGHT / count;
      return [
        round(x + (random() - 0.5) * (depth ? 26 : 5)),
        round(step * (i + 0.5) + (random() - 0.5) * step * 0.55),
      ];
    }),
  );
  const nearest = (from: Point, layer: Point[]) =>
    [...layer].sort(
      (a, b) => Math.abs(a[1] - from[1]) - Math.abs(b[1] - from[1]),
    );

  const links = layers.flatMap((layer, depth) => {
    const next = layers[depth + 1];
    if (!next) return [];
    return layer.flatMap((from) =>
      nearest(from, next)
        .slice(0, 2 + Math.round(random()))
        .map((to) => `M${from}L${to}`),
    );
  });

  const dots = (points: Point[]) => points.map((p) => `M${p}h0`).join("");
  const all = layers.flat();
  const accents = all.filter((_, i) => i % 7 === 3);
  const big = all.filter((_, i) => i % 7 !== 3 && i % 3 === 0);
  const small = all.filter((_, i) => i % 7 !== 3 && i % 3 !== 0);

  // A signal enters at the edge and hops from neuron to neuron, layer by layer.
  const signals = [1, 5, 8, 11].map((start) => {
    const first = layers[0]?.[start] ?? [0, 0];
    const path = layers.slice(1).reduce<Point[]>(
      (way, layer) => {
        const near = nearest(way.at(-1) ?? first, layer);
        return [...way, near[random() > 0.5 ? 1 : 0] ?? first];
      },
      [first],
    );
    return `M${path.join("L")}`;
  });

  return {
    links: links.join(""),
    big: dots(big),
    small: dots(small),
    accents: dots(accents),
    signals,
  };
};

const sides = [
  { side: "left", ...network(7) },
  { side: "right", ...network(23) },
] as const;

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
    {sides.map(({ side, links, big, small, accents, signals }) => (
      <svg
        key={side}
        viewBox={`0 0 330 ${HEIGHT}`}
        preserveAspectRatio="xMinYMid slice"
        className={`neural neural-${side}`}
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient
            id={`neural-${side}`}
            x1="0"
            y1="0"
            x2="0"
            y2={HEIGHT}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#1fb4ec" />
            <stop offset="1" stopColor="#1f5fae" />
          </linearGradient>
        </defs>
        <g fill="none" stroke={`url(#neural-${side})`} strokeLinecap="round">
          <path d={links} strokeWidth="1" strokeOpacity="0.3" />
          <path d={small} strokeWidth="5.5" strokeOpacity="0.6" />
          <path d={big} strokeWidth="9" strokeOpacity="0.75" />
          <path
            d={accents}
            stroke="#f97316"
            strokeWidth="8"
            strokeOpacity="0.85"
          />
        </g>
        {signals.map((path, i) => (
          <circle
            key={path}
            r="3"
            fill={i % 2 ? "#f97316" : "#1fb4ec"}
            className="motion-reduce:hidden"
          >
            <animateMotion
              dur={`${7 + i * 1.7}s`}
              begin={`${i * -2.3}s`}
              repeatCount="indefinite"
              path={path}
            />
          </circle>
        ))}
      </svg>
    ))}
  </div>
);

export default GeometricBackground;
