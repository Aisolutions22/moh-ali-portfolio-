import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";
import { SITE_URL } from "@/lib/projects";
import { shareImage } from "@/lib/expert-page";
import { SITE_TITLE, SITE_DESCRIPTION, homeAlternates, homeFaqSchema } from "@/lib/site-content";
import { lovableShowcaseSchema } from "@/lib/lovable-projects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareImage("home", "en", SITE_TITLE),
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }, ...homeAlternates],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(lovableShowcaseSchema("/")) },
      { type: "application/ld+json", children: JSON.stringify(homeFaqSchema) },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: `${SITE_URL}/`,
          name: "Mohamed Ali — AI Solutions Egypt",
          publisher: { "@id": `${SITE_URL}/#person` },
        }),
      },
    ],
  }),
  component: Index,
});
