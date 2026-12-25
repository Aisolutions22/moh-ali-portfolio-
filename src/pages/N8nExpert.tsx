import { ArrowLeft, ArrowRight } from "lucide-react";
import GeometricBackground from "@/components/GeometricBackground";
import Navbar from "@/components/Navbar";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import WorkflowWindow from "@/components/WorkflowWindow";
import {
  CheckList,
  ContactBlock,
  Dotted,
  FaqAccordion,
  Section,
  Steps,
  WHATSAPP_URL,
} from "@/components/PageBlocks";
import { Link } from "@/lib/router-compat";
import { MEETUP_POSTER } from "@/lib/arabic-content";
import { n8nExpert, N8N_EXPERT_PATHS } from "@/lib/n8n-expert";
import { projects } from "@/lib/projects";
import { COMPANY_NAME } from "@/lib/site-content";

const linkClass =
  "inline-flex items-center gap-1.5 font-medium text-primary underline underline-offset-4 hover:no-underline";

const N8nExpert = ({ locale }: { locale: "en" | "ar" }) => {
  const c = n8nExpert[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const other = locale === "ar" ? "en" : "ar";

  return (
    <div className="min-h-screen">
      <GeometricBackground />
      <Navbar locale={locale} switchHref={N8N_EXPERT_PATHS[other]} />
      <main>
        <section
          id="hero"
          className="hero-stack px-6 pb-8 pt-24 text-center md:pt-28"
        >
          <div className="hero-head">
            <h1
              className="text-balance font-extrabold leading-[1.3] text-foreground"
              style={{ fontSize: "clamp(1.9rem, 5vw, 3.75rem)" }}
            >
              {c.h1}
            </h1>
            <Dotted
              items={c.tagline}
              className="mt-4 font-medium text-primary"
            />
          </div>
          <p className="hero-text max-w-3xl leading-loose text-muted-foreground">
            {c.intro}
          </p>
          <div className="hero-cta">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-3 py-3.5 font-medium text-primary-foreground shadow-[0_0_20px_hsl(var(--ring)/0.35)] transition-colors duration-300 hover:bg-[hsl(var(--hover-deep))] sm:px-8"
            >
              <WhatsAppIcon size={18} /> {c.ctaPrimary}
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-primary px-3 py-3.5 font-medium text-primary transition-colors duration-300 hover:bg-primary hover:text-primary-foreground sm:px-8"
            >
              {c.ctaSecondary} <Arrow size={18} aria-hidden="true" />
            </a>
          </div>
          <WorkflowWindow locale={locale} />
        </section>

        <Section id="when" title={c.whenTitle}>
          <CheckList items={c.when} />
        </Section>

        <Section id="services" title={c.buildTitle}>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {c.build.map((item) => (
              <article
                key={item.title}
                className="glass-card rounded-2xl border border-border/60 p-6"
              >
                <h3 className="text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" title={c.projectsTitle}>
          <div className="space-y-6">
            {c.projects.map((project) => {
              const image = projects.find((p) => p.slug === project.slug)
                ?.images[0];
              return (
                <article
                  key={project.slug}
                  className="glass-card grid overflow-hidden rounded-2xl border border-border/60 md:grid-cols-[2fr_3fr]"
                >
                  {image && (
                    <Link
                      to={`/projects/${project.slug}`}
                      aria-label={project.title}
                      className="block bg-muted"
                    >
                      <img
                        src={image}
                        alt={project.title}
                        width={1600}
                        height={900}
                        loading="lazy"
                        className="aspect-video h-full w-full object-cover object-top"
                      />
                    </Link>
                  )}
                  <div className="flex flex-col p-6 md:p-8">
                    <p className="text-sm font-semibold text-primary">
                      {project.sector}
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold text-foreground md:text-xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">
                      {project.text}
                    </p>
                    <p className="mt-3 text-sm text-muted-foreground">
                      <strong className="font-semibold text-foreground">
                        {c.toolsLabel}:
                      </strong>{" "}
                      {project.tools}
                    </p>
                    <p className="mt-4">
                      <Link
                        to={`/projects/${project.slug}`}
                        className={linkClass}
                      >
                        {c.projectsLink} <Arrow size={15} aria-hidden="true" />
                      </Link>
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Section>

        <Section id="hosting" title={c.hostingTitle} narrow>
          <p className="leading-loose text-muted-foreground">{c.hosting}</p>
        </Section>

        <Section id="start" title={c.startTitle} narrow>
          <Steps
            items={c.start.map((s) => ({ title: s.title ?? "", text: s.text }))}
          />
        </Section>

        <Section id="why" title={c.whyTitle}>
          <div className="grid items-center gap-6 lg:grid-cols-2">
            <img
              src={MEETUP_POSTER}
              alt={c.whyImageAlt}
              width={1920}
              height={1080}
              loading="lazy"
              className="aspect-video w-full rounded-2xl object-cover"
            />
            <CheckList items={c.why} columns={false} />
          </div>
        </Section>

        <Section id="faq" title={c.faqTitle} narrow>
          <FaqAccordion items={c.faqs} />
        </Section>

        <ContactBlock
          locale={locale}
          title={c.contactTitle}
          text={c.contactText}
          button={c.contactButton}
        >
          <p className="mt-10 text-sm">
            <a
              href={c.companyHref}
              target="_blank"
              rel="noopener"
              className={linkClass}
            >
              {c.companyLabel}
            </a>
          </p>
        </ContactBlock>
      </main>
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        <p>
          <bdi>© 2026 {COMPANY_NAME}</bdi>.{" "}
          {locale === "ar"
            ? "محمد علي، جميع الحقوق محفوظة."
            : "Mohamed Ali. All rights reserved."}
        </p>
      </footer>
    </div>
  );
};

export default N8nExpert;
