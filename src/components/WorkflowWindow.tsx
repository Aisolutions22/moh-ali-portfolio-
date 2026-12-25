import { Workflow } from "lucide-react";

// The picture at the top of the n8n expert pages: a real n8n canvas, the Telegram study assistant
// presented at n8n Cairo Meetup #2. An orange signal follows the workflow's own wires, and three
// labels say in plain words what each part does. On phones the view travels along with the signal.
const COPY = {
  ar: {
    bar: "المساعد الدراسي على تيليجرام",
    alt: "مسار عمل حقيقي على n8n للمساعد الدراسي على تيليجرام",
    labels: [
      "رسالة الطالب",
      "الوكيل يشرح الدرس ويسأل",
      "النتيجة تصل إلى ولي الأمر",
    ],
    caption: "مسار حقيقي بنيته على n8n، وعرضته في",
  },
  en: {
    bar: "Telegram study assistant",
    alt: "A real n8n workflow: the Telegram study assistant",
    labels: [
      "The student's message",
      "The agent explains and asks",
      "The result reaches the parent",
    ],
    caption: "A real workflow I built on n8n and presented at",
  },
};

// Positions are in the pixels of the original canvas (1097 x 396), so the signal sits on the wires.
const START =
  "M28 82.3H154C172 86.7 172 109.3 190 109.3H216.7C235 113.7 235 136.3 252.7 136.3H279.7C297.5 140.7 297.5 163.3 315.3 163.3H342.7C360 167.7 360 217 378.3 217H405.3";
const SIGNALS = {
  explain: `${START}C423 221.7 423 190 441.3 190H468.5C495 185.5 495 163 522 163H881.5C899 159 899 128.5 917 128.5H952Q957.5 128.5 957.5 134V160Q957.5 165.5 952 165.5H892Q886.5 165.5 886.5 171V261Q886.5 266.5 892 266.5H948.5C971 266.5 971 257.5 993.5 257.5H1020.5C1038 257.5 1038 230.5 1056.5 230.5H1097`,
  result: `${START}C412 212.7 418.7 213 418.7 220V243Q418.7 249 412 249H165Q158.7 249 158.7 255V296Q158.7 302.3 165 302.3H599`,
};
const LABELS = [
  { left: "1.4%", top: "8.5%" },
  { left: "84.5%", top: "51%" },
  { left: "54.5%", top: "90%" },
];

const WorkflowWindow = ({ locale }: { locale: "en" | "ar" }) => {
  const t = COPY[locale];
  return (
    <figure className="wf-figure">
      <div className="wf">
        <p className="wf-bar">
          <Workflow size={17} aria-hidden="true" /> {t.bar}
        </p>
        <div className="wf-view" dir="ltr">
          <div className="wf-canvas">
            <img
              src="/images/projects/telegram-study-assistant-canvas.webp"
              alt={t.alt}
              width={1646}
              height={594}
              fetchPriority="high"
            />
            <svg viewBox="0 0 1097 396" aria-hidden="true">
              <path
                className="wf-signal"
                pathLength={100}
                d={SIGNALS.explain}
              />
              <path
                className="wf-signal wf-signal-result"
                pathLength={100}
                d={SIGNALS.result}
              />
            </svg>
            {t.labels.map((label, i) => (
              <span
                key={label}
                className="wf-label"
                style={LABELS[i]}
                dir={locale === "ar" ? "rtl" : "ltr"}
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {t.caption}{" "}
        <bdi dir="ltr" className="whitespace-nowrap">
          n8n Cairo Meetup #2
        </bdi>
        .
      </figcaption>
    </figure>
  );
};

export default WorkflowWindow;
