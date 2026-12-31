import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  Download,
} from "lucide-react";
import AboutLinks from "@/components/AboutLinks";
import GeometricBackground from "@/components/GeometricBackground";
import JourneyMap from "@/components/JourneyMap";
import LovableBadge from "@/components/LovableBadge";
import Navbar from "@/components/Navbar";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { ContactBlock, PersonLine, Section } from "@/components/PageBlocks";
import { Link } from "@/lib/router-compat";
import {
  about,
  ABOUT_PATHS,
  ABOUT_POSTER,
  askLinks,
} from "@/lib/about-content";
import { EVENTS_PATHS, eventsPage } from "@/lib/events";
import type { Locale } from "@/lib/expert-page";
import { LOVABLE_PROFILE_LABEL, LOVABLE_PROFILE_URL } from "@/lib/site-content";
import { CV_FILENAME, CV_URL, WHATSAPP_URL } from "@/lib/site-nav";

const linkClass =
  "inline-flex items-center gap-1.5 font-medium text-primary underline underline-offset-4 hover:no-underline";

const YearList = ({
  title,
  items,
}: {
  title: string;
  items: { year: string; text: string }[];
}) => (
  <div>
    <h3 className="text-xl font-bold text-foreground">{title}</h3>
    <ul className="mt-4 divide-y divide-border border-y border-border">
      {items.map((item) => (
        <li key={item.text} className="flex gap-5 py-3.5">
          <span className="shrink-0 font-semibold tabular-nums text-primary">
            {item.year}
          </span>
          <span className="leading-relaxed text-foreground">{item.text}</span>
        </li>
      ))}
    </ul>
  </div>
);

const AboutPage = ({ locale }: { locale: Locale }) => {
  const c = about[locale];
  const Arrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const Out = locale === "ar" ? ArrowUpLeft : ArrowUpRight;
  const other = ABOUT_PATHS[locale === "ar" ? "en" : "ar"];

  return (
    <div className="min-h-screen">
      <GeometricBackground />
      <Navbar locale={locale} switchHref={other} />
      <main>
        <section id="hero" className="px-6 pb-8 pt-24 md:pt-28">
          <div className="hero-split mx-auto w-full max-w-6xl">
            <div className="hero-head">
              <PersonLine name={c.name} role={c.role} alt={c.photoAlt} />
              <h1 className="mt-5 text-[min(calc((100vw-48px)/12.6),2.6rem)] font-extrabold leading-[1.4] text-foreground lg:text-[min(3.1vw,2.6rem)]">
                <span className="sr-only">{c.name}: </span>
                {c.headline.map((line) => (
                  <span key={line} className="block whitespace-nowrap">
                    {line}{" "}
                  </span>
                ))}
              </h1>
            </div>
            <div
              className={`hero-cta ${locale === "en" ? "hero-cta-long" : ""}`}
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-3 py-3.5 font-medium text-primary-foreground shadow-[0_0_20px_hsl(var(--ring)/0.35)] transition-colors duration-300 hover:bg-[hsl(var(--hover-deep))] sm:px-7"
              >
                <WhatsAppIcon size={18} /> {c.ctaWhatsapp}
              </a>
              <a
                href={CV_URL}
                download={CV_FILENAME}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-primary px-3 py-3.5 font-medium text-primary transition-colors duration-300 hover:bg-primary hover:text-primary-foreground sm:px-7"
              >
                <Download size={18} aria-hidden="true" /> {c.ctaCv}
              </a>
            </div>
            <div className="hero-scene">
              <JourneyMap map={c.map} />
            </div>
            <div className="hero-text space-y-4">
              {c.intro.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-pretty leading-[1.85] text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
              <nav aria-label={c.jumpLabel}>
                <ul className="flex flex-wrap gap-2.5 pt-1">
                  {c.jump.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="inline-flex rounded-full border border-border bg-background px-4 py-1.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-primary hover:text-primary"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </section>

        <Section id="facts" title={c.factsTitle}>
          <dl className="grid border-t border-border md:grid-cols-2 md:gap-x-14">
            {c.facts.map((fact) => (
              <div
                key={fact.label}
                className="flex gap-4 border-b border-border py-4"
              >
                <dt className="w-24 shrink-0 text-muted-foreground">
                  {fact.label}
                </dt>
                <dd className="font-medium leading-relaxed text-foreground">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
          <div
            id="lovable"
            className="mt-9 flex scroll-mt-24 flex-wrap items-center gap-x-8 gap-y-4"
          >
            <div className="-mx-4 flex flex-wrap gap-x-1">
              <LovableBadge kind="website" className="block h-20 md:h-24" />
              <LovableBadge kind="app" className="block h-20 md:h-24" />
            </div>
            <a
              href={LOVABLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-analytics-event="outbound_click"
              data-analytics-project="Lovable profile"
              className="inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 font-medium text-primary transition-colors duration-300 hover:bg-primary hover:text-primary-foreground"
            >
              {LOVABLE_PROFILE_LABEL[locale]}{" "}
              <Out size={17} aria-hidden="true" />
            </a>
          </div>
        </Section>

        <Section id="more" title={c.moreTitle}>
          <AboutLinks locale={locale} variant="page" />
        </Section>

        <Section id="career" title={c.careerTitle}>
          <ol className="career">
            {c.career.map((stage) => (
              <li key={stage.dates} className={`career-${stage.line}`}>
                <p className="career-dates">{stage.dates}</p>
                <div>
                  <h3 className="text-lg font-bold text-foreground md:text-xl">
                    {stage.role}
                  </h3>
                  <p className="mt-0.5 font-medium text-foreground/80">
                    {stage.place}
                  </p>
                  <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">
                    {stage.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" title={c.skillsTitle}>
          <div className="grid gap-x-10 gap-y-9 md:grid-cols-3">
            {c.skills.map((group) => (
              <div
                key={group.title}
                className={`skill-group skill-${group.line}`}
              >
                <h3 className="text-lg font-bold text-foreground">
                  {group.title}
                </h3>
                <ul className="mt-3 space-y-2 leading-relaxed text-muted-foreground">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="services" title={c.servicesTitle}>
          <div className="grid gap-5 md:grid-cols-2">
            {c.services.map((service) => (
              <Link
                key={service.to}
                to={service.to}
                className="glass-card group flex items-center justify-between gap-6 rounded-2xl border border-border/60 p-6 transition-colors duration-300 hover:border-primary/50 md:p-7"
              >
                <span>
                  <span className="block font-almarai text-xl font-bold text-foreground">
                    {service.title}
                  </span>
                  <span className="mt-2 block leading-relaxed text-muted-foreground">
                    {service.text}
                  </span>
                </span>
                <Arrow
                  size={24}
                  aria-hidden="true"
                  className="shrink-0 text-primary transition-transform duration-300 group-hover:-translate-x-1 ltr:group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            ))}
          </div>
        </Section>

        <Section id="talks" title={c.talksTitle}>
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <img
              src={ABOUT_POSTER}
              alt={c.posterAlt}
              width={1920}
              height={1080}
              loading="lazy"
              className="aspect-video w-full rounded-2xl object-cover"
            />
            <ul className="divide-y divide-border border-y border-border">
              {c.talks.map((talk) => (
                <li key={talk.title} className="py-4">
                  <p className="text-sm font-medium text-primary">
                    {talk.date}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-foreground">
                    {talk.title}
                  </h3>
                  <p className="mt-1 leading-relaxed text-muted-foreground">
                    {talk.text}{" "}
                    {!talk.link ? null : talk.link.to ? (
                      <Link to={talk.link.to} className={linkClass}>
                        {talk.link.label}
                      </Link>
                    ) : (
                      <a
                        href={talk.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        {talk.link.label}
                      </a>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-8">
            <Link to={EVENTS_PATHS[locale]} className={linkClass}>
              {eventsPage[locale].fromAbout}{" "}
              <Arrow size={15} aria-hidden="true" />
            </Link>
          </p>
        </Section>

        <section id="credentials" className="scroll-mt-20 px-6 py-12 md:py-16">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-14">
            <YearList title={c.awardsTitle} items={c.awards} />
            <YearList title={c.learningTitle} items={c.learning} />
          </div>
        </section>

        <section id="ask-ai" className="scroll-mt-20 px-6 py-8">
          <div className="ask-ai mx-auto max-w-6xl">
            <div>
              <h2 className="text-balance text-2xl font-extrabold md:text-4xl">
                {c.askTitle}
              </h2>
              <p className="mt-3 max-w-xl leading-relaxed text-sky-100">
                {c.askText}
              </p>
            </div>
            <ul>
              {askLinks(c.askQuestion).map((tool) => (
                <li key={tool.name}>
                  <a href={tool.href} target="_blank" rel="noopener noreferrer">
                    <bdi>{tool.name}</bdi> <Out size={17} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ContactBlock
          locale={locale}
          title={c.contactTitle}
          text={c.contactText}
          button={c.contactButton}
        />
      </main>
      <SiteFooter locale={locale} switchHref={other} />
    </div>
  );
};

export default AboutPage;
