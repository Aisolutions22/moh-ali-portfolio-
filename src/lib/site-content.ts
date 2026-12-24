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

export const SITE_TITLE = "Mohamed Ali | n8n & AI Automation Consultant in Cairo, Egypt";
export const SITE_DESCRIPTION = "Mohamed Ali, n8n and AI automation consultant in Cairo, Egypt. Founder of AI Solutions Egypt: 32+ automation systems across 10 industries in Egypt and the Gulf.";

export const homeFaqs = [
  {
    question: "Who is Mohamed Ali Hafez of AI Solutions Egypt?",
    answer: "Mohamed Ali Hafez is the founder of AI Solutions Egypt, a GTM strategist and AI systems architect in Egypt with 13+ years of commercial leadership, who has delivered 32+ AI automation systems across 10 industries in Egypt and the Gulf.",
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