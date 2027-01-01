import { useRef, useState } from "react";
import { ChevronDown, Facebook, Linkedin, Menu, X, Youtube } from "lucide-react";
import { Link, useLocation } from "@/lib/router-compat";
import iconAsset from "@/assets/icon-color.png.asset.json";
import AboutLinks from "@/components/AboutLinks";
import LovableBadge from "@/components/LovableBadge";
import ProjectHalves from "@/components/ProjectHalves";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import {
  FACEBOOK_URL,
  LINKEDIN_URL,
  SITE_NAV,
  WHATSAPP_URL,
  YOUTUBE_URL,
  type NavItem,
} from "@/lib/site-nav";

const TEXT = {
  en: {
    home: "Home",
    whatsapp: "WhatsApp",
    facebook: "Facebook",
    youtube: "YouTube",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    skip: "Skip to content",
  },
  ar: {
    home: "الرئيسية",
    whatsapp: "واتساب",
    facebook: "فيسبوك",
    youtube: "يوتيوب",
    openMenu: "افتح القائمة",
    closeMenu: "أغلق القائمة",
    skip: "انتقل إلى المحتوى",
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
const HeaderMenu = ({
  id,
  label,
  current,
  panelClass,
  children,
}: {
  id: string;
  label: string;
  current: boolean;
  panelClass: string;
  children: (close: () => void) => React.ReactNode;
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
        aria-controls={id}
        onClick={() => setOpen((o) => hovering.current || !o)}
        className={`inline-flex items-center gap-1 ${linkClass(current)}`}
      >
        {label}
        <ChevronDown
          size={15}
          aria-hidden="true"
          className={`transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div
        id={id}
        className={`absolute top-full pt-3 ${panelClass} ${open ? "" : "hidden"}`}
      >
        <div className="rounded-2xl border border-border bg-background p-2 shadow-[0_18px_44px_-14px_rgb(8_26_53/0.3)]">
          {children(() => setOpen(false))}
        </div>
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
    { label: t.youtube, href: YOUTUBE_URL, icon: Youtube },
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
    <nav
      className="fixed top-0 left-0 right-0 z-50 glass-nav"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      {/* Shows only when reached with the Tab key. */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-2 focus:z-10 focus:rounded-full focus:bg-primary focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        {t.skip}
      </a>
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-7">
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
          <LovableBadge className="hidden h-11 sm:block" />
        </div>

        <div className="hidden lg:flex items-center gap-6">
          <HeaderMenu
            id="about-menu"
            label={nav.about.label}
            current={isCurrent(nav.about.href) || pathname.startsWith("/blog/")}
            panelClass="left-1/2 w-[34rem] -translate-x-1/2"
          >
            {(closeMenu) => (
              <AboutLinks locale={locale} variant="menu" onChoose={closeMenu} />
            )}
          </HeaderMenu>
          <HeaderMenu
            id="services-menu"
            label={nav.servicesLabel}
            current={nav.services.some((item) => item.href === pathname)}
            panelClass="start-0 w-72"
          >
            {(closeMenu) => (
              <ul>
                {nav.services.map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      onClick={closeMenu}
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
            )}
          </HeaderMenu>
          <HeaderMenu
            id="projects-menu"
            label={nav.projects.label}
            current={isCurrent(nav.projects.href)}
            panelClass="-end-40 w-[600px]"
          >
            {(closeMenu) => (
              <ProjectHalves
                items={nav.projectKinds}
                locale={locale}
                onChoose={closeMenu}
              />
            )}
          </HeaderMenu>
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

        <div className="-me-2.5 flex items-center gap-1.5 lg:hidden">
          <Link
            to={languageHref}
            lang={nav.otherLang}
            hrefLang={nav.otherLang}
            className="inline-flex h-11 items-center px-1.5 text-sm font-medium text-foreground"
          >
            <span className="rounded-full border border-border px-3 py-1">
              {nav.otherLabel}
            </span>
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center text-foreground"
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
          <p className="pb-1 pt-1.5 font-medium text-foreground">
            {nav.about.label}
          </p>
          <div className="-mx-1">
            <AboutLinks locale={locale} variant="menu" onChoose={close} />
          </div>
          <p className="pt-1.5 font-medium text-foreground">
            {nav.servicesLabel}
          </p>
          <div className="my-1 border-s-2 border-primary/30">
            {nav.services.map((item) => (
              <MobileLink key={item.href} item={item} inset />
            ))}
          </div>
          <p className="pb-2.5 pt-1.5 font-medium text-foreground">
            {nav.projects.label}
          </p>
          <ProjectHalves
            items={nav.projectKinds}
            locale={locale}
            onChoose={close}
          />

          <Link
            to={nav.contact.href}
            onClick={close}
            className="mt-4 flex items-center justify-center rounded-full bg-primary px-3 py-2.5 text-sm font-medium text-primary-foreground"
          >
            {nav.contact.label}
          </Link>
          <div className="mt-3 flex items-center justify-center gap-4">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                onClick={close}
                className="grid h-11 w-11 place-items-center text-muted-foreground"
              >
                <Icon size={22} />
              </a>
            ))}
          </div>
          <LovableBadge className="mx-auto mt-4 block h-16 w-fit" />
        </div>
      )}
    </nav>
  );
};

export default Navbar;
