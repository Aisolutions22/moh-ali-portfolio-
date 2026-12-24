import { Link, useParams } from "@/lib/router-compat";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import CompanyLink from "@/components/CompanyLink";
import GeometricBackground from "@/components/GeometricBackground";
import ProjectContactModal from "@/components/ProjectContactModal";
import { getProjectBySlug, SITE_URL } from "@/lib/projects";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const [contactType, setContactType] = useState<"demo" | "meeting" | null>(null);

  if (!project) {
    return (
      <div className="min-h-screen">
        <GeometricBackground />
        <Navbar />
        <main className="pt-40 pb-24 px-6 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Project not found</h1>
          <Link to="/projects" className="text-primary underline">
            Back to all projects
          </Link>
        </main>
      </div>
    );
  }

  const url = `${SITE_URL}/projects/${project.slug}`;
  const ogImage = `${SITE_URL}${project.images[0]}`;
  const BRAND = "Mohamed Ali | ";
  const pageTitle =
    project.title.length + BRAND.length > 60
      ? `${BRAND}${project.title.slice(0, 60 - BRAND.length - 1).trimEnd()}…`
      : `${BRAND}${project.title}`;

  return (
    <div className="min-h-screen">
      <GeometricBackground />
      <Navbar />

      <main className="pt-28 pb-24 px-6">
        <article className="max-w-3xl mx-auto">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft size={14} /> All projects
          </Link>

          <div>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-primary bg-primary/10 px-2.5 py-1 rounded-full">
              {project.sector}
            </span>
          </div>

          <h1 className="mt-4 text-3xl md:text-4xl font-bold text-foreground leading-tight md:leading-[2.5rem]">
            {project.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="text-xs px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground"
              >
                {t}
              </span>
            ))}
          </div>

          {project.links && (
            <>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-center text-sm font-medium transition-colors duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring sm:w-auto ${
                      link.primary
                        ? "bg-primary text-primary-foreground hover:scale-105 transition-transform motion-reduce:transform-none motion-reduce:transition-none"
                        : "border border-primary bg-background text-primary hover:bg-primary hover:text-primary-foreground"
                    }`}
                  >
                    {link.label}
                    <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </div>
              {project.sector.startsWith("Healthcare") && (
                <p className="mt-3 text-sm text-muted-foreground">
                  Educational information about study and focus. Not medical advice.
                </p>
              )}
            </>
          )}

          <img
            src={project.images[0]}
            alt={`${project.title} main visual`}
            width={1600}
            height={900}
            fetchPriority={project.slug === "clinical-rag-adhd-study-companion" ? "high" : undefined}
            className="mt-10 w-full h-auto rounded-2xl border border-border/60"
          />

          <div className="mt-10 space-y-5">
            {project.fullDescription.map((para) => (
              <p key={para.slice(0, 40)} className="text-muted-foreground leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          {project.highlights && (
            <section className="mt-10 rounded-2xl glass-card border border-primary/30 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-foreground">{project.highlights.title}</h2>
              <ul className="mt-5 space-y-3">
                {project.highlights.items.map((item) => (
                  <li
                    key={item}
                    className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    <Check size={16} className="mt-1 shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.slug === "clinical-rag-adhd-study-companion" && (
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Certificate of Attendance &amp; Performance · AI Hackathons, Aug 16–20, 2026 · 40 hours · score 88.5
            </p>
          )}

          {project.slug === "ai-marketing-ecommerce-automation" && (
            <div className="mt-10">
              <a
                href="https://ai-marketing-solutions.lovable.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:scale-105 transition-transform duration-300 motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                Try the Live Dashboard Demo <span aria-hidden="true">→</span>
              </a>
              <p className="mt-2 text-sm text-muted-foreground">
                Simulated client dashboard — explore the controls yourself
              </p>
            </div>
          )}

          {project.images.slice(1).map((img) => (
            <img
              key={img}
              src={img}
              alt={`${project.title} detail`}
              width={1600}
              height={900}
              loading="lazy"
              className="mt-8 w-full h-auto rounded-2xl border border-border/60"
            />
          ))}

          {project.videoUrl && (
            <div className="mt-10 aspect-video w-full overflow-hidden rounded-2xl border border-border/60">
              <iframe
                src={project.videoUrl}
                title={`${project.title} walkthrough`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          )}

          <div className="mt-12 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => setContactType("demo")}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:scale-105 transition-transform duration-300 motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              Request a Demo
            </button>
            <button
              type="button"
              onClick={() => setContactType("meeting")}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-primary bg-background text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              Book a Meeting
            </button>
          </div>

          <ProjectContactModal
            type={contactType ?? "demo"}
            projectTitle={project.title}
            open={contactType !== null}
            onClose={() => setContactType(null)}
          />

          <div className="mt-14 p-8 rounded-2xl glass-card border border-primary/30 text-center">
            <h2 className="text-xl font-semibold text-foreground">
              Want a system like this in your business?
            </h2>
            <p className="mt-3 text-muted-foreground">
              Every project here was designed, built, and shipped end-to-end. Explore the rest of
              the work or get in touch to talk through your use case.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:scale-105 transition-transform duration-300"
              >
                Explore more projects <ArrowRight size={14} />
              </Link>
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary bg-background text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </article>
      </main>

      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border">
        <p>© 2026 AI Solutions Egypt. Engineered for Growth by Mohamed Ali. All Rights Reserved.</p>
        <p className="mt-2">
          <CompanyLink />
        </p>
      </footer>
    </div>
  );
};

export default ProjectDetail;
