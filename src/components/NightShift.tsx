import { BarChart3, Check, Moon } from "lucide-react";

// The picture at the top of the home page: one night of work, told in three moments. The sky is the
// time axis (blue night, orange morning: the two colours of the logo). It plays once in five
// seconds and stays complete, so nothing keeps moving next to the text. Labelled as an example on the page.
const COPY = {
  ar: {
    title: "فريقك نائم، والعمل مستمر.",
    nightTime: "11:42 مساءً",
    customer: "صيدلية",
    ask: "مساء الخير، عايز نفس طلب الأسبوع اللي فات",
    agent: "وكيل واتساب",
    reply:
      "مساء النور يا دكتور. 20 علبة، ومتوفرة في المخزن. أسجّلها على توصيل الساعة 9 الصبح؟",
    yes: "تمام",
    orderTime: "11:43 مساءً",
    orderTitle: "طلب جديد: 20 علبة، التوصيل 9 صباحاً",
    orderDone: "تم التسجيل على نظام الـ ERP",
    morningTime: "8:00 صباحاً",
    reportTitle: "تقرير الصباح جاهز لفريق المبيعات",
    reportText:
      "الطلبات الجديدة، والعملاء المطلوب متابعتهم، والأصناف التي قاربت النفاد",
    note: "مثال لوكيل واتساب يعمل بعد مواعيد العمل",
  },
  en: {
    title: "Your team sleeps. Work goes on.",
    nightTime: "11:42 pm",
    customer: "Pharmacy",
    ask: "Hi, same order as last week, please",
    agent: "WhatsApp agent",
    reply:
      "Good evening, doctor. 20 packs, all in stock. Book them for the 9 am delivery?",
    yes: "Yes",
    orderTime: "11:43 pm",
    orderTitle: "New order: 20 packs, 9 am",
    orderDone: "Logged in the ERP",
    morningTime: "8:00 am",
    reportTitle: "The sales report is ready",
    reportText: "New orders, customers to follow up, and items running low",
    note: "Example of a WhatsApp agent working after hours",
  },
};

const STARS = [
  [30, 34, 1.6],
  [92, 18, 1.1],
  [150, 62, 1.3],
  [214, 24, 1],
  [286, 14, 1.4],
  [352, 44, 1],
  [430, 20, 1.5],
  [478, 70, 1.1],
  [18, 118, 1.2],
  [120, 150, 1],
  [250, 132, 1.2],
  [492, 160, 1.5],
  [60, 210, 1],
  [470, 236, 1],
];

const NightShift = ({ locale }: { locale: "en" | "ar" }) => {
  const t = COPY[locale];
  return (
    <figure className="ns">
      <svg
        className="ns-stars"
        viewBox="0 0 500 260"
        preserveAspectRatio="xMidYMin slice"
        fill="currentColor"
        aria-hidden="true"
      >
        {STARS.map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
        ))}
      </svg>
      <span className="ns-sun" aria-hidden="true" />
      <p className="ns-title">
        <Moon size={22} aria-hidden="true" /> {t.title}
      </p>
      <ol className="ns-events">
        <li>
          <time>{t.nightTime}</time>
          <p
            className="ns-bubble ns-customer"
            style={{ animationDelay: "0.3s" }}
          >
            <strong>{t.customer}</strong>
            {t.ask}
          </p>
          <div className="ns-answer">
            <span className="ns-typing" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <p
              className="ns-bubble ns-agent"
              style={{ animationDelay: "1.5s" }}
            >
              <strong>{t.agent}</strong>
              {t.reply}
            </p>
          </div>
          <p
            className="ns-bubble ns-customer"
            style={{ animationDelay: "2.3s" }}
          >
            {t.yes}
          </p>
        </li>
        <li>
          <time>{t.orderTime}</time>
          <div className="ns-card" style={{ animationDelay: "2.9s" }}>
            <span className="ns-icon ns-icon-done">
              <Check size={18} strokeWidth={3} aria-hidden="true" />
            </span>
            <p>
              <strong>{t.orderTitle}</strong>
              {t.orderDone}
            </p>
          </div>
        </li>
        <li className="ns-morning">
          <time>{t.morningTime}</time>
          <div className="ns-card" style={{ animationDelay: "3.9s" }}>
            <span className="ns-icon ns-icon-report">
              <BarChart3 size={18} strokeWidth={2.4} aria-hidden="true" />
            </span>
            <p>
              <strong>{t.reportTitle}</strong>
              {t.reportText}
            </p>
          </div>
        </li>
      </ol>
      <figcaption className="ns-note">{t.note}</figcaption>
    </figure>
  );
};

export default NightShift;
