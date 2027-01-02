import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { useStillMotion } from "@/lib/use-still-motion";

// Decision P81: one small moving line of the tools he builds with. They are tools, never partners or clients.
// Lovable is a name without a logo: its logo may not be used alone, and the partner portal says the
// Expert badge may not be shown as a general tool logo or animated. The badge stays in the header and footer.
const TOOLS: { name: string; file?: string }[] = [
  { name: "n8n", file: "n8n" },
  { name: "OpenAI", file: "openai" },
  { name: "WhatsApp", file: "whatsapp" },
  { name: "Claude", file: "claude" },
  { name: "Supabase", file: "supabase" },
  { name: "Lovable" },
  { name: "Gemini", file: "gemini" },
  { name: "Messenger", file: "messenger" },
  { name: "OpenRouter", file: "openrouter" },
  { name: "Instagram", file: "instagram" },
  { name: "GitHub", file: "github" },
  { name: "Apify", file: "apify" },
  { name: "Telegram", file: "telegram" },
  { name: "Cloudflare", file: "cloudflare" },
];

const TEXT = {
  en: { pause: "Pause the moving tools", play: "Play the moving tools" },
  ar: { pause: "إيقاف حركة الأدوات", play: "تشغيل حركة الأدوات" },
};

const AiStack = ({ locale }: { locale: "en" | "ar" }) => {
  const t = TEXT[locale];
  const [paused, setPaused] = useState(false);
  const still = useStillMotion();

  return (
    <section id="ai-stack" aria-labelledby="ai-stack-title" className="px-6">
      <div className="ai-stack mx-auto w-full max-w-6xl">
        <h2 id="ai-stack-title" lang="en" className="ai-stack-title">
          AI Stack
        </h2>
        <div
          className="ai-stack-window"
          dir="ltr"
          {...(still
            ? {
                tabIndex: 0,
                role: "group",
                "aria-labelledby": "ai-stack-title",
              }
            : {})}
        >
          <ul
            className="ai-stack-track"
            style={{ animationPlayState: paused ? "paused" : undefined }}
          >
            {[0, 1].flatMap((copy) =>
              TOOLS.map((tool) => (
                <li
                  key={`${copy}-${tool.name}`}
                  aria-hidden={copy > 0 ? true : undefined}
                >
                  {tool.file && (
                    <img
                      src={`/images/stack/${tool.file}.svg`}
                      alt=""
                      width={26}
                      height={26}
                      fetchPriority="low"
                      decoding="async"
                    />
                  )}
                  <span lang="en">{tool.name}</span>
                </li>
              )),
            )}
          </ul>
        </div>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-label={paused ? t.play : t.pause}
          className="ai-stack-toggle"
        >
          {paused ? (
            <Play size={14} fill="currentColor" aria-hidden="true" />
          ) : (
            <Pause size={14} fill="currentColor" aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  );
};

export default AiStack;
