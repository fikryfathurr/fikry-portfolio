import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const config = JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));

describe("Vercel SPA rewrites", () => {
  it("serves the React entry point for direct portfolio and technology URLs", () => {
    const destinations = new Map(config.rewrites.map(({ source, destination }) => [source, destination]));

    for (const route of ["/portfolio", "/portfolio/", "/technologies", "/technologies/"]) {
      expect(destinations.get(route)).toBe("/index.html");
    }
  });
});
