import { SITE_URL } from "@/lib/projects";
import { WHATSAPP_URL } from "@/lib/site-nav";
import { faqSchema, type Faq } from "@/lib/arabic-content";

// What every "expertise" page is made of (decision P44): the n8n page and the pharma page, each in
// Arabic and English. One layout (pages/ExpertPage.tsx) and one <head>, so all four stay in step.
// Each version is written for its own readers, not translated word for word. Texts live in file 07.
export type Locale = "en" | "ar";
export type ExpertPaths = Record<Locale, string>;

interface Item {
  title: string;
  text: string;
}

export interface ExpertProject {
  title: string;
  sector: string;
  text: string;
  tools: string;
  /** A project page on this site; its first picture is used. */
  slug?: string;
  /** For projects without a page here. */
  image?: string;
  /** The live site, when it is public. */
  href?: string;
}

export interface ExpertContent {
  /** Which share picture the page uses. */
  share: "n8n" | "pharma";
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** His photo and name above the headline, on the pages that use them. */
  person?: { name: string; role: string; alt: string };
  tagline: string[];
  intro: string;
  ctaPrimary: string;
  ctaSecondary: string;
  whenTitle: string;
  when: string[];
  recordTitle?: string;
  record?: Item[];
  numbers?: { value: string; unit?: string; label: string }[];
  buildTitle: string;
  build: Item[];
  projectsTitle: string;
  projects: ExpertProject[];
  /** One thing this reader always worries about: hosting for n8n, safety for pharma. */
  noteTitle: string;
  note: string | string[];
  startTitle: string;
  start: Item[];
  whyTitle?: string;
  /** Shows the poster of his n8n talk beside the reasons. */
  whyPictureAlt?: string;
  why?: string[];
  faqTitle: string;
  faqs: Faq[];
  contactTitle: string;
  contactText: string;
  contactButton: string;
  companyLabel: string;
  companyHref: string;
  serviceType: string;
}

export const pageAlternates = (paths: ExpertPaths) => [
  { rel: "alternate", hrefLang: "en", href: `${SITE_URL}${paths.en}` },
  { rel: "alternate", hrefLang: "ar", href: `${SITE_URL}${paths.ar}` },
  { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}${paths.en}` },
];

/** The picture shown when a link to the page is shared (public/images/og, 1200 x 630). */
export const shareImage = (
  id: "home" | "about" | "n8n" | "pharma" | "projects" | "events",
  locale: Locale,
  alt: string,
) => {
  const url = `${SITE_URL}/images/og/${id}-${locale}.jpg`;
  return [
    { property: "og:image", content: url },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: alt },
    { name: "twitter:image", content: url },
  ];
};

/** Title, description, canonical, language pair and share picture of a page that has two languages. */
export const pageHead = (
  page: { metaTitle: string; metaDescription: string },
  paths: ExpertPaths,
  locale: Locale,
  share: Parameters<typeof shareImage>[0],
) => {
  const url = `${SITE_URL}${paths[locale]}`;
  return {
    meta: [
      { title: page.metaTitle },
      { name: "description", content: page.metaDescription },
      { property: "og:title", content: page.metaTitle },
      { property: "og:description", content: page.metaDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      ...(locale === "ar" ? [{ property: "og:locale", content: "ar_EG" }] : []),
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: page.metaTitle },
      { name: "twitter:description", content: page.metaDescription },
      ...shareImage(share, locale, page.metaTitle),
    ],
    links: [{ rel: "canonical", href: url }, ...pageAlternates(paths)],
  };
};

export const breadcrumb = (locale: Locale, name: string, url: string) => ({
  "@type": "BreadcrumbList",
  "@id": `${url}#breadcrumb`,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: locale === "ar" ? "الرئيسية" : "Home",
      item: locale === "ar" ? `${SITE_URL}/ar` : `${SITE_URL}/`,
    },
    { "@type": "ListItem", position: 2, name, item: url },
  ],
});

const expertSchema = (c: ExpertContent, url: string, locale: Locale) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: c.metaTitle,
      description: c.metaDescription,
      inLanguage: locale,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${url}#service` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: c.h1,
      serviceType: c.serviceType,
      description: c.metaDescription,
      url,
      provider: { "@id": `${SITE_URL}/#person` },
      areaServed: [
        "Egypt",
        "Saudi Arabia",
        "United Arab Emirates",
        "Qatar",
      ].map((name) => ({ "@type": "Country", name })),
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: WHATSAPP_URL,
        availableLanguage: ["ar", "en"],
      },
    },
    breadcrumb(locale, c.h1, url),
  ],
});

export const expertHead = (
  content: ExpertContent,
  paths: ExpertPaths,
  locale: Locale,
) => {
  const url = `${SITE_URL}${paths[locale]}`;
  return {
    ...pageHead(content, paths, locale, content.share),
    scripts: [
      expertSchema(content, url, locale),
      faqSchema(content.faqs, url, locale),
    ].map((schema) => ({
      type: "application/ld+json",
      children: JSON.stringify(schema),
    })),
  };
};
