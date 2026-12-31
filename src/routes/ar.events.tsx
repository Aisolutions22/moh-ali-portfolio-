import { createFileRoute } from "@tanstack/react-router";
import EventsPage from "@/pages/EventsPage";
import { eventsHead } from "@/lib/events";

export const Route = createFileRoute("/ar/events")({
  head: () => eventsHead("ar"),
  component: () => <EventsPage locale="ar" />,
});
