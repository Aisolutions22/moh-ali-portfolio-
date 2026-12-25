import { useState } from "react";
import { flushSync } from "react-dom";
import ArabicProjectCard from "@/components/ArabicProjectCard";
import GeometricBackground from "@/components/GeometricBackground";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import { ContactBlock } from "@/components/PageBlocks";
import {
  arProjectGroups,
  arProjects,
  arProjectsPage,
  PROJECTS_PATHS,
  type ProjectGroup,
} from "@/lib/arabic-projects";

const groups = Object.entries(arProjectGroups) as [ProjectGroup, string][];

const ArabicProjects = () => {
  const [group, setGroup] = useState<ProjectGroup | null>(null);
  const shown = group
    ? arProjects.filter((p) => p.group === group)
    : arProjects;

  // Where the browser can, the cards glide to their new places instead of jumping.
  const choose = (next: ProjectGroup | null) => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !document.startViewTransition) return setGroup(next);
    document.startViewTransition(() => flushSync(() => setGroup(next)));
  };

  const chip = (label: string, count: number, value: ProjectGroup | null) => (
    <button
      key={label}
      type="button"
      aria-pressed={group === value}
      onClick={() => choose(value)}
      className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${
        group === value
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-background text-foreground hover:border-primary"
      }`}
    >
      {label}
      <span className={group === value ? "" : "text-muted-foreground"}>
        {count}
      </span>
    </button>
  );

  return (
    <div className="min-h-screen">
      <GeometricBackground />
      <Navbar locale="ar" switchHref={PROJECTS_PATHS.en} />
      <main className="px-6 pt-28 md:pt-32">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-4xl font-extrabold text-foreground md:text-6xl">
            {arProjectsPage.h1}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {arProjectsPage.intro}
          </p>
          <div
            role="group"
            aria-label="اختر نوع المشاريع"
            className="mt-8 flex flex-wrap gap-3"
          >
            {chip("الكل", arProjects.length, null)}
            {groups.map(([value, label]) =>
              chip(
                label,
                arProjects.filter((p) => p.group === value).length,
                value,
              ),
            )}
          </div>
          <h2 className="sr-only">
            {group ? arProjectGroups[group] : "كل المشاريع"}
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
