import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { arLovableProjects } from "@/lib/arabic-content";
import { arProjects, arProjectsPage } from "@/lib/arabic-projects";
import { lovableProjects } from "@/lib/lovable-projects";
import { TOTAL_PROJECTS } from "@/lib/project-count";

const llms = readFileSync("public/llms.txt", "utf8");

describe("Project counts", () => {
  it("shows the same Lovable projects in English and Arabic", () => {
    expect(lovableProjects.map((p) => p.image).sort()).toEqual(
      arLovableProjects.map((p) => p.image).sort(),
    );
  });

  // llms.txt is a plain file, so its numbers cannot count themselves.
  it("keeps llms.txt in step with the lists", () => {
    expect(llms).toContain(`${TOTAL_PROJECTS}+ production automation`);
    expect(llms).toContain(`${arProjects.length} مشروعاً`);
  });

  it("never claims to show more than the total", () => {
    expect(arProjects.length).toBeLessThanOrEqual(TOTAL_PROJECTS);
    expect(arProjectsPage.metaDescription.length).toBeLessThanOrEqual(160);
  });
});
