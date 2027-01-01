export const COMPANY_NAME = "AI Solutions Egypt";
export const COMPANY_URL = "https://aisolutions-egypt.com";

// The company is defined on its own site only. This is a reference to that entity, with its
// name and URL so the page still makes sense when it is read on its own.
export const COMPANY_REF = {
  "@type": "Organization",
  "@id": `${COMPANY_URL}/#organization`,
  name: COMPANY_NAME,
  url: `${COMPANY_URL}/`,
};

// His public page in Lovable's partner directory: the proof behind the certified expert badge.
export const LOVABLE_PROFILE_URL = "https://lovable.dev/partners/partner-directory/ai-solutions-egypt";
export const LOVABLE_PROFILE_LABEL = {
  en: "See my Lovable profile",
  ar: "ملفي في دليل شركاء Lovable",
};
export const LOVABLE_CREDENTIAL = {
  title: "Lovable Certified Expert",
  tracks: "Website + App builder",
};

export const SITE_TITLE = "Mohamed Ali | Business Development & AI Automation Consultant";
export const SITE_DESCRIPTION = "Business development and AI automation consultant in Cairo, Egypt, and founder of AI Solutions Egypt. 13+ years in pharma sales, SAP, n8n and Lovable.";

// The founder's description, word for word the same on both sites (decisions P54 and P79). The page shows
// "Mohamed Ali"; the full name "Mohamed Ali Hafez" is used in the schema, llms.txt and the CV.
export const FOUNDER_TITLE = "Business Development & AI Automation Consultant";
export const FOUNDER_BIO =
  "a business development and AI automation consultant in Cairo, Egypt, a Lovable Certified Expert, and the founder of AI Solutions Egypt. He has 13+ years in pharmaceutical sales and distribution, including hands-on SAP experience, and builds AI automation with n8n and Lovable for digital transformation projects in Egypt and the Gulf.";

export const homeFaqs = [
  {
    question: "Who is Mohamed Ali, founder of AI Solutions Egypt?",
    answer: `Mohamed Ali is ${FOUNDER_BIO}`,
  },
  {
    question: "What does AI Solutions Egypt build?",
    answer: "n8n automation workflows, AI sales agents on WhatsApp, Instagram and Messenger, lead generation engines, clinic booking systems, contract risk analysis and e-commerce order automation.",
  },
  {
    question: "Which countries does AI Solutions Egypt serve?",
    answer: "Egypt, Saudi Arabia, the UAE, Qatar, Palestine, Turkey and Morocco.",
  },
  {
    question: "How can I contact Mohamed Ali?",
    answer: "Via WhatsApp at +20 103 829 0203, email at moh.ali@aisolutions-egypt.com, or LinkedIn at linkedin.com/in/moh-ali-ai-solutions.",
  },
];

export const homeFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

// The English and Arabic home pages point to each other, so Google shows each reader the right one.
export const homeAlternates = [
  { rel: "alternate", hrefLang: "en", href: "https://aisolutions-n8n.com/" },
  { rel: "alternate", hrefLang: "ar", href: "https://aisolutions-n8n.com/ar" },
  { rel: "alternate", hrefLang: "x-default", href: "https://aisolutions-n8n.com/" },
];
