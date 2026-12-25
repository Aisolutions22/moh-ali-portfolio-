import { createFileRoute } from "@tanstack/react-router";
import Projects from "@/pages/Projects";
import { SITE_URL } from "@/lib/projects";
import { pageAlternates } from "@/lib/expert-page";
import { PROJECTS_PATHS } from "@/lib/arabic-projects";
import { lovableShowcaseSchema } from "@/lib/lovable-projects";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Mohamed Ali | Projects — AI Automation Case Studies" },
      {
        name: "description",
        content:
          "Real AI automation systems built end-to-end: sales agents, lead generation engines, clinic booking, contract intelligence and more.",
      },
      { property: "og:title", content: "Projects — AI Automation & Agent Case Studies" },
      {
        property: "og:description",
        content: "Real AI automation systems built end-to-end by Mohamed Ali.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/projects` },
      { property: "og:image", content: `${SITE_URL}/images/og-cover.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/images/og-cover.jpg` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/projects` }, ...pageAlternates(PROJECTS_PATHS)],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(lovableShowcaseSchema("/projects")) }],
  }),
  component: Projects,
});
