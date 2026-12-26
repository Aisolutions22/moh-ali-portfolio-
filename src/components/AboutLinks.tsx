import {
  BookOpen,
  Building2,
  CircleHelp,
  Download,
  Linkedin,
  Mic,
  UserRound,
} from "lucide-react";
import { Link } from "@/lib/router-compat";
import { CV_FILENAME, SITE_NAV, type AboutItem } from "@/lib/site-nav";

const icons = {
  about: UserRound,
  company: Building2,
  cv: Download,
  talks: Mic,
  article: BookOpen,
  faq: CircleHelp,
  linkedin: Linkedin,
};

/**
 * Everything that helps a visitor know him: what opens under "About" in the header, and the same list
 * on the About page.
 */
const AboutLinks = ({
  locale,
  variant,
  onChoose,
}: {
  locale: "en" | "ar";
  variant: "menu" | "page";
  onChoose?: () => void;
}) => {
  const page = variant === "page";
  const items = SITE_NAV[locale].aboutItems.filter(
    // The page does not list itself, and LinkedIn already has its own place in the phone menu.
    (item) => item.kind !== (page ? "about" : "linkedin"),
  );

  const card = (item: AboutItem) => {
    const Icon = icons[item.kind];
    const props = {
      onClick: onChoose,
      className: page
        ? "glass-card flex h-full items-center gap-4 rounded-2xl border border-border/60 p-5 transition-colors duration-300 hover:border-primary/50"
        : "flex h-full items-center gap-2.5 rounded-xl px-1 py-1.5 transition-colors duration-200 hover:bg-accent lg:gap-3.5 lg:px-3.5 lg:py-3",
      children: (
        <>
          <span
            className={`grid shrink-0 place-items-center bg-primary/10 text-primary ${page ? "h-12 w-12 rounded-xl" : "h-9 w-9 rounded-lg lg:h-10 lg:w-10"}`}
          >
            <Icon size={page ? 22 : 19} aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span
              className={`block font-semibold text-foreground ${page ? "text-lg" : "text-sm"}`}
            >
              {item.label}
            </span>
            <span
              className={`mt-0.5 text-muted-foreground ${page ? "block" : "hidden text-sm lg:block"}`}
            >
              {item.text}
            </span>
          </span>
        </>
      ),
    };
    if (item.kind === "company" || item.kind === "linkedin")
      return <a href={item.href} target="_blank" rel="noopener" {...props} />;
    if (item.kind === "cv")
      return <a href={item.href} download={CV_FILENAME} {...props} />;
    return <Link to={item.href} {...props} />;
  };

  return (
    <ul
      className={
        page
          ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          : "grid grid-cols-2 gap-1"
      }
    >
      {items.map((item) => (
        <li key={item.kind}>{card(item)}</li>
      ))}
    </ul>
  );
};

export default AboutLinks;
