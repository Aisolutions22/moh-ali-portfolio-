// The official badges Lovable issues to certified experts, exactly as downloaded from the partner portal
// (kit: "08 Lovable Badges and Logo Kit" in the My Website folder).
// Rules (partner portal, checked 25 Dec 2026): show them only while the certification is active (this one
// runs to 24 Dec 2027), never recolour, crop, animate or redraw them, and never use the Lovable logo on its own.
// These are the versions for light backgrounds. They link to the public partner profile, which proves them.
import { LOVABLE_PROFILE_URL } from "@/lib/site-content";

const files = {
  // The general badge covers both certifications and stays readable at header size.
  expert: {
    src: "lovable-expert-2026-on-light",
    alt: "Lovable Expert 2026",
    width: 354,
    height: 128,
  },
  website: {
    src: "lovable-certified-expert-website-builder-2026",
    alt: "Lovable Certified Expert, Website builder 2026",
    width: 615,
    height: 176,
  },
  app: {
    src: "lovable-certified-expert-app-builder-2026",
    alt: "Lovable Certified Expert, App builder 2026",
    width: 534,
    height: 176,
  },
} as const;

const LovableBadge = ({
  kind = "expert",
  className = "",
}: {
  kind?: keyof typeof files;
  className?: string;
}) => {
  const badge = files[kind];
  return (
    <a
      href={LOVABLE_PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-analytics-event="outbound_click"
      data-analytics-project="Lovable badge"
      className={`shrink-0 ${className}`}
    >
      <img
        src={`/images/badges/${badge.src}.svg`}
        alt={badge.alt}
        width={badge.width}
        height={badge.height}
        className="h-full w-auto"
      />
    </a>
  );
};

export default LovableBadge;
