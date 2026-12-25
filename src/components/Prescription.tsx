// The picture at the top of the pharma pages: the plan written the way this trade writes every plan,
// as a prescription. The pen writes it once in five seconds, the stamp lands, and it stays complete.
// The card says it is an example and not a medical prescription.
const COPY = {
  ar: {
    title: "روشتة لفريق المبيعات",
    name: "محمد علي",
    role: "أتمتة وذكاء اصطناعي لمبيعات الأدوية",
    patient: "الاسم",
    patientValue: "فريق مبيعات أدوية",
    complaint: "الشكوى",
    complaintValue: "التقرير يتأخر، والطلبات تضيع على واتساب",
    items: [
      ["تقرير المبيعات", "مرة كل صباح، الساعة 8، قبل اجتماع الفريق"],
      ["وكيل طلبات واتساب", "مع كل طلب، ليلاً ونهاراً"],
      ["تنبيه قرب انتهاء الصلاحية", "مرة كل يوم، قبل خروج سيارات التوزيع"],
      ["متابعة ما بعد الزيارة", "بعد كل زيارة، في نفس اليوم"],
    ],
    stamp: ["نموذج تجريبي", "مجاني"],
    foot: "بنداً بعد بند، ونبدأ بالأهم.",
    note: "مثال لخطة أتمتة، وليس وصفة طبية.",
  },
  en: {
    title: "A prescription for the sales team",
    name: "Mohamed Ali",
    role: "AI and automation for pharma sales",
    patient: "Patient",
    patientValue: "A pharma sales team",
    complaint: "Complaint",
    complaintValue: "Late reports, and orders lost on WhatsApp",
    items: [
      ["Sales report", "Once every morning at 8:00, before the team meeting"],
      ["WhatsApp order agent", "With every order, day and night"],
      ["Expiry alert", "Once a day, before the delivery vans leave"],
      ["Visit follow-up", "After every visit, on the same day"],
    ],
    stamp: ["First demo", "free"],
    foot: "One item at a time, starting with the one that matters most.",
    note: "An example of an automation plan, not a medical prescription.",
  },
};

// A strip of ten capsules in the two colours of the logo. The first one is taken.
const Strip = () => (
  <svg className="rx-strip" viewBox="0 0 250 112" aria-hidden="true">
    <rect width="250" height="112" rx="12" fill="#eef3f8" />
    <rect
      x="1"
      y="1"
      width="248"
      height="110"
      rx="11"
      fill="none"
      stroke="#c3d0dd"
      strokeWidth="2"
    />
    {Array.from({ length: 10 }, (_, i) => {
      const x = 14 + (i % 5) * 46;
      const y = i < 5 ? 14 : 62;
      return i === 0 ? (
        <rect
          key={i}
          x={x}
          y={y}
          width="38"
          height="36"
          rx="17"
          fill="#d5dfe9"
          stroke="#b4c3d1"
          strokeDasharray="4 4"
        />
      ) : (
        <g key={i}>
          <path
            d={`M${x + 19} ${y}H${x + 21}a17 18 0 0 1 0 36H${x + 19}z`}
            fill="#f07b22"
          />
          <path
            d={`M${x + 19} ${y}H${x + 17}a17 18 0 0 0 0 36H${x + 19}z`}
            fill="#1a7fc4"
          />
          <path
            d={`M${x + 10} ${y + 9}H${x + 28}`}
            stroke="#fff"
            strokeOpacity="0.55"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
      );
    })}
  </svg>
);

const Prescription = ({ locale }: { locale: "en" | "ar" }) => {
  const t = COPY[locale];
  return (
    <figure className="rx">
      <Strip />
      <div className="rx-paper">
        <div className="rx-head">
          <p>
            <strong>{t.name}</strong>
            {t.role}
          </p>
          <svg viewBox="0 0 60 66" aria-hidden="true">
            <path
              pathLength={1}
              d="M12 58V8H27C43 8 43 33 27 33H12M25 33L52 62M52 38L27 62"
            />
          </svg>
        </div>
        <p className="sr-only">{t.title}</p>
        <dl className="rx-patient">
          <div>
            <dt>{t.patient}</dt>
            <dd>{t.patientValue}</dd>
          </div>
          <div>
            <dt>{t.complaint}</dt>
            <dd>{t.complaintValue}</dd>
          </div>
        </dl>
        <ol className="rx-items">
          {t.items.map(([name, dose], i) => (
            <li key={name} style={{ animationDelay: `${0.9 + i * 0.95}s` }}>
              <strong style={{ animationDelay: `${0.5 + i * 0.95}s` }}>
                {name}
              </strong>
              <span>{dose}</span>
            </li>
          ))}
        </ol>
        <p className="rx-foot">{t.foot}</p>
        <p className="rx-stamp">
          {t.stamp[0]} <b>{t.stamp[1]}</b>
        </p>
      </div>
      <figcaption>{t.note}</figcaption>
    </figure>
  );
};

export default Prescription;
