import { Mail, Linkedin, Facebook, Youtube } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { WHATSAPP_URL, YOUTUBE_URL } from "@/lib/site-nav";

const socials = [
  { icon: Mail, label: "Email", href: "mailto:moh.ali@aisolutions-egypt.com" },
  { icon: WhatsAppIcon, label: "WhatsApp", href: WHATSAPP_URL },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/moh-ali-ai-solutions/" },
  { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/aisolutionsegypt" },
  { icon: Youtube, label: "YouTube", href: YOUTUBE_URL },
];

const ContactSection = () => (
  <section id="contact" className="px-6 py-16 md:py-20">
    <div className="max-w-6xl mx-auto text-center">
      <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground mb-2">Get In Touch</p>
      <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-[0.02em] text-foreground">
        Ready to turn your operational chaos into a scalable AI-driven engine?
      </h2>
      <p className="text-muted-foreground text-base max-w-xl mx-auto mb-12">
        Let's discuss how we can architect the right solution for your business.
      </p>

      <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4">
        {socials.map(({ icon: Icon, label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full glass-card text-foreground font-medium hover:border-primary/40 hover:shadow-[0_0_20px_hsl(var(--glow-accent)/0.2)] hover:scale-105 hover:text-[hsl(var(--hover-deep))] transition-all duration-300"
          >
            <Icon size={18} /> {label}
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default ContactSection;
