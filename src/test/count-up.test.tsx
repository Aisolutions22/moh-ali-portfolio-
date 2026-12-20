import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import CountUp from "@/components/CountUp";

// Search engines read the server HTML, so a counter must never be served as 0.
describe("CountUp", () => {
  it("renders the final number on the server", () => {
    const html = renderToString(<CountUp target={32} suffix="+" active={false} />);

    expect(html.replace(/<!-- -->/g, "")).toContain(">32+<");
  });
});
