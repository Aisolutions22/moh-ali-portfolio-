import { SITE_URL } from "@/lib/projects";

export interface LovableProject {
  title: string;
  type: string;
  description: string;
  image: string;
  url?: string;
  private?: boolean;
  caseStudy?: string;
}

export const lovableProjects: LovableProject[] = [
  {
    title: "Wirgan Voyage",
    type: "Web app",
    description:
      "Operations platform for an Umrah travel agency: bookings, CRM, payments, secure passport storage and live trip tracking.",
    image: "/images/lovable/wirgan.webp",
    url: "https://wirgan.lovable.app",
  },
  {
    title: "Crunchy — Restaurant Ordering & Management",
    type: "Web app",
    description:
      "Bilingual ordering and management system with account billing, admin reporting, automated daily closing and Google Sheets sync.",
    image: "/images/lovable/crunchy.webp",
    url: "https://crunchy-food.lovable.app",
  },
  {
    title: "Hegazy Group — B2B Aluminum Supply",
    type: "Website",
    description:
      "Bilingual B2B website with a product catalogue across 9 industries and a quote-request flow with reference numbers and email alerts.",
    image: "/images/lovable/hegazy-website.webp",
    url: "https://hegazygroup-metals.com",
  },
  {
    title: "Hegazy GTM OS",
    type: "Revenue intelligence & CRM",
    description:
      "Private bilingual CRM for management and sales: account scoring, monthly tonnage, revenue and margin tracking, and 12-month forecasts.",
    image: "/images/lovable/hegazy-gtm.webp",
    private: true,
  },
  {
    title: "Asir Fish Farming — Investor Partnership Platform",
    type: "Web app",
    description:
      "Interactive platform with a returns calculator, profit-sharing breakdown, tank and water-cycle visuals, and the contract in plain language.",
    image: "/images/lovable/asir-fish.webp",
  },
  {
    title: "AI Transformation Vision — Inspire Pharma",
    type: "Executive briefing",
    description:
      "Interactive briefing that walks pharma leadership through a 12-month AI transformation roadmap: automation, workforce, impact and risk.",
    image: "/images/lovable/inspire-pharma.webp",
    url: "https://inspire-ai-digital-transformation.lovable.app",
  },
  {
    title: "Clinical RAG — ADHD Study Companion",
    type: "AI assistant",
    description:
      "Responsible AI study assistant that cites every answer and refuses medication or diagnosis questions.",
    image: "/images/projects/clinical-rag-adhd-study-companion-app.webp",
    url: "https://adhd-study-flow-friend.lovable.app",
    caseStudy: "/projects/clinical-rag-adhd-study-companion",
  },
  {
    title: "You AI",
    type: "Website",
    description:
      "Bilingual Arabic/English B2B website for a Saudi AI company, with an AI readiness assessment and an ROI calculator.",
    image: "/images/lovable/you-ai.webp",
    url: "https://you-ai.io",
  },
];

export const lovableShowcaseSchema = (path: "/" | "/projects") => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${SITE_URL}${path}#vibe-coding-projects`,
  name: "Built with Lovable",
  numberOfItems: lovableProjects.length,
  itemListElement: lovableProjects.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "CreativeWork",
      name: project.title,
      genre: project.type,
      description: project.description,
      image: `${SITE_URL}${project.image}`,
      ...(project.url ? { url: project.url } : {}),
    },
  })),
});
