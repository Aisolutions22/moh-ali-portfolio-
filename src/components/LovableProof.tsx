import { useEffect, useRef, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, BadgeCheck, Check } from "lucide-react";
import {
  LOVABLE_CREDENTIAL,
  LOVABLE_PROFILE_LABEL,
  LOVABLE_PROFILE_URL,
} from "@/lib/site-content";

// His standing on Lovable in one card: the year's rank, what he builds with it, the two official badges,
// and the way to his public partner profile. The rank is Lovable's own wording to him in its 2026 year in
// review ("Top 6% of builders out of everyone who built on Lovable").
const copy = {
  en: {
    rank: "Top 6%",
    of: "of everyone who built on Lovable in 2026",
    dots: "Six lit dots out of a hundred",
    builds: [
      "Business applications",
      "Internal tools",
      "SaaS products",
      "Websites and online stores",
    ],
  },
  ar: {
    rank: "Top 6%",
    of: "من بين كل من بنوا على Lovable في 2026",
    dots: "ست نقاط مضيئة من كل مئة",
    builds: [
      "تطبيقات للشركات",
      "أنظمة داخلية",
      "منصات SaaS",
      "مواقع ومتاجر إلكترونية",
    ],
  },
} as const;

const badges = [
  { file: "website-builder", label: "Website builder", width: 615 },
  { file: "app-builder", label: "App builder", width: 534 },
];

/** The certification in words, beside the card: search engines and AI tools read text, not badges. */
export const LovableCredential = () => (
  <p className="lp-credential" dir="ltr">
    <BadgeCheck size={18} aria-hidden="true" />
    <span>
      {LOVABLE_CREDENTIAL.title} <i aria-hidden="true">·</i>{" "}
      <span>{LOVABLE_CREDENTIAL.tracks}</span>
    </span>
  </p>
);

const LovableProof = ({ locale }: { locale: "en" | "ar" }) => {
  const t = copy[locale];
  const Arrow = locale === "ar" ? ArrowUpLeft : ArrowUpRight;
  const ref = useRef<HTMLDivElement>(null);
  // Lit from the server. With motion allowed the six dots wait, then light up when the card is on screen.
  const [stage, setStage] = useState<"lit" | "wait" | "play">("lit");

  useEffect(() => {
    const card = ref.current;
    if (!card || !window.IntersectionObserver) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setStage("wait");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setStage("play");
      },
      { threshold: 0.45 },
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="lp" data-stage={stage}>
      <div className="lp-card">
        <div className="lp-rank">
          <p>
            <strong>{t.rank}</strong>
            <span>{t.of}</span>
          </p>
          <div className="lp-dots" role="img" aria-label={t.dots}>
            {Array.from({ length: 100 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
        </div>
        <ul className="lp-builds">
          {t.builds.map((item) => (
            <li key={item}>
              <Check size={16} strokeWidth={3} aria-hidden="true" /> {item}
            </li>
          ))}
        </ul>
        <div className="lp-proof">
          <div className="lp-badges">
            {badges.map((badge) => (
              <img
                key={badge.file}
                src={`/images/badges/lovable-certified-expert-${badge.file}-2026-on-dark.svg`}
                alt={`Lovable Certified Expert, ${badge.label} 2026`}
                width={badge.width}
                height={176}
                loading="lazy"
              />
            ))}
          </div>
          <a
            href={LOVABLE_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-event="outbound_click"
            data-analytics-project="Lovable profile"
          >
            {LOVABLE_PROFILE_LABEL[locale]}{" "}
            <Arrow size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default LovableProof;
