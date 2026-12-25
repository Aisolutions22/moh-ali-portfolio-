import { createFileRoute } from "@tanstack/react-router";
import Prescription from "@/components/Prescription";
import ExpertPage from "@/pages/ExpertPage";
import { expertHead } from "@/lib/expert-page";
import { pharmaExpert, PHARMA_EXPERT_PATHS } from "@/lib/pharma-expert";

export const Route = createFileRoute("/ar/pharma-ai-consultant-egypt")({
  head: () => {
    const head = expertHead(pharmaExpert.ar, PHARMA_EXPERT_PATHS, "ar");
    return {
      ...head,
      links: [
        ...head.links,
        // The handwriting on the prescription.
        {
          rel: "preload",
          as: "font",
          type: "font/woff2",
          href: "/fonts/aref-ruqaa-700.woff2",
          crossOrigin: "anonymous",
        },
      ],
    };
  },
  component: () => (
    <ExpertPage
      content={pharmaExpert.ar}
      paths={PHARMA_EXPERT_PATHS}
      locale="ar"
      picture={<Prescription locale="ar" />}
    />
  ),
});
