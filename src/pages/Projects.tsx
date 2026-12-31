import { Link } from "@/lib/router-compat";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import GeometricBackground from "@/components/GeometricBackground";
import { ContactBlock } from "@/components/PageBlocks";
import { cardPicture } from "@/lib/card-picture";
import { projects } from "@/lib/projects";
import { lovableProjects } from "@/lib/lovable-projects";
import { shownOfTotal } from "@/lib/project-count";
import VibeCodingSection from "@/components/VibeCodingSection";

const Projects = () => (
  <div className="min-h-screen">
    <GeometricBackground />
    <Navbar switchHref="/ar/projects" />

    <main id="main" className="px-6 pt-28 md:pt-32">
      <header className="mx-auto mb-14 max-w-6xl">
        <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl">All Projects</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Apps and websites built with Lovable, and {projects.length} case studies of AI agents and automation, each with
          the system behind it.
        </p>
        <nav aria-label="On this page" className="mt-8 flex flex-wrap gap-3">
          {[
            { label: "Built with Lovable", count: lovableProjects.length, href: "#vibe-coding-projects" },
            { label: "Case studies", count: projects.length, href: "#case-studies" },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-primary hover:text-primary"
            >
              {item.label} <span className="text-muted-foreground">{item.count}</span>
            </a>
          ))}
        </nav>
      </header>
      <VibeCodingSection onProjectsPage />
      <div id="case-studies" className="mx-auto max-w-6xl scroll-mt-24">
        <div className="glass-card border border-border/60 rounded-2xl p-8 md:p-10 mb-12">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-primary/10 text-accent-foreground border border-primary/20 rounded-full px-3 py-1 mb-4">
            n8n Automation Workflows
          </span>

          <p className="text-sm md:text-base font-bold text-primary mb-3">
            Top {shownOfTotal(projects.length, "Case Studies")}
          </p>

          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Case Studies</h2>
          <p className="text-muted-foreground text-lg max-w-2xl leading-relaxed">
            Automation and AI agent systems, built end-to-end. Open any project to read
            the full case study.
            Each case study explains the problem, how the system works and the tools behind it, with workflow screenshots where available.
          </p>
        </div>

        <p className="text-muted-foreground max-w-2xl mb-12">
          New to the stack behind these builds?{" "}
          <Link
            to="/blog/what-is-n8n-ai-automation"
            className="text-primary font-medium hover:underline"
          >
            Read the guide: what is n8n for AI automation
          </Link>
          .
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {projects.map((p) =>
            p.flagship ? (
              <div
                key={p.slug}
                className="rounded-2xl glass-card overflow-hidden hover:border-primary/40 hover:shadow-lg transition-all duration-300 md:col-span-3 md:grid md:grid-cols-2 border-primary/30 shadow-md glow-box"
              >
                <Link to={`/projects/${p.slug}`} tabIndex={-1} aria-hidden="true" className="block">
                  <img
                    {...cardPicture(p.images[0] ?? "", 1600)}
                    sizes="(min-width: 768px) 560px, 90vw"
                    alt=""
                    width={1600}
                    height={900}
                    loading="lazy"
                    className="aspect-video h-full w-full object-cover object-top"
                  />
                </Link>
                <div className="flex flex-col items-start justify-center p-6 md:p-10">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-accent-foreground bg-primary/10 px-2.5 py-1 rounded-full">
                    {p.sector}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold leading-snug text-foreground md:text-2xl">
                    <Link to={`/projects/${p.slug}`}>{p.title}</Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
                    {p.shortDescription}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      to={`/projects/${p.slug}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:opacity-90 transition-opacity"
                    >
                      View Case Study
                      <ArrowRight size={14} />
                    </Link>
                    <a
                      href="https://ai-marketing-solutions.lovable.app/?lang=en"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-primary text-primary px-4 py-2 text-sm font-medium hover:bg-primary/10 transition-colors"
                    >
                      Try Live Demo
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className="group flex flex-col rounded-2xl glass-card overflow-hidden hover:border-primary/40 hover:shadow-lg transition-all duration-300"
              >
                <img
                  {...cardPicture(p.images[0] ?? "", 1600)}
                  alt={`${p.title} preview`}
                  width={1600}
                  height={900}
                  loading="lazy"
                  className="w-full aspect-video object-cover object-top border-b border-border/60"
                />
                <div className="p-6 flex flex-col flex-1">
                  <span className="self-start text-[10px] font-semibold uppercase tracking-widest text-accent-foreground bg-primary/10 px-2.5 py-1 rounded-full">
                    {p.sector}
                  </span>
                  <h3 className="mt-4 font-semibold text-lg text-foreground leading-snug">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {p.shortDescription}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    View case study
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            )
          )}
        </div>

      </div>
      <ContactBlock
        locale="en"
        title="Want a system like one of these?"
        text="Tell me which project is closest to what you need, and I'll tell you what would suit your business."
        button="Message me on WhatsApp"
      />
    </main>

    <SiteFooter switchHref="/ar/projects" />
  </div>
);

export default Projects;
