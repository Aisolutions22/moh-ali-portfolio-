// The map of the site, in one place: the menu and the footer of every page are drawn from it, so
// both languages keep the same pages in the same order.
export interface NavItem {
  label: string;
  href: string;
  text?: string;
}

export interface SiteNav {
  home: string;
  brand: string;
  logoAlt: string;
  about: NavItem;
  servicesLabel: string;
  services: NavItem[];
  projects: NavItem;
  /** The two halves that open under "Projects". */
  projectKinds: { lovable: NavItem; n8n: NavItem };
  /** Pages that are only in the footer. */
  more: NavItem[];
  contact: NavItem;
  otherHome: string;
  otherLabel: string;
  otherLang: "ar" | "en";
}

export const SITE_NAV: Record<"en" | "ar", SiteNav> = {
  en: {
    home: "/",
    brand: "Mohamed Ali",
    logoAlt: "Mohamed Ali logo",
    about: { label: "About", href: "/about" },
    servicesLabel: "Services",
    services: [
      {
        label: "n8n automation",
        text: "WhatsApp agents and connected systems",
        href: "/n8n-expert-egypt",
      },
      {
        label: "AI for pharma sales",
        text: "Reports, orders, stock and expiry",
        href: "/pharma-ai-consultant-egypt",
      },
      {
        label: "Websites and apps",
        text: "Built with Lovable",
        href: "/#lovable",
      },
      {
        label: "All capabilities",
        text: "From strategy to shipped product",
        href: "/#capabilities",
      },
    ],
    projects: { label: "Projects", href: "/projects" },
    projectKinds: {
      lovable: {
        label: "Lovable projects",
        text: "Websites, apps and stores",
        href: "/projects#vibe-coding-projects",
      },
      n8n: {
        label: "n8n projects",
        text: "AI agents and automation",
        href: "/projects#case-studies",
      },
    },
    more: [
      {
        label: "Guide: n8n AI automation",
        href: "/blog/what-is-n8n-ai-automation",
      },
      { label: "Talks and events", href: "/#talks" },
      { label: "FAQ", href: "/#faq" },
    ],
    contact: { label: "Contact", href: "/#contact" },
    otherHome: "/ar",
    otherLabel: "عربي",
    otherLang: "ar",
  },
  ar: {
    home: "/ar",
    brand: "محمد علي",
    logoAlt: "شعار محمد علي",
    about: { label: "عني", href: "/ar/about" },
    servicesLabel: "الخدمات",
    services: [
      {
        label: "أتمتة n8n",
        text: "وكلاء واتساب وربط الأنظمة",
        href: "/ar/n8n-expert-egypt",
      },
      {
        label: "مبيعات الأدوية",
        text: "تقارير وطلبات ومخزون وصلاحية",
        href: "/ar/pharma-ai-consultant-egypt",
      },
      {
        label: "مواقع وتطبيقات",
        text: "مبنية بـ Lovable",
        href: "/ar#lovable",
      },
      {
        label: "كل الخدمات",
        text: "من الاستراتيجية إلى نظام يعمل",
        href: "/ar#services",
      },
    ],
    projects: { label: "المشاريع", href: "/ar/projects" },
    projectKinds: {
      lovable: {
        label: "مشاريع Lovable",
        text: "مواقع وتطبيقات ومتاجر",
        href: "/ar/projects#lovable",
      },
      n8n: {
        label: "مشاريع n8n",
        text: "وكلاء ذكاء اصطناعي وأتمتة",
        href: "/ar/projects#n8n",
      },
    },
    more: [
      { label: "فعاليات ومشاركات", href: "/ar#talks" },
      { label: "أسئلة شائعة", href: "/ar#faq" },
    ],
    contact: { label: "تواصل معي", href: "/ar#contact" },
    otherHome: "/",
    otherLabel: "EN",
    otherLang: "en",
  },
};

export const WHATSAPP_URL = "https://wa.me/201038290203";
export const EMAIL = "moh.ali@aisolutions-egypt.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/moh-ali-ai-solutions/";
export const FACEBOOK_URL = "https://www.facebook.com/aisolutionsegypt";
export const CV_URL = "/downloads/mohamed-ali-cv.pdf";
export const CV_FILENAME = "Mohamed Ali.pdf";
