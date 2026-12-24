const TalksSection = () => (
  <section id="talks" className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 tracking-[0.02em] text-foreground">Talks &amp; Events</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <article className="glass-card border border-border/60 rounded-2xl p-6">
          <p className="text-sm font-medium text-primary mb-3">22 Aug 2026</p>
          <h3 className="text-lg font-semibold text-foreground mb-3">Google I/O Extended New Cairo ’26</h3>
          <p className="text-muted-foreground leading-relaxed">Short talk</p>
        </article>
        <article className="glass-card border border-border/60 rounded-2xl p-6">
          <p className="text-sm font-medium text-primary mb-3">16–20 Aug 2026</p>
          <h3 className="text-lg font-semibold text-foreground mb-3">AI Hackathons (CREATIVA, ITIDA and TIEC with Orange Digital Center)</h3>
          <p className="text-muted-foreground leading-relaxed">Built the Clinical RAG study companion with my team</p>
        </article>
        <article className="glass-card border border-border/60 rounded-2xl p-6">
          <p className="text-sm font-medium text-primary mb-3">3 Aug 2026</p>
          <h3 className="text-lg font-semibold text-foreground mb-3">n8n Cairo Meetup #2</h3>
          <p className="text-muted-foreground leading-relaxed">Speaker: "Beyond Chatbots: End-to-End Learning"</p>
          <a href="https://lnkd.in/p/e2RMGsQN" target="_blank" rel="noopener noreferrer" className="inline-flex mt-4 text-primary font-medium underline underline-offset-4">See the post</a>
        </article>
      </div>
    </div>
  </section>
);

export default TalksSection;