import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { TOOLS } from "@/modules/hub";

describe("tool registry", () => {
  it("has unique ids", () => {
    const ids = TOOLS.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has unique slugs", () => {
    const slugs = TOOLS.map((t) => t.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("uses kebab-case slugs", () => {
    for (const t of TOOLS) expect(t.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("marks every tool as planned (no tool is implemented in phase 0)", () => {
    for (const t of TOOLS) expect(t.status).toBe("planned");
  });

  it("never exposes a route or externalUrl for a planned tool", () => {
    for (const t of TOOLS) {
      expect(t.route).toBeUndefined();
      expect(t.externalUrl).toBeUndefined();
    }
  });

  it("is listed in docs/ROADMAP.md (docs and registry must not drift)", () => {
    const roadmap = readFileSync(path.resolve(__dirname, "../../docs/ROADMAP.md"), "utf8");
    for (const t of TOOLS) expect(roadmap, `${t.id} missing in ROADMAP.md`).toContain(t.id);
  });
});
