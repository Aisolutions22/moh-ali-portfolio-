import { ArrowRight, Workflow } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { cardPicture } from "@/lib/card-picture";
import { projects } from "@/lib/projects";
import { shownOfTotal } from "@/lib/project-count";

// Clinical RAG is a case study too, but it is a Lovable app and has its card in that section.
const n8nProjects = projects.filter((p) => p.tags.includes("n8n"));

/** The n8n case studies on the English home page, each card opening its own page. */
const N8nProjectsSection = () => (
  <section
    id="n8n-projects"
    aria-labelledby="n8n-projects-heading"
    className="scroll-mt-24 px-6 py-16 md:py-20"
  >
    <div className="mx-auto max-w-6xl">
      <div className="mb-2 flex items-center gap-2 text-muted-foreground">
        <Workflow size={14} aria-hidden="true" />
        <p className="text-sm font-medium uppercase tracking-wider">
          Automation
        </p>
      </div>
      <p className="mb-3 text-sm font-bold text-primary md:text-base">
        {shownOfTotal(n8nProjects.length, "n8n Systems")}
      </p>
      <h2
        id="n8n-projects-heading"
        className="mb-4 text-3xl font-bold tracking-[0.02em] text-foreground md:text-4xl"
      >
        Built with n8n
      </h2>
      <p className="mb-8 max-w-3xl text-base text-muted-foreground md:mb-12">
        AI agents and workflows for sales, operations, healthcare and education.
      </p>
      <div className="swipe-row grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {n8nProjects.map((p) => (
          <Link
            key={p.slug}
            to={`/projects/${p.slug}`}
            className="group glass-card flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border/60 hover:border-primary/40 hover:shadow-lg motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1"
          >
            <span className="block aspect-video w-full overflow-hidden bg-muted">
              <img
                {...cardPicture(p.images[0] ?? "", 1600)}
                alt={`${p.title} preview`}
                width={1600}
                height={900}
                loading="lazy"
                className="h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
              />
            </span>
            <span className="flex flex-1 flex-col p-5">
              <span className="self-start rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-accent-foreground">
                {p.sector}
              </span>
              <h3 className="mt-4 text-base font-semibold leading-snug text-foreground">
                {p.title}
              </h3>
              <span className="mb-5 mt-2 block text-sm leading-relaxed text-muted-foreground">
                {p.shortDescription}
              </span>
              <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                View case study <ArrowRight size={14} aria-hidden="true" />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default N8nProjectsSection;
