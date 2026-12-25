import { createFileRoute } from "@tanstack/react-router";
import ArabicProjects from "@/pages/ArabicProjects";
import { arProjectsHead } from "@/lib/arabic-projects";

export const Route = createFileRoute("/ar/projects")({
  head: arProjectsHead,
  component: ArabicProjects,
});
