import { createFileRoute } from "@tanstack/react-router";
import AboutPage from "@/pages/AboutPage";
import { aboutHead } from "@/lib/about-content";

export const Route = createFileRoute("/about")({
  head: () => aboutHead("en"),
  component: () => <AboutPage locale="en" />,
});
