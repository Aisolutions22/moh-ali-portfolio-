import { createFileRoute } from "@tanstack/react-router";
import AboutPage from "@/pages/AboutPage";
import { aboutHead } from "@/lib/about-content";

export const Route = createFileRoute("/ar/about")({
  head: () => aboutHead("ar"),
  component: () => <AboutPage locale="ar" />,
});
