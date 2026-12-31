import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import GeometricBackground from "@/components/GeometricBackground";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import {
  CheckList,
  ContactBlock,
  Dotted,
  FaqAccordion,
  LineList,
  NumbersPanel,
  PersonLine,
  Section,
  Steps,
} from "@/components/PageBlocks";
import { MEETUP_PICTURE } from "@/lib/card-picture";
import { WHATSAPP_URL } from "@/lib/site-nav";
import { Link } from "@/lib/router-compat";
import type { ExpertContent, ExpertPaths, Locale } from "@/lib/expert-page";
import { projects } from "@/lib/projects";

const LABELS = {
  ar: {
    tools: "الأدوات",
    details: "مسار العمل والتفاصيل (بالإنجليزية)",
    visit: "زيارة الموقع",
    private: "منصة خاصة",
  },
  en: {
    tools: "Tools",
    details: "See the workflow",
    visit: "Visit the live site",
    private: "Private platform",
  },
};

const linkClass =
  "inline-flex items-center gap-1.5 font-medium text-primary underline underline-offset-4 hover:no-underline";

// One layout for every expertise page. `picture` is what makes each of them different at first sight.
const ExpertPage = ({
  content: c,
  paths,
  locale,
  picture,
  wide = false,
}: {
  content: ExpertContent;
  paths: ExpertPaths;
  locale: Locale;
  picture: ReactNode;
  /** A wide picture goes under the text; the others stand beside it. */
  wide?: boolean;
}) => {
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const Out = locale === "ar" ? ArrowUpLeft : ArrowUpRight;
  const t = LABELS[locale];
  const other = paths[locale === "ar" ? "en" : "ar"];
  const text = (
    <p className="hero-text max-w-3xl text-pretty leading-loose text-muted-foreground">
      {c.intro}
    </p>
  );

  return (
    <div className="min-h-screen">
      <GeometricBackground />
      <Navbar locale={locale} switchHref={other} />
      <main id="main">
        <section id="hero" className="px-6 pb-8 pt-24 md:pt-28">
          <div
            className={
              wide
                ? "hero-stack text-center"
                : "hero-split mx-auto w-full max-w-6xl"
            }
          >
            <div className="hero-head">
              {c.person && <PersonLine {...c.person} />}
              <h1
                className={`text-balance font-extrabold leading-[1.3] text-foreground ${c.person ? "mt-5" : ""}`}
                style={{
                  fontSize: wide
                    ? "clamp(1.9rem, 5vw, 3.75rem)"
                    : "clamp(1.9rem, 4.4vw, 3.4rem)",
                }}
              >
                {c.h1}
              </h1>
              <Dotted
                items={c.tagline}
                className={`mt-4 font-medium text-primary ${wide ? "" : "lg:justify-start"}`}
              />
            </div>
            {wide && text}
            <div
              className={`hero-cta ${locale === "en" ? "hero-cta-long" : ""}`}
            >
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
            {wide ? picture : <div className="hero-scene">{picture}</div>}
            {!wide && text}
          </div>
        </section>

        <Section id="when" title={c.whenTitle}>
          <CheckList items={c.when} />
        </Section>

        {c.record && c.recordTitle && (
          <Section id="experience" title={c.recordTitle}>
            <div className="grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-center">
              <LineList items={c.record} />
              {c.numbers && <NumbersPanel items={c.numbers} />}
            </div>
          </Section>
        )}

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
              const page = project.slug && `/projects/${project.slug}`;
              const image =
                project.image ??
                projects.find((p) => p.slug === project.slug)?.images[0];
              return (
                <article
                  key={project.title}
                  className="glass-card grid overflow-hidden rounded-2xl border border-border/60 md:grid-cols-[2fr_3fr]"
                >
                  {image && (
                    <img
                      src={image}
                      alt={project.title}
                      width={1600}
                      height={900}
                      loading="lazy"
                      className="aspect-video h-full w-full bg-muted object-cover object-top"
                    />
                  )}
                  <div className="p-6 md:p-8">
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
                        {t.tools}:
                      </strong>{" "}
                      {project.tools}
                    </p>
                    <p className="mt-4">
                      {page ? (
                        <Link to={page} className={linkClass}>
                          {t.details} <Arrow size={15} aria-hidden="true" />
                        </Link>
                      ) : project.href ? (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={linkClass}
                        >
                          {t.visit} <Out size={15} aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground">
                          {t.private}
                        </span>
                      )}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Section>

        <Section id="good-to-know" title={c.noteTitle} narrow>
          {typeof c.note === "string" ? (
            <p className="leading-loose text-muted-foreground">{c.note}</p>
          ) : (
            <CheckList items={c.note} columns={false} />
          )}
        </Section>

        <Section id="start" title={c.startTitle} narrow>
          <Steps items={c.start} />
        </Section>

        {c.why && c.whyTitle && (
          <Section id="why" title={c.whyTitle}>
            <div className="grid items-center gap-6 lg:grid-cols-2">
              {c.whyPictureAlt && (
                <img
                  {...MEETUP_PICTURE}
                  alt={c.whyPictureAlt}
                  loading="lazy"
                  className="aspect-video w-full rounded-2xl object-cover"
                />
              )}
              <CheckList items={c.why} columns={false} />
            </div>
          </Section>
        )}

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
      <SiteFooter locale={locale} switchHref={other} />
    </div>
  );
};

export default ExpertPage;
