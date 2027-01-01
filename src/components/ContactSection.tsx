import SocialLinks from "@/components/SocialLinks";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { WHATSAPP_URL } from "@/lib/site-nav";

const ContactSection = () => (
  <section id="contact" className="px-6 py-16 md:py-20">
    <div className="max-w-6xl mx-auto text-center">
      <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-2">Get In Touch</p>
      <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-[0.02em] text-foreground">
        Ready to turn your operational chaos into a scalable AI-driven engine?
      </h2>
      <p className="text-muted-foreground text-base max-w-xl mx-auto mb-8">
        Let's discuss how we can architect the right solution for your business.
      </p>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 font-medium text-primary-foreground shadow-[0_0_20px_hsl(var(--ring)/0.35)] transition-colors duration-300 hover:bg-[hsl(var(--hover-deep))]"
      >
        <WhatsAppIcon size={18} /> Message me on WhatsApp
      </a>
      <SocialLinks locale="en" />
    </div>
  </section>
);

export default ContactSection;
