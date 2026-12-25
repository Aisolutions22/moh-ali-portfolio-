// The official badge Lovable issues to certified experts, as downloaded from the partner portal.
// Rules (partner portal, checked 25 Dec 2026): show it only while the certification is active (this one
// runs to 24 Dec 2027), never recolour, crop or redraw it, and never use the Lovable logo on its own.
// This is the version for light backgrounds. It links to the public partner profile, which proves it.
import { LOVABLE_PROFILE_URL } from "@/lib/site-content";

const LovableBadge = ({ className = "" }: { className?: string }) => (
  <a
    href={LOVABLE_PROFILE_URL}
    target="_blank"
    rel="noopener noreferrer"
    data-analytics-event="outbound_click"
    data-analytics-project="Lovable badge"
    className={`shrink-0 ${className}`}
  >
    <img
      src="/images/badges/lovable-certified-expert-website-builder-2026.svg"
      alt="Lovable Certified Expert, Website builder 2026"
      width={615}
      height={176}
      className="h-full w-auto"
    />
  </a>
);

export default LovableBadge;
