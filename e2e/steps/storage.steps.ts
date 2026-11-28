import { expect } from "@playwright/test";
import { createBdd } from "playwright-bdd";

const { When } = createBdd();

const EXPORTED_FILE = "test-results/exported-progress.json";

When("I open {string}", async ({ page }, name) => {
  await page.getByRole("link", { name, exact: true }).click();
});

When("I export the progress", async ({ page }) => {
  const pending = page.waitForEvent("download");
  await page.getByRole("button", { name: "Скачать прогресс" }).click();
  const download = await pending;
  await download.saveAs(EXPORTED_FILE);
});

When("I clear the progress with two confirmations", async ({ page }) => {
  await page.getByRole("button", { name: "Очистить", exact: true }).click();
  await page.getByRole("button", { name: "Да, очистить" }).click();
  await page.getByRole("button", { name: "Очистить", exact: true }).click();
});

When("I import the exported file", async ({ page }) => {
  await expect(page.locator("input[type=file]")).toHaveCount(1);
  await page.setInputFiles("input[type=file]", EXPORTED_FILE);
});
