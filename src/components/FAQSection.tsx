import { homeFaqs } from "@/lib/site-content";

const FAQSection = () => (
  <section id="faq" className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-2">FAQ</p>
      <h2 className="text-3xl md:text-4xl font-bold mb-8 tracking-[0.02em] text-foreground">Frequently Asked Questions</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {homeFaqs.map(({ question, answer }) => (
          <article key={question} className="glass-card border border-border/60 rounded-2xl p-6 md:p-8">
            <h3 className="text-lg font-semibold text-foreground mb-3">{question}</h3>
            <p className="text-muted-foreground leading-relaxed">{answer}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default FAQSection;