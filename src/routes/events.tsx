import { createFileRoute } from "@tanstack/react-router";
import EventsPage from "@/pages/EventsPage";
import { eventsHead } from "@/lib/events";

export const Route = createFileRoute("/events")({
  head: () => eventsHead("en"),
  component: () => <EventsPage locale="en" />,
});
