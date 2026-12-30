import { ArrowLeft, Compass, LayoutGrid, Target, Workflow } from "lucide-react";
import ArabicProjectCard from "@/components/ArabicProjectCard";
import GeometricBackground from "@/components/GeometricBackground";
import LovableProof, { LovableCredential } from "@/components/LovableProof";
import MeetupPhoto from "@/components/MeetupPhoto";
import Navbar from "@/components/Navbar";
import NightShift from "@/components/NightShift";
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
  WHATSAPP_URL,
} from "@/components/PageBlocks";
import { Link } from "@/lib/router-compat";
import {
  arBackground,
  arBackgroundNumbers,
  arFaqs,
  arLovable,
  arNeeds,
  arSelectedProjects,
  arServices,
  arStats,
  arSteps,
  arTalks,
} from "@/lib/arabic-content";
import { arProjects } from "@/lib/arabic-projects";
import { arShownOfTotal } from "@/lib/project-count";

const serviceIcons = [Workflow, Target, Compass, LayoutGrid];

const linkClass =
  "inline-flex items-center gap-1.5 font-medium text-primary underline underline-offset-4 hover:no-underline";

const Hero = () => (
  <section id="hero" className="px-6 pb-10 pt-24 md:pt-28">
    <div className="mx-auto w-full max-w-6xl">
      <div className="hero-split">
        <div className="hero-head">
          <PersonLine
            name="محمد علي"
            role="مؤسس AI Solutions Egypt"
            alt="محمد علي، مؤسس AI Solutions Egypt"
          />
          <h1 className="mt-5 text-[min(7vw,3rem)] font-extrabold leading-[1.35] text-foreground lg:text-[min(3.45vw,3rem)]">
            <span className="block whitespace-nowrap">
              خبير تطوير أعمال وأتمتة
            </span>{" "}
            <span className="block whitespace-nowrap">
              بالذكاء الاصطناعي في مصر
            </span>
          </h1>
          <p className="mt-3 text-balance font-almarai text-xl font-bold leading-relaxed text-primary lg:whitespace-nowrap lg:text-[min(1.9vw,1.5rem)]">
            أضع الاستراتيجية، وأبني النظام، وأسلّمه بنفسي.
          </p>
        </div>
        <div className="hero-cta">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-3 py-3.5 sm:px-8 font-medium text-primary-foreground shadow-[0_0_20px_hsl(var(--ring)/0.35)] transition-colors duration-300 hover:bg-[hsl(var(--hover-deep))]"
          >
            <WhatsAppIcon size={18} /> تواصل على واتساب
          </a>
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-primary px-3 py-3.5 sm:px-8 font-medium text-primary transition-colors duration-300 hover:bg-primary hover:text-primary-foreground"
          >
            شاهد المشاريع <ArrowLeft size={18} aria-hidden="true" />
          </a>
        </div>
        <div className="hero-scene">
          <NightShift locale="ar" />
        </div>
        <div className="hero-text">
          <p className="text-pretty leading-[1.85] text-muted-foreground">
            أنا{" "}
            <strong className="font-semibold text-foreground">محمد علي</strong>،
            مؤسس AI Solutions Egypt، ومستشار تطوير أعمال وتحول رقمي للشركات في
            مصر والخليج. عملت أكثر من 13 عاماً في مبيعات وتوزيع الأدوية، وقدت
            مبيعات بمستهدف سنوي{" "}
            <strong className="whitespace-nowrap font-semibold text-foreground">
              1.2 مليار جنيه
            </strong>
            ، ورأيت بنفسي كم من الوقت يضيع بين الإكسل والواتساب والمتابعة
            اليدوية. اليوم أبني أنظمة تنجز هذا العمل: أتمتة بـ n8n، ووكلاء ذكاء
            اصطناعي على واتساب، وتطبيقات داخلية ولوحات متابعة.
          </p>
          <Dotted
            items={["n8n", "Lovable", "SAP", "التحول الرقمي", "القاهرة"]}
            className="mt-4 font-medium text-foreground lg:justify-start"
          />
        </div>
      </div>
      <dl className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
        {arStats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col-reverse justify-end gap-3 rounded-2xl border border-border bg-gradient-to-bl from-sky-500/[0.07] via-card to-card p-5 text-start md:p-6"
          >
            <dt className="text-sm font-bold text-foreground">{stat.label}</dt>
            <dd className="font-mono text-3xl font-bold leading-none text-foreground lg:text-5xl">
              <bdi dir="ltr">{stat.value}</bdi>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

const Services = () => (
  <Section id="services" title="ماذا أقدّم للشركات">
    <div className="grid gap-5 md:grid-cols-2">
      {arServices.map((service, i) => {
        const Icon = serviceIcons[i] ?? Workflow;
        return (
          <article
            key={service.title}
            className="glass-card flex flex-col rounded-2xl border border-border/60 p-6"
          >
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary">
              <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h3 className="text-lg font-bold text-foreground md:text-xl">
              {service.title}
            </h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              {service.text}
            </p>
            {service.link && (
              <p className="mt-4">
                <Link to={service.link.to} className={linkClass}>
                  {service.link.label}{" "}
                  <ArrowLeft size={15} aria-hidden="true" />
                </Link>
              </p>
            )}
          </article>
        );
      })}
    </div>
  </Section>
);

const Background = () => (
  <Section id="background" title="خلفية تجارية قبل التقنية">
    <div className="grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-center">
      <LineList items={arBackground} />
      <NumbersPanel items={arBackgroundNumbers} />
    </div>
    <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
      <Link to="/ar/about" className={linkClass}>
        رحلتي من البداية <ArrowLeft size={15} aria-hidden="true" />
      </Link>
      <Link to="/ar/pharma-ai-consultant-egypt" className={linkClass}>
        الذكاء الاصطناعي لمبيعات الأدوية{" "}
        <ArrowLeft size={15} aria-hidden="true" />
      </Link>
    </p>
  </Section>
);

const SelectedProjects = () => (
  <Section id="projects" title="مشاريع مختارة">
    <div className="grid gap-6 md:grid-cols-3">
      {arSelectedProjects.map((project) => (
        <Link
          key={project.slug}
          to={`/projects/${project.slug}`}
          className="glass-card flex flex-col overflow-hidden rounded-2xl border border-border/60 transition-colors duration-300 hover:border-primary/40"
        >
          <span className="block aspect-video overflow-hidden bg-muted">
            <img
              src={project.image}
              alt={project.title}
              width={1600}
              height={900}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="flex flex-1 flex-col p-6">
            <h3 className="text-lg font-bold text-foreground">
              {project.title}
            </h3>
            <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
              {project.text}
            </span>
            <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-primary">
              التفاصيل بالإنجليزية <ArrowLeft size={14} aria-hidden="true" />
            </span>
          </span>
        </Link>
      ))}
    </div>
    <p className="mt-8 text-center">
      <Link to="/ar/projects" className={linkClass}>
        كل المشاريع <ArrowLeft size={15} aria-hidden="true" />
      </Link>
    </p>
  </Section>
);

const lovableProjects = arProjects.filter(
  (project) => project.tool === "Lovable",
);

const LovableProjects = () => (
  <section id="lovable" className="scroll-mt-16 px-6 py-12 md:py-16">
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col gap-8 md:flex-row-reverse md:items-center md:gap-10">
        <div className="w-full md:w-1/2">
          <LovableProof locale="ar" />
        </div>
        <div className="w-full md:w-1/2">
          <LovableCredential />
          <h2 className="text-balance text-2xl font-extrabold text-foreground md:text-4xl">
            {arLovable.title}
          </h2>
          <p className="mt-4 leading-[1.85] text-muted-foreground md:text-lg md:leading-[1.85]">
            {arLovable.text}
          </p>
          <Link
            to="/ar/projects#lovable"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors duration-300 hover:bg-[hsl(var(--hover-deep))]"
          >
            {arLovable.button} <ArrowLeft size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <h3 className="mt-14 text-xl font-extrabold text-foreground md:text-2xl">
        {arLovable.listTitle}
      </h3>
      <p className="mb-6 mt-2 font-bold text-primary">
        {arShownOfTotal(lovableProjects.length, "بـ Lovable")}
      </p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {lovableProjects.map((project) => (
          <ArabicProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  </section>
);

const Talks = () => (
  <Section id="talks" title="فعاليات ومشاركات">
    <div className="grid gap-6 md:grid-cols-2">
      {arTalks.map((talk) => (
        <article
          key={talk.title}
          className={`glass-card overflow-hidden rounded-2xl border border-border/60 ${
            talk.photoAlt
              ? "md:col-span-2 md:grid md:grid-cols-[22rem_1fr]"
              : talk.image
                ? "md:col-span-2 md:grid md:grid-cols-2"
                : ""
          }`}
        >
          {talk.photoAlt && <MeetupPhoto alt={talk.photoAlt} />}
          {talk.image && (
            <img
              src={talk.image}
              alt="محمد علي متحدثاً في n8n Cairo Meetup #2، 31 يوليو 2026"
              width={1920}
              height={1080}
              loading="lazy"
              className="aspect-video w-full object-cover"
            />
          )}
          <div className="self-center p-6 md:p-8">
            <p className="mb-3 text-sm font-medium text-primary">{talk.date}</p>
            <h3 className="mb-3 text-lg font-bold text-foreground md:text-xl">
              <bdi>{talk.title}</bdi>
            </h3>
            <p className="leading-relaxed text-muted-foreground">{talk.text}</p>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 empty:hidden">
              {talk.links.map((link) =>
                link.to ? (
                  <Link key={link.label} to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {link.label}
                  </a>
                ),
              )}
            </p>
          </div>
        </article>
      ))}
    </div>
  </Section>
);

const ArabicHome = () => (
  <div className="min-h-screen">
    <GeometricBackground />
    <Navbar locale="ar" />
    <main>
      <Hero />
      <Section id="needs" title="متى تحتاج إليّ؟">
        <CheckList items={arNeeds} />
      </Section>
      <Services />
      <Background />
      <SelectedProjects />
      <LovableProjects />
      <Section id="process" title="كيف نعمل" narrow>
        <Steps items={arSteps} />
      </Section>
      <Talks />
      <Section id="faq" title="أسئلة شائعة" narrow>
        <FaqAccordion items={arFaqs} />
      </Section>
      <ContactBlock
        locale="ar"
        title="عندك عمل متكرر يستهلك وقت فريقك؟"
        text="اكتب لي على واتساب سطرين عن العملية، وأخبرك إن كانت تستحق الأتمتة ومن أين نبدأ."
        button="ابدأ على واتساب"
      />
    </main>
    <SiteFooter locale="ar" />
  </div>
);

export default ArabicHome;
