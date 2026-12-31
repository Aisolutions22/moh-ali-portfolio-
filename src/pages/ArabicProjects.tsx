import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import ArabicProjectCard from "@/components/ArabicProjectCard";
import GeometricBackground from "@/components/GeometricBackground";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import { ContactBlock } from "@/components/PageBlocks";
import { arShownOfTotal } from "@/lib/project-count";
import { useLocation, useNavigate } from "@/lib/router-compat";
import {
  arProjectGroups,
  arProjects,
  arProjectsPage,
  PROJECTS_PATHS,
  type ProjectGroup,
} from "@/lib/arabic-projects";

const groups = Object.entries(arProjectGroups) as [ProjectGroup, string][];

// One choice at a time: everything, one tool (what the "Projects" menu opens), or one need.
type Filter = "all" | "Lovable" | "n8n" | ProjectGroup;

const matches = (filter: Filter) =>
  arProjects.filter(
    (p) => filter === "all" || p.tool === filter || p.group === filter,
  );

// Each choice has its own address (#lovable, #n8n, #health…), so it can be opened from the menu,
// from another page, or from a link sent to a client.
const filters: Filter[] = ["Lovable", "n8n", ...groups.map(([id]) => id)];
const fromHash = (hash: string): Filter =>
  filters.find((f) => f.toLowerCase() === hash) ?? "all";

const where = (filter: Filter) =>
  filter === "all"
    ? ""
    : filter in arProjectGroups
      ? `في «${arProjectGroups[filter as ProjectGroup]}»`
      : `بـ ${filter}`;

const ArabicProjects = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<Filter>("all");
  const shown = matches(filter);

  // Read after the page is up: the server never sees the part after "#". The path is checked because on
  // the way out the address changes first, and the list must not change with it.
  useEffect(() => {
    if (location.pathname.startsWith(PROJECTS_PATHS.ar))
      setFilter(fromHash(location.hash));
  }, [location.pathname, location.hash]);

  const choose = (next: Filter) => {
    const apply = () => {
      flushSync(() => setFilter(next));
      navigate(next === "all" ? PROJECTS_PATHS.ar : `#${next.toLowerCase()}`, {
        replace: true,
        resetScroll: false,
      });
    };
    // Where the browser can, the cards glide to their new places instead of jumping.
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !document.startViewTransition) apply();
    else document.startViewTransition(apply);
  };

  const chip = (label: string, value: Filter) => (
    <button
      key={value}
      type="button"
      aria-pressed={filter === value}
      onClick={() => choose(value)}
      className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${
        filter === value
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-background text-foreground hover:border-primary"
      }`}
    >
      {label}
      <span className={filter === value ? "" : "text-muted-foreground"}>
        {matches(value).length}
      </span>
    </button>
  );

  return (
    <div className="min-h-screen">
      <GeometricBackground />
      <Navbar locale="ar" switchHref={PROJECTS_PATHS.en} />
      <main id="main" className="px-6 pt-28 md:pt-32">
        {/* Where #lovable and #n8n land: the top of the page, with the list already narrowed. */}
        <span id="lovable" className="absolute top-0" />
        <span id="n8n" className="absolute top-0" />
        <div className="mx-auto max-w-6xl">
          <h1 className="text-4xl font-extrabold text-foreground md:text-6xl">
            {arProjectsPage.h1}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {arProjectsPage.intro}
          </p>
          <p
            aria-live="polite"
            className="mt-6 font-bold text-primary md:text-lg"
          >
            {arShownOfTotal(shown.length, where(filter))}
          </p>
          <div
            role="group"
            aria-label="اختر نوع المشاريع"
            className="mt-5 flex flex-wrap gap-3"
          >
            {chip("الكل", "all")}
            {chip("Lovable", "Lovable")}
            {chip("n8n", "n8n")}
            <span
              aria-hidden="true"
              className="mx-1 hidden w-px self-stretch bg-border md:block"
            />
            {groups.map(([value, label]) => chip(label, value))}
          </div>
          <h2 className="sr-only">
            {filter === "all"
              ? "كل المشاريع"
              : filter in arProjectGroups
                ? arProjectGroups[filter as ProjectGroup]
                : `مشاريع ${filter}`}
          </h2>
          <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((project) => (
              <li
                key={project.id}
                style={{ viewTransitionName: `project-${project.id}` }}
              >
                <ArabicProjectCard project={project} />
              </li>
            ))}
          </ul>
        </div>
        <ContactBlock
          locale="ar"
          title="تريد نظاماً مثل واحد منها؟"
          text="قل لي أي مشروع أقرب لاحتياجك، وأخبرك بما يناسب شركتك منه."
          button="تواصل على واتساب"
        />
      </main>
      <SiteFooter locale="ar" switchHref={PROJECTS_PATHS.en} />
    </div>
  );
};

export default ArabicProjects;
