import {
  ArrowLeft,
  ArrowUpLeft,
  Compass,
  LayoutGrid,
  Target,
  Workflow,
} from "lucide-react";
import GeometricBackground from "@/components/GeometricBackground";
import Navbar from "@/components/Navbar";
import NightShift from "@/components/NightShift";
import WhatsAppIcon from "@/components/WhatsAppIcon";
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
import {
  arBackground,
  arBackgroundNumbers,
  arFaqs,
  arLovableProjects,
  arNeeds,
  arSelectedProjects,
  arServices,
  arStats,
  arSteps,
  arTalks,
} from "@/lib/arabic-content";
import { COMPANY_NAME, COMPANY_URL } from "@/lib/site-content";

const serviceIcons = [Workflow, Target, Compass, LayoutGrid];

const linkClass =
  "inline-flex items-center gap-1.5 font-medium text-primary underline underline-offset-4 hover:no-underline";

const Hero = () => (
  <section id="hero" className="px-6 pb-10 pt-24 md:pt-28">
    <div className="mx-auto w-full max-w-6xl">
      <div className="hero-split">
        <div className="hero-head">
          <div className="hero-id">
            <img
              src="/images/mohamed-ali.webp"
              alt="محمد علي، مؤسس AI Solutions Egypt"
              width={354}
              height={354}
            />
            <p className="leading-snug">
              <strong className="block font-almarai text-xl font-extrabold text-foreground">
                محمد علي
              </strong>
              <span className="text-muted-foreground">
                مؤسس AI Solutions Egypt
              </span>
            </p>
          </div>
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
      <ul className="space-y-6">
        {arBackground.map((item) => (
          <li key={item.title} className="border-s-2 border-primary/50 ps-5">
            <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
            <p className="mt-1.5 leading-relaxed text-muted-foreground">
              {item.text}
            </p>
          </li>
        ))}
      </ul>
      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-slate-700 shadow-xl">
        {arBackgroundNumbers.map((n) => (
          <div
            key={n.label}
            className="flex flex-col-reverse justify-end gap-2.5 bg-slate-900 p-5 md:p-7"
          >
            <dt className="text-sm leading-relaxed text-slate-300">
              {n.label}
            </dt>
            <dd className="whitespace-nowrap font-almarai text-2xl font-extrabold leading-none text-white md:text-3xl">
              <bdi dir={/^\d+\+$/.test(n.value) ? "ltr" : undefined}>
                {n.value}
              </bdi>{" "}
              <span className="text-base font-bold text-orange-300">
                {n.unit}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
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
      <Link to="/projects" className={linkClass}>
        كل المشاريع (بالإنجليزية) <ArrowLeft size={15} aria-hidden="true" />
      </Link>
    </p>
  </Section>
);

const LovableProjects = () => (
  <Section id="lovable" title="أنظمة بنيتها بـ Lovable">
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {arLovableProjects.map((project) => (
        <article
          key={project.title}
          className="glass-card flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border/60"
        >
          <div className="aspect-[8/5] w-full overflow-hidden bg-muted">
            <img
              src={project.image}
              alt={`صورة من ${project.title}`}
              width={1200}
              height={750}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-1 flex-col p-5">
            <span className="self-start rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              {project.type}
            </span>
            <h3 className="mt-3 text-base font-bold text-foreground">
              <bdi>{project.title}</bdi>
            </h3>
            <p className="mb-5 mt-2 text-sm leading-relaxed text-muted-foreground">
              {project.text}
            </p>
            {(project.url || project.caseStudy || project.private) && (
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
                {project.caseStudy && (
                  <Link
                    to={project.caseStudy}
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
      ))}
    </div>
  </Section>
);

const Talks = () => (
  <Section id="talks" title="فعاليات ومشاركات">
    <div className="grid gap-6 md:grid-cols-2">
      {arTalks.map((talk) => (
        <article
          key={talk.title}
          className={`glass-card overflow-hidden rounded-2xl border border-border/60 ${
            talk.image ? "md:col-span-2 md:grid md:grid-cols-2" : ""
          }`}
        >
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
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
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
    <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
      <p>
        <bdi>© 2026 {COMPANY_NAME}</bdi>. محمد علي، جميع الحقوق محفوظة.
      </p>
      <p className="mt-2">
        <a
          href={COMPANY_URL}
          target="_blank"
          rel="noopener"
          className="font-medium text-primary underline underline-offset-4 hover:no-underline"
        >
          مؤسس {COMPANY_NAME}
        </a>
      </p>
    </footer>
  </div>
);

export default ArabicHome;
