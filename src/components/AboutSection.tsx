import { Link } from "@/lib/router-compat";
import { ArrowRight } from "lucide-react";
import { cardPicture } from "@/lib/card-picture";
import { projects } from "@/lib/projects";
import { shownOfTotal } from "@/lib/project-count";
import CompanyLink from "@/components/CompanyLink";

const caseStudies = [
  "ai-marketing-ecommerce-automation",
  "clinical-rag-adhd-study-companion",
  "lead-generation-engine",
].flatMap((slug) => projects.filter((project) => project.slug === slug));

const AboutSection = () => (
  <section id="about" className="px-6 py-16 md:py-20">
    <div className="max-w-6xl mx-auto">
      <Link
        to="/projects"
        className="group inline-flex items-center gap-2 relative overflow-hidden rounded-full px-7 py-3.5 mb-8 text-sm font-medium bg-primary text-primary-foreground shadow-lg glow-box shimmer-badge hover:scale-[1.03] hover:shadow-xl transition-all duration-300 motion-reduce:transform-none motion-reduce:shadow-lg"
      >
        <span className="relative z-10">Explore Our Projects</span>
        <span className="relative z-10 flex items-center justify-center w-6 h-6 rounded-full bg-white/20 shimmer-badge group-hover:translate-x-1 transition-transform duration-300 motion-reduce:transform-none">
          <ArrowRight size={14} />
        </span>
      </Link>

      <div className="glass-card border border-border/60 rounded-2xl p-8 md:p-10">
        <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-primary/10 text-accent-foreground border border-primary/20 rounded-full px-3 py-1 mb-4">
          n8n Automation Workflows
        </span>

        <p className="text-sm md:text-base font-bold text-primary mb-3">
          Top {shownOfTotal(projects.length, "Case Studies")}
        </p>

        <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-2">
          Our Projects
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Projects Overview</h2>

        <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed">
          I'm Mohamed Ali, <CompanyLink /> and a business development &amp; AI automation consultant. I build practical
          AI systems that replace manual operations with measurable business results — across
          industrial, commercial, and service sectors in the Gulf, the Arab world, and Egypt.
          Each case study explains the problem, how the system works and the tools behind it, with workflow screenshots where available.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {caseStudies.map((project) => (
          <Link key={project.slug} to={`/projects/${project.slug}`} className="glass-card border border-border/60 rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-lg transition-all duration-300">
            <div className="aspect-video bg-muted overflow-hidden">
              <img {...cardPicture(project.images[0] ?? "", 1600)} alt={project.title} width={1600} height={900} loading="lazy" className="w-full h-full object-cover object-top" />
            </div>
            <div className="p-6">
              <span className="text-xs font-semibold text-primary">{project.sector}</span>
              <h3 className="text-lg font-bold text-foreground mt-2 mb-3">{project.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{project.shortDescription}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
