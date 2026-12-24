import { useState } from "react";
import { Menu, X, Linkedin, Facebook, Download } from "lucide-react";
import { Link } from "@/lib/router-compat";
import iconAsset from "@/assets/icon-color.png.asset.json";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const navLinks = [
  { label: "Home", href: "/#hero" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Projects", href: "/projects" },
  { label: "Lovable", href: "/#vibe-coding-projects" },
];

const WHATSAPP_URL = "https://wa.me/201038290203";
const LINKEDIN_URL = "https://www.linkedin.com/in/moh-ali-ai-solutions/";
const FACEBOOK_URL = "https://www.facebook.com/aisolutionsegypt";
const CV_URL = "/downloads/mohamed-ali-cv.pdf";
const CV_FILENAME = "Mohamed Ali.pdf";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-2.5 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={iconAsset.url} alt="Mohamed Ali logo" width={44} height={44} className="h-9 w-auto md:h-11" />
          <span className="text-lg font-bold tracking-tight text-foreground">Mohamed Ali</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              {l.label}
            </Link>
          ))}

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="text-muted-foreground hover:text-primary transition-colors duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <WhatsAppIcon size={18} />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted-foreground hover:text-primary transition-colors duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <Linkedin size={18} />
          </a>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="text-muted-foreground hover:text-primary transition-colors duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <Facebook size={18} />
          </a>
          <a
            href={CV_URL}
            download={CV_FILENAME}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-primary text-primary text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            <Download size={15} /> CV
          </a>
          <Link
            to="/#contact"
            className="px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-[hsl(var(--hover-deep))] hover:scale-105 hover:shadow-lg transition-all duration-300"
          >
            Contact
          </Link>

        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden glass-card border-t border-border/50 px-6 py-4 space-y-3">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              onClick={() => setOpen(false)}
              className="block text-muted-foreground hover:text-foreground transition-colors"
            >
              {l.label}
            </Link>
          ))}

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <WhatsAppIcon size={18} /> WhatsApp
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Linkedin size={18} /> LinkedIn
          </a>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Facebook size={18} /> Facebook
          </a>
          <a
            href={CV_URL}
            download={CV_FILENAME}
            onClick={() => setOpen(false)}
            className="flex w-full items-center justify-center gap-2 px-5 py-2 rounded-full border border-primary text-primary text-sm font-medium"
          >
            <Download size={16} /> Download CV
          </a>
          <Link
            to="/#contact"
            onClick={() => setOpen(false)}
            className="block px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium text-center"
          >
            Contact
          </Link>

        </div>
      )}
    </nav>
  );
};

export default Navbar;
