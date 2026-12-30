import MeetupPhoto from "@/components/MeetupPhoto";
import { Link } from "@/lib/router-compat";

const TalksSection = () => (
  <section id="talks" className="py-24 px-6">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 tracking-[0.02em] text-foreground">Talks &amp; Events</h2>
      <article className="glass-card mb-6 overflow-hidden rounded-2xl border border-border/60 md:grid md:grid-cols-[22rem_1fr]">
        <MeetupPhoto alt="Mohamed Ali beside the Claude Community Egypt banner, Cairo, 25 December 2026" />
        <div className="self-center p-6 md:p-10">
          <p className="text-sm font-medium text-primary mb-3">25 Dec 2026</p>
          <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-3">Claude Community Egypt Meetup</h3>
          <p className="text-muted-foreground leading-relaxed">Attendee at the Claude community meetup in Cairo</p>
        </div>
      </article>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <article className="glass-card border border-border/60 rounded-2xl p-6">
          <p className="text-sm font-medium text-primary mb-3">22 Aug 2026</p>
          <h3 className="text-lg font-semibold text-foreground mb-3">Google I/O Extended New Cairo ’26</h3>
          <p className="text-muted-foreground leading-relaxed">Short talk introducing Karim Nabil’s session</p>
          <a href="https://gdg.community.dev/events/details/google-gdg-new-cairo-presents-google-io-extended-new-cairo-1/" target="_blank" rel="noopener noreferrer" className="inline-flex mt-4 text-primary font-medium underline underline-offset-4">Event page</a>
        </article>
        <article className="glass-card border border-border/60 rounded-2xl p-6">
          <p className="text-sm font-medium text-primary mb-3">16–20 Aug 2026</p>
          <h3 className="text-lg font-semibold text-foreground mb-3">AI Hackathons (CREATIVA, ITIDA and TIEC with Orange Digital Center)</h3>
          <p className="text-muted-foreground leading-relaxed">Built the Clinical RAG study companion with my team</p>
          <Link to="/projects/clinical-rag-adhd-study-companion" className="inline-flex mt-4 text-primary font-medium underline underline-offset-4">See the project</Link>
        </article>
        <article className="glass-card border border-border/60 rounded-2xl p-6">
          <p className="text-sm font-medium text-primary mb-3">31 Jul 2026</p>
          <h3 className="text-lg font-semibold text-foreground mb-3">n8n Cairo Meetup #2</h3>
          <p className="text-muted-foreground leading-relaxed">Speaker: "Beyond Chatbots: End-to-End Learning", one of 8 builders selected for the showcase</p>
          <div className="flex flex-wrap gap-x-5">
            <a href="https://luma.com/n8n-qm4x" target="_blank" rel="noopener noreferrer" className="inline-flex mt-4 text-primary font-medium underline underline-offset-4">Event page</a>
            <a href="https://lnkd.in/p/e2RMGsQN" target="_blank" rel="noopener noreferrer" className="inline-flex mt-4 text-primary font-medium underline underline-offset-4">See the post</a>
          </div>
        </article>
      </div>
    </div>
  </section>
);

export default TalksSection;