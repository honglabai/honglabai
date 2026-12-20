import { describe, expect, test } from "vitest";
import { existsSync } from "node:fs";
import { ALL_DEVLOG_POSTS, DEVLOG_APP_FOLDERS, getDevLogPostsByApp, DEVLOG_REVISED } from "@/domain/devlog/index";
import { EDITORIAL_ARTICLES, EDITORIAL_REVISED } from "@/domain/board/editorial";
import { GET } from "@/app/ads.txt/route";

describe("Published guides", () => {
  test("each note has a unique URL, title and hands-on check", () => {
    const entries = ALL_DEVLOG_POSTS;
    for (const values of [entries.map(p => `${p.appSlug}/${p.slug}`), entries.map(p => p.title), entries.map(p => p.outcome.trim())]) {
      expect(new Set(values).size).toBe(entries.length);
      expect(values.every(Boolean)).toBe(true);
    }
  });
  test("each series is navigable, with valid images and revision dates", () => {
    for (const folder of DEVLOG_APP_FOLDERS) {
      const notes = getDevLogPostsByApp(folder.appSlug);
      expect(notes.length).toBeGreaterThan(0);
      notes.forEach((note, i) => {
        expect(note.stepNumber).toBe(i + 1);
        expect(note.date <= DEVLOG_REVISED).toBe(true);
        expect(existsSync(`public${note.heroImage}`)).toBe(true);
      });
    }
  });
  test("editorial articles have sources, dates and unique slugs", () => {
    expect(new Set(EDITORIAL_ARTICLES.map(p => p.slug)).size).toBe(EDITORIAL_ARTICLES.length);
    for (const article of EDITORIAL_ARTICLES) {
      expect(article.firstPublished <= EDITORIAL_REVISED).toBe(true);
      expect(article.references?.some(ref => new URL(ref.href).protocol === "https:")).toBe(true);
    }
  });
  test("ads.txt retains the authorized seller", async () => {
    const response = await GET();
    expect(response.status).toBe(200);
    expect(await response.text()).toContain("google.com, pub-8675047967209162, DIRECT, f08c47fec0942fa0");
  });
});
