import type { ExpertContent, ExpertPaths, Locale } from "@/lib/expert-page";

export const PHARMA_EXPERT_PATHS: ExpertPaths = {
  en: "/pharma-ai-consultant-egypt",
  ar: "/ar/pharma-ai-consultant-egypt",
};

// The career facts are the ones in his CV. What the systems do is described as what he builds, and
// every project below says which sector it really comes from.
export const pharmaExpert: Record<Locale, ExpertContent> = {
  ar: {
    share: "pharma",
    serviceType: "AI and automation for pharmaceutical sales and distribution",
    metaTitle: "الذكاء الاصطناعي لمبيعات الأدوية في مصر | محمد علي",
    metaDescription:
      "أتمتة وذكاء اصطناعي لشركات وموزعي الأدوية، من خبير له أكثر من 13 عاماً في مبيعاتها: تقرير كل صباح، وطلبات واتساب، وتنبيه بالمخزون والصلاحية.",
    h1: "الذكاء الاصطناعي لمبيعات الأدوية",
    person: {
      name: "محمد علي",
      role: "مؤسس AI Solutions Egypt",
      alt: "محمد علي، مؤسس AI Solutions Egypt",
    },
    tagline: ["شركات الأدوية", "الموزعون", "مصر والخليج"],
    intro:
      "أنا محمد علي. عملت أكثر من 13 عاماً في مبيعات وتوزيع الأدوية في مصر، وقدت المبيعات على مستوى الجمهورية بمستهدف سنوي 1.2 مليار جنيه. اليوم أبني لفرق المبيعات ما كنت أحتاجه وأنا في مكانهم: تقرير جاهز كل صباح، وطلبات تُسجَّل من واتساب، وتنبيه قبل نفاد الصنف أو انتهاء صلاحيته.",
    ctaPrimary: "اطلب نموذجاً مجانياً",
    ctaSecondary: "شاهد المشاريع",
    whenTitle: "هل يحدث هذا في فريقك؟",
    when: [
      "تقرير المبيعات يصل آخر الشهر، بعد أن يفوت وقت التصرف.",
      "طلبات الصيدليات تصل على واتساب، ثم يعيد الفريق كتابتها على النظام.",
      "الصنف ناقص عند موزع، ومكدّس عند موزع آخر.",
      "الأصناف القريبة من انتهاء الصلاحية لا تظهر إلا وقت الجرد.",
      "المندوب يقضي آخر يومه في كتابة التقارير، لا في متابعة عملائه.",
      "خطة الإنتاج أو الشراء مبنية على توقع قديم.",
    ],
    recordTitle: "جلست في مكانك قبل أن أبني لك",
    record: [
      {
        title: "المبيعات والتوزيع على مستوى الجمهورية",
        text: "كل المنتجات، في قنوات التجزئة والجملة، ومعي 12 مندوب مبيعات و12 سائقاً. ومنها توزيع علاج جديد للارتجاع وجرثومة المعدة في كل المحافظات.",
      },
      {
        title: "المبيعات الحكومية",
        text: "مناقصات وزارة الصحة وهيئة الشراء الموحد، وتوريد علاج فيروس سي لمبادرة «100 مليون صحة»، ومضادات التجلط للتأمين الصحي خلال كورونا.",
      },
      {
        title: "التوقعات والإنتاج",
        text: "ربطت توقعات المبيعات بخطة الإنتاج بمسارات n8n وذكاء اصطناعي، فقلّ نفاد الأصناف والعمل الإداري.",
      },
    ],
    numbers: [
      { value: "1.2 مليار", unit: "جنيه", label: "مستهدف المبيعات السنوي" },
      { value: "100 مليون", unit: "جنيه", label: "مناقصات حكومية" },
      { value: "24", unit: "فرداً", label: "فريق المبيعات والتوزيع" },
      { value: "13+", unit: "عاماً", label: "في سوق الأدوية المصري" },
    ],
    buildTitle: "ماذا أبني لفريق مبيعات الأدوية؟",
    build: [
      {
        title: "تقرير المبيعات كل صباح",
        text: "المبيعات مقابل المستهدف لكل منطقة وصنف وموزع، على لوحة واحدة ورسالة واتساب قبل اجتماع الفريق.",
      },
      {
        title: "وكيل واتساب للطلبات",
        text: "يراجع الرصيد، ويؤكد الطلب، ويسجّله على نظامك. ويحوّل أي سؤال طبي إلى فريقك العلمي.",
      },
      {
        title: "المخزون والصلاحية",
        text: "تنبيه قبل نفاد الصنف، وقائمة بالتشغيلات القريبة من انتهاء الصلاحية، والأقرب انتهاءً يُصرف أولاً.",
      },
      {
        title: "ما بعد زيارة المندوب",
        text: "يرسل المندوب رسالة صوتية، فتتحول إلى تقرير زيارة على الـ CRM وموعد للمتابعة.",
      },
      {
        title: "توقع الطلب",
        text: "توقع لكل صنف من مبيعاتك السابقة، بجانب خطة الإنتاج أو الشراء، وتنبيه عند وجود فرق.",
      },
      {
        title: "المناقصات والتحصيل",
        text: "مواعيد المناقصات ومستنداتها في مكان واحد، وتنبيه قبل استحقاق الشيكات أو تجاوز حد الائتمان.",
      },
    ],
    projectsTitle: "مشاريع حقيقية، قريبة من احتياجك",
    projects: [
      {
        title: "خارطة طريق للذكاء الاصطناعي في Inspire Pharma",
        sector: "شركة أدوية مصرية",
        text: "عرض تفاعلي لإدارة الشركة: التحول بالذكاء الاصطناعي على 12 شهراً، من الأتمتة إلى تدريب الفريق، مع الأثر والمخاطر.",
        tools: "Lovable",
        image: "/images/lovable/inspire-pharma.webp",
        href: "https://inspire-ai-digital-transformation.lovable.app",
      },
      {
        slug: "whatsapp-business-sales-agent",
        title: "وكيل مبيعات على واتساب بزنس",
        sector: "تجارة تجزئة",
        text: "يستقبل الطلب ويسجّله ويتابع الدفع، ويتذكر العميل وطلباته السابقة. نفس المسار يناسب طلبات الصيدليات من الموزع.",
        tools: "n8n، وWhatsApp Business API الرسمي، وOpenAI، وSupabase",
      },
      {
        slug: "orders-inventory-automation",
        title: "أتمتة الطلبات والمخزون",
        sector: "تجارة تجزئة",
        text: "الطلبات والمخزن وبيانات الموردين متزامنة على مدار اليوم، مع اقتراح شراء عندما يقل الرصيد.",
        tools: "n8n، وSupabase",
      },
      {
        title: "Hegazy GTM OS",
        sector: "توريد صناعي",
        text: "نظام CRM للإدارة والمبيعات: تقييم العملاء، والكميات الشهرية، ومتابعة الإيراد والهامش، وتوقعات 12 شهراً.",
        tools: "Lovable",
        image: "/images/lovable/hegazy-gtm-card.webp",
      },
      {
        slug: "clinical-rag-adhd-study-companion",
        title: "Clinical RAG",
        sector: "رعاية صحية",
        text: "مساعد يجيب من مصادر NIMH فقط، ويذكر مصدر كل إجابة، ويرفض أسئلة الأدوية والتشخيص. بنيته مع فريقي في هاكاثون.",
        tools: "RAG، وLovable",
      },
    ],
    noteTitle: "قواعد أمان لا أتنازل عنها",
    note: [
      "الوكيل لا يقدّم نصيحة طبية. أي سؤال عن جرعة أو أثر جانبي يصل فوراً إلى فريقك العلمي.",
      "الأسعار والأرصدة تأتي من نظامك، ولا يخمّنها الذكاء الاصطناعي.",
      "أي محتوى دعائي يراجعه فريقك قبل أن يصل إلى طبيب أو صيدلي.",
      "تعمل المسارات على حسابات شركتك، أو على سيرفرها إذا أردت.",
    ],
    startTitle: "كيف نبدأ؟",
    start: [
      {
        title: "جلسة تحليل",
        text: "نختار بنداً واحداً: التقرير اليومي، أو طلبات واتساب، أو الصلاحية.",
      },
      {
        title: "نموذج تجريبي مجاني بنطاق محدد",
        text: "على عينة من بياناتك، وتراه يعمل قبل أي دفع.",
      },
      {
        title: "البناء والربط",
        text: "مع النظام الذي يعمل عليه فريقك، دون تغييره.",
      },
      {
        title: "تجربة على منطقة واحدة",
        text: "نقارن النتيجة بالطريقة القديمة قبل أن نتوسع.",
      },
      {
        title: "التوسع",
        text: "بقية المناطق، ثم البند التالي.",
      },
    ],
    faqTitle: "أسئلة شائعة",
    faqs: [
      {
        question: "كيف يساعد الذكاء الاصطناعي فريق مبيعات الأدوية؟",
        answer:
          "ينجز العمل المتكرر: تجميع تقرير المبيعات، وتسجيل الطلبات، وتلخيص الزيارات، والتنبيه قبل نفاد الصنف أو انتهاء صلاحيته. ويبقى للمندوب وقت أكبر مع الطبيب والصيدلي.",
      },
      {
        question: "هل يعمل مع SAP أو Odoo أو نظام الموزع؟",
        answer:
          "مع Odoo يوجد ربط جاهز داخل n8n. ومع SAP أو نظام الموزع يتم الربط عبر الـ API المتاح، أو بملف يُصدَّر من النظام كل يوم. ونتأكد من ذلك في جلسة التحليل.",
      },
      {
        question: "هل يرد الوكيل على الأسئلة الطبية؟",
        answer:
          "لا. يرد على الطلبات والأسعار والتوفر من بياناتك، ويحوّل أي سؤال عن الجرعات أو الآثار الجانبية إلى فريقك العلمي.",
      },
      {
        question: "أين تُحفظ بيانات الشركة؟",
        answer:
          "على حسابات شركتك أو على سيرفرها، حسب اختيارك. ولا يصل نموذج الذكاء الاصطناعي إلا إلى البيانات التي تحتاجها المهمة. ونحدد ذلك قبل البدء.",
      },
      {
        question: "كم يستغرق المشروع، وكم يكلف؟",
        answer:
          "من أسبوعين إلى شهر تقريباً، حسب حجم المشروع وعدد الأنظمة المطلوب ربطها. وتعرف المدة والسعر بعد جلسة التحليل وقبل بدء التنفيذ.",
      },
      {
        question: "هل تعمل مع شركات أدوية في السعودية والخليج؟",
        answer:
          "نعم. لدي مشاريع في السعودية والإمارات وقطر، أما خبرتي في مبيعات الأدوية نفسها فكانت في السوق المصري. والتواصل بالعربية أو الإنجليزية.",
      },
      {
        question: "من ينفّذ المشروع؟",
        answer:
          "أتابعه بنفسي من أول جلسة حتى التسليم، والتنفيذ من خلال شركتي AI Solutions Egypt.",
      },
    ],
    contactTitle: "ما أكثر عمل يأخذ وقت فريقك؟",
    contactText:
      "اكتب لي سطرين عنه على واتساب، وأخبرك بما يمكن أتمتته ونطاق النموذج التجريبي.",
    contactButton: "ابدأ على واتساب",
    companyLabel: "الشركة التي تنفّذ المشاريع: AI Solutions Egypt",
    companyHref: "https://aisolutions-egypt.com",
  },
  en: {
    share: "pharma",
    serviceType: "AI and automation for pharmaceutical sales and distribution",
    metaTitle: "Pharma AI Consultant in Egypt: Sales & Supply | Mohamed Ali",
    metaDescription:
      "AI and automation for pharma companies and distributors, by a 13+ year pharma sales leader: daily reports, WhatsApp orders, stock and expiry alerts.",
    h1: "Pharma AI Consultant in Egypt",
    person: {
      name: "Mohamed Ali",
      role: "Founder of AI Solutions Egypt",
      alt: "Mohamed Ali, founder of AI Solutions Egypt",
    },
    tagline: ["Pharma companies", "Distributors", "Egypt & the Gulf"],
    intro:
      "I'm Mohamed Ali. I spent 13+ years in pharmaceutical sales and distribution in Egypt, and led nationwide sales against an annual target of EGP 1.2 billion. Now I build what I needed in that job: a report that is ready every morning, orders logged straight from WhatsApp, and a warning before an item runs out or expires.",
    ctaPrimary: "Request a free demo",
    ctaSecondary: "See the projects",
    whenTitle: "Does this happen in your team?",
    when: [
      "The sales report arrives at the end of the month, when it is too late to act on it.",
      "Pharmacies order on WhatsApp, and the team types every order into the system again.",
      "One distributor is out of stock while another is sitting on too much.",
      "Items close to expiry only show up at stocktaking.",
      "Reps end the day writing reports instead of following up with customers.",
      "The production or purchasing plan is built on an old forecast.",
    ],
    recordTitle: "I did your job before I built for it",
    record: [
      {
        title: "Nationwide sales and distribution",
        text: "The full product range through retail and wholesale, with 12 sales reps and 12 drivers. It included the nationwide distribution of a new therapy for acid reflux and H. pylori.",
      },
      {
        title: "Government sales",
        text: "Ministry of Health and Unified Procurement Authority tenders, hepatitis C treatment for the “100 Million Healthy Lives” campaign, and anticoagulants for Health Insurance during COVID-19.",
      },
      {
        title: "Forecasting and production",
        text: "I linked sales forecasts to the production plan with n8n and AI workflows, which reduced stockouts and administrative work.",
      },
    ],
    numbers: [
      { value: "1.2B", unit: "EGP", label: "Annual sales target" },
      { value: "100M", unit: "EGP", label: "Government tenders" },
      { value: "24", unit: "people", label: "Sales and distribution team" },
      { value: "13+", unit: "years", label: "In the Egyptian pharma market" },
    ],
    buildTitle: "What I build for pharma sales teams",
    build: [
      {
        title: "A sales report every morning",
        text: "Sales against target by territory, product and distributor, on one dashboard and in a WhatsApp message before the team meeting.",
      },
      {
        title: "A WhatsApp agent for orders",
        text: "It checks the stock, confirms the order and logs it in your system. Any medical question goes to your medical team.",
      },
      {
        title: "Stock and expiry",
        text: "A warning before an item runs out, and a list of batches close to expiry, so the earliest to expire ships first.",
      },
      {
        title: "After the rep's visit",
        text: "The rep sends a voice note. It becomes a visit report in the CRM and a date for the next follow-up.",
      },
      {
        title: "Demand forecasts",
        text: "A forecast for each product from your past sales, next to the production or purchasing plan, with an alert when the two drift apart.",
      },
      {
        title: "Tenders and collections",
        text: "Tender dates and documents in one place, and a reminder before cheques fall due or a credit limit is passed.",
      },
    ],
    projectsTitle: "Real projects close to what you need",
    projects: [
      {
        title: "AI roadmap for Inspire Pharma",
        sector: "Egyptian pharma company",
        text: "An interactive briefing for the company's leadership: a 12-month AI transformation, from automation to training the team, with impact and risks.",
        tools: "Lovable",
        image: "/images/lovable/inspire-pharma.webp",
        href: "https://inspire-ai-digital-transformation.lovable.app",
      },
      {
        slug: "whatsapp-business-sales-agent",
        title: "WhatsApp Business sales agent",
        sector: "Retail",
        text: "It takes the order, logs it and follows up on payment, and remembers each customer's past orders. The same flow suits pharmacies ordering from a distributor.",
        tools: "n8n, official WhatsApp Business API, OpenAI, Supabase",
      },
      {
        slug: "orders-inventory-automation",
        title: "Orders and inventory automation",
        sector: "Retail",
        text: "Orders, warehouse and supplier data stay in sync all day, with a purchase suggestion when stock runs low.",
        tools: "n8n, Supabase",
      },
      {
        title: "Hegazy GTM OS",
        sector: "Industrial supply",
        text: "A CRM for management and sales: account scoring, monthly volumes, revenue and margin tracking, and 12-month forecasts.",
        tools: "Lovable",
        image: "/images/lovable/hegazy-gtm-card.webp",
      },
      {
        slug: "clinical-rag-adhd-study-companion",
        title: "Clinical RAG",
        sector: "Healthcare",
        text: "An assistant that answers only from NIMH sources, cites every answer, and refuses questions about medication or diagnosis. Built with my team at a hackathon.",
        tools: "RAG, Lovable",
      },
    ],
    noteTitle: "Safety rules I don't bend",
    note: [
      "The agent never gives medical advice. A question about a dose or a side effect goes straight to your medical team.",
      "Prices and stock come from your system. The AI never guesses them.",
      "Your team reviews any promotional content before it reaches a doctor or a pharmacist.",
      "The workflows run on your company's accounts, or on its own server if you prefer.",
    ],
    startTitle: "How we start",
    start: [
      {
        title: "Analysis session",
        text: "We pick one item: the daily report, WhatsApp orders or expiry.",
      },
      {
        title: "A free demo with a defined scope",
        text: "On a sample of your data. You see it work before you pay anything.",
      },
      {
        title: "Build and connect",
        text: "With the system your team already uses, without replacing it.",
      },
      {
        title: "Try it in one territory",
        text: "We compare the result with the old way before we expand.",
      },
      { title: "Expand", text: "The other territories, then the next item." },
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        question: "How does AI help a pharma sales team?",
        answer:
          "It takes over the repetitive work: putting the sales report together, logging orders, summarising visits, and warning you before an item runs out or expires. Reps get more time with doctors and pharmacists.",
      },
      {
        question: "Does it work with SAP, Odoo or our distributor's system?",
        answer:
          "Odoo has a ready connection in n8n. With SAP or a distributor's system, we connect through the API it offers, or through a file exported from it every day. We confirm this in the analysis session.",
      },
      {
        question: "Does the agent answer medical questions?",
        answer:
          "No. It answers about orders, prices and availability from your data, and passes any question about doses or side effects to your medical team.",
      },
      {
        question: "Where is our data kept?",
        answer:
          "On your company's accounts or on its own server, as you choose. The AI model only reaches the data the task needs. We agree on this before we start.",
      },
      {
        question: "How long does a project take, and what does it cost?",
        answer:
          "About two weeks to a month, depending on its size and how many systems it connects. You know the time and the price after the analysis session, before any work starts.",
      },
      {
        question:
          "Do you work with pharma companies in Saudi Arabia and the Gulf?",
        answer:
          "Yes. I have projects in Saudi Arabia, the UAE and Qatar. My pharma sales experience itself is in the Egyptian market. We can work in Arabic or English.",
      },
      {
        question: "Who does the work?",
        answer:
          "I lead it myself from the first session to handover, and it is delivered through my company, AI Solutions Egypt.",
      },
    ],
    contactTitle: "What takes most of your team's time?",
    contactText:
      "Send me two lines about it on WhatsApp, and I'll tell you what can be automated and what the demo would cover.",
    contactButton: "Start on WhatsApp",
    companyLabel: "The company behind the projects: AI Solutions Egypt",
    companyHref: "https://aisolutions-egypt.com",
  },
};
