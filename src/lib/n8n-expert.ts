import { SITE_URL } from "@/lib/projects";
import type { Faq } from "@/lib/arabic-content";

// The n8n expert page in Arabic and English (decision P44). Each version is written for its own
// readers, not translated word for word. Texts live in file 07 of the "My Website" folder.
export const N8N_EXPERT_PATHS = {
  en: "/n8n-expert-egypt",
  ar: "/ar/n8n-expert-egypt",
} as const;

export const n8nExpertAlternates = [
  {
    rel: "alternate",
    hrefLang: "en",
    href: `${SITE_URL}${N8N_EXPERT_PATHS.en}`,
  },
  {
    rel: "alternate",
    hrefLang: "ar",
    href: `${SITE_URL}${N8N_EXPERT_PATHS.ar}`,
  },
  {
    rel: "alternate",
    hrefLang: "x-default",
    href: `${SITE_URL}${N8N_EXPERT_PATHS.en}`,
  },
];

interface Item {
  title?: string;
  text: string;
}

export interface N8nExpertContent {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  tagline: string[];
  intro: string;
  ctaPrimary: string;
  ctaSecondary: string;
  whenTitle: string;
  when: string[];
  buildTitle: string;
  build: Item[];
  projectsTitle: string;
  projectsLink: string;
  toolsLabel: string;
  projects: {
    slug: string;
    title: string;
    sector: string;
    text: string;
    tools: string;
  }[];
  hostingTitle: string;
  hosting: string;
  startTitle: string;
  start: Item[];
  whyTitle: string;
  whyImageAlt: string;
  why: string[];
  faqTitle: string;
  faqs: Faq[];
  contactTitle: string;
  contactText: string;
  contactButton: string;
  companyLabel: string;
  companyHref: string;
  homeLabel: string;
}

export const n8nExpert: Record<"en" | "ar", N8nExpertContent> = {
  ar: {
    metaTitle: "خبير أتمتة n8n في مصر: وكلاء واتساب وربط الأنظمة | محمد علي",
    metaDescription:
      "خبير أتمتة n8n في القاهرة: وكلاء واتساب، وربط المتجر والـ CRM، وقوائم عملاء كل صباح. شاهد مشاريع حقيقية بمسارات العمل، وابدأ بنموذج تجريبي مجاني.",
    h1: "خبير أتمتة n8n في مصر",
    tagline: ["وكلاء واتساب", "ربط الأنظمة", "CRM وERP", "القاهرة"],
    intro:
      "أنا محمد علي، خبير أتمتة n8n في القاهرة ومؤسس AI Solutions Egypt. أبني على n8n مسارات عمل ووكلاء ذكاء اصطناعي تنجز العمل المتكرر بدلاً من فريقك: ترد على العملاء، وتسجّل الطلبات، وتجهّز التقارير. سلّمت أكثر من 32 مشروع أتمتة في أكثر من 10 قطاعات و7 دول، وتجد في هذه الصفحة مشاريع حقيقية منها.",
    ctaPrimary: "اطلب نموذجاً تجريبياً مجانياً",
    ctaSecondary: "شاهد المشاريع",
    whenTitle: "متى تحتاج خبير n8n؟",
    when: [
      "أنظمتك لا تتحدث مع بعضها: المتجر في مكان، والـ CRM في مكان، والإكسل بينهما.",
      "استفسارات واتساب وإنستجرام أكثر من قدرة الفريق على الرد.",
      "بدأت بأداة أتمتة أخرى، وتكلفتها تزيد كلما زاد عدد العمليات.",
      "تريد أن تبقى البيانات على سيرفر شركتك.",
      "عندك مسارات n8n تعمل يوماً وتتوقف يوماً، دون تنبيه ولا معالجة للأخطاء.",
    ],
    buildTitle: "ماذا أبني بـ n8n؟",
    build: [
      {
        title: "وكلاء واتساب وإنستجرام وماسنجر",
        text: "يفهم الوكيل رسالة العميل، ويرد بالعربية أو الإنجليزية، ويسجّل الطلب، ويحوّل الحالات الحساسة إلى موظف.",
      },
      {
        title: "قوائم عملاء محتملين كل صباح",
        text: "شركات مناسبة لك، ببيانات مكتملة ومرتبة حسب الأولوية.",
      },
      {
        title: "الحجز والتذكير والمتابعة",
        text: "حجز من واتساب مع مراجعة الجدول لحظياً، وتذكير قبل الموعد.",
      },
      {
        title: "الطلبات والمخزون",
        text: "مزامنة المتجر والمخزن، وتنبيه عند اقتراب نفاد الصنف.",
      },
      {
        title: "المستندات والاجتماعات",
        text: "كشف البنود الخطرة في العقود، وتحويل تسجيل الاجتماع إلى ملخص ومهام.",
      },
      {
        title: "ربط الـ CRM والـ ERP",
        text: "قراءة البيانات من أنظمتك وكتابتها فيها، حتى لا يدخلها فريقك مرتين.",
      },
    ],
    projectsTitle: "مشاريع حقيقية على n8n",
    projectsLink: "مسار العمل والتفاصيل (بالإنجليزية)",
    toolsLabel: "الأدوات",
    projects: [
      {
        slug: "whatsapp-business-sales-agent",
        title: "وكيل مبيعات على واتساب بزنس",
        sector: "تجارة تجزئة",
        text: "يدير المحادثة من الترحيب حتى متابعة الدفع: يرشّح المنتج، ويرد على الاعتراضات، ويسجّل الطلب، ويتذكر العميل العائد وطلباته السابقة. المرتجعات والشكاوى وأسعار الجملة تتحول فوراً إلى موظف.",
        tools: "n8n، وWhatsApp Business API الرسمي، وOpenAI، وSupabase",
      },
      {
        slug: "ai-sales-agent-instagram-messenger",
        title: "وكيل مبيعات على إنستجرام وماسنجر",
        sector: "تجارة تجزئة",
        text: "يفهم النص والرسائل الصوتية وصور المنتجات، ويرد بالعربية والإنجليزية. الأسعار والمخزون من قاعدة البيانات، فلا يعرض منتجاً غير متوفر.",
        tools: "n8n، وOpenAI، وSupabase، وInstagram، وMessenger",
      },
      {
        slug: "lead-generation-engine",
        title: "محرك توليد العملاء المحتملين",
        sector: "مبيعات B2B",
        text: "يبحث عن الشركات المناسبة في Google Maps وLinkedIn وApollo، ويحذف المكرر، ويكمل البيانات، ويكتب سبب ملاءمة كل عميل. القائمة تصل إلى فريق المبيعات كل صباح.",
        tools: "n8n، وApify، وApollo",
      },
      {
        slug: "telegram-study-assistant",
        title: "المساعد الدراسي على تيليجرام",
        sector: "تعليم",
        text: "يحوّل ملف PDF إلى درس وأسئلة، ويصحح إجابات الطالب، ويرسل تقريراً لولي الأمر. عرضته في n8n Cairo Meetup #2، وكنت واحداً من 8 مشاركين اختيروا للعرض.",
        tools: "n8n، وOpenAI، وTelegram",
      },
      {
        slug: "dental-clinic-automation",
        title: "حجز العيادات على واتساب",
        sector: "رعاية صحية",
        text: "حجز من واتساب مع مراجعة جدول العيادة لحظياً، وتأكيد فوري، وتذكير قبل الموعد، ومتابعة بعد العلاج.",
        tools: "n8n، وSupabase، وWhatsApp Business API",
      },
    ],
    hostingTitle: "n8n السحابي أم على سيرفر شركتك؟",
    hosting:
      "النسخة السحابية أسرع في البداية، وصيانتها على n8n. أما التشغيل على سيرفرك فيعطيك تحكماً أكبر في البيانات، ويحتاج إلى من يتابع السيرفر والنسخ الاحتياطي. أرشّح لك الأنسب بعد أن أعرف حجم العمليات وحساسية البيانات.",
    startTitle: "كيف نبدأ؟",
    start: [
      {
        title: "جلسة تحليل",
        text: "نختار عملية واحدة واضحة، ونحدد خطواتها والأنظمة التي تمر بها.",
      },
      { title: "نموذج تجريبي مجاني بنطاق محدد", text: "تراه يعمل قبل أي دفع." },
      { title: "البناء", text: "مسار العمل كاملاً، مع الربط بأنظمتك." },
      { title: "الاختبار", text: "على بياناتك، وعلى حالات الخطأ والتنبيهات." },
      { title: "التسليم", text: "شرح لفريقك، ومتابعة بعد التشغيل." },
    ],
    whyTitle: "لماذا تتعامل معي؟",
    whyImageAlt: "محمد علي متحدثاً في n8n Cairo Meetup #2، 31 يوليو 2026",
    why: [
      "أفهم المبيعات والتشغيل قبل التقنية: أكثر من 13 عاماً في مبيعات وتوزيع الأدوية، وقيادة مبيعات بمستهدف سنوي 1.2 مليار جنيه.",
      "خبرة عملية على SAP وأنظمة ERP وCRM، فأعرف كيف تُدخل البيانات فعلاً كل يوم.",
      "متحدث في n8n Cairo Meetup #2.",
      "أعمل بالعربية والإنجليزية مع شركات في مصر والخليج.",
    ],
    faqTitle: "أسئلة شائعة",
    faqs: [
      {
        question: "ما هو n8n؟",
        answer:
          "منصة أتمتة تربط التطبيقات ببعضها في مسار عمل مرئي، ويمكن أن تضيف إليها نماذج ذكاء اصطناعي. تعمل سحابياً أو على سيرفر خاص بشركتك.",
      },
      {
        question: "كم تكلفة مشروع أتمتة n8n؟",
        answer:
          "تتحدد حسب عدد الأنظمة وخطوات العملية وحجم الاستخدام. نبدأ بجلسة تحليل ونموذج تجريبي مجاني بنطاق محدد، ثم تعرف السعر قبل التنفيذ.",
      },
      {
        question: "هل يمكن ربط n8n بواتساب؟",
        answer:
          "نعم، عبر WhatsApp Business API الرسمي. يستطيع الوكيل أن يرد، ويسجّل الطلب، ويحوّل المحادثة إلى موظف عند الحاجة.",
      },
      {
        question: "هل يعمل n8n مع Odoo أو SAP؟",
        answer:
          "مع Odoo يوجد ربط جاهز داخل n8n. ومع SAP يتم الربط عبر الـ API المتاح في نسختك، ونتأكد من ذلك في جلسة التحليل.",
      },
      {
        question: "هل تعمل مع شركات في السعودية والخليج؟",
        answer:
          "نعم. لدي مشاريع في السعودية والإمارات وقطر، والتواصل بالعربية أو الإنجليزية.",
      },
      {
        question: "كم يستغرق المشروع؟",
        answer:
          "من أسبوعين إلى شهر تقريباً، حسب حجم المشروع وعدد الأنظمة المطلوب ربطها. وتعرف المدة بعد جلسة التحليل وقبل بدء التنفيذ.",
      },
      {
        question: "لمن تكون ملكية مسارات العمل بعد التسليم؟",
        answer:
          "حسب الاتفاق، ولدينا الخياران: أن تعمل المسارات على حساب شركتك وتكون ملكاً لها، أو أن نشغّلها على حسابنا ونتابعها لك. ونحدد الخيار ومدة المتابعة قبل بدء التنفيذ.",
      },
      {
        question: "من ينفّذ المشروع؟",
        answer:
          "أتابعه بنفسي من أول جلسة حتى التسليم، والتنفيذ من خلال شركتي AI Solutions Egypt.",
      },
    ],
    contactTitle: "عندك عملية متكررة؟ جرّب أتمتتها أولاً.",
    contactText:
      "اكتب لي على واتساب سطرين عن العملية، وأخبرك بما يمكن أتمتته ونطاق النموذج التجريبي.",
    contactButton: "ابدأ على واتساب",
    companyLabel: "شركة أتمتة n8n في مصر: AI Solutions Egypt",
    companyHref: "https://aisolutions-egypt.com/services/n8n-automation",
    homeLabel: "الرئيسية",
  },
  en: {
    metaTitle: "n8n Expert in Egypt: AI Agents & Integrations | Mohamed Ali",
    metaDescription:
      "n8n automation expert in Cairo: WhatsApp AI agents, CRM and store integrations, and a daily lead list. See real workflows and start with a free demo.",
    h1: "n8n Automation Expert in Egypt",
    tagline: ["WhatsApp agents", "System integrations", "CRM & ERP", "Cairo"],
    intro:
      "I'm Mohamed Ali, an n8n automation expert in Cairo and the founder of AI Solutions Egypt. I build n8n workflows and AI agents that take repetitive work off your team: they answer customers, log orders and prepare reports. I have delivered 32+ automation projects across 10+ industries and 7 countries, and this page shows real ones.",
    ctaPrimary: "Request a free demo",
    ctaSecondary: "See the projects",
    whenTitle: "When do you need an n8n expert?",
    when: [
      "Your systems don't talk to each other: the store is in one place, the CRM in another, and Excel sits in between.",
      "You get more WhatsApp and Instagram messages than your team can answer.",
      "You started with another automation tool, and the bill grows with every extra task.",
      "You want your data to stay on your company's own server.",
      "Your n8n workflows run one day and stop the next, with no alerts and no error handling.",
    ],
    buildTitle: "What I build with n8n",
    build: [
      {
        title: "WhatsApp, Instagram and Messenger agents",
        text: "The agent understands the customer's message, replies in Arabic or English, logs the order and hands sensitive cases to a person.",
      },
      {
        title: "A lead list every morning",
        text: "Companies that fit you, with complete details, sorted by priority.",
      },
      {
        title: "Booking, reminders and follow-up",
        text: "Booking on WhatsApp with a live check of the schedule, and a reminder before the appointment.",
      },
      {
        title: "Orders and inventory",
        text: "Your store and stock stay in sync, with an alert when an item is running low.",
      },
      {
        title: "Documents and meetings",
        text: "Risky contract clauses flagged, and meeting recordings turned into a summary and tasks.",
      },
      {
        title: "CRM and ERP integration",
        text: "Data is read from your systems and written back to them, so your team never enters it twice.",
      },
    ],
    projectsTitle: "Real n8n projects",
    projectsLink: "See the workflow",
    toolsLabel: "Tools",
    projects: [
      {
        slug: "whatsapp-business-sales-agent",
        title: "WhatsApp Business sales agent",
        sector: "Retail",
        text: "Runs the conversation from the first hello to payment follow-up: it recommends the product, handles objections, logs the order and remembers returning customers and their past orders. Returns, complaints and wholesale prices go straight to a person.",
        tools: "n8n, the official WhatsApp Business API, OpenAI, Supabase",
      },
      {
        slug: "ai-sales-agent-instagram-messenger",
        title: "Instagram and Messenger sales agent",
        sector: "Retail",
        text: "Understands text, voice notes and product photos, and replies in Arabic and English. Prices and stock come from the database, so it never offers an item that isn't available.",
        tools: "n8n, OpenAI, Supabase, Instagram, Messenger",
      },
      {
        slug: "lead-generation-engine",
        title: "Lead generation engine",
        sector: "B2B sales",
        text: "Finds the right companies on Google Maps, LinkedIn and Apollo, removes duplicates, completes their details and writes why each lead is a fit. The list reaches the sales team every morning.",
        tools: "n8n, Apify, Apollo",
      },
      {
        slug: "telegram-study-assistant",
        title: "Telegram study assistant",
        sector: "Education",
        text: "Turns a PDF into a lesson and questions, marks the student's answers and sends a report to the parent. I presented it at n8n Cairo Meetup #2, as one of 8 builders selected for the showcase.",
        tools: "n8n, OpenAI, Telegram",
      },
      {
        slug: "dental-clinic-automation",
        title: "Clinic booking on WhatsApp",
        sector: "Healthcare",
        text: "Booking on WhatsApp with a live check of the clinic's schedule, instant confirmation, a reminder before the visit and follow-up after treatment.",
        tools: "n8n, Supabase, WhatsApp Business API",
      },
    ],
    hostingTitle: "n8n Cloud or your own server?",
    hosting:
      "n8n Cloud is quicker to start, and n8n maintains it for you. Running n8n on your own server gives you more control over your data, but someone has to look after the server and the backups. I recommend one of them once I know your volume and how sensitive the data is.",
    startTitle: "How we start",
    start: [
      {
        title: "Analysis session",
        text: "We pick one clear process and map its steps and the systems it touches.",
      },
      {
        title: "Free demo with a fixed scope",
        text: "You see it working before you pay anything.",
      },
      { title: "Build", text: "The full workflow, connected to your systems." },
      {
        title: "Testing",
        text: "On your data, including error cases and alerts.",
      },
      {
        title: "Handover",
        text: "A walkthrough for your team, and follow-up after launch.",
      },
    ],
    whyTitle: "Why work with me?",
    whyImageAlt: "Mohamed Ali, speaker at n8n Cairo Meetup #2, 31 July 2026",
    why: [
      "I come from sales and operations, not only technology: 13+ years in pharmaceutical sales and distribution, including leading sales against an annual target of EGP 1.2 billion.",
      "Hands-on experience with SAP, ERP and CRM systems, so I know how data is really entered every day.",
      "Speaker at n8n Cairo Meetup #2.",
      "I work in Arabic and English with companies in Egypt and the Gulf.",
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        question: "What is n8n?",
        answer:
          "An automation platform that connects your apps in a visual workflow, and you can add AI models to it. It runs in the cloud or on your company's own server.",
      },
      {
        question: "How much does an n8n automation project cost?",
        answer:
          "It depends on the number of systems, the steps in the process and the volume. We start with an analysis session and a free demo with a fixed scope, and you know the price before any work starts.",
      },
      {
        question: "Can n8n connect to WhatsApp?",
        answer:
          "Yes, through the official WhatsApp Business API. The agent can reply, log the order and pass the conversation to a person when needed.",
      },
      {
        question: "Does n8n work with Odoo or SAP?",
        answer:
          "n8n has a ready-made Odoo connection. SAP is connected through the API available in your version, and we check that in the analysis session.",
      },
      {
        question: "Do you work with companies in Saudi Arabia and the Gulf?",
        answer:
          "Yes. I have projects in Saudi Arabia, the UAE and Qatar, and we can work in Arabic or English.",
      },
      {
        question: "How long does a project take?",
        answer:
          "Roughly two weeks to a month, depending on the size of the project and the number of systems to connect. You know the timeline after the analysis session and before work starts.",
      },
      {
        question: "Who owns the workflows after handover?",
        answer:
          "It is set in the agreement, and both options are available: the workflows run on your company's account and belong to it, or we run them on our account and look after them for you. We agree on the option and the follow-up period before work starts.",
      },
      {
        question: "Who does the work?",
        answer:
          "I follow it myself from the first session to handover, and it is delivered through my company, AI Solutions Egypt.",
      },
    ],
    contactTitle: "Have a repetitive process? Try automating it first.",
    contactText:
      "Send me two lines about it on WhatsApp, and I'll tell you what can be automated and what the free demo would cover.",
    contactButton: "Start on WhatsApp",
    companyLabel: "n8n automation company in Egypt: AI Solutions Egypt",
    companyHref: "https://aisolutions-egypt.com/en/services/n8n-automation",
    homeLabel: "Home",
  },
};

export const n8nExpertSchema = (locale: "en" | "ar") => {
  const c = n8nExpert[locale];
  const url = `${SITE_URL}${N8N_EXPERT_PATHS[locale]}`;
  const home = locale === "ar" ? `${SITE_URL}/ar` : `${SITE_URL}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: c.metaTitle,
        description: c.metaDescription,
        inLanguage: locale,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${url}#service` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: c.h1,
        serviceType: "n8n automation",
        description: c.metaDescription,
        url,
        provider: { "@id": `${SITE_URL}/#person` },
        areaServed: [
          "Egypt",
          "Saudi Arabia",
          "United Arab Emirates",
          "Qatar",
        ].map((name) => ({
          "@type": "Country",
          name,
        })),
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: "https://wa.me/201038290203",
          availableLanguage: ["ar", "en"],
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: c.homeLabel, item: home },
          { "@type": "ListItem", position: 2, name: c.h1, item: url },
        ],
      },
    ],
  };
};
