import { useRef, useState } from "react";
import {
  ChevronDown,
  Download,
  Facebook,
  Linkedin,
  Menu,
  X,
} from "lucide-react";
import { Link, useLocation } from "@/lib/router-compat";
import iconAsset from "@/assets/icon-color.png.asset.json";
import LovableBadge from "@/components/LovableBadge";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import {
  CV_FILENAME,
  CV_URL,
  FACEBOOK_URL,
  LINKEDIN_URL,
  SITE_NAV,
  WHATSAPP_URL,
  type NavItem,
} from "@/lib/site-nav";

const TEXT = {
  en: {
    home: "Home",
    cv: "CV",
    downloadCv: "Download CV",
    whatsapp: "WhatsApp",
    facebook: "Facebook",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  ar: {
    home: "الرئيسية",
    cv: "السيرة الذاتية",
    downloadCv: "تحميل السيرة الذاتية",
    whatsapp: "واتساب",
    facebook: "فيسبوك",
    openMenu: "افتح القائمة",
    closeMenu: "أغلق القائمة",
  },
};

const linkClass = (current: boolean) =>
  `text-sm transition-colors duration-200 ${
    current
      ? "font-semibold text-primary"
      : "text-muted-foreground hover:text-foreground"
  }`;

// Opens on hover with a mouse, and on a click or tap everywhere else. The links are always in the
// HTML, so search engines and AI crawlers see them too.
const ServicesMenu = ({
  label,
  items,
  pathname,
}: {
  label: string;
  items: NavItem[];
  pathname: string;
}) => {
  const [open, setOpen] = useState(false);
  const hovering = useRef(false);
  const hover = (on: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hovering.current = on;
    setOpen(on);
  };

  return (
    <div
      className="relative"
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      onBlur={(e) =>
        !e.currentTarget.contains(e.relatedTarget) && setOpen(false)
      }
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        onClick={() => setOpen((o) => hovering.current || !o)}
        className={`inline-flex items-center gap-1 ${linkClass(items.some((i) => i.href === pathname))}`}
      >
        {label}
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={`transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        id="services-menu"
        className={`absolute start-0 top-full pt-3 ${open ? "" : "hidden"}`}
      >
        <ul className="w-72 rounded-2xl border border-border bg-background p-2 shadow-[0_18px_44px_-14px_rgb(8_26_53/0.3)]">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                to={item.href}
                onClick={() => setOpen(false)}
                aria-current={item.href === pathname ? "page" : undefined}
                className="block rounded-xl px-4 py-2.5 transition-colors duration-200 hover:bg-accent"
              >
                <span className="block text-sm font-semibold text-foreground">
                  {item.label}
                </span>
                <span className="mt-0.5 block text-sm text-muted-foreground">
                  {item.text}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

// switchHref: the same page in the other language, when there is one; otherwise the other home page.
const Navbar = ({
  locale = "en",
  switchHref,
}: {
  locale?: "en" | "ar";
  switchHref?: string;
}) => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const nav = SITE_NAV[locale];
  const t = TEXT[locale];
  const languageHref = switchHref ?? nav.otherHome;
  const isCurrent = (href: string) =>
    pathname === href || (href !== nav.home && pathname.startsWith(`${href}/`));
  const close = () => setOpen(false);

  const socials = [
    { label: t.whatsapp, href: WHATSAPP_URL, icon: WhatsAppIcon },
    { label: "LinkedIn", href: LINKEDIN_URL, icon: Linkedin },
    { label: t.facebook, href: FACEBOOK_URL, icon: Facebook },
  ];

  const MobileLink = ({
    item,
    inset = false,
  }: {
    item: NavItem;
    inset?: boolean;
  }) => (
    <Link
      to={item.href}
      onClick={close}
      aria-current={isCurrent(item.href) ? "page" : undefined}
      className={`block py-1.5 ${inset ? "ps-4" : "font-medium"} ${
        isCurrent(item.href)
          ? "text-primary"
          : inset
            ? "text-muted-foreground"
            : "text-foreground"
      }`}
    >
      {item.label}
    </Link>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to={nav.home} className="flex items-center gap-2.5">
            <img
              src={iconAsset.url}
              alt={nav.logoAlt}
              width={44}
              height={44}
              className="h-9 w-auto md:h-11"
            />
            <span className="text-lg font-bold tracking-tight text-foreground">
              {nav.brand}
            </span>
          </Link>
          <LovableBadge className="hidden h-9 sm:block" />
        </div>

        <div className="hidden lg:flex items-center gap-6">
          <Link
            to={nav.home}
            aria-current={pathname === nav.home ? "page" : undefined}
            className={linkClass(pathname === nav.home)}
          >
            {t.home}
          </Link>
          <Link
            to={nav.about.href}
            aria-current={isCurrent(nav.about.href) ? "page" : undefined}
            className={linkClass(isCurrent(nav.about.href))}
          >
            {nav.about.label}
          </Link>
          <ServicesMenu
            label={nav.servicesLabel}
            items={nav.services}
            pathname={pathname}
          />
          {[nav.projects, nav.lovable].map((l) => (
            <Link
              key={l.href}
              to={l.href}
              aria-current={isCurrent(l.href) ? "page" : undefined}
              className={linkClass(isCurrent(l.href))}
            >
              {l.label}
            </Link>
          ))}

          {/* From 1280px up; below that the badge takes their place, and they stay in the footer. */}
          <span className="hidden items-center gap-3.5 xl:flex">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                <Icon size={18} />
              </a>
            ))}
          </span>
          <a
            href={CV_URL}
            download={CV_FILENAME}
            className="inline-flex items-center gap-1.5 whitespace-nowrap px-4 py-2 rounded-full border border-primary text-primary text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            <Download size={15} /> {t.cv}
          </a>
          <Link
            to={nav.contact.href}
            className="whitespace-nowrap px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-[hsl(var(--hover-deep))] hover:shadow-lg transition-all duration-300"
          >
            {nav.contact.label}
          </Link>
          <Link
            to={languageHref}
            lang={nav.otherLang}
            hrefLang={nav.otherLang}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
          >
            {nav.otherLabel}
          </Link>
        </div>

        <div className="flex items-center gap-4 lg:hidden">
          <Link
            to={languageHref}
            lang={nav.otherLang}
            hrefLang={nav.otherLang}
            className="rounded-full border border-border px-3 py-1 text-sm font-medium text-foreground"
          >
            {nav.otherLabel}
          </Link>
          <button
            className="text-foreground"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? t.closeMenu : t.openMenu}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto bg-background border-t border-border/50 px-6 pb-6 pt-3 shadow-lg">
          <MobileLink item={{ label: t.home, href: nav.home }} />
          <MobileLink item={nav.about} />
          <p className="pt-1.5 font-medium text-foreground">
            {nav.servicesLabel}
          </p>
          <div className="my-1 border-s-2 border-primary/30">
            {nav.services.map((item) => (
              <MobileLink key={item.href} item={item} inset />
            ))}
          </div>
          {[nav.projects, nav.lovable].map((item) => (
            <MobileLink key={item.href} item={item} />
          ))}

          <div className="mt-4 grid grid-cols-2 gap-3 text-sm font-medium">
            <a
              href={CV_URL}
              download={CV_FILENAME}
              onClick={close}
              className="flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-primary px-3 py-2.5 text-primary"
            >
              <Download size={16} /> {t.cv}
            </a>
            <Link
              to={nav.contact.href}
              onClick={close}
              className="flex items-center justify-center rounded-full bg-primary px-3 py-2.5 text-primary-foreground"
            >
              {nav.contact.label}
            </Link>
          </div>
          <div className="mt-4 flex items-center justify-center gap-7">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                onClick={close}
                className="p-1.5 text-muted-foreground"
              >
                <Icon size={22} />
              </a>
            ))}
          </div>
          <LovableBadge className="mx-auto mt-5 block h-12 w-fit" />
        </div>
      )}
    </nav>
  );
};

export default Navbar;
