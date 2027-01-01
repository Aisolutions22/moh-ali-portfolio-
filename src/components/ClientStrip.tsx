import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

// Decision P80: one moving strip of client logos under the home hero, the same look on every site.
// The logos are used exactly as they are. The cards have no links, numbers or claims.
const CLIENTS = [
  {
    file: "you-ai",
    name: "You AI",
    ar: "ذكاء اصطناعي، السعودية",
    en: "AI, Saudi Arabia",
    width: 308,
    height: 340,
    show: 118,
    from: "#1b7f82",
    to: "#7fd0c8",
  },
  {
    file: "hegazy",
    name: "Hegazy Group",
    ar: "توريد ألومنيوم",
    en: "Aluminium supply",
    width: 397,
    height: 360,
    show: 122,
    from: "#0b1f5c",
    to: "#2f7de0",
  },
  {
    file: "crunchy",
    name: "Crunchy",
    ar: "مطعم",
    en: "Restaurant",
    width: 476,
    height: 480,
    show: 140,
    from: "#14110f",
    to: "#f39a2b",
  },
  {
    file: "eva",
    name: "EVA Fish Company",
    ar: "استزراع سمكي، عسير",
    en: "Fish farming, Asir",
    width: 495,
    height: 303,
    show: 118,
    from: "#06264f",
    to: "#1f6fb5",
  },
  {
    file: "wirgan",
    name: "Wirgan Voyage",
    ar: "رحلات عمرة",
    en: "Umrah trips",
    width: 600,
    height: 360,
    show: 108,
    from: "#00402d",
    to: "#b98a3c",
  },
  {
    file: "inspire",
    name: "Inspire Pharma",
    ar: "أدوية",
    en: "Pharmaceuticals",
    width: 689,
    height: 360,
    show: 102,
    from: "#f58220",
    to: "#a7a8ac",
  },
];

const TEXT = {
  en: {
    title: "Companies I've worked with",
    pause: "Pause the moving logos",
    play: "Play the moving logos",
  },
  ar: {
    title: "شركات عملت معها",
    pause: "إيقاف حركة اللوجوهات",
    play: "تشغيل حركة اللوجوهات",
  },
};

// Four copies, and the track moves by half its width, so the loop has no visible seam on wide screens.
const COPIES = [0, 1, 2, 3];

const ClientStrip = ({ locale }: { locale: "en" | "ar" }) => {
  const t = TEXT[locale];
  const [paused, setPaused] = useState(false);
  // With reduced motion the strip is a list the visitor scrolls, so the keyboard must reach it.
  const [still, setStill] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setStill(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <section
      id="clients"
      aria-labelledby="clients-title"
      className="client-strip"
    >
      <div className="px-6">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4">
          <h2
            id="clients-title"
            className="text-lg font-bold text-foreground md:text-xl"
          >
            {t.title}
          </h2>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? t.play : t.pause}
            className="client-strip-toggle"
          >
            {paused ? (
              <Play size={16} fill="currentColor" aria-hidden="true" />
            ) : (
              <Pause size={16} fill="currentColor" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      <div
        className="client-strip-window"
        dir="ltr"
        {...(still
          ? { tabIndex: 0, role: "group", "aria-labelledby": "clients-title" }
          : {})}
      >
        <ul
          className="client-strip-track"
          style={{
            animationDuration: `${CLIENTS.length * 2 * 5.5}s`,
            animationPlayState: paused ? "paused" : undefined,
          }}
        >
          {COPIES.flatMap((copy) =>
            CLIENTS.map((client) => (
              <li
                key={`${copy}-${client.file}`}
                aria-hidden={copy > 0 ? true : undefined}
                style={
                  {
                    "--logo": `${client.show}px`,
                    "--from": client.from,
                    "--to": client.to,
                  } as React.CSSProperties
                }
              >
                <span className="client-strip-card">
                  <img
                    src={`/images/clients/${client.file}.webp`}
                    alt=""
                    width={client.width}
                    height={client.height}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="client-strip-name" lang="en">
                  {client.name}
                </span>
                <span
                  className="client-strip-sector"
                  dir={locale === "ar" ? "rtl" : "ltr"}
                >
                  {client[locale]}
                </span>
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  );
};

export default ClientStrip;
