import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { GSC_PRIVACY_PATH, gscPrivacyMetadata, gscPrivacySections } from "./gscPrivacy";
import { navItems } from "./site";

describe("Claude Code GSC privacy policy", () => {
  it.each(["ja", "en"] as const)("keeps the %s page out of search results", (lang) => {
    expect(gscPrivacyMetadata(lang).robots).toMatchObject({ index: false });
  });

  it("points each language at its own URL", () => {
    expect(gscPrivacyMetadata("ja").alternates?.canonical).toBe("https://byakko-engineer.com/tools/gsc/privacy");
    expect(gscPrivacyMetadata("en").alternates?.canonical).toBe("https://byakko-engineer.com/en/tools/gsc/privacy");
  });

  it("is not listed in the nav or the sitemap", () => {
    expect(navItems.some((item) => item.href.startsWith("/tools"))).toBe(false);
    expect(readFileSync("app/sitemap.ts", "utf8")).not.toContain(GSC_PRIVACY_PATH);
  });

  it("says everything in both languages", () => {
    for (const { title, body } of gscPrivacySections) {
      for (const copy of [title, ...body]) {
        expect(copy.ja.trim()).not.toBe("");
        expect(copy.en.trim()).not.toBe("");
      }
    }
  });
});
