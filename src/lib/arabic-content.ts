import { TOTAL_PROJECTS } from "@/lib/project-count";
import { SITE_URL } from "@/lib/projects";

// Texts of the Arabic home page (/ar). They were written and reviewed in file 07 of the
// "My Website" folder; change them there first. The page shows "محمد علي"; the full name
// "محمد علي حافظ" is used in the schema only (decision P42).
export const AR_HOME_URL = `${SITE_URL}/ar`;

export const AR_SITE_TITLE =
  "محمد علي | خبير تطوير أعمال وأتمتة بالذكاء الاصطناعي في مصر";
export const AR_SITE_DESCRIPTION =
  "خبير تطوير أعمال وأتمتة بالذكاء الاصطناعي في القاهرة، ومؤسس AI Solutions Egypt. أكثر من 13 عاماً في مبيعات الأدوية، وخبرة على SAP، وأنظمة بـ n8n وLovable.";

// Decision P54: the same wording on both sites.
export const AR_FOUNDER_TITLE = "خبير تطوير أعمال وأتمتة بالذكاء الاصطناعي";
export const AR_FOUNDER_BIO =
  "خبير في تطوير الأعمال والأتمتة بالذكاء الاصطناعي في القاهرة، ومؤسس AI Solutions Egypt. لديه أكثر من 13 عاماً في مبيعات وتوزيع الأدوية وخبرة عملية على SAP، ويبني أنظمة أتمتة باستخدام n8n وLovable لمشاريع التحول الرقمي في مصر والخليج.";

export interface Faq {
  question: string;
  answer: string;
}

export const arStats = [
  { value: `${TOTAL_PROJECTS}+`, label: "مشروع أتمتة" },
  { value: "10+", label: "قطاعات" },
  { value: "7", label: "دول" },
  { value: "100%", label: "تنفيذ مخصص" },
];

export const arNeeds = [
  "استفسارات العملاء تصل على واتساب وإنستجرام، والرد يتأخر أو يضيع.",
  "بيانات المبيعات موزعة بين الإكسل والـ ERP والـ CRM، والتقرير يُجمع يدوياً كل مرة.",
  "فريق المبيعات يتابع العملاء من الذاكرة، والفرص تبرد.",
  "تريد أن تبدأ التحول الرقمي أو تستخدم الذكاء الاصطناعي، ولا تعرف من أين تبدأ.",
];

export const arServices = [
  {
    title: "أتمتة الأعمال بالذكاء الاصطناعي",
    text: "أربط أنظمتك في مسار عمل واحد على n8n: واتساب، والمتجر، والـ CRM، والإكسل. ومعها وكيل ذكاء اصطناعي يرد على العملاء، ويسجّل الطلبات، ويحوّل الحالات المهمة إلى موظف.",
    link: { label: "خبير أتمتة n8n في مصر", to: "/ar/n8n-expert-egypt" },
  },
  {
    title: "استشارات تطوير الأعمال",
    text: "من تحديد العميل المناسب إلى إغلاق الصفقة: خطة دخول السوق، وترتيب مراحل البيع، ونظام متابعة لا يترك عميلاً دون رد.",
  },
  {
    title: "استشارات التحول الرقمي للشركات",
    text: "أراجع عملياتك خطوة بخطوة، وأحدد أين يضيع الوقت وهامش الربح، ثم أضع خارطة طريق بالأولويات والمراحل، وأنفّذها دون أن يتوقف العمل.",
  },
  {
    title: "تطبيقات وأنظمة داخلية بـ Lovable",
    text: "لوحات متابعة، وأنظمة CRM، ومنصات حجز، ومواقع بالعربية والإنجليزية، من الفكرة حتى التشغيل.",
  },
];

// Beside the Lovable card, and above the list of what he built with it.
export const arLovable = {
  title: "مواقع وتطبيقات أبنيها بـ Lovable",
  text: "لوحات متابعة، وأنظمة CRM، ومنصات حجز، ومتاجر، ومواقع بالعربية والإنجليزية. أبدأ من الفكرة وأسلّمك النظام وهو يعمل، دون انتظار دورة برمجة طويلة.",
  button: "شاهد مشاريع Lovable",
  listTitle: "أنظمة بنيتها بـ Lovable",
};

export const arBackground = [
  {
    title: "أكثر من 13 عاماً في سوق الأدوية المصري",
    text: "قدت المبيعات والتوزيع على مستوى الجمهورية بمستهدف سنوي 1.2 مليار جنيه وفريق من 24 فرداً. وقبلها قدت المبيعات الحكومية، ومنها مناقصات لوزارة الصحة وهيئة الشراء الموحد بقيمة 100 مليون جنيه، وعملت على مبادرة «100 مليون صحة».",
  },
  {
    title: "خبرة عملية على SAP وأنظمة ERP وCRM",
    text: "أعرف كيف يعمل فريقك على النظام كل يوم، فأبني أتمتة تناسبه ولا تعطّله.",
  },
  {
    title: "مسؤول واحد من البداية إلى النهاية",
    text: "من يضع الخطة هو من يبني النظام ويسلّمه لك.",
  },
];

export const arBackgroundNumbers = [
  { value: "1.2 مليار", unit: "جنيه", label: "مستهدف المبيعات السنوي" },
  { value: "100 مليون", unit: "جنيه", label: "مناقصات حكومية" },
  { value: "24", unit: "فرداً", label: "فريق المبيعات والتوزيع" },
  { value: "13+", unit: "عاماً", label: "في سوق الأدوية المصري" },
];

export const arSelectedProjects = [
  {
    slug: "ai-marketing-ecommerce-automation",
    image: "/images/projects/ai-marketing-ecommerce-automation-v2.webp",
    title: "نظام تسويق ومتجر إلكتروني بالذكاء الاصطناعي",
    text: "تصور توضيحي لمتجر إلكتروني: الأتمتة تنفّذ، والذكاء الاصطناعي يقترح، والإنسان يقرّر، والمقياس هو صافي الربح.",
  },
  {
    slug: "whatsapp-business-sales-agent",
    image: "/images/projects/whatsapp-business-sales-agent.webp",
    title: "وكيل مبيعات على واتساب بزنس",
    text: "يستقبل العميل، ويرشّح المنتج، ويسجّل الطلب، ويتابع الدفع، ويحوّل الشكاوى والمرتجعات إلى موظف.",
  },
  {
    slug: "lead-generation-engine",
    image: "/images/projects/lead-generation-engine.webp",
    title: "محرك توليد العملاء المحتملين",
    text: "يجمع الشركات المناسبة من Google Maps وLinkedIn وApollo، ويكمل بياناتها، ويسلّم قائمة مرتبة لفريق المبيعات كل صباح.",
  },
];

export interface ArLovableProject {
  title: string;
  type: string;
  text: string;
  image: string;
  url?: string;
  private?: boolean;
  caseStudy?: string;
}

export const arLovableProjects: ArLovableProject[] = [
  {
    title: "Crunchy",
    type: "نظام مطاعم",
    text: "نظام طلبات وإدارة مطعم بالعربية والإنجليزية: حسابات العملاء، وتقارير الإدارة، وإقفال يومي تلقائي، وربط مع Google Sheets.",
    image: "/images/lovable/crunchy.webp",
    url: "https://crunchy-food.lovable.app",
  },
  {
    title: "Hegazy Group",
    type: "موقع B2B",
    text: "موقع B2B لتوريد الألومنيوم: كتالوج منتجات لـ 9 قطاعات، وطلب عرض سعر برقم مرجعي وتنبيه بالبريد.",
    image: "/images/lovable/hegazy-website.webp",
    url: "https://hegazygroup-metals.com",
  },
  {
    title: "Hegazy GTM OS",
    type: "نظام CRM",
    text: "نظام CRM خاص للإدارة والمبيعات: تقييم العملاء، والكميات الشهرية بالطن، ومتابعة الإيراد والهامش، وتوقعات 12 شهراً.",
    image: "/images/lovable/hegazy-gtm-card.webp",
    private: true,
  },
  {
    title: "Ai Tasks Solutions",
    type: "إدارة مهام",
    text: "نظام مهام لفرق العمل بالعربية: لكل مهمة مسؤول وموعد ومحادثة، وصلاحيات للمالك والمدير والموظف، وتنبيهات بالبريد، وأرشيف على Google Sheets.",
    image: "/images/lovable/ai-tasks-card.webp",
    private: true,
  },
  {
    title: "Asir Fish Farming",
    type: "منصة مستثمرين",
    text: "منصة شراكة للمستثمرين: حاسبة عوائد، وتوزيع الأرباح، وشرح مرئي للأحواض ودورة المياه، والعقد بلغة بسيطة.",
    image: "/images/lovable/asir-fish.webp",
    url: "https://asir-fish.lovable.app",
  },
  {
    title: "Inspire Pharma",
    type: "عرض تفاعلي",
    text: "عرض تفاعلي لإدارة شركة أدوية: خارطة طريق للتحول بالذكاء الاصطناعي على 12 شهراً.",
    image: "/images/lovable/inspire-pharma.webp",
    url: "https://inspire-ai-digital-transformation.lovable.app",
  },
  {
    title: "Clinical RAG",
    type: "مساعد ذكاء اصطناعي",
    text: "مساعد دراسي مسؤول: يذكر مصدر كل إجابة، ويرفض أسئلة الأدوية والتشخيص. ومعه تطبيق Self Tutor: مهام، ومؤقت تركيز، وتذكيرات.",
    image: "/images/lovable/adhd-card.webp",
    url: "https://adhd-study-flow-friend.lovable.app",
    caseStudy: "/projects/clinical-rag-adhd-study-companion",
  },
  {
    title: "You AI",
    type: "موقع",
    text: "موقع بالعربية والإنجليزية لشركة ذكاء اصطناعي سعودية، فيه تقييم جاهزية وحاسبة عائد.",
    image: "/images/lovable/you-ai.webp",
    url: "https://you-ai.io",
  },
  {
    title: "My Private AI",
    type: "مساعد ذكاء اصطناعي",
    text: "مساعد يجيب من ملفاتك فقط: ترفع PDF أو Word، وتسأل بالعربية، ومع كل إجابة مصدرها من الملف.",
    image: "/images/lovable/my-private-ai.webp",
    url: "https://private-ai-rag.lovable.app",
  },
  {
    title: "AI Marketing Solutions",
    type: "عرض تفاعلي",
    text: "عرض تفاعلي توضيحي: توافق على قرار ميزانية أو ترفضه، وتتابع رحلة الطلب، وتحسب صافي الربح. الأرقام توضيحية.",
    image: "/images/lovable/ai-marketing-card-v2.webp",
    url: "https://ai-marketing-solutions.lovable.app",
  },
  {
    title: "AI Solutions Egypt",
    type: "موقع الشركة",
    text: "موقع شركتي بالعربية والإنجليزية: الخدمات، والقطاعات، ودراسات الحالة.",
    image: "/images/lovable/ai-solutions-egypt.webp",
    url: "https://aisolutions-egypt.com",
  },
];

export const arSteps = [
  {
    title: "المراجعة",
    text: "نحدد أين يضيع الوقت، وأي عملية تستحق الأتمتة أولاً.",
  },
  {
    title: "التصميم",
    text: "مخطط واضح للبيانات والأنظمة، توافق عليه قبل التنفيذ.",
  },
  {
    title: "البناء",
    text: "مسارات العمل والوكلاء على n8n، والتطبيقات على Lovable.",
  },
  { title: "الاختبار", text: "تجربة على بياناتك وعلى حالات الخطأ." },
  {
    title: "التشغيل",
    text: "تسليم النظام وشرحه لفريقك، ثم تحسينه حسب النتائج.",
  },
];

export const MEETUP_POSTER = "/images/capabilities/n8n-architecture.webp";

// Newest first. The meetup has his photo and the talk has his speaker poster; both take the full width.
export const arTalks = [
  {
    date: "25 ديسمبر 2026",
    title: "Claude Community Egypt",
    text: "حضور: لقاء مجتمع Claude في القاهرة.",
    photoAlt:
      "محمد علي بجانب لافتة Claude Community Egypt في القاهرة، 25 ديسمبر 2026",
    links: [],
  },
  {
    date: "31 يوليو 2026",
    title: "n8n Cairo Meetup #2",
    text: "متحدث: «Beyond Chatbots: End-to-End Learning»، وكنت واحداً من 8 مشاركين اختيروا للعرض.",
    image: MEETUP_POSTER,
    links: [
      { label: "صفحة الفعالية", href: "https://luma.com/n8n-qm4x" },
      { label: "المنشور", href: "https://lnkd.in/p/e2RMGsQN" },
    ],
  },
  {
    date: "22 أغسطس 2026",
    title: "Google I/O Extended New Cairo",
    text: "كلمة قصيرة لتقديم جلسة كريم نبيل.",
    links: [
      {
        label: "صفحة الفعالية",
        href: "https://gdg.community.dev/events/details/google-gdg-new-cairo-presents-google-io-extended-new-cairo-1/",
      },
    ],
  },
  {
    date: "من 16 إلى 20 أغسطس 2026",
    title: "هاكاثونات الذكاء الاصطناعي (AI Hackathons)",
    text: "من CREATIVA وITIDA وTIEC مع Orange Digital Center: بنيت مع فريقي مساعداً دراسياً لمن لديهم ADHD.",
    links: [
      {
        label: "المشروع (بالإنجليزية)",
        to: "/projects/clinical-rag-adhd-study-companion",
      },
    ],
  },
] as {
  date: string;
  title: string;
  text: string;
  image?: string;
  photoAlt?: string;
  links: { label: string; href?: string; to?: string }[];
}[];

export const arFaqs: Faq[] = [
  {
    question: "من هو محمد علي مؤسس AI Solutions Egypt؟",
    answer: `محمد علي ${AR_FOUNDER_BIO}`,
  },
  {
    question: "ما الذي يمكن أتمتته في شركتي؟",
    answer:
      "أي عمل متكرر له خطوات ثابتة: الرد على استفسارات العملاء، وتسجيل الطلبات، وحجز المواعيد والتذكير بها، وتحديث المخزون، وتجميع التقارير، ومتابعة العملاء المحتملين. نبدأ بعملية واحدة واضحة، ثم نتوسع بعد أن تثبت نتيجتها.",
  },
  {
    question: "متى تحتاج شركتي إلى مستشار تحول رقمي؟",
    answer:
      "عندما تعمل أنظمتك منفصلة عن بعضها، أو تُجمع التقارير يدوياً، أو تتأخر القرارات لأن البيانات غير جاهزة. دوري أن أحدد الأولويات معك وأنفّذها، لا أن أسلّمك تقريراً فقط.",
  },
  {
    question: "هل أحتاج فريقاً تقنياً داخل شركتي؟",
    answer: "لا. أسلّمك النظام وهو يعمل، وأشرح لفريقك كيف يستخدمه.",
  },
  {
    question: "كيف نبدأ العمل معاً؟",
    answer:
      "تكتب لي على واتساب فأفهم احتياجك، ثم ننفّذ المشروع من خلال AI Solutions Egypt، وأتابعه بنفسي حتى التسليم.",
  },
  {
    question: "في أي دول تعمل؟",
    answer: "مصر والسعودية والإمارات وقطر وفلسطين وتركيا والمغرب.",
  },
  {
    question: "كيف أتواصل مع محمد علي؟",
    answer:
      "واتساب \u200e+20 103 829 0203\u200e، أو البريد moh.ali@aisolutions-egypt.com، أو LinkedIn.",
  },
];

// Direction marks keep the phone number readable on the page; the schema does not need them.
export const faqSchema = (faqs: Faq[], url: string, language: "ar" | "en") => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${url}#faq`,
  inLanguage: language,
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer.replace(/\u200e/g, "") },
  })),
});

export const arLovableSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${AR_HOME_URL}#lovable`,
  name: "أنظمة بنيتها بـ Lovable",
  inLanguage: "ar",
  numberOfItems: arLovableProjects.length,
  itemListElement: arLovableProjects.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "CreativeWork",
      name: project.title,
      genre: project.type,
      description: project.text,
      image: `${SITE_URL}${project.image}`,
      ...(project.url ? { url: project.url } : {}),
    },
  })),
};
