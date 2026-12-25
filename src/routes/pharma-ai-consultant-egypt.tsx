import { createFileRoute } from "@tanstack/react-router";
import Prescription from "@/components/Prescription";
import ExpertPage from "@/pages/ExpertPage";
import { expertHead } from "@/lib/expert-page";
import { pharmaExpert, PHARMA_EXPERT_PATHS } from "@/lib/pharma-expert";

export const Route = createFileRoute("/pharma-ai-consultant-egypt")({
  head: () => {
    const head = expertHead(pharmaExpert.en, PHARMA_EXPERT_PATHS, "en");
    return {
      ...head,
      links: [
        ...head.links,
        // The handwriting on the prescription.
        {
          rel: "preload",
          as: "font",
          type: "font/woff2",
          href: "/fonts/caveat-700.woff2",
          crossOrigin: "anonymous",
        },
      ],
    };
  },
  component: () => (
    <ExpertPage
      content={pharmaExpert.en}
      paths={PHARMA_EXPERT_PATHS}
      locale="en"
      picture={<Prescription locale="en" />}
    />
  ),
});
