import { useState } from "react";
import { Menu, X, Linkedin, Facebook, Download } from "lucide-react";
import { Link } from "@/lib/router-compat";
import iconAsset from "@/assets/icon-color.png.asset.json";
import WhatsAppIcon from "@/components/WhatsAppIcon";

const NAV = {
  en: {
    home: "/",
    brand: "Mohamed Ali",
    logoAlt: "Mohamed Ali logo",
    links: [
      { label: "Home", href: "/#hero" },
      { label: "Capabilities", href: "/#capabilities" },
      { label: "Projects", href: "/projects" },
      { label: "Lovable", href: "/#vibe-coding-projects" },
    ],
    cv: "CV",
    downloadCv: "Download CV",
    whatsapp: "WhatsApp",
    facebook: "Facebook",
    contact: "Contact",
    contactHref: "/#contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchTo: "/ar",
    switchLabel: "عربي",
    switchLang: "ar",
  },
  ar: {
    home: "/ar",
    brand: "محمد علي",
    logoAlt: "شعار محمد علي",
    links: [
      { label: "الخدمات", href: "/ar#services" },
      { label: "المشاريع", href: "/ar#projects" },
      { label: "الأسئلة الشائعة", href: "/ar#faq" },
    ],
    cv: "السيرة الذاتية",
    downloadCv: "تحميل السيرة الذاتية",
    whatsapp: "واتساب",
    facebook: "فيسبوك",
    contact: "تواصل معي",
    contactHref: "/ar#contact",
    openMenu: "افتح القائمة",
    closeMenu: "أغلق القائمة",
    switchTo: "/",
    switchLabel: "EN",
    switchLang: "en",
  },
};

const WHATSAPP_URL = "https://wa.me/201038290203";
const LINKEDIN_URL = "https://www.linkedin.com/in/moh-ali-ai-solutions/";
const FACEBOOK_URL = "https://www.facebook.com/aisolutionsegypt";
const CV_URL = "/downloads/mohamed-ali-cv.pdf";
const CV_FILENAME = "Mohamed Ali.pdf";

// switchHref: the same page in the other language, when there is one; otherwise the other home page.
const Navbar = ({ locale = "en", switchHref }: { locale?: "en" | "ar"; switchHref?: string }) => {
  const [open, setOpen] = useState(false);
  const t = NAV[locale];
  const languageHref = switchHref ?? t.switchTo;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-2.5 flex items-center justify-between">
        <Link to={t.home} className="flex items-center gap-2.5">
          <img src={iconAsset.url} alt={t.logoAlt} width={44} height={44} className="h-9 w-auto md:h-11" />
          <span className="text-lg font-bold tracking-tight text-foreground">{t.brand}</span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {t.links.map((l) => (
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
            aria-label={t.whatsapp}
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
            aria-label={t.facebook}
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
            <Download size={15} /> {t.cv}
          </a>
          <Link
            to={t.contactHref}
            className="px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-[hsl(var(--hover-deep))] hover:scale-105 hover:shadow-lg transition-all duration-300"
          >
            {t.contact}
          </Link>
          <Link
            to={languageHref}
            lang={t.switchLang}
            hrefLang={t.switchLang}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            {t.switchLabel}
          </Link>
        </div>

        <div className="flex items-center gap-4 lg:hidden">
          <Link
            to={languageHref}
            lang={t.switchLang}
            hrefLang={t.switchLang}
            className="rounded-full border border-border px-3 py-1 text-sm font-medium text-foreground"
          >
            {t.switchLabel}
          </Link>
          <button className="text-foreground" onClick={() => setOpen(!open)} aria-label={open ? t.closeMenu : t.openMenu}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-background border-t border-border/50 px-6 py-4 space-y-3 shadow-lg">
          {t.links.map((l) => (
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
            <WhatsAppIcon size={18} /> {t.whatsapp}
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
            <Facebook size={18} /> {t.facebook}
          </a>
          <a
            href={CV_URL}
            download={CV_FILENAME}
            onClick={() => setOpen(false)}
            className="flex w-full items-center justify-center gap-2 px-5 py-2 rounded-full border border-primary text-primary text-sm font-medium"
          >
            <Download size={16} /> {t.downloadCv}
          </a>
          <Link
            to={t.contactHref}
            onClick={() => setOpen(false)}
            className="block px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium text-center"
          >
            {t.contact}
          </Link>

        </div>
      )}
    </nav>
  );
};

export default Navbar;
