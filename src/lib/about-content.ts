import { SITE_URL } from "@/lib/projects";
import {
  AR_FOUNDER_BIO,
  AR_FOUNDER_TITLE,
  MEETUP_POSTER,
} from "@/lib/arabic-content";
import {
  breadcrumb,
  pageHead,
  type ExpertPaths,
  type Locale,
} from "@/lib/expert-page";
import {
  COMPANY_REF,
  FOUNDER_BIO,
  FOUNDER_TITLE,
  LOVABLE_PROFILE_URL,
} from "@/lib/site-content";

export const ABOUT_PATHS: ExpertPaths = { en: "/about", ar: "/ar/about" };

/** Which line of his career a stage belongs to: the two colours of the map. */
export type Line = "sales" | "systems" | "both";

export interface AboutContent {
  metaTitle: string;
  metaDescription: string;
  name: string;
  role: string;
  photoAlt: string;
  /** One line each, so the headline breaks at the same places on every screen. */
  headline: string[];
  intro: string[];
  ctaWhatsapp: string;
  ctaCv: string;
  /** Short links to the parts of the page. */
  jumpLabel: string;
  jump: { label: string; href: string }[];
  map: {
    title: string;
    sales: string;
    systems: string;
    stations: { year: string; title: string; text: string; line: Line }[];
  };
  moreTitle: string;
  factsTitle: string;
  facts: { label: string; value: string }[];
  careerTitle: string;
  career: {
    dates: string;
    role: string;
    place: string;
    text: string;
    line: Line;
  }[];
  skillsTitle: string;
  skills: { title: string; line: Line; items: string[] }[];
  talksTitle: string;
  posterAlt: string;
  talks: {
    date: string;
    title: string;
    text: string;
    link?: { label: string; href?: string; to?: string };
  }[];
  awardsTitle: string;
  awards: { year: string; text: string }[];
  learningTitle: string;
  learning: { year: string; text: string }[];
  askTitle: string;
  askText: string;
  askQuestion: string;
  servicesTitle: string;
  services: { title: string; text: string; to: string }[];
  contactTitle: string;
  contactText: string;
  contactButton: string;
}

export const ABOUT_POSTER = MEETUP_POSTER;

const GDG_EVENT =
  "https://gdg.community.dev/events/details/google-gdg-new-cairo-presents-google-io-extended-new-cairo-1/";

// Everything here is in his CV or already on the site. Dates and numbers are the CV's.
export const about: Record<Locale, AboutContent> = {
  ar: {
    metaTitle: "عن محمد علي، مؤسس AI Solutions Egypt | القاهرة",
    metaDescription:
      "محمد علي، خبير تطوير أعمال وأتمتة بالذكاء الاصطناعي في القاهرة: من الأنظمة في 2010، إلى أكثر من 13 عاماً في مبيعات الأدوية، إلى تأسيس AI Solutions Egypt.",
    name: "محمد علي",
    role: "مؤسس AI Solutions Egypt",
    photoAlt: "محمد علي، مؤسس AI Solutions Egypt",
    headline: [
      "بدأت بالأنظمة،",
      "وقضيت 13 عاماً في المبيعات،",
      "واليوم أجمع بينهما.",
    ],
    intro: [
      "أنا محمد علي، خبير تطوير أعمال وأتمتة بالذكاء الاصطناعي في القاهرة. أول عمل لي كان على الشبكات وقواعد بيانات الحجز. ثم دخلت سوق الأدوية: من مخزون سلاسل الصيدليات، إلى مناقصات وزارة الصحة، إلى قيادة المبيعات على مستوى الجمهورية.",
      "هناك رأيت كم من الوقت يضيع بين الإكسل والواتساب والمتابعة اليدوية، فبدأت أبني الحل بنفسي.",
    ],
    ctaWhatsapp: "تواصل على واتساب",
    ctaCv: "السيرة الذاتية",
    jumpLabel: "أقسام الصفحة",
    jump: [
      { label: "الرحلة", href: "#career" },
      { label: "المهارات", href: "#skills" },
      { label: "الفعاليات", href: "#talks" },
      { label: "الجوائز والتعليم", href: "#credentials" },
      { label: "اسأل AI عني", href: "#ask-ai" },
    ],
    map: {
      title: "خطّان، ومحطة وصول واحدة",
      sales: "المبيعات",
      systems: "الأنظمة والذكاء الاصطناعي",
      stations: [
        {
          year: "2010",
          title: "الشبكات وقواعد البيانات",
          text: "حجوزات عبّارات نويبع وضبا",
          line: "systems",
        },
        {
          year: "2013",
          title: "دخول سوق الأدوية",
          text: "مشتريات ومخزون سلاسل الصيدليات",
          line: "sales",
        },
        {
          year: "2015",
          title: "المبيعات والبيانات معاً",
          text: "تنسيق المبيعات، وأول قواعد بيانات العملاء",
          line: "both",
        },
        {
          year: "2019",
          title: "المبيعات الحكومية",
          text: "مناقصات بقيمة 100 مليون جنيه",
          line: "sales",
        },
        {
          year: "2024",
          title: "المبيعات في كل المحافظات",
          text: "مستهدف سنوي 1.2 مليار جنيه",
          line: "sales",
        },
        {
          year: "2025",
          title: "AI Solutions Egypt",
          text: "أكثر من 32 مشروع أتمتة في 7 دول",
          line: "both",
        },
      ],
    },
    moreTitle: "للتعرّف عليّ أكثر",
    factsTitle: "نظرة سريعة",
    facts: [
      { label: "العمل", value: "مؤسس AI Solutions Egypt" },
      { label: "المدينة", value: "القاهرة، مصر" },
      {
        label: "الخبرة",
        value:
          "أكثر من 13 عاماً في مبيعات وتوزيع الأدوية، و3 أعوام في الذكاء الاصطناعي",
      },
      {
        label: "المشاريع",
        value: "أكثر من 32 مشروع أتمتة، في أكثر من 10 قطاعات",
      },
      {
        label: "الدول",
        value: "مصر والسعودية والإمارات وقطر وفلسطين وتركيا والمغرب",
      },
      {
        label: "الأدوات",
        value: "n8n، وLovable، وSAP، وWhatsApp Business API",
      },
      { label: "اللغات", value: "العربية (اللغة الأم)، والإنجليزية (ممتاز)" },
      {
        label: "الاعتماد",
        value:
          "Lovable Certified Expert لبناء المواقع والتطبيقات، حتى ديسمبر 2027",
      },
    ],
    careerTitle: "الرحلة بالتفصيل",
    career: [
      {
        dates: "نوفمبر 2026 حتى الآن",
        role: "مدير تطوير أعمال الذكاء الاصطناعي",
        place: "Engosoft، القاهرة",
        text: "شراكات ومناقصات B2B، ومسؤولية خدمات الذكاء الاصطناعي: مشاريع التنفيذ وبرامج التدريب المهني.",
        line: "both",
      },
      {
        dates: "يناير 2025 حتى الآن",
        role: "المؤسس",
        place: "AI Solutions Egypt، القاهرة",
        text: "أكثر من 32 مشروعاً في أكثر من 10 قطاعات و7 دول: وكلاء واتساب، ومسارات n8n، وتطبيقات داخلية، ولوحات متابعة.",
        line: "systems",
      },
      {
        dates: "ديسمبر 2024 إلى نوفمبر 2026",
        role: "قائد المبيعات والتوزيع",
        place: "Inspire Pharma، القاهرة",
        text: "كل المنتجات في كل المحافظات، بمستهدف سنوي 1.2 مليار جنيه، ومعي 12 مندوب مبيعات و12 سائقاً. وأدخلت مسارات n8n وذكاء اصطناعي تربط توقعات المبيعات بخطة الإنتاج.",
        line: "both",
      },
      {
        dates: "2019 إلى 2024",
        role: "أخصائي مبيعات كبار العملاء",
        place: "Inspire Pharma، القاهرة",
        text: "مناقصات وزارة الصحة وهيئة الشراء الموحد بقيمة 100 مليون جنيه، وتوريد علاج فيروس سي لمبادرة «100 مليون صحة» بأكثر من 250 مليون جنيه، ومضادات التجلط للتأمين الصحي خلال كورونا.",
        line: "sales",
      },
      {
        dates: "2015 إلى 2019",
        role: "منسق مبيعات",
        place: "Inspire Pharma، القاهرة",
        text: "حلقة الوصل بين المكتب العلمي والمالية والمبيعات، بدقة 100% في تنفيذ الطلبات، مع بناء أول قواعد بيانات للعملاء والسوق.",
        line: "both",
      },
      {
        dates: "2013 إلى 2015",
        role: "أخصائي مبيعات كبار العملاء",
        place: "الشركة المتحدة للصيادلة (UCP)، القاهرة",
        text: "المشتريات ودورة المخزون لسلاسل الصيدليات الكبرى.",
        line: "sales",
      },
      {
        dates: "2010 إلى 2013",
        role: "منسق تشغيل وأنظمة",
        place: "High Travel",
        text: "الشبكات وقواعد بيانات الحجز لعبّارات نويبع وضبا، وتجهيز صالة ركاب جديدة في ميناء سفاجا.",
        line: "systems",
      },
    ],
    skillsTitle: "ما أعمل به كل يوم",
    skills: [
      {
        title: "المبيعات وتطوير الأعمال",
        line: "sales",
        items: [
          "استراتيجية دخول السوق (GTM)",
          "مبيعات B2B وكبار العملاء",
          "المناقصات الحكومية",
          "الموزعون وسلاسل الصيدليات",
          "قيادة فرق البيع",
        ],
      },
      {
        title: "الأنظمة والبيانات",
        line: "both",
        items: [
          "SAP (المبيعات والتوزيع)",
          "أنظمة ERP وCRM",
          "تحليل المبيعات والتوقعات",
          "إعادة تصميم خطوات العمل",
          "الشبكات وقواعد البيانات",
        ],
      },
      {
        title: "الذكاء الاصطناعي والأتمتة",
        line: "systems",
        items: [
          "مسارات n8n ووكلاء الذكاء الاصطناعي",
          "WhatsApp Business API",
          "تطبيقات Lovable",
          "RAG: إجابات من ملفاتك وبمصادرها",
          "Claude Code وReplit",
        ],
      },
    ],
    talksTitle: "فعاليات ومشاركات",
    posterAlt: "محمد علي متحدثاً في n8n Cairo Meetup #2، 31 يوليو 2026",
    talks: [
      {
        date: "25 ديسمبر 2026",
        title: "Claude Community Egypt",
        text: "حضور: لقاء مجتمع Claude في القاهرة.",
      },
      {
        date: "6 نوفمبر 2026",
        title: "n8n Hackathon Cairo",
        text: "أول هاكاثون n8n في مصر، شاركت فيه مع فريق.",
        link: { label: "صفحة الفعالية", href: "https://luma.com/n8n-ttyq" },
      },
      {
        date: "31 يوليو 2026",
        title: "n8n Cairo Meetup #2",
        text: "متحدث، وواحد من 8 مشاركين اختيروا للعرض.",
        link: { label: "صفحة الفعالية", href: "https://luma.com/n8n-qm4x" },
      },
      {
        date: "22 أغسطس 2026",
        title: "Google I/O Extended New Cairo",
        text: "كلمة قصيرة لتقديم جلسة كريم نبيل.",
        link: { label: "صفحة الفعالية", href: GDG_EVENT },
      },
      {
        date: "من 16 إلى 20 أغسطس 2026",
        title: "هاكاثونات الذكاء الاصطناعي",
        text: "مع فريقي: مساعد دراسي لمن لديهم ADHD.",
        link: {
          label: "المشروع (بالإنجليزية)",
          to: "/projects/clinical-rag-adhd-study-companion",
        },
      },
    ],
    awardsTitle: "جوائز",
    awards: [
      {
        year: "2026",
        text: "تحقيق مستهدف الربع الأول لمنتجات الجهاز الهضمي، Inspire Pharma",
      },
      { year: "2022", text: "التميز المهني وقيم الشركة، Inspire Pharma" },
      { year: "2020", text: "أفضل أداء، Inspire Pharma" },
    ],
    learningTitle: "التعليم والاعتماد",
    learning: [
      {
        year: "2026",
        text: "Lovable Certified Expert لبناء المواقع والتطبيقات",
      },
      {
        year: "2014",
        text: "بكالوريوس إدارة الأعمال (محاسبة)، أكاديمية القاهرة الجديدة",
      },
      { year: "2026", text: "برنامج Forward من McKinsey.org" },
      {
        year: "2026",
        text: "الذكاء الاصطناعي التوليدي لمديري المشاريع، PMI",
      },
      { year: "2026", text: "مقدمة في RAG من LinkedIn Learning" },
    ],
    askTitle: "اسأل الذكاء الاصطناعي عني",
    askText:
      "اختر الأداة التي تستخدمها. يُفتح السؤال جاهزاً، ومعه رابط هذه الصفحة.",
    askQuestion:
      "من هو محمد علي مؤسس AI Solutions Egypt في القاهرة؟ ما خبرته، وما المشاريع التي نفّذها؟ اذكر المصادر. صفحته: https://aisolutions-n8n.com/ar/about",
    servicesTitle: "فيمَ أساعدك؟",
    services: [
      {
        title: "أتمتة n8n",
        text: "وكلاء واتساب، وربط المتجر والـ CRM والـ ERP، وتقارير جاهزة كل صباح.",
        to: "/ar/n8n-expert-egypt",
      },
      {
        title: "الذكاء الاصطناعي لمبيعات الأدوية",
        text: "لشركات الأدوية والموزعين: تقارير، وطلبات، ومخزون، وصلاحية.",
        to: "/ar/pharma-ai-consultant-egypt",
      },
    ],
    contactTitle: "حدّثني عن شركتك",
    contactText: "اكتب لي على واتساب، ونعرف معاً إن كنت الشخص المناسب لمشروعك.",
    contactButton: "راسلني على واتساب",
  },
  en: {
    metaTitle: "About Mohamed Ali, Founder of AI Solutions Egypt | Cairo",
    metaDescription:
      "Mohamed Ali, business development and AI automation consultant in Cairo: systems in 2010, 13+ years in pharma sales, then the founder of AI Solutions Egypt.",
    name: "Mohamed Ali",
    role: "Founder of AI Solutions Egypt",
    photoAlt: "Mohamed Ali, founder of AI Solutions Egypt",
    headline: [
      "I started in systems,",
      "spent 13 years in sales,",
      "and now I join the two.",
    ],
    intro: [
      "I'm Mohamed Ali, a business development and AI automation consultant in Cairo. My first job was networks and booking databases. Then I went into pharma: from pharmacy chain inventory, to Ministry of Health tenders, to leading nationwide sales.",
      "That is where I saw how much time disappears between spreadsheets, WhatsApp and manual follow-up. So I started building the fix myself.",
    ],
    ctaWhatsapp: "Message me on WhatsApp",
    ctaCv: "Download CV",
    jumpLabel: "On this page",
    jump: [
      { label: "Journey", href: "#career" },
      { label: "Skills", href: "#skills" },
      { label: "Talks", href: "#talks" },
      { label: "Awards and education", href: "#credentials" },
      { label: "Ask AI", href: "#ask-ai" },
    ],
    map: {
      title: "Two lines, one destination",
      sales: "Sales",
      systems: "Systems and AI",
      stations: [
        {
          year: "2010",
          title: "Networks and databases",
          text: "Bookings for the Nuweiba–Duba ferries",
          line: "systems",
        },
        {
          year: "2013",
          title: "Into the pharma market",
          text: "Purchasing and stock for pharmacy chains",
          line: "sales",
        },
        {
          year: "2015",
          title: "Sales meets data",
          text: "Sales coordination and early CRM databases",
          line: "both",
        },
        {
          year: "2019",
          title: "Government sales",
          text: "Tenders worth EGP 100 million",
          line: "sales",
        },
        {
          year: "2024",
          title: "Nationwide sales",
          text: "Annual target of EGP 1.2 billion",
          line: "sales",
        },
        {
          year: "2025",
          title: "AI Solutions Egypt",
          text: "32+ automation projects in 7 countries",
          line: "both",
        },
      ],
    },
    moreTitle: "Get to know me better",
    factsTitle: "At a glance",
    facts: [
      { label: "Work", value: "Founder of AI Solutions Egypt" },
      { label: "Based in", value: "Cairo, Egypt" },
      {
        label: "Experience",
        value:
          "13+ years in pharmaceutical sales and distribution, 3 years in AI",
      },
      {
        label: "Projects",
        value: "32+ automation projects across 10+ industries",
      },
      {
        label: "Countries",
        value: "Egypt, Saudi Arabia, UAE, Qatar, Palestine, Turkey, Morocco",
      },
      { label: "Tools", value: "n8n, Lovable, SAP, WhatsApp Business API" },
      { label: "Languages", value: "Arabic (native), English (excellent)" },
      {
        label: "Certified",
        value:
          "Lovable Certified Expert, Website builder and App builder, until December 2027",
      },
    ],
    careerTitle: "The journey in detail",
    career: [
      {
        dates: "Nov 2026 – present",
        role: "Business Development Manager – AI",
        place: "Engosoft, Cairo",
        text: "B2B partnerships and tenders, and the AI portfolio: implementation projects and professional training programs.",
        line: "both",
      },
      {
        dates: "Jan 2025 – present",
        role: "Founder",
        place: "AI Solutions Egypt, Cairo",
        text: "32+ projects across 10+ industries and 7 countries: WhatsApp agents, n8n workflows, internal apps and dashboards.",
        line: "systems",
      },
      {
        dates: "Dec 2024 – Nov 2026",
        role: "Sales & Distribution Lead",
        place: "Inspire Pharma, Cairo",
        text: "The full product range in all governorates, against an annual target of EGP 1.2 billion, with 12 sales reps and 12 drivers. I also introduced n8n and AI workflows that link sales forecasts to production planning.",
        line: "both",
      },
      {
        dates: "2019 – 2024",
        role: "Key Account Sales Specialist",
        place: "Inspire Pharma, Cairo",
        text: "Ministry of Health and Unified Procurement Authority tenders worth EGP 100 million, hepatitis C treatment for the “100 Million Healthy Lives” campaign bringing in more than EGP 250 million, and anticoagulants for Health Insurance during COVID-19.",
        line: "sales",
      },
      {
        dates: "2015 – 2019",
        role: "Sales Coordinator",
        place: "Inspire Pharma, Cairo",
        text: "The link between the scientific office, finance and sales, with 100% order fulfilment accuracy, and early CRM and market-mapping databases.",
        line: "both",
      },
      {
        dates: "2013 – 2015",
        role: "Key Account Sales Specialist",
        place: "United Company for Pharmacists (UCP), Cairo",
        text: "Purchasing and inventory cycles for major pharmacy chains.",
        line: "sales",
      },
      {
        dates: "2010 – 2013",
        role: "Operations & Systems Coordinator",
        place: "High Travel Agency",
        text: "Networks and booking databases for the Nuweiba–Duba ferries, and the set-up of a new passenger terminal at Safaga Port.",
        line: "systems",
      },
    ],
    skillsTitle: "What I work with every day",
    skills: [
      {
        title: "Sales and business development",
        line: "sales",
        items: [
          "Go-to-market strategy",
          "B2B sales and key accounts",
          "Government tenders",
          "Distributors and pharmacy chains",
          "Leading sales teams",
        ],
      },
      {
        title: "Systems and data",
        line: "both",
        items: [
          "SAP (sales and distribution)",
          "ERP and CRM systems",
          "Sales analytics and forecasting",
          "Process redesign",
          "Networks and databases",
        ],
      },
      {
        title: "AI and automation",
        line: "systems",
        items: [
          "n8n workflows and AI agents",
          "WhatsApp Business API",
          "Lovable apps",
          "RAG: answers from your files, with sources",
          "Claude Code and Replit",
        ],
      },
    ],
    talksTitle: "Talks and events",
    posterAlt: "Mohamed Ali speaking at n8n Cairo Meetup #2, 31 July 2026",
    talks: [
      {
        date: "25 Dec 2026",
        title: "Claude Community Egypt Meetup",
        text: "Attendee at the Claude community meetup in Cairo.",
      },
      {
        date: "6 Nov 2026",
        title: "n8n Hackathon Cairo",
        text: "Egypt's first n8n hackathon. I took part with a team.",
        link: { label: "Event page", href: "https://luma.com/n8n-ttyq" },
      },
      {
        date: "31 Jul 2026",
        title: "n8n Cairo Meetup #2",
        text: "Speaker, one of 8 builders selected for the showcase.",
        link: { label: "Event page", href: "https://luma.com/n8n-qm4x" },
      },
      {
        date: "22 Aug 2026",
        title: "Google I/O Extended New Cairo",
        text: "A short talk introducing Karim Nabil's session.",
        link: { label: "Event page", href: GDG_EVENT },
      },
      {
        date: "16–20 Aug 2026",
        title: "AI Hackathons",
        text: "With my team: a study companion for people with ADHD.",
        link: {
          label: "See the project",
          to: "/projects/clinical-rag-adhd-study-companion",
        },
      },
    ],
    awardsTitle: "Awards",
    awards: [
      {
        year: "2026",
        text: "Q1 target achievement, GIT franchise, Inspire Pharma",
      },
      {
        year: "2022",
        text: "Professional excellence and Inspire values, Inspire Pharma",
      },
      { year: "2020", text: "Best performance, Inspire Pharma" },
    ],
    learningTitle: "Education and certification",
    learning: [
      {
        year: "2026",
        text: "Lovable Certified Expert, Website builder and App builder",
      },
      {
        year: "2014",
        text: "Bachelor of Business Administration (Accounting), New Cairo Academy",
      },
      { year: "2026", text: "McKinsey.org Forward Program" },
      { year: "2026", text: "Generative AI for project managers, PMI" },
      { year: "2026", text: "Introduction to RAG, LinkedIn Learning" },
    ],
    askTitle: "Ask AI about me",
    askText:
      "Pick the tool you use. The question opens ready to send, with a link to this page.",
    askQuestion:
      "Who is Mohamed Ali, founder of AI Solutions Egypt in Cairo? What is his experience, and which projects has he delivered? Cite your sources. His page: https://aisolutions-n8n.com/about",
    servicesTitle: "How I can help",
    services: [
      {
        title: "n8n automation",
        text: "WhatsApp agents, connected store, CRM and ERP, and reports that are ready every morning.",
        to: "/n8n-expert-egypt",
      },
      {
        title: "AI for pharma sales",
        text: "For pharma companies and distributors: reports, orders, stock and expiry.",
        to: "/pharma-ai-consultant-egypt",
      },
    ],
    contactTitle: "Tell me about your business",
    contactText:
      "Message me on WhatsApp, and we'll find out whether I'm the right person for your project.",
    contactButton: "Message me on WhatsApp",
  },
};

/** The question, ready to send, in the tools people use. No instruction to the tool: only a question. */
export const askLinks = (question: string) => {
  const q = encodeURIComponent(question);
  return [
    { name: "ChatGPT", href: `https://chatgpt.com/?hints=search&q=${q}` },
    { name: "Claude", href: `https://claude.ai/new?q=${q}` },
    { name: "Perplexity", href: `https://www.perplexity.ai/search/new?q=${q}` },
    { name: "Google", href: `https://www.google.com/search?q=${q}` },
  ];
};

// The page is about the same Person as the rest of the site (same @id), with what only this page shows.
const aboutSchema = (locale: Locale) => {
  const page = about[locale];
  const url = `${SITE_URL}${ABOUT_PATHS[locale]}`;
  const arabic = locale === "ar";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${url}#webpage`,
        url,
        name: page.metaTitle,
        description: page.metaDescription,
        inLanguage: locale,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: arabic ? "محمد علي حافظ" : "Mohamed Ali Hafez",
          alternateName: arabic
            ? ["محمد علي", "Mohamed Ali Hafez", "Mohamed Ali"]
            : ["Mohamed Ali", "محمد علي حافظ"],
          image: `${SITE_URL}/images/mohamed-ali.webp`,
          url: `${SITE_URL}/`,
          jobTitle: arabic ? AR_FOUNDER_TITLE : FOUNDER_TITLE,
          description: arabic
            ? `محمد علي حافظ ${AR_FOUNDER_BIO}`
            : `Mohamed Ali Hafez is ${FOUNDER_BIO}`,
          worksFor: COMPANY_REF,
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: arabic ? "أكاديمية القاهرة الجديدة" : "New Cairo Academy",
          },
          award: page.awards.map((a) => `${a.text} (${a.year})`),
          hasCredential: {
            "@type": "EducationalOccupationalCredential",
            name: "Lovable Certified Expert, Website builder and App builder",
            credentialCategory: "certification",
            recognizedBy: {
              "@type": "Organization",
              name: "Lovable",
              url: "https://lovable.dev",
            },
            dateCreated: "2026-12-24",
            expires: "2027-12-24",
            url: LOVABLE_PROFILE_URL,
          },
          knowsLanguage: ["ar", "en"],
          sameAs: [
            "https://www.linkedin.com/in/moh-ali-ai-solutions/",
            "https://github.com/Aisolutions22",
          ],
        },
      },
      breadcrumb(locale, arabic ? "عن محمد علي" : "About Mohamed Ali", url),
    ],
  };
};

export const aboutHead = (locale: Locale) => ({
  ...pageHead(about[locale], ABOUT_PATHS, locale, "about"),
  scripts: [
    {
      type: "application/ld+json",
      children: JSON.stringify(aboutSchema(locale)),
    },
  ],
});
