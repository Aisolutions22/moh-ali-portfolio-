import { useEffect, type CSSProperties } from "react";
import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import GeometricBackground from "@/components/GeometricBackground";
import Navbar from "@/components/Navbar";
import { ContactBlock } from "@/components/PageBlocks";
import SiteFooter from "@/components/SiteFooter";
import {
  events,
  EVENTS_PATHS,
  eventsPage,
  nextEvent,
  nextEventIsOver,
  pictured,
  type EventItem,
} from "@/lib/events";
import type { Locale } from "@/lib/expert-page";
import { leavePortal } from "@/lib/portal";
import { Link } from "@/lib/router-compat";

const linkClass =
  "font-medium text-orange-300 underline underline-offset-4 hover:no-underline";

const EventRow = ({ event, locale }: { event: EventItem; locale: Locale }) => {
  const { picture, links } = event;
  const text = event.text[locale];
  const wide = picture && picture.width > picture.height;
  return (
    <li
      id={event.id}
      className={`stop ${picture ? (wide ? "stop-wide" : "") : "stop-plain"}`}
    >
      {picture && (
        <img
          src={`/images/talks/${picture.name}-720.webp`}
          srcSet={`/images/talks/${picture.name}-720.webp 720w, /images/talks/${picture.name}-${picture.width}.webp ${picture.width}w`}
          sizes={
            wide
              ? "(min-width: 768px) 640px, calc(100vw - 48px)"
              : "(min-width: 768px) 420px, calc(100vw - 48px)"
          }
          alt={text.alt}
          width={picture.width}
          height={picture.height}
          loading="lazy"
          decoding="async"
        />
      )}
      <div>
        <p className="font-medium text-orange-300">{text.date}</p>
        <h2 className="mt-2 text-balance text-2xl font-extrabold leading-snug md:text-3xl lg:text-4xl lg:leading-snug">
          <bdi>{text.title}</bdi>
        </h2>
        <p className="mt-4 text-pretty leading-relaxed text-sky-100 md:text-lg">
          {text.text}
        </p>
        {links.length > 0 && (
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {links.map(({ kind, href }) =>
              href.startsWith("/") ? (
                <Link key={href} to={href} className={linkClass}>
                  {eventsPage[locale].links[kind]}
                </Link>
              ) : (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {eventsPage[locale].links[kind]}
                </a>
              ),
            )}
          </p>
        )}
      </div>
    </li>
  );
};

const NextEvent = ({ locale }: { locale: Locale }) => {
  const text = nextEvent.text[locale];
  const Out = locale === "ar" ? ArrowUpLeft : ArrowUpRight;
  if (nextEventIsOver()) return null;
  return (
    <div className="next-event">
      <div>
        <p className="font-medium text-orange-300">{text.label}</p>
        <h2 className="mt-1 text-lg font-bold leading-snug">
          <bdi>{nextEvent.title}</bdi>
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-sky-100">{text.when}</p>
      </div>
      <a
        href={nextEvent.href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-[#081a35] transition-colors duration-300 hover:bg-orange-200"
      >
        {text.button} <Out size={17} aria-hidden="true" />
      </a>
    </div>
  );
};

const EventsPage = ({ locale }: { locale: Locale }) => {
  const page = eventsPage[locale];
  const other = EVENTS_PATHS[locale === "ar" ? "en" : "ar"];

  useEffect(leavePortal, []);

  return (
    <div className="space-page min-h-screen">
      <GeometricBackground />
      <Navbar locale={locale} switchHref={other} />
      <main id="main">
        <div className="space">
          <section id="hero" className="arrival">
            <div className="arrival-text">
              <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
                {page.title}
              </h1>
              <p className="mx-auto mt-4 max-w-md text-balance leading-relaxed text-sky-100 md:text-lg">
                {page.intro}
              </p>
              <NextEvent locale={locale} />
            </div>
            {/* The pictures the hole swallowed on the home page fly out here. Each one leads to its event. */}
            <ul className="arrival-pictures">
              {pictured.map(({ id, picture, text }, i) => (
                <li key={id} style={{ "--i": i } as CSSProperties}>
                  <a href={`#${id}`} aria-label={text[locale].title}>
                    <img
                      src={`/images/talks/${picture.name}-small.webp`}
                      alt=""
                      width={picture.width}
                      height={picture.height}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <ol className="stops">
            {events.map((event) => (
              <EventRow key={event.id} event={event} locale={locale} />
            ))}
          </ol>
          <div className="landing" aria-hidden="true" />
        </div>
        <ContactBlock
          locale={locale}
          title={page.contactTitle}
          text={page.contactText}
          button={page.contactButton}
        />
      </main>
      <SiteFooter locale={locale} switchHref={other} />
    </div>
  );
};

export default EventsPage;
