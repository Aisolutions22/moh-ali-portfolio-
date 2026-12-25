import { createFileRoute } from "@tanstack/react-router";
import WorkflowWindow from "@/components/WorkflowWindow";
import ExpertPage from "@/pages/ExpertPage";
import { expertHead } from "@/lib/expert-page";
import { n8nExpert, N8N_EXPERT_PATHS } from "@/lib/n8n-expert";

export const Route = createFileRoute("/n8n-expert-egypt")({
  head: () => expertHead(n8nExpert.en, N8N_EXPERT_PATHS, "en"),
  component: () => (
    <ExpertPage
      content={n8nExpert.en}
      paths={N8N_EXPERT_PATHS}
      locale="en"
      picture={<WorkflowWindow locale="en" />}
      wide
    />
  ),
});
