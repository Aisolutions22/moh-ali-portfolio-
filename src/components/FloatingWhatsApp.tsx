import WhatsAppIcon from "@/components/WhatsAppIcon";

const FloatingWhatsApp = ({ label = "Chat with Mohamed Ali on WhatsApp" }: { label?: string }) => (
  <a
    href="https://wa.me/201038290203"
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] md:right-6 md:bottom-6 z-40 inline-flex h-13 w-13 md:h-14 md:w-14 items-center justify-center rounded-full bg-[#1da851] text-white shadow-[0_8px_24px_rgba(29,168,81,0.35)] hover:scale-105 transition-transform duration-300 motion-reduce:transform-none focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
  >
    <WhatsAppIcon size={30} />
  </a>
);

export default FloatingWhatsApp;