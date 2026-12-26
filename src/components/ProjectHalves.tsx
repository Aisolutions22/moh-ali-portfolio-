import { useState } from "react";
import { ArrowLeft, ArrowRight, BarChart3, Database } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { Link } from "@/lib/router-compat";
import type { NavItem } from "@/lib/site-nav";

// What opens under "Projects": one half for what he builds with Lovable, one for what he automates with
// n8n. Each half plays its own short scene when the menu opens and again when the pointer reaches it.
// Marks: Lovable's heart may not be used on its own, so its half carries the official expert badge,
// untouched and standing still (only the drawing behind it moves). The n8n symbol is the one from
// n8n's brand guidelines (October 2026), in its own pink.

const N8N_SYMBOL =
  "M4.8 16.8c.45 0 .6-.15.6-.6V15c0-1.8.6-2.4 2.4-2.4H9c1.8 0 2.4.6 2.4 2.4v1.2c0 .45.15.6.6.6s.6-.15.6-.6V15c0-1.8.6-2.4 2.4-2.4h1.2c1.8 0 2.4.6 2.4 2.4v1.2c0 .45.15.6.6.6s.6-.15.6-.6V15c0-1.8.6-2.4 2.4-2.4h1.2c.45 0 .6-.15.6-.6s-.15-.6-.6-.6h-1.2c-1.8 0-2.4-.6-2.4-2.4V7.8c0-.45-.15-.6-.6-.6s-.6.15-.6.6V9c0 1.8-.6 2.4-2.4 2.4H15c-1.8 0-2.4-.6-2.4-2.4V7.8c0-.45-.15-.6-.6-.6s-.6.15-.6.6V9c0 1.8-.6 2.4-2.4 2.4H7.8c-1.8 0-2.4-.6-2.4-2.4V7.8c0-.45-.15-.6-.6-.6s-.6.15-.6.6V9c0 1.8-.6 2.4-2.4 2.4H.6c-.45 0-.6.15-.6.6s.15.6.6.6h1.2c1.8 0 2.4.6 2.4 2.4v1.2c0 .45.15.6.6.6";

/** A page that puts itself together, block by block, until the button is pressed. */
const LovableScene = ({ play }: { play: number }) => (
  <span className="ph-scene ph-lovable" dir="ltr">
    <svg key={play} viewBox="0 0 276 156" aria-hidden="true">
      <rect x="26" y="18" width="186" height="160" rx="12" fill="#fff" />
      <path
        d="M38 18h162a12 12 0 0 1 12 12v10H26V30a12 12 0 0 1 12-12Z"
        fill="#eaf1f8"
      />
      <circle cx="40" cy="29" r="3.2" fill="#ff9d5c" />
      <circle cx="51" cy="29" r="3.2" fill="#ffd08a" />
      <circle cx="62" cy="29" r="3.2" fill="#9cc8ee" />
      <rect
        className="ph-b"
        x="40"
        y="53"
        width="86"
        height="11"
        rx="5.5"
        fill="#0d2f5e"
      />
      <rect
        className="ph-b"
        x="40"
        y="71"
        width="62"
        height="7"
        rx="3.5"
        fill="#bccbdd"
      />
      <rect
        className="ph-b"
        x="40"
        y="88"
        width="48"
        height="16"
        rx="8"
        fill="#bf4d06"
      />
      <rect
        className="ph-b"
        x="140"
        y="53"
        width="58"
        height="51"
        rx="8"
        fill="#ffd7bd"
      />
      <rect
        className="ph-b"
        x="40"
        y="116"
        width="46"
        height="60"
        rx="7"
        fill="#dcebfa"
      />
      <rect
        className="ph-b"
        x="96"
        y="116"
        width="46"
        height="60"
        rx="7"
        fill="#ffe6d5"
      />
      <rect
        className="ph-b"
        x="152"
        y="116"
        width="46"
        height="60"
        rx="7"
        fill="#dcebfa"
      />
      <path
        className="ph-cursor"
        d="M78 96v17.5l4.6-4.2 3 6.6 3.4-1.5-3-6.5h6.2Z"
        fill="#0b2a54"
        stroke="#fff"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
    <img
      src="/images/badges/lovable-expert-2026-light-surface.svg"
      alt=""
      width={354}
      height={128}
    />
  </span>
);

/** A message comes in, runs through n8n, and reaches two systems. */
const N8nScene = ({ play }: { play: number }) => (
  <span key={play} className="ph-scene ph-n8n" dir="ltr">
    <svg viewBox="0 0 276 156" aria-hidden="true">
      {[
        "M62 78H112",
        "M164 78C188 78 184 44 208 44",
        "M164 78C188 78 184 112 208 112",
      ].map((d) => (
        <g key={d}>
          <path className="ph-wire" d={d} />
          <path className="ph-signal" d={d} pathLength={100} />
        </g>
      ))}
      <rect
        className="ph-center"
        x="110"
        y="51"
        width="54"
        height="54"
        rx="15"
      />
      <path
        d={N8N_SYMBOL}
        fill="#ff91ac"
        transform="translate(119 60) scale(1.5)"
      />
    </svg>
    <span className="ph-node">
      <WhatsAppIcon size={20} />
    </span>
    <span className="ph-node">
      <Database size={19} />
    </span>
    <span className="ph-node">
      <BarChart3 size={19} />
    </span>
  </span>
);

const ProjectHalves = ({
  items,
  locale,
  onChoose,
}: {
  items: { lovable: NavItem; n8n: NavItem };
  locale: "en" | "ar";
  onChoose: () => void;
}) => {
  // A new key starts the scene again.
  const [plays, setPlays] = useState({ lovable: 0, n8n: 0 });
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <ul className="ph">
      {(["lovable", "n8n"] as const).map((kind) => (
        <li key={kind}>
          <Link
            to={items[kind].href}
            onClick={onChoose}
            onPointerEnter={(e: React.PointerEvent) =>
              e.pointerType === "mouse" &&
              setPlays((p) => ({ ...p, [kind]: p[kind] + 1 }))
            }
          >
            {kind === "lovable" ? (
              <LovableScene play={plays.lovable} />
            ) : (
              <N8nScene play={plays.n8n} />
            )}
            <span className="ph-label">
              <strong>
                {items[kind].label} <Arrow size={16} aria-hidden="true" />
              </strong>
              <span>{items[kind].text}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default ProjectHalves;
