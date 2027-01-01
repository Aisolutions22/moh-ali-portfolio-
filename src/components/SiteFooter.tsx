import iconAsset from "@/assets/icon-color.png.asset.json";
import CompanyLink from "@/components/CompanyLink";
import LovableBadge from "@/components/LovableBadge";
import { Link } from "@/lib/router-compat";
import {
  CV_FILENAME,
  CV_URL,
  EMAIL,
  FACEBOOK_URL,
  LINKEDIN_URL,
  SITE_NAV,
  WHATSAPP_URL,
  YOUTUBE_URL,
  type NavItem,
} from "@/lib/site-nav";
import { COMPANY_NAME, COMPANY_URL } from "@/lib/site-content";

const TEXT = {
  en: {
    title: "Business development and AI automation consultant in Cairo, Egypt.",
    pages: "Pages",
    home: "Home",
    cv: "CV (PDF)",
    contact: "Contact",
    facebook: "Facebook",
    youtube: "YouTube",
    language: "Arabic version",
  },
  ar: {
    title: "خبير تطوير أعمال وأتمتة بالذكاء الاصطناعي في القاهرة.",
    pages: "الصفحات",
    home: "الرئيسية",
    cv: "السيرة الذاتية (PDF)",
    contact: "التواصل",
    facebook: "فيسبوك",
    youtube: "يوتيوب",
    language: "النسخة الإنجليزية",
  },
};

const itemClass =
  "text-muted-foreground transition-colors duration-200 hover:text-primary";

const Column = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <div>
    <h2 className="text-base font-bold text-foreground">{title}</h2>
    <ul className="mt-3 space-y-2.5">{children}</ul>
  </div>
);

const Page = ({ item }: { item: NavItem }) => (
  <li>
    <Link to={item.href} className={itemClass}>
      {item.label}
    </Link>
  </li>
);

// The same map as the menu, on every page: all pages of this language, the services and the ways to
// get in touch. switchHref: the same page in the other language, when there is one.
const SiteFooter = ({
  locale = "en",
  switchHref,
}: {
  locale?: "en" | "ar";
  switchHref?: string;
}) => {
  const nav = SITE_NAV[locale];
  const t = TEXT[locale];

  return (
    <footer className="mt-10 border-t border-border bg-gradient-to-b from-transparent to-[#cfe6f6]/60 px-6 pb-28 pt-12 text-sm leading-relaxed md:pb-12">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.7fr_1fr_1fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <Link to={nav.home} className="inline-flex items-center gap-2.5">
            <img
              src={iconAsset.url}
              alt=""
              width={40}
              height={40}
              className="h-10 w-auto"
            />
            <span className="text-lg font-bold text-foreground">
              {nav.brand}
            </span>
          </Link>
          <p className="mt-3 max-w-xs text-muted-foreground">{t.title}</p>
          <p className="mt-2">
            {locale === "ar" ? (
              <a
                href={COMPANY_URL}
                target="_blank"
                rel="noopener"
                className="font-medium text-primary underline underline-offset-4 hover:no-underline"
              >
                مؤسس {COMPANY_NAME}
              </a>
            ) : (
              <CompanyLink />
            )}
          </p>
          <LovableBadge className="-ms-4 mt-3 block h-[4.5rem] w-fit" />
        </div>

        <Column title={t.pages}>
          <Page item={{ label: t.home, href: nav.home }} />
          <Page item={nav.about} />
          <Page item={nav.projects} />
          {nav.more.map((item) => (
            <Page key={item.href} item={item} />
          ))}
          <li>
            <a href={CV_URL} download={CV_FILENAME} className={itemClass}>
              {t.cv}
            </a>
          </li>
        </Column>

        <Column title={nav.servicesLabel}>
          {nav.services.map((item) => (
            <Page key={item.href} item={item} />
          ))}
        </Column>

        <div className="col-span-2 sm:col-span-1">
          <Column title={t.contact}>
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={itemClass}
              >
                <bdi dir="ltr">+20 103 829 0203</bdi>
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className={itemClass}>
                <bdi dir="ltr">{EMAIL}</bdi>
              </a>
            </li>
            <li>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={itemClass}
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={itemClass}
              >
                {t.facebook}
              </a>
            </li>
            <li>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={itemClass}
              >
                {t.youtube}
              </a>
            </li>
          </Column>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border/80 pt-6 text-muted-foreground md:pe-20">
        <p>
          {locale === "ar" ? (
            <>
              <bdi>© 2026 {COMPANY_NAME}</bdi>. محمد علي، جميع الحقوق محفوظة.
            </>
          ) : (
            `© 2026 ${COMPANY_NAME}. Engineered for Growth by Mohamed Ali. All Rights Reserved.`
          )}
        </p>
        <Link
          to={switchHref ?? nav.otherHome}
          hrefLang={nav.otherLang}
          className="font-medium text-foreground underline underline-offset-4 hover:no-underline"
        >
          {t.language}
        </Link>
      </div>
    </footer>
  );
};

export default SiteFooter;
