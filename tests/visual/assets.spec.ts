import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

const SIGN_IDS = ["2.1", "2.4", "2.5", "3.1", "3.24", "3.27", "3.28"];
const SCENE_IDS = [
  "stop-line",
  "inter-main",
  "inter-right",
  "turn-left",
  "turn-ped",
  "roundabout",
  "inter-dark",
  "tl-green",
  "tl-green-blink",
  "tl-yellow-blink",
  "tl-red",
  "tl-red-yellow",
  "stop-line-red",
  "stop-line-yellow",
  "regulator",
];

function markup(id: string, kind: "signs" | "scenes") {
  return fs.readFileSync(
    path.join(process.cwd(), "src/content/assets", kind, `${id}.svg`),
    "utf8",
  );
}

/** Geometry regression: sign ink must be centered in its box; baselines are local. */
test("signs render centered", async ({ page }) => {
  const cells = SIGN_IDS.map(
    (id) => `<div class="cell">${markup(id, "signs")}</div>`,
  ).join("");
  await page.setContent(
    `<style>body{margin:0;background:#14171a}
     .grid{display:grid;grid-template-columns:repeat(4,120px);gap:12px;padding:12px}
     .cell{width:120px;height:120px}
     .cell svg{width:120px;height:120px}</style>
     <div class="grid">${cells}</div>`,
  );

  const offsets = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>(".cell")].map((cell) => {
      const box = cell.getBoundingClientRect();
      const shapes = [...cell.querySelectorAll("rect, circle, polygon, path")];
      const rects = shapes.map((shape) => shape.getBoundingClientRect());
      const left = Math.min(...rects.map((r) => r.left));
      const right = Math.max(...rects.map((r) => r.right));
      const top = Math.min(...rects.map((r) => r.top));
      const bottom = Math.max(...rects.map((r) => r.bottom));
      return {
        dx: Math.round((left + right) / 2 - (box.left + box.width / 2)),
        dy: Math.round((top + bottom) / 2 - (box.top + box.height / 2)),
      };
    }),
  );

  expect(offsets.every((offset) => Math.abs(offset.dx) <= 1)).toBe(true);
  expect(offsets.every((offset) => Math.abs(offset.dy) <= 1)).toBe(true);
  await expect(page).toHaveScreenshot("signs.png", { fullPage: true });
});

/** Scenes are road layouts, so only the visual baseline guards them. */
test("scenes render", async ({ page }) => {
  const cells = SCENE_IDS.map(
    (id) => `<div class="cell">${markup(id, "scenes")}</div>`,
  ).join("");
  await page.setContent(
    `<style>body{margin:0;background:#14171a}
     .cell{width:360px;height:120px}
     .cell svg{width:360px;height:120px}</style>
     <div>${cells}</div>`,
  );
  await expect(page).toHaveScreenshot("scenes.png", { fullPage: true });
});
