import { createFileRoute } from "@tanstack/react-router";
import WhatIsN8nAiAutomation, {
  DESCRIPTION,
  PATH,
  TITLE,
  faqs,
} from "@/pages/WhatIsN8nAiAutomation";
import { SITE_URL } from "@/lib/projects";

export const Route = createFileRoute("/blog/what-is-n8n-ai-automation")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "What Is n8n for AI Automation? A Practical Guide" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: `${SITE_URL}${PATH}` },
      { property: "og:image", content: `${SITE_URL}/images/og/n8n-en.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/images/og/n8n-en.jpg` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}${PATH}` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "What Is n8n for AI Automation?",
          description: DESCRIPTION,
          author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Mohamed Ali Hafez", url: `${SITE_URL}/` },
          publisher: { "@id": `${SITE_URL}/#person` },
          mainEntityOfPage: `${SITE_URL}${PATH}`,
          image: `${SITE_URL}/images/og/n8n-en.jpg`,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: WhatIsN8nAiAutomation,
});
