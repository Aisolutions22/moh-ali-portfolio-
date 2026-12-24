import { COMPANY_NAME, COMPANY_URL } from "@/lib/site-content";

// No "noreferrer": the company site's analytics should see visits coming from this site.
const CompanyLink = () => (
  <a
    href={COMPANY_URL}
    target="_blank"
    rel="noopener"
    className="font-medium text-primary underline underline-offset-4 hover:no-underline"
  >
    Founder of {COMPANY_NAME}
  </a>
);

export default CompanyLink;
