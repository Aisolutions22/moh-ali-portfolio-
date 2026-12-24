import { ChevronDown } from "lucide-react";

import { homeFaqs } from "@/lib/site-content";

const FAQSection = () => (
  <section id="faq" className="px-6 py-24">
    <div className="mx-auto max-w-3xl">
      <div className="mb-10 text-center">
        <p className="mb-2 text-sm font-medium uppercase tracking-wider text-muted-foreground">
          FAQ
        </p>
        <h2 className="text-3xl font-bold tracking-[0.02em] text-foreground md:text-4xl">
          Frequently Asked Questions
        </h2>
      </div>
      <div className="glass-card divide-y divide-border/60 rounded-2xl border border-border/60">
        {homeFaqs.map(({ question, answer }, index) => (
          <details key={question} open={index === 0} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-6 py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
              <h3 className="text-base font-semibold text-foreground md:text-lg">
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
    </div>
  </section>
);

export default FAQSection;
