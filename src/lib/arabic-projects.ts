import { arLovableProjects } from "@/lib/arabic-content";
import { breadcrumb, pageHead, type ExpertPaths } from "@/lib/expert-page";
import { arShownOfTotal, TOTAL_PROJECTS } from "@/lib/project-count";
import { getProjectBySlug, SITE_URL } from "@/lib/projects";

export const PROJECTS_PATHS: ExpertPaths = {
  en: "/projects",
  ar: "/ar/projects",
};

/** What the visitor is looking for, not which tool was used. */
export const arProjectGroups = {
  sales: "مبيعات وعملاء",
  operations: "تشغيل وإدارة",
  health: "صحة وتعليم",
  web: "مواقع وعروض تفاعلية",
} as const;

export type ProjectGroup = keyof typeof arProjectGroups;

export interface ArProject {
  id: string;
  title: string;
  type: string;
  text: string;
  image: string;
  group: ProjectGroup;
  tool: "n8n" | "Lovable";
  /** Its page on this site (in English). */
  to?: string | undefined;
  /** The live site, when it is public. */
  url?: string | undefined;
  private?: boolean | undefined;
}

// The n8n case studies in Arabic. Clinical RAG is one of the ten too; its card comes from the
// Lovable list below, because that one also has the live app.
const automation = (
  [
    {
      slug: "ai-marketing-ecommerce-automation",
      title: "نظام تسويق ومتجر إلكتروني بالذكاء الاصطناعي",
      type: "تسويق ومتاجر",
      text: "يربط المتجر (Shopify أو WooCommerce) بوكلاء ذكاء اصطناعي تكتب الحملات وتجدولها، وترد على المهتمين، وتعرض الإيراد وتكلفة العميل في لوحة واحدة.",
      group: "sales",
    },
    {
      slug: "whatsapp-business-sales-agent",
      title: "وكيل مبيعات على واتساب بزنس",
      type: "تجارة تجزئة",
      text: "يستقبل العميل، ويرشّح المنتج، ويسجّل الطلب، ويتابع الدفع، ويحوّل الشكاوى والمرتجعات إلى موظف.",
      group: "sales",
    },
    {
      slug: "ai-sales-agent-instagram-messenger",
      title: "وكيل مبيعات على إنستجرام وماسنجر",
      type: "تجارة تجزئة",
      text: "يفهم النص والرسائل الصوتية وصور المنتجات، ويرد بالعربية والإنجليزية، ولا يعرض منتجاً غير متوفر.",
      group: "sales",
    },
    {
      slug: "lead-generation-engine",
      title: "محرك توليد العملاء المحتملين",
      type: "مبيعات B2B",
      text: "يجمع الشركات المناسبة من Google Maps وLinkedIn وApollo، ويكمل بياناتها، ويسلّم قائمة مرتبة لفريق المبيعات كل صباح.",
      group: "sales",
    },
    {
      slug: "orders-inventory-automation",
      title: "أتمتة الطلبات والمخزون",
      type: "تجارة تجزئة",
      text: "الطلبات والمخزن وبيانات الموردين متزامنة على مدار اليوم، مع اقتراح شراء عندما يقل الرصيد، وتحديث حالة الطلب للعميل.",
      group: "operations",
    },
    {
      slug: "contracts-risk-management",
      title: "مراجعة العقود وكشف المخاطر",
      type: "قانوني ومشتريات",
      text: "يقرأ العقد بنداً بنداً، ويحدد البنود الخطرة مثل المسؤولية المفتوحة والتجديد التلقائي، ويشرحها بلغة بسيطة، ويرسلها إلى المراجع المختص.",
      group: "operations",
    },
    {
      slug: "meeting-transcription-automation",
      title: "من تسجيل الاجتماع إلى المهام",
      type: "إدارة",
      text: "يحوّل تسجيل الاجتماع إلى ملخص وقرارات ومهام لها مسؤول وموعد، ويكتبها في نظام المتابعة، ويرسل الملخص للحاضرين.",
      group: "operations",
    },
    {
      slug: "telegram-study-assistant",
      title: "المساعد الدراسي على تيليجرام",
      type: "تعليم",
      text: "يحوّل ملف PDF إلى درس وأسئلة، ويصحح إجابات الطالب، ويرسل تقريراً لولي الأمر. عرضته في n8n Cairo Meetup #2.",
      group: "health",
    },
    {
      slug: "dental-clinic-automation",
      title: "حجز العيادات على واتساب",
      type: "رعاية صحية",
      text: "حجز من واتساب مع مراجعة جدول العيادة لحظياً، وتأكيد فوري، وتذكير قبل الموعد، ومتابعة بعد العلاج.",
      group: "health",
    },
  ] as (Pick<ArProject, "title" | "type" | "text" | "group"> & {
    slug: string;
  })[]
).map(({ slug, ...project }): ArProject => ({
  ...project,
  id: slug,
  image: getProjectBySlug(slug)?.images[0] ?? "/images/og/projects-ar.jpg",
  tool: "n8n",
  to: `/projects/${slug}`,
}));

const lovableGroups: Record<string, ProjectGroup> = {
  Crunchy: "operations",
  "Hegazy Group": "web",
  "Hegazy GTM OS": "sales",
  "Ai Tasks Solutions": "operations",
  "Asir Fish Farming": "web",
  "Inspire Pharma": "health",
  "Clinical RAG": "health",
  "You AI": "web",
  "My Private AI": "operations",
  "AI Marketing Solutions": "web",
  "AI Solutions Egypt": "web",
};

const lovable = arLovableProjects.map((project): ArProject => ({
  id: project.title.toLowerCase().replace(/\s+/g, "-"),
  title: project.title,
  type: project.type,
  text: project.text,
  image: project.image,
  group: lovableGroups[project.title] ?? "web",
  tool: "Lovable",
  to: project.caseStudy,
  url: project.url,
  private: project.private,
}));

export const arProjects = [...automation, ...lovable];

const url = `${SITE_URL}${PROJECTS_PATHS.ar}`;

export const arProjectsPage = {
  h1: "المشاريع",
  metaTitle: "مشاريع أتمتة وذكاء اصطناعي بـ n8n وLovable | محمد علي",
  metaDescription: `نفّذ محمد علي أكثر من ${TOTAL_PROJECTS} مشروعاً، وهذه ${arProjects.length} منها: وكلاء واتساب وإنستجرام، ومسارات n8n للطلبات والعقود والحجز، وأنظمة CRM، وتطبيقات ومواقع بـ Lovable.`,
  intro: "وكلاء واتساب، ومسارات n8n، وتطبيقات ومواقع. اختر ما يشبه احتياجك.",
};

export const arProjectsHead = () => ({
  ...pageHead(arProjectsPage, PROJECTS_PATHS, "ar", "projects"),
  scripts: [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": `${url}#webpage`,
          url,
          name: arProjectsPage.metaTitle,
          description: arProjectsPage.metaDescription,
          inLanguage: "ar",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          breadcrumb: { "@id": `${url}#breadcrumb` },
          mainEntity: { "@id": `${url}#list` },
        },
        {
          "@type": "ItemList",
          "@id": `${url}#list`,
          numberOfItems: arProjects.length,
          itemListElement: arProjects.map((project, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "CreativeWork",
              name: project.title,
              genre: project.type,
              description: project.text,
              image: `${SITE_URL}${project.image}`,
              creator: { "@id": `${SITE_URL}/#person` },
              ...(project.to || project.url
                ? {
                    url: project.to ? `${SITE_URL}${project.to}` : project.url,
                  }
                : {}),
            },
          })),
        },
        breadcrumb("ar", arProjectsPage.h1, url),
      ],
    },
  ].map((schema) => ({
    type: "application/ld+json",
    children: JSON.stringify(schema),
  })),
});
