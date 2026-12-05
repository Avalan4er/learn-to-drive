import { describe, expect, test } from "vitest";
import { assetPath, items, lessons, themes } from "../../src/content/index";
import type { ImageRef, Item } from "../../src/content/types";

const CYRILLIC = /[А-Яа-яЁё]/;

const assetSvg = import.meta.glob("../../src/content/assets/**/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
});
const assetFiles = Object.keys(assetSvg);
const assetTitles = Object.values(assetSvg).map(
  (svg) => svg.match(/<title>([^<]*)<\/title>/)?.[1] ?? "",
);
const licenseText = Object.values(
  import.meta.glob("../../src/content/assets/LICENSE.md", {
    query: "?raw",
    import: "default",
    eager: true,
  }),
).join("");

function refsOf(item: Item): ImageRef[] {
  const refs: ImageRef[] = [];
  for (const form of item.forms) {
    if (form.image) refs.push(form.image);
    for (const option of form.options)
      if (option.image) refs.push(option.image);
  }
  return refs;
}

describe("themes", () => {
  test("the twelve spec themes exist in order", () => {
    expect(themes.map((t) => t.order)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
    ]);
    expect(new Set(themes.map((t) => t.id)).size).toBe(themes.length);
    for (const theme of themes) {
      expect(theme.title).toMatch(CYRILLIC);
      expect(theme.description.length).toBeGreaterThan(10);
    }
  });
});

describe("lessons", () => {
  test("lesson ids are unique and point at a known theme", () => {
    const ids = lessons.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
    const orders = lessons.map((l) => l.order);
    expect(new Set(orders).size).toBe(orders.length);
    const themeIds = new Set(themes.map((t) => t.id));
    for (const lesson of lessons) {
      expect(themeIds.has(lesson.themeId)).toBe(true);
      expect(lesson.title).toMatch(CYRILLIC);
    }
  });

  test("lessons have 4–8 items and own every listed item", () => {
    for (const lesson of lessons) {
      expect(lesson.itemIds.length).toBeGreaterThanOrEqual(4);
      expect(lesson.itemIds.length).toBeLessThanOrEqual(8);
      expect(new Set(lesson.itemIds).size).toBe(lesson.itemIds.length);
      for (const itemId of lesson.itemIds) {
        const item = items.find((i) => i.id === itemId);
        expect(item?.lessonId).toBe(lesson.id);
      }
    }
  });

  test("every item is reachable from exactly one lesson", () => {
    const listed = lessons.flatMap((l) => l.itemIds);
    expect(new Set(listed).size).toBe(items.length);
    for (const item of items) {
      expect(listed).toContain(item.id);
    }
  });
});

describe("items", () => {
  test("ids are unique", () => {
    expect(new Set(items.map((i) => i.id)).size).toBe(items.length);
  });

  test("original Russian explanation", () => {
    for (const item of items) {
      expect(item.concept).toMatch(CYRILLIC);
      expect(item.explanation.length).toBeGreaterThanOrEqual(10);
      expect(item.explanation).toMatch(CYRILLIC);
    }
  });

  test("at least two forms with different kinds", () => {
    for (const item of items) {
      expect(item.forms.length).toBeGreaterThanOrEqual(2);
      const kinds = new Set(item.forms.map((f) => f.kind));
      expect(kinds.size).toBeGreaterThanOrEqual(2);
      const formIds = item.forms.map((f) => f.id);
      expect(new Set(formIds).size).toBe(formIds.length);
    }
  });
});

describe("forms", () => {
  test("every form has 3–4 options with exactly one answer", () => {
    for (const item of items) {
      for (const form of item.forms) {
        expect(form.options.length).toBeGreaterThanOrEqual(3);
        expect(form.options.length).toBeLessThanOrEqual(4);
        expect(form.options.some((o) => o.id === form.answerId)).toBe(true);
        const optionIds = form.options.map((o) => o.id);
        expect(new Set(optionIds).size).toBe(optionIds.length);
      }
    }
  });

  test("every option has text or an image, and image options have alt text", () => {
    for (const item of items) {
      for (const form of item.forms) {
        for (const option of form.options) {
          expect(option.text !== undefined || option.image !== undefined).toBe(
            true,
          );
          if (option.image) expect(option.alt).toMatch(CYRILLIC);
        }
        const texts = form.options
          .map((o) => o.text)
          .filter((t) => t !== undefined);
        expect(new Set(texts).size).toBe(texts.length);
      }
    }
  });

  test("prompts are Russian; image forms carry an image and alt text", () => {
    for (const item of items) {
      for (const form of item.forms) {
        expect(form.prompt).toMatch(CYRILLIC);
        if (form.kind === "image-to-text" || form.kind === "scenario") {
          expect(form.image).toBeDefined();
          expect(form.imageAlt).toMatch(CYRILLIC);
        }
      }
    }
  });

  test("no foreign-language fragments in shipped text", () => {
    const FOREIGN = /[A-Za-z\u4e00-\u9fff]+/g;
    const WHITELIST = new Set(["STOP", "P", "ISOFIX", "X"]);
    const texts: string[] = [];
    for (const lesson of lessons) texts.push(lesson.title);
    for (const theme of themes) texts.push(theme.title, theme.description);
    texts.push(...assetTitles);
    for (const item of items) {
      texts.push(item.concept, item.explanation);
      for (const form of item.forms) {
        texts.push(form.prompt, form.imageAlt ?? "");
        for (const option of form.options)
          texts.push(option.text ?? "", option.alt ?? "");
      }
    }
    for (const text of texts) {
      const foreign = text.match(FOREIGN) ?? [];
      expect(foreign.filter((w) => !WHITELIST.has(w))).toEqual([]);
    }
  });
});

describe("assets", () => {
  test("every referenced svg file exists", () => {
    for (const item of items) {
      for (const ref of refsOf(item)) {
        expect(assetFiles).toContain(`../../src/content/${assetPath(ref)}`);
      }
    }
  });

  test("every referenced asset is recorded in LICENSE.md", () => {
    for (const item of items) {
      for (const ref of refsOf(item)) {
        expect(licenseText).toContain(ref.id);
      }
    }
  });
});
