import { createFileRoute } from "@tanstack/react-router";
import ArabicHome from "@/pages/ArabicHome";
import { SITE_URL } from "@/lib/projects";
import { shareImage } from "@/lib/expert-page";
import {
  AR_HOME_URL,
  AR_SITE_DESCRIPTION,
  AR_SITE_TITLE,
  arFaqs,
  arLovableSchema,
  faqSchema,
} from "@/lib/arabic-content";
import { homeAlternates } from "@/lib/site-content";

export const Route = createFileRoute("/ar/")({
  head: () => ({
    meta: [
      { title: AR_SITE_TITLE },
      { name: "description", content: AR_SITE_DESCRIPTION },
      { property: "og:title", content: AR_SITE_TITLE },
      { property: "og:description", content: AR_SITE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: AR_HOME_URL },
      { property: "og:locale", content: "ar_EG" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: AR_SITE_TITLE },
      { name: "twitter:description", content: AR_SITE_DESCRIPTION },
      ...shareImage("home", "ar", AR_SITE_TITLE),
    ],
    links: [{ rel: "canonical", href: AR_HOME_URL }, ...homeAlternates],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${AR_HOME_URL}#webpage`,
          url: AR_HOME_URL,
          name: AR_SITE_TITLE,
          description: AR_SITE_DESCRIPTION,
          inLanguage: "ar",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#person` },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(arLovableSchema),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(faqSchema(arFaqs, AR_HOME_URL, "ar")),
      },
    ],
  }),
  component: ArabicHome,
});
