import { createFileRoute } from "@tanstack/react-router";
import N8nExpert from "@/pages/N8nExpert";
import { SITE_URL } from "@/lib/projects";
import { faqSchema } from "@/lib/arabic-content";
import {
  n8nExpert,
  n8nExpertAlternates,
  n8nExpertSchema,
  N8N_EXPERT_PATHS,
} from "@/lib/n8n-expert";

const content = n8nExpert.ar;
const url = `${SITE_URL}${N8N_EXPERT_PATHS.ar}`;

export const Route = createFileRoute("/ar/n8n-expert-egypt")({
  head: () => ({
    meta: [
      { title: content.metaTitle },
      { name: "description", content: content.metaDescription },
      { property: "og:title", content: content.metaTitle },
      { property: "og:description", content: content.metaDescription },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: "ar_EG" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: content.metaTitle },
      { name: "twitter:description", content: content.metaDescription },
    ],
    links: [{ rel: "canonical", href: url }, ...n8nExpertAlternates],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(n8nExpertSchema("ar")),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(faqSchema(content.faqs, url, "ar")),
      },
    ],
  }),
  component: () => <N8nExpert locale="ar" />,
});
