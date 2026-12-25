import { createFileRoute } from "@tanstack/react-router";
import WorkflowWindow from "@/components/WorkflowWindow";
import ExpertPage from "@/pages/ExpertPage";
import { expertHead } from "@/lib/expert-page";
import { n8nExpert, N8N_EXPERT_PATHS } from "@/lib/n8n-expert";

export const Route = createFileRoute("/ar/n8n-expert-egypt")({
  head: () => expertHead(n8nExpert.ar, N8N_EXPERT_PATHS, "ar"),
  component: () => (
    <ExpertPage
      content={n8nExpert.ar}
      paths={N8N_EXPERT_PATHS}
      locale="ar"
      picture={<WorkflowWindow locale="ar" />}
      wide
    />
  ),
});
