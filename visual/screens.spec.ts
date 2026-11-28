import { expect, test } from "@playwright/test";
import { CORRECT_OPTIONS, WRONG_OPTION } from "../e2e/steps/fixtures";

test.beforeEach(async ({ page }) => {
  // Fixed option order keeps screenshots reproducible.
  await page.addInitScript(() => {
    let seed = 1;
    Math.random = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
  });
  await page.goto("/learn-to-drive/");
});

async function startSession(page: import("@playwright/test").Page) {
  await page.getByRole("button", { name: "Начать первый урок" }).click();
}

test("today, first run", async ({ page }) => {
  await expect(page).toHaveScreenshot("today-first-run.png", {
    fullPage: true,
  });
});

test("today, day finished", async ({ page }) => {
  await startSession(page);
  for (const option of CORRECT_OPTIONS) {
    await page.getByRole("button", { name: option }).click();
    await page.getByRole("button", { name: "Далее" }).click();
  }
  await page.getByRole("button", { name: "Готово" }).click();
  await expect(page).toHaveScreenshot("today-finished.png", { fullPage: true });
});

test("session, question", async ({ page }) => {
  await startSession(page);
  await expect(page).toHaveScreenshot("session-question.png", {
    fullPage: true,
  });
});

test("session, correct feedback", async ({ page }) => {
  await startSession(page);
  await page.getByRole("button", { name: CORRECT_OPTIONS[0] }).click();
  await expect(page).toHaveScreenshot("session-correct.png", {
    fullPage: true,
  });
});

test("session, wrong feedback", async ({ page }) => {
  await startSession(page);
  await page.getByRole("button", { name: WRONG_OPTION }).click();
  await expect(page).toHaveScreenshot("session-wrong.png", { fullPage: true });
});

test("session, exit confirm", async ({ page }) => {
  await startSession(page);
  await page.getByRole("button", { name: "Закончить урок" }).click();
  await expect(page).toHaveScreenshot("session-exit-confirm.png", {
    fullPage: true,
  });
});

test("summary", async ({ page }) => {
  await startSession(page);
  for (const option of CORRECT_OPTIONS) {
    await page.getByRole("button", { name: option }).click();
    await page.getByRole("button", { name: "Далее" }).click();
  }
  await expect(page).toHaveScreenshot("summary.png", { fullPage: true });
});

test("themes", async ({ page }) => {
  await page.goto("/learn-to-drive/#/themes");
  await expect(page).toHaveScreenshot("themes.png", { fullPage: true });
});

test("settings", async ({ page }) => {
  await page.goto("/learn-to-drive/#/settings");
  await expect(page).toHaveScreenshot("settings.png", { fullPage: true });
});
