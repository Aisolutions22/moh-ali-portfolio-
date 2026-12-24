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
import { usePageViews, useContactClickTracking } from "@/lib/analytics";
import { SITE_TITLE, SITE_DESCRIPTION } from "@/lib/site-content";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { reportLovableError } from "@/lib/lovable-error-reporting";
import NotFound from "@/pages/NotFound";
import appCss from "../styles.css?url";

const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Almarai:wght@400;700;800&family=IBM+Plex+Mono:wght@500;600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600&display=swap";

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
      description: "Mohamed Ali, AI automation consultant, AI Solutions Egypt, Cairo.",
      homeLocation: { "@type": "Place", name: "Cairo" },
      sameAs: ["https://www.linkedin.com/in/moh-ali-ai-solutions/", "https://github.com/Aisolutions22"],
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
      address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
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
          content: SITE_DESCRIPTION,
        },
        { name: "author", content: "Mohamed Ali Hafez" },
        {
          name: "google-site-verification",
          content: "GtVlqcLimVXZP7ceeB_X7nzcg7jF0ZLEIGhX7ZDXWAc",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "https://aisolutions-n8n.com/" },
        { property: "og:title", content: SITE_TITLE },
        { property: "og:description", content: SITE_DESCRIPTION },
        { property: "og:image", content: "https://aisolutions-n8n.com/images/og-cover.jpg" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: SITE_TITLE },
        { name: "twitter:description", content: SITE_DESCRIPTION },
        { name: "twitter:image", content: "https://aisolutions-n8n.com/images/og-cover.jpg" },
        { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
        { name: "theme-color", content: "#f5f5f5" },
        { property: "og:site_name", content: "Mohamed Ali — AI Solutions Egypt" },
        { property: "og:locale", content: "en_US" },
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
        { rel: "icon", type: "image/png", href: "/favicon.png" },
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
  useContactClickTracking();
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
        <FloatingWhatsApp />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
