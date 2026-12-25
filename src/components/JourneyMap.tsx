import type { AboutContent } from "@/lib/about-content";

// The picture at the top of the About pages: his career as a metro map, with two lines in the two
// colours of the logo. Sales and systems run side by side, meet once in 2015, and end at the same
// station. The lines are drawn once in five seconds. Every station is plain text in the HTML.
const ROW = 78;
const HEIGHT = ROW * 6;
const SYSTEMS =
  "M30 39V146C30 170 45.5 166 45.5 190V200C45.5 224 30 220 30 244V380C30 404 45.5 400 45.5 424V429";
const SALES =
  "M70 117V146C70 170 54.5 166 54.5 190V200C54.5 224 70 220 70 244V380C70 404 54.5 400 54.5 424V429";
const REACHED = [0.2, 1.08, 1.96, 2.84, 3.72, 4.6];

const JourneyMap = ({ map }: { map: AboutContent["map"] }) => (
  <figure className="jm">
    <svg
      className="jm-nile"
      viewBox="0 0 490 640"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M330 -10C300 70 392 120 372 210S268 330 296 420S420 520 380 650" />
    </svg>
    <figcaption>
      <strong>{map.title}</strong>
      <span className="jm-sales">{map.sales}</span>
      <span className="jm-systems">{map.systems}</span>
    </figcaption>
    <div className="jm-map">
      <svg
        className="jm-lines"
        viewBox={`0 0 100 ${HEIGHT}`}
        width={100}
        height={HEIGHT}
        aria-hidden="true"
      >
        <path className="jm-track" d={SYSTEMS} />
        <path className="jm-track" d={SALES} />
        <path className="jm-line jm-line-systems" pathLength={1} d={SYSTEMS} />
        <path className="jm-line jm-line-sales" pathLength={1} d={SALES} />
      </svg>
      <ol>
        {map.stations.map((station, i) => (
          <li key={station.year} className={`jm-${station.line}-stop`}>
            <time
              dateTime={station.year}
              style={{ animationDelay: `${REACHED[i]}s` }}
            >
              {station.year}
            </time>
            <strong>{station.title}</strong>
            <span>{station.text}</span>
          </li>
        ))}
      </ol>
    </div>
  </figure>
);

export default JourneyMap;
