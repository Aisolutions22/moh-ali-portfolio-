import type { ReactNode } from "react";
import { Check, ChevronDown, Facebook, Linkedin, Mail } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import type { Faq } from "@/lib/arabic-content";

// Building blocks shared by the Arabic home and the n8n expert pages. Everything is plain HTML
// from the server: no text waits for a scroll animation. Spacing uses logical properties
// (ps-, start-), so the same block works right-to-left and left-to-right.
export const WHATSAPP_URL = "https://wa.me/201038290203";

export const Section = ({
  id,
  title,
  intro,
  narrow = false,
  children,
}: {
  id?: string;
  title: string;
  intro?: string;
  narrow?: boolean;
  children: ReactNode;
}) => (
  <section id={id} className="scroll-mt-20 px-6 py-12 md:py-16">
    <div className={`mx-auto ${narrow ? "max-w-3xl" : "max-w-6xl"}`}>
      <h2
        className={`text-balance text-2xl font-extrabold text-foreground md:text-4xl ${narrow ? "text-center" : ""}`}
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
          {intro}
        </p>
      )}
      <div className="mt-8 md:mt-10">{children}</div>
    </div>
  </section>
);

export const CheckList = ({
  items,
  columns = true,
}: {
  items: string[];
  columns?: boolean;
}) => (
  <ul className={`grid gap-4 ${columns ? "md:grid-cols-2" : ""}`}>
    {items.map((item) => (
      <li
        key={item}
        className="glass-card flex items-start gap-3 rounded-2xl border border-border/60 p-5"
      >
        <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Check size={14} aria-hidden="true" />
        </span>
        <span className="leading-relaxed text-foreground">{item}</span>
      </li>
    ))}
  </ul>
);

export const Steps = ({
  items,
}: {
  items: { title: string; text: string }[];
}) => (
  <ol className="relative space-y-5">
    <span
      aria-hidden="true"
      className="absolute bottom-6 start-[19px] top-6 w-px bg-gradient-to-b from-primary/60 via-primary/30 to-transparent"
    />
    {items.map((step, i) => (
      <li key={step.title} className="relative flex items-start gap-5">
        <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-primary/50 bg-background font-mono text-sm font-bold text-primary">
          {i + 1}
        </span>
        <div className="glass-card flex-1 rounded-2xl border border-border/60 p-5">
          <h3 className="text-lg font-bold text-foreground">{step.title}</h3>
          <p className="mt-1 leading-relaxed text-muted-foreground">
            {step.text}
          </p>
        </div>
      </li>
    ))}
  </ol>
);

export const FaqAccordion = ({ items }: { items: Faq[] }) => (
  <div className="glass-card divide-y divide-border/60 rounded-2xl border border-border/60">
    {items.map(({ question, answer }, index) => (
      <details key={question} open={index === 0} className="group">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-6 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
          <h3 className="text-base font-bold text-foreground md:text-lg">
            {question}
          </h3>
          <ChevronDown
            aria-hidden="true"
            className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
          />
        </summary>
        <p className="px-6 pb-6 leading-relaxed text-muted-foreground">
          {answer}
        </p>
      </details>
    ))}
  </div>
);

const CONTACT_LABELS = {
  en: { email: "Email", linkedin: "LinkedIn", facebook: "Facebook" },
  ar: { email: "البريد", linkedin: "LinkedIn", facebook: "فيسبوك" },
};

export const ContactBlock = ({
  locale,
  title,
  text,
  button,
  children,
}: {
  locale: "en" | "ar";
  title: string;
  text: string;
  button: string;
  children?: ReactNode;
}) => {
  const labels = CONTACT_LABELS[locale];
  const links = [
    {
      icon: Mail,
      label: labels.email,
      href: "mailto:moh.ali@aisolutions-egypt.com",
    },
    {
      icon: Linkedin,
      label: labels.linkedin,
      href: "https://www.linkedin.com/in/moh-ali-ai-solutions/",
    },
    {
      icon: Facebook,
      label: labels.facebook,
      href: "https://www.facebook.com/aisolutionsegypt",
    },
  ];
  return (
    <section id="contact" className="scroll-mt-20 px-6 py-16 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-balance text-2xl font-extrabold text-foreground md:text-4xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
          {text}
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 font-medium text-primary-foreground shadow-[0_0_20px_hsl(var(--ring)/0.35)] transition-colors duration-300 hover:bg-[hsl(var(--hover-deep))]"
        >
          <WhatsAppIcon size={18} /> {button}
        </a>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {links.map(({ icon: Icon, label, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-foreground transition-colors duration-300 hover:border-primary/40 hover:text-primary"
            >
              <Icon size={16} aria-hidden="true" /> {label}
            </a>
          ))}
        </div>
        {children}
      </div>
    </section>
  );
};

/** "a · b · c" where every part keeps its own direction, so Latin names stay in reading order. */
export const Dotted = ({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) => (
  <p className={className}>
    {items.map((item, i) => (
      <span key={item}>
        {i > 0 && <span aria-hidden="true"> · </span>}
        <bdi dir={/[\u0600-\u06FF]/.test(item) ? "rtl" : "ltr"}>{item}</bdi>
      </span>
    ))}
  </p>
);
