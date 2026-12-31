import { ArrowUpLeft } from "lucide-react";
import { cardPicture } from "@/lib/card-picture";
import { Link } from "@/lib/router-compat";
import type { ArProject } from "@/lib/arabic-projects";

const ArabicProjectCard = ({ project }: { project: ArProject }) => (
  <article className="glass-card flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border/60">
    <div className="aspect-[8/5] w-full overflow-hidden bg-muted">
      <img
        {...cardPicture(project.image, project.tool === "n8n" ? 1600 : 1200)}
        alt={`واجهة ${project.title}`}
        width={1200}
        height={750}
        loading="lazy"
        className={`h-full w-full ${project.tool === "n8n" ? "object-cover object-[0_0]" : "object-contain"}`}
      />
    </div>
    <div className="flex flex-1 flex-col p-5">
      <p className="flex items-center justify-between gap-3 text-xs font-semibold">
        <span className="rounded-full bg-primary/10 px-3 py-1 text-accent-foreground">
          {project.type}
        </span>
        <bdi className="text-muted-foreground">{project.tool}</bdi>
      </p>
      <h3 className="mt-3 text-base font-bold leading-relaxed text-foreground">
        <bdi>{project.title}</bdi>
      </h3>
      <p className="mb-5 mt-2 text-sm leading-relaxed text-muted-foreground">
        {project.text}
      </p>
      {(project.url || project.to || project.private) && (
        <div className="mt-auto flex flex-wrap items-center gap-3">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-event="outbound_click"
              data-analytics-project={project.title}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              زيارة الموقع <ArrowUpLeft size={14} aria-hidden="true" />
            </a>
          )}
          {project.to && (
            <Link
              to={project.to}
              className="inline-flex items-center rounded-full border border-primary px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
            >
              التفاصيل بالإنجليزية
            </Link>
          )}
          {project.private && (
            <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
              منصة خاصة
            </span>
          )}
        </div>
      )}
    </div>
  </article>
);

export default ArabicProjectCard;
