import fs from "node:fs";
import { expect, type Page } from "@playwright/test";
import { createBdd } from "playwright-bdd";

declare global {
  interface Window {
    axe: {
      run: () => Promise<{ violations: { id: string; impact: string }[] }>;
    };
  }
}

const axeSource = fs.readFileSync("node_modules/axe-core/axe.min.js", "utf8");

async function violationsOf(page: Page): Promise<string[]> {
  await page.waitForSelector(".app");
  await page.addScriptTag({ content: axeSource });
  const report = await page.evaluate(() => window.axe.run());
  return report.violations.map(
    (violation) => `${violation.impact} ${violation.id}`,
  );
}

const { Given, When, Then } = createBdd();

Given("the app is served at a phone viewport", async ({ page }) => {
  await page.goto("/learn-to-drive/");
});

Then("every screen passes the axe audit", async ({ page }) => {
  const found: string[] = [];
  for (const route of ["", "#/themes", "#/settings", "#/session"]) {
    await page.goto(`/learn-to-drive/${route}`);
    found.push(...(await violationsOf(page)));
  }
  expect(found).toEqual([]);
});

// focus() only places the caret; the answer itself is made with real key presses.
When("I activate the start button with the keyboard", async ({ page }) => {
  await expect(page.getByRole("heading", { name: "Сегодня" })).toBeVisible();
  await page.getByRole("button", { name: /Начать урок|Продолжить/ }).focus();
  await page.keyboard.press("Enter");
});

Then("the first answer option is focused", async ({ page }) => {
  await expect(page.locator(".options button").first()).toBeFocused();
});

Then(
  "Enter answers the question and announces the verdict",
  async ({ page }) => {
    await page.keyboard.press("Enter");
    await expect(page.getByRole("status")).toBeVisible();
    await expect(page.getByRole("button", { name: "Далее" })).toBeVisible();
  },
);
