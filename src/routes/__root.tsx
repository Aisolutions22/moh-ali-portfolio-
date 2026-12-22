import { useEffect } from "react";
import { QueryClientProvider, type QueryClient } from "@tanstack/react-query";
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useScrollToHash } from "@/hooks/useScrollToHash";
import { usePageViews } from "@/lib/analytics";
import { reportLovableError } from "@/lib/lovable-error-reporting";
import NotFound from "@/pages/NotFound";
import appCss from "../styles.css?url";

const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Almarai:wght@400;700;800&family=IBM+Plex+Mono:wght@500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600&display=swap";

const SITE_TITLE = "Mohamed Ali | AI Automation & GTM Specialist — Egypt & GCC";
const SOCIAL_DESCRIPTION =
  "Mohamed Ali, Founder of AI Solutions Egypt. 32+ automation & AI systems delivered across 10 industries in Egypt, the Gulf, and the Arab world — from lead-gen engines to full AI sales agents.";

const NOT_FOUND_TITLE = "Page Not Found (404) | Mohamed Ali";
const NOT_FOUND_DESCRIPTION =
  "This page doesn't exist. Head back to the homepage to explore AI automation case studies by Mohamed Ali.";

const SITE_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://aisolutions-n8n.com/#person",
      name: "Mohamed Ali Hafez",
      alternateName: ["Mohamed Ali", "محمد علي حافظ"],
      url: "https://aisolutions-n8n.com/",
      jobTitle: "GTM Strategist & AI Systems Architect",
      worksFor: { "@id": "https://aisolutions-n8n.com/#organization" },
      sameAs: ["https://www.linkedin.com/in/moh-ali-ai-solutions/"],
      knowsAbout: [
        "AI Automation",
        "n8n Workflows",
        "AI Sales Agents",
        "WhatsApp Business API",
        "Go-To-Market Strategy",
        "B2B Sales",
        "Pharma Commercial Leadership",
        "Government Tenders",
        "Supply Chain Automation",
        "Vibe Coding",
        "Lovable",
      ],
      address: { "@type": "PostalAddress", addressCountry: "EG" },
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://aisolutions-n8n.com/#organization",
      name: "AI Solutions Egypt",
      email: "moh.ali@aisolutions-egypt.com",
      sameAs: [
        "https://www.facebook.com/aisolutionsegypt",
        "https://www.youtube.com/@AIAutomationLab-n8n",
        "https://www.linkedin.com/company/ai-solutions-for-n8n-smart-agents",
      ],
      image: "https://aisolutions-n8n.com/images/og-cover.jpg",
      founder: { "@id": "https://aisolutions-n8n.com/#person" },
      telephone: "+201038290203",
      areaServed: [
        "Egypt",
        "Saudi Arabia",
        "United Arab Emirates",
        "Qatar",
        "Palestine",
        "Turkey",
        "Morocco",
      ],
      description:
        "AI automation agency building n8n workflows, AI sales agents, WhatsApp/Instagram chatbots and GTM systems for businesses in Egypt and the Gulf.",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "AI Automation Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "n8n Workflow Automation" } },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AI Sales Agents (WhatsApp, Instagram, Messenger)",
            },
          },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Lead Generation Systems" } },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Go-To-Market & B2B Sales Strategy" },
          },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "Custom Web Apps (Vibe Coding)" },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Who is Mohamed Ali Hafez of AI Solutions Egypt?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Mohamed Ali Hafez (محمد علي حافظ) is the founder of AI Solutions Egypt, a GTM strategist and AI systems architect in Egypt with 13+ years of commercial leadership, who has delivered 32+ AI automation systems across 10 industries in Egypt and the Gulf.",
          },
        },
        {
          "@type": "Question",
          name: "What does AI Solutions Egypt build?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "n8n automation workflows, AI sales agents on WhatsApp, Instagram and Messenger, lead generation engines, clinic booking systems, contract risk analysis and e-commerce order automation.",
          },
        },
        {
          "@type": "Question",
          name: "Which countries does AI Solutions Egypt serve?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Egypt, Saudi Arabia, the UAE, Qatar, Palestine, Turkey and Morocco.",
          },
        },
        {
          "@type": "Question",
          name: "How can I contact Mohamed Ali?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Via WhatsApp at +20 103 829 0203, email at moh.ali@aisolutions-egypt.com, or LinkedIn at linkedin.com/in/moh-ali-ai-solutions.",
          },
        },
      ],
    },
  ],
};

// Loads the web fonts after first paint, exactly as the previous index.html did.
const FONT_LOADER = `(function(){function load(){var l=document.createElement('link');l.rel='stylesheet';l.href='${FONTS_URL}';document.head.appendChild(l)}if('requestIdleCallback' in window){requestIdleCallback(load,{timeout:2000})}else{window.addEventListener('load',function(){setTimeout(load,0)})}})();`;

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-bold text-foreground">This page didn't load</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Something went wrong on our end. You can try again or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ matches }) => {
    // An unknown URL or an unknown project slug: the 404 page gets its own title and noindex.
    const notFound = (matches as Array<{ status?: string; _notFound?: boolean }>).some(
      (m) => m._notFound === true || m.status === "notFound",
    );

    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1.0" },
        { title: SITE_TITLE },
        {
          name: "description",
          content:
            "Mohamed Ali, Founder of AI Solutions Egypt. 32+ AI automation systems delivered across 10 industries in Egypt, the Gulf, and the Arab world.",
        },
        { name: "author", content: "Mohamed Ali Hafez" },
        {
          name: "google-site-verification",
          content: "GtVlqcLimVXZP7ceeB_X7nzcg7jF0ZLEIGhX7ZDXWAc",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "https://aisolutions-n8n.com/" },
        { property: "og:title", content: SITE_TITLE },
        { property: "og:description", content: SOCIAL_DESCRIPTION },
        { property: "og:image", content: "https://aisolutions-n8n.com/images/og-cover.jpg" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: SITE_TITLE },
        { name: "twitter:description", content: SOCIAL_DESCRIPTION },
        { name: "twitter:image", content: "https://aisolutions-n8n.com/images/og-cover.jpg" },
        { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
        { name: "theme-color", content: "#f5f5f5" },
        { property: "og:site_name", content: "AI Solutions — Mohamed Ali" },
        { property: "og:locale", content: "en_US" },
        { property: "og:locale:alternate", content: "ar_EG" },
        ...(notFound
          ? [
              { title: NOT_FOUND_TITLE },
              { name: "description", content: NOT_FOUND_DESCRIPTION },
              { name: "robots", content: "noindex, follow" },
              { property: "og:title", content: NOT_FOUND_TITLE },
              { property: "og:description", content: NOT_FOUND_DESCRIPTION },
              { property: "og:type", content: "website" },
            ]
          : []),
      ],
      links: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "preload",
          as: "font",
          type: "font/woff2",
          href: "https://fonts.gstatic.com/s/inter/v20/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7W0Q5nw.woff2",
          crossOrigin: "anonymous",
          fetchPriority: "high",
        },
        { rel: "stylesheet", href: appCss },
        { rel: "alternate", type: "text/plain", title: "LLMs", href: "/llms.txt" },
      ],
      scripts: [
        { children: FONT_LOADER },
        { type: "application/ld+json", children: JSON.stringify(SITE_GRAPH) },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <noscript>
          <link rel="stylesheet" href={FONTS_URL} />
        </noscript>
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

// Scroll handling and Google Analytics page views, on every navigation.
const RouteEffects = () => {
  useScrollToHash();
  usePageViews();
  return null;
};

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <RouteEffects />
        <Outlet />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
