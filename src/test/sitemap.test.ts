import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { events } from "@/lib/events";
import { arProjects } from "@/lib/arabic-projects";
import { lovableProjects } from "@/lib/lovable-projects";
import { projects } from "@/lib/projects";
import { routeTree } from "@/routeTree.gen";

const SITE = "https://aisolutions-n8n.com";
const sitemap = readFileSync("public/sitemap.xml", "utf8");
const inPublic = (path: string) => existsSync(`public${path}`);

// Search engines find new pages here, so a page or a picture that is forgotten stays invisible.
describe("sitemap", () => {
  it("lists every page of the site, each with the day it last changed", () => {
    const pages = Object.values(
      routeTree.children as unknown as Record<
        string,
        { options: { path?: string; id?: string } }
      >,
    )
      .map((route) => route.options.path ?? route.options.id ?? "")
      .filter((path) => path && !path.includes("$"))
      .map((path) => (path === "/" ? "/" : path.replace(/\/$/, "")));
    expect(pages.length).toBeGreaterThan(10);

    for (const path of [
      ...pages,
      ...projects.map((project) => `/projects/${project.slug}`),
    ])
      expect(sitemap).toMatch(
        new RegExp(
          `<loc>${SITE}${path.replace(/[.]/g, "\\.")}</loc><lastmod>\\d{4}-\\d\\d-\\d\\d</lastmod>`,
        ),
      );
  });

  it("names only pictures that exist", () => {
    const pictures = [
      ...sitemap.matchAll(/<image:loc>https:\/\/[^/]+([^<]+)</g),
    ].map((match) => match[1] ?? "");
    expect(pictures.length).toBeGreaterThan(0);
    expect(pictures.filter((path) => !inPublic(path))).toEqual([]);
  });
});

describe("pictures", () => {
  it("have the smaller copies their cards ask for", () => {
    const cards = [
      ...lovableProjects.map((project) => project.image),
      ...arProjects.map((project) => project.image),
      ...projects.map((project) => project.images[0] ?? ""),
    ].map((path) => path.replace(/\.webp$/, "-800.webp"));
    const talks = events.flatMap(({ picture }) =>
      picture
        ? ["small", "720", String(picture.width)].map(
            (size) => `/images/talks/${picture.name}-${size}.webp`,
          )
        : [],
    );
    expect([...cards, ...talks].filter((path) => !inPublic(path))).toEqual([]);
  });
});
