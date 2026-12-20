import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";
import { SITE_URL } from "@/lib/projects";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "Mohamed Ali | AI Automation & GTM Specialist — Egypt & GCC" }],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: "AI Solutions",
          url: `${SITE_URL}/`,
          logo: `${SITE_URL}/images/og-cover.jpg`,
          founder: {
            "@type": "Person",
            name: "Mohamed Ali",
            jobTitle: "AI Automation & GTM Specialist",
          },
          areaServed: ["Egypt", "GCC", "Middle East"],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: `${SITE_URL}/`,
          name: "Mohamed Ali — AI Solutions",
          publisher: { "@id": `${SITE_URL}/#organization` },
        }),
      },
    ],
  }),
  component: Index,
});
