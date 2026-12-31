import { SITE_URL } from "@/lib/projects";
import {
  breadcrumb,
  pageHead,
  type ExpertPaths,
  type Locale,
} from "@/lib/expert-page";

// Talks and events, in both languages: the door on the home page (components/EventsPortal.tsx) and the
// events page (pages/EventsPage.tsx) are drawn from this list. To add one, put it at its date, newest
// first. Its picture is saved in public/images/talks as `<name>-small.webp`, `<name>-720.webp` and
// `<name>-<width>.webp`, always whole, never cropped.
export interface EventPicture {
  name: string;
  width: number;
  height: number;
}

interface EventText {
  date: string;
  title: string;
  text: string;
  /** What the picture shows. */
  alt?: string;
}

export interface EventItem {
  id: string;
  picture?: EventPicture;
  links: { kind: "page" | "post" | "project"; href: string }[];
  text: Record<Locale, EventText>;
}

export const EVENTS_PATHS: ExpertPaths = { en: "/events", ar: "/ar/events" };

export const events: EventItem[] = [
  {
    id: "claude-community-egypt",
    picture: {
      name: "mohamed-ali-claude-community-egypt",
      width: 1200,
      height: 1545,
    },
    links: [],
    text: {
      ar: {
        date: "25 ديسمبر 2026",
        title: "Claude Community Egypt",
        text: "حضور: لقاء مجتمع Claude في القاهرة.",
        alt: "محمد علي بجانب لافتة Claude Community Egypt في القاهرة، 25 ديسمبر 2026",
      },
      en: {
        date: "25 Dec 2026",
        title: "Claude Community Egypt Meetup",
        text: "Attendee at the Claude community meetup in Cairo.",
        alt: "Mohamed Ali beside the Claude Community Egypt banner, Cairo, 25 December 2026",
      },
    },
  },
  {
    id: "n8n-hackathon-cairo",
    links: [
      { kind: "page", href: "https://luma.com/n8n-ttyq" },
      { kind: "post", href: "https://lnkd.in/p/dP-uQU6t" },
    ],
    text: {
      ar: {
        date: "6 نوفمبر 2026",
        title: "n8n Hackathon Cairo",
        text: "أول هاكاثون n8n في مصر: شاركت مع فريق في بناء نظام يعمل من الصفر خلال ساعة واحدة، دون أي مساعد ذكاء اصطناعي.",
      },
      en: {
        date: "6 Nov 2026",
        title: "n8n Hackathon Cairo",
        text: "Egypt’s first n8n hackathon: I built a working system with a team in one hour, with no AI assistant.",
      },
    },
  },
  {
    id: "google-io-extended-new-cairo",
    picture: {
      name: "mohamed-ali-google-io-extended-new-cairo",
      width: 1200,
      height: 1816,
    },
    links: [
      {
        kind: "page",
        href: "https://gdg.community.dev/events/details/google-gdg-new-cairo-presents-google-io-extended-new-cairo-1/",
      },
    ],
    text: {
      ar: {
        date: "22 أغسطس 2026",
        title: "Google I/O Extended New Cairo",
        text: "كلمة قصيرة لتقديم جلسة كريم نبيل.",
        alt: "محمد علي في Google I/O Extended New Cairo، 22 أغسطس 2026",
      },
      en: {
        date: "22 Aug 2026",
        title: "Google I/O Extended New Cairo ’26",
        text: "Short talk introducing Karim Nabil’s session.",
        alt: "Mohamed Ali at Google I/O Extended New Cairo, 22 August 2026",
      },
    },
  },
  {
    id: "ai-hackathons",
    picture: {
      name: "mohamed-ali-ai-hackathons-innovators-team",
      width: 1080,
      height: 1350,
    },
    links: [
      {
        kind: "project",
        href: "/projects/clinical-rag-adhd-study-companion",
      },
    ],
    text: {
      ar: {
        date: "من 16 إلى 20 أغسطس 2026",
        title: "هاكاثونات الذكاء الاصطناعي (AI Hackathons)",
        text: "من CREATIVA وITIDA وTIEC مع Orange Digital Center: بنيت مع فريقي مساعداً دراسياً لمن لديهم ADHD.",
        alt: "محمد علي مع فريقه Innovators على بوستر AI Hackathons، أغسطس 2026",
      },
      en: {
        date: "16–20 Aug 2026",
        title: "AI Hackathons",
        text: "By CREATIVA, ITIDA and TIEC with Orange Digital Center: I built the Clinical RAG study companion with my team.",
        alt: "Mohamed Ali with his team, Innovators, on the AI Hackathons poster, August 2026",
      },
    },
  },
  {
    id: "n8n-cairo-meetup-2",
    picture: {
      name: "mohamed-ali-n8n-cairo-meetup-2",
      width: 1200,
      height: 675,
    },
    links: [
      { kind: "page", href: "https://luma.com/n8n-qm4x" },
      { kind: "post", href: "https://lnkd.in/p/e2RMGsQN" },
    ],
    text: {
      ar: {
        date: "31 يوليو 2026",
        title: "n8n Cairo Meetup #2",
        text: "متحدث: «Beyond Chatbots: End-to-End Learning»، وكنت واحداً من 8 مشاركين اختيروا للعرض.",
        alt: "محمد علي متحدثاً في n8n Cairo Meetup #2، 31 يوليو 2026",
      },
      en: {
        date: "31 Jul 2026",
        title: "n8n Cairo Meetup #2",
        text: "Speaker: “Beyond Chatbots: End-to-End Learning”, one of 8 builders selected for the showcase.",
        alt: "Mohamed Ali speaking at n8n Cairo Meetup #2, 31 July 2026",
      },
    },
  },
];

export const pictured = events.flatMap(({ id, picture, text }) =>
  picture ? [{ id, picture, text }] : [],
);

/** The event he is hosting next. The page stops showing it by itself once it is over. */
export const nextEvent = {
  ends: "2027-01-15T22:00:00+02:00",
  href: "https://luma.com/q7lbfpyn",
  title: "From idea to Live App | Vibe Coding for Business",
  text: {
    ar: {
      label: "الفعالية القادمة",
      when: "الجمعة 15 يناير 2027، من 8 إلى 10 مساءً بتوقيت القاهرة، أونلاين",
      short: "From idea to Live App، الجمعة 15 يناير 2027، أونلاين",
      button: "سجّل حضورك على Luma",
    },
    en: {
      label: "Next event",
      when: "Friday 15 January 2027, 8 to 10 PM Cairo time, online",
      short: "From idea to Live App, Friday 15 January 2027, online",
      button: "Request a place on Luma",
    },
  } satisfies Record<
    Locale,
    { label: string; when: string; short: string; button: string }
  >,
};

export const nextEventIsOver = () => Date.now() > Date.parse(nextEvent.ends);

export const eventsPage = {
  ar: {
    metaTitle: "فعاليات محمد علي في n8n والذكاء الاصطناعي | القاهرة",
    metaDescription:
      "فعاليات محمد علي في القاهرة بالصور: متحدث في n8n Cairo Meetup، ومشارك في Google I/O Extended وهاكاثونات الذكاء الاصطناعي وClaude Community Egypt.",
    title: "فعاليات ومشاركات",
    intro:
      "مرة متحدثاً على المسرح، ومرة أبني مع فريق في هاكاثون. هذه محطات 2026.",
    door: {
      text: "متحدث في n8n Cairo Meetup، ومشارك في Google I/O Extended والهاكاثونات وClaude Community Egypt.",
      button: "ادخل إلى الفعاليات",
    },
    fromAbout: "الفعاليات بالصور",
    links: {
      page: "صفحة الفعالية",
      post: "المنشور",
      project: "المشروع (بالإنجليزية)",
    },
    contactTitle: "تريدني متحدثاً في فعاليتك؟",
    contactText: "اكتب لي على واتساب موضوع الفعالية وموعدها ومن سيحضرها.",
    contactButton: "تواصل على واتساب",
  },
  en: {
    metaTitle: "Mohamed Ali: n8n and AI Talks and Events in Cairo",
    metaDescription:
      "Mohamed Ali’s talks and events in Cairo, in pictures: speaker at n8n Cairo Meetup, plus Google I/O Extended, AI hackathons and Claude Community Egypt.",
    title: "Talks and events",
    intro:
      "Some on stage, some building with a team at a hackathon. These are the stops of 2026.",
    door: {
      text: "Speaker at n8n Cairo Meetup, with Google I/O Extended, hackathons and Claude Community Egypt along the way.",
      button: "Enter the events",
    },
    fromAbout: "The events in pictures",
    links: {
      page: "Event page",
      post: "See the post",
      project: "See the project",
    },
    contactTitle: "Want me to speak at your event?",
    contactText:
      "Message me on WhatsApp with the topic, the date and who will be there.",
    contactButton: "Message me on WhatsApp",
  },
};

export const eventsHead = (locale: Locale) => {
  const page = eventsPage[locale];
  const url = `${SITE_URL}${EVENTS_PATHS[locale]}`;
  return {
    ...pageHead(page, EVENTS_PATHS, locale, "events"),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              "@id": `${url}#webpage`,
              url,
              name: page.metaTitle,
              description: page.metaDescription,
              inLanguage: locale,
              isPartOf: { "@id": `${SITE_URL}/#website` },
              about: { "@id": `${SITE_URL}/#person` },
              breadcrumb: { "@id": `${url}#breadcrumb` },
              image: pictured.map(({ picture, text }) => ({
                "@type": "ImageObject",
                contentUrl: `${SITE_URL}/images/talks/${picture.name}-${picture.width}.webp`,
                caption: text[locale].alt,
              })),
            },
            breadcrumb(locale, page.title, url),
          ],
        }),
      },
    ],
  };
};
