import { useEffect, useRef, type MouseEvent } from "react";
import { blackHole } from "@/lib/black-hole";
import {
  EVENTS_PATHS,
  eventsPage,
  nextEvent,
  nextEventIsOver,
  pictured,
} from "@/lib/events";
import type { Locale } from "@/lib/expert-page";
import { enterPortal } from "@/lib/portal";
import { Link, useNavigate } from "@/lib/router-compat";

/** Where a picture is on its way round the hole. fall: 0 in orbit, 1 swallowed. */
const orbit = (angle: number, fall = 0) => {
  const front = Math.sin(angle);
  const side = Math.cos(angle);
  const reach = 1 - fall;
  const x = (side * 42 * reach).toFixed(2);
  const y = ((front * 17 + side * 8) * reach).toFixed(2);
  const size = ((0.86 + front * 0.26) * (1 - fall * 0.94)).toFixed(3);
  return {
    transform: `translate(-50%, -50%) translate(${x}cqw, ${y}cqw) scale(${size})`,
    zIndex: front > 0 ? 2 : 0,
  };
};

const place = (index: number) => 0.55 + (index * Math.PI * 2) / pictured.length;

/**
 * The door to the events page: a black hole with the pictures of the events in orbit. The whole panel is
 * one ordinary link. A click lets the hole swallow the pictures, then the screen.
 */
const EventsPortal = ({ locale }: { locale: Locale }) => {
  const page = eventsPage[locale];
  const navigate = useNavigate();
  const scene = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const near = useRef(false);
  const swallowing = useRef(0);

  useEffect(() => {
    const box = scene.current;
    const screen = canvas.current;
    if (!box || !screen) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pictures = [...box.querySelectorAll<HTMLElement>("[data-orbit]")];
    let draw: ReturnType<typeof blackHole> | undefined;
    let frame = 0;
    let last = 0;
    let clock = 3;
    let turn = 0;
    let pull = 0;
    let count = 0;
    let slow = 0;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const gap = last ? now - last : 16;
      const step = Math.min(gap, 60) / 1000;
      last = now;
      const falling = swallowing.current
        ? Math.min((now - swallowing.current) / 800, 1)
        : 0;
      pull +=
        ((near.current || falling ? 1 : 0) - pull) * Math.min(step * 4, 1);
      clock += step * (1 + pull * 0.8 + falling * 3);
      turn += step * (0.16 + pull * 0.22 + falling * 5);
      pictures.forEach((picture, i) =>
        Object.assign(picture.style, orbit(place(i) + turn, falling ** 2)),
      );
      // Half of the frames are enough for the light, and a slow device keeps the still picture.
      if (count++ % 2 || slow > 25 || !draw) return;
      slow = gap > 70 ? slow + 1 : Math.max(slow - 1, 0);
      draw(clock, pull + falling);
      box.dataset["live"] = "";
    };

    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (!entry?.isIntersecting) return;
      if (draw === undefined) {
        const density = Math.min(devicePixelRatio, 1.5);
        screen.width = Math.min(Math.round(screen.clientWidth * density), 1000);
        screen.height = Math.round((screen.width * 19) / 30);
        draw = blackHole(screen);
      }
      frame = requestAnimationFrame(tick);
    });
    seen.observe(box);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      screen
        .getContext("webgl")
        ?.getExtension("WEBGL_lose_context")
        ?.loseContext();
    };
  }, []);

  const enter = async (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const box = scene.current?.getBoundingClientRect();
    if (!box || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    if (swallowing.current) return;
    swallowing.current = performance.now();
    await enterPortal(
      box.left + box.width / 2,
      box.top + box.height / 2,
      box.width * 0.12,
    );
    navigate(EVENTS_PATHS[locale]);
  };

  return (
    <section id="talks" className="scroll-mt-20 px-6 py-12 md:py-20">
      <div className="space portal mx-auto max-w-6xl">
        <div className="portal-text">
          <h2 className="text-balance text-2xl font-extrabold md:text-4xl">
            {page.title}
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-sky-100">
            {page.door.text}
          </p>
          {!nextEventIsOver() && (
            <p className="mt-4 text-pretty leading-relaxed text-sky-100">
              <strong className="font-medium text-orange-300">
                {nextEvent.text[locale].label}:
              </strong>{" "}
              {nextEvent.text[locale].short}
            </p>
          )}
          <Link
            to={EVENTS_PATHS[locale]}
            preload="intent"
            onClick={enter}
            onPointerEnter={() => (near.current = true)}
            onPointerLeave={() => (near.current = false)}
            onFocus={() => (near.current = true)}
            onBlur={() => (near.current = false)}
            className="portal-link"
          >
            {page.door.button}
          </Link>
        </div>
        <div className="portal-scene" ref={scene} aria-hidden="true">
          <img
            src="/images/talks/black-hole.webp"
            alt=""
            width={700}
            height={443}
            loading="lazy"
            decoding="async"
          />
          <canvas ref={canvas} />
          {pictured.map(({ id, picture }, i) => (
            <img
              key={id}
              data-orbit=""
              src={`/images/talks/${picture.name}-small.webp`}
              alt=""
              width={picture.width}
              height={picture.height}
              loading="lazy"
              decoding="async"
              className={picture.width > picture.height ? "is-wide" : undefined}
              style={orbit(place(i))}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsPortal;
