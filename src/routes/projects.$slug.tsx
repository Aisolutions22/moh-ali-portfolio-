import { createFileRoute, notFound } from "@tanstack/react-router";
import ProjectDetail from "@/pages/ProjectDetail";
import { getProjectBySlug, SITE_URL } from "@/lib/projects";

const BRAND = "Mohamed Ali | ";

export const Route = createFileRoute("/projects/$slug")({
  // Unknown project slugs are real 404s. Only the slug crosses the loader boundary.
  loader: ({ params }) => {
    if (!getProjectBySlug(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ params }) => {
    const project = getProjectBySlug(params.slug);
    if (!project) return {};

    const url = `${SITE_URL}/projects/${project.slug}`;
    const ogImage = `${SITE_URL}${project.images[0]}`;
    const pageTitle =
      project.title.length + BRAND.length > 60
        ? `${BRAND}${project.title.slice(0, 60 - BRAND.length - 1).trimEnd()}…`
        : `${BRAND}${project.title}`;

    return {
      meta: [
        { title: pageTitle },
        { name: "description", content: project.shortDescription },
        { property: "og:title", content: project.title },
        { property: "og:description", content: project.shortDescription },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:image", content: ogImage },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: project.title },
        { name: "twitter:description", content: project.shortDescription },
        { name: "twitter:image", content: ogImage },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${url}#article`,
            url,
            mainEntityOfPage: url,
            headline: project.title,
            description: project.shortDescription,
            image: ogImage,
            author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Mohamed Ali Hafez", url: `${SITE_URL}/` },
            publisher: {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: "AI Solutions Egypt",
              logo: {
                "@type": "ImageObject",
                url: `${SITE_URL}/images/og-cover.jpg`,
              },
            },
          }),
        },
      ],
    };
  },
  component: ProjectDetail,
});
