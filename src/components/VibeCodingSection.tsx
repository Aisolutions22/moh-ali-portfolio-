import { useEffect, useRef } from "react";
import { ArrowUpRight, LayoutGrid } from "lucide-react";
import { Link } from "@/lib/router-compat";
import { cardPicture } from "@/lib/card-picture";
import { lovableProjects } from "@/lib/lovable-projects";
import { shownOfTotal } from "@/lib/project-count";

const VibeCodingSection = ({
  onProjectsPage = false,
}: {
  onProjectsPage?: boolean;
}) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !window.IntersectionObserver) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations: Animation[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          if (
            reducedMotion.matches ||
            !(entry.target instanceof HTMLElement) ||
            !entry.target.animate
          )
            return;
          const index = Number(entry.target.dataset["showcaseIndex"] ?? 0);
          animations.push(
            entry.target.animate(
              [
                { opacity: 0, transform: "translateY(16px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              {
                duration: 400,
                delay: index * 60,
                easing: "ease-out",
                fill: "backwards",
              },
            ),
          );
        });
      },
      { threshold: 0.1 },
    );
    section
      .querySelectorAll("[data-showcase-index]")
      .forEach((card) => observer.observe(card));
    const stopMotion = () => {
      if (reducedMotion.matches)
        animations.forEach((animation) => animation.cancel());
    };
    reducedMotion.addEventListener("change", stopMotion);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      reducedMotion.removeEventListener("change", stopMotion);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="vibe-coding-projects"
      aria-labelledby="lovable-showcase-heading"
      className={`scroll-mt-24 ${onProjectsPage ? "pb-16" : "px-6 py-16 md:py-20"}`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-2 mb-2 text-muted-foreground">
          <LayoutGrid size={14} />
          <p className="text-sm font-medium uppercase tracking-wider">
            Real Projects
          </p>
        </div>
        <p className="mb-3 text-sm font-bold text-primary md:text-base">
          {shownOfTotal(lovableProjects.length, "Lovable Builds")}
        </p>
        <h2
          id="lovable-showcase-heading"
          className="text-3xl md:text-4xl font-bold mb-4 tracking-[0.02em] text-foreground"
        >
          Built with Lovable
        </h2>
        <p className="text-muted-foreground text-base max-w-3xl mb-8 md:mb-12">
          Real products: websites, business apps and platforms.
        </p>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ${onProjectsPage ? "" : "swipe-row"}`}
        >
          {lovableProjects.map((p, i) => (
            <article
              key={p.title}
              data-showcase-index={i}
              className="group flex flex-col min-w-0 rounded-2xl overflow-hidden glass-card border border-border/60 hover:border-primary/40 hover:shadow-lg motion-safe:hover:-translate-y-1 motion-safe:transition-all motion-safe:duration-300"
            >
              {p.url ? (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${p.title} live site`}
                  data-analytics-event="outbound_click"
                  data-analytics-project={p.title}
                  className="block aspect-[8/5] w-full bg-muted overflow-hidden focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-[-2px]"
                >
                  <img
                    {...cardPicture(p.image, 1200)}
                    alt={`${p.title} screenshot`}
                    width={1200}
                    height={750}
                    loading={onProjectsPage && i === 0 ? "eager" : "lazy"}
                    fetchPriority={onProjectsPage && i === 0 ? "high" : "auto"}
                    className="w-full h-full object-contain motion-safe:group-hover:scale-[1.03] motion-safe:transition-transform motion-safe:duration-300"
                  />
                </a>
              ) : (
                <div className="aspect-[8/5] w-full bg-muted overflow-hidden">
                  <img
                    {...cardPicture(p.image, 1200)}
                    alt={`${p.title} screenshot`}
                    width={1200}
                    height={750}
                    loading="lazy"
                    className="w-full h-full object-contain motion-safe:group-hover:scale-[1.03] motion-safe:transition-transform motion-safe:duration-300"
                  />
                </div>
              )}
              <div className="p-5 flex flex-col flex-1">
                <span className="self-start text-[10px] font-semibold uppercase tracking-widest text-accent-foreground bg-primary/10 px-2.5 py-1 rounded-full">
                  {p.type}
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground leading-snug">
                  {p.title}
                </h3>
                <p className="mt-2 mb-5 text-sm text-muted-foreground leading-relaxed">
                  {p.description}
                </p>
                {p.private && (
                  <span className="mt-auto self-start text-xs font-medium text-muted-foreground border border-border rounded-full px-3 py-1">
                    Private platform
                  </span>
                )}
                {(p.url || p.caseStudy) && (
                  <div className="mt-auto flex flex-wrap gap-3">
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-analytics-event="outbound_click"
                        data-analytics-project={p.title}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
                      >
                        Visit live site{" "}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                    {p.caseStudy && (
                      <Link
                        to={p.caseStudy}
                        className="inline-flex items-center justify-center rounded-full border border-primary text-primary px-4 py-2 text-sm font-medium hover:bg-primary/10 transition-colors"
                      >
                        Case study
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VibeCodingSection;
