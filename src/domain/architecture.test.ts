import { describe, expect, test } from "vitest";

/** `domain` must import nothing outside itself — no React, storage, or content. */
describe("domain import rule", () => {
  const sources = import.meta.glob("./*.ts", {
    query: "?raw",
    import: "default",
    eager: true,
  }) as Record<string, string>;
  const moduleFiles = Object.entries(sources).filter(
    ([path]) => !path.endsWith(".test.ts") && !path.endsWith(".test.tsx"),
  );

  const specifiers = moduleFiles.flatMap(([path, source]) =>
    [...source.matchAll(/from\s+["']([^"']+)["']/g)].map(
      (match) => match[1] ?? path,
    ),
  );

  test("domain source files exist", () => {
    expect(moduleFiles.length).toBeGreaterThan(0);
  });

  test("every import is inside the domain folder", () => {
    for (const specifier of specifiers) {
      expect(specifier.startsWith("./")).toBe(true);
    }
  });

  test("no parent, package, or node imports", () => {
    for (const specifier of specifiers) {
      expect(specifier).not.toContain("..");
      expect(specifier).not.toMatch(/^(react|node|@testing)/);
    }
  });
});
