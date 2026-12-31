import { useEffect } from "react";
import { QueryClientProvider, type QueryClient } from "@tanstack/react-query";
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useScrollToHash } from "@/hooks/useScrollToHash";
import { usePageViews, useContactClickTracking } from "@/lib/analytics";
import { COMPANY_REF, FOUNDER_BIO, FOUNDER_TITLE, SITE_TITLE, SITE_DESCRIPTION } from "@/lib/site-content";
import { AR_FOUNDER_BIO, AR_FOUNDER_TITLE } from "@/lib/arabic-content";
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
      image: "https://aisolutions-n8n.com/images/mohamed-ali.webp",
      jobTitle: FOUNDER_TITLE,
      worksFor: COMPANY_REF,
      description: `Mohamed Ali Hafez is ${FOUNDER_BIO}`,
      homeLocation: { "@type": "Place", name: "Cairo" },
      sameAs: ["https://www.linkedin.com/in/moh-ali-ai-solutions/", "https://github.com/Aisolutions22"],
      knowsAbout: [
        "Business Development",
        "AI Automation",
        "n8n",
        "Lovable",
        "SAP",
        "Digital Transformation",
        "Pharmaceutical Sales & Distribution",
        "Go-To-Market Strategy",
        "WhatsApp AI Agents",
      ],
      address: { "@type": "PostalAddress", addressLocality: "Cairo", addressCountry: "EG" },
    },
  ],
};

// Arabic pages live under /ar. They describe the same person (same @id) in Arabic.
const isArabicRoute = (matches: Array<{ routeId: string }>) => matches.some((m) => m.routeId.startsWith("/ar/"));

const SITE_GRAPH_AR = {
  ...SITE_GRAPH,
  "@graph": SITE_GRAPH["@graph"].map((person) => ({
    ...person,
    name: "محمد علي حافظ",
    alternateName: ["محمد علي", "Mohamed Ali Hafez", "Mohamed Ali"],
    jobTitle: AR_FOUNDER_TITLE,
    description: `محمد علي حافظ ${AR_FOUNDER_BIO}`,
  })),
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
        { property: "og:title", content: SITE_TITLE },
        { property: "og:description", content: SITE_DESCRIPTION },
        { property: "og:image", content: "https://aisolutions-n8n.com/images/og/home-en.jpg" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: SITE_TITLE },
        { name: "twitter:description", content: SITE_DESCRIPTION },
        { name: "twitter:image", content: "https://aisolutions-n8n.com/images/og/home-en.jpg" },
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
        { rel: "icon", type: "image/png", sizes: "64x64", href: "/favicon.png" },
        { rel: "icon", type: "image/png", sizes: "192x192", href: "/favicon-192.png" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
        { rel: "stylesheet", href: appCss },
        { rel: "alternate", type: "text/plain", title: "LLMs", href: "/llms.txt" },
      ],
      scripts: [
        { children: FONT_LOADER },
        {
          type: "application/ld+json",
          children: JSON.stringify(isArabicRoute(matches as Array<{ routeId: string }>) ? SITE_GRAPH_AR : SITE_GRAPH),
        },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFound,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  const arabic = useRouterState({ select: (s) => isArabicRoute(s.matches) });
  return (
    <html lang={arabic ? "ar" : "en"} dir={arabic ? "rtl" : "ltr"} suppressHydrationWarning>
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
  const arabic = useRouterState({ select: (s) => isArabicRoute(s.matches) });

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <RouteEffects />
        <Outlet />
        <FloatingWhatsApp {...(arabic ? { label: "راسل محمد علي على واتساب" } : {})} />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
