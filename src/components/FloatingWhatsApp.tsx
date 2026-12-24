import { MessageCircle } from "lucide-react";

const FloatingWhatsApp = () => (
  <a
    href="https://wa.me/201038290203"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with Mohamed Ali on WhatsApp"
    className="fixed right-6 bottom-[max(1.5rem,env(safe-area-inset-bottom))] z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg hover:scale-105 transition-transform duration-300 motion-reduce:transform-none focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
  >
    <MessageCircle size={26} aria-hidden="true" />
  </a>
);

export default FloatingWhatsApp;