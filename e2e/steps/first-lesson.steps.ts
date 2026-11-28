import { expect } from "@playwright/test";
import { createBdd } from "playwright-bdd";
import { CORRECT_OPTIONS, WRONG_OPTION } from "./fixtures";

const { Given, When, Then } = createBdd();

Given("a fresh app", async ({ page }) => {
  await page.goto("/learn-to-drive/");
});

When("I start the session", async ({ page }) => {
  await page.getByRole("button", { name: "Начать первый урок" }).click();
});

When("I answer all {int} questions correctly", async ({ page }, count) => {
  expect(count).toBe(CORRECT_OPTIONS.length);
  for (const option of CORRECT_OPTIONS) {
    await page.getByRole("button", { name: option }).click();
    await page.getByRole("button", { name: "Далее" }).click();
  }
});

When("I answer wrongly, then continue three questions", async ({ page }) => {
  await page.getByRole("button", { name: WRONG_OPTION }).click();
  await page.getByRole("button", { name: "Далее" }).click();
  for (const option of CORRECT_OPTIONS.slice(1, 4)) {
    await page.getByRole("button", { name: option }).click();
    await page.getByRole("button", { name: "Далее" }).click();
  }
});

When("I press {string}", async ({ page }, name) => {
  await page.getByRole("button", { name }).click();
});

When("I reload the app", async ({ page }) => {
  await page.reload();
});

Then("I see the button {string}", async ({ page }, name) => {
  await expect(page.getByRole("button", { name })).toBeVisible();
});

Then("I see the text {string}", async ({ page }, text) => {
  // Screen text can be split across nodes (streak · XP), so match the page.
  await expect(page.locator("body")).toContainText(text);
});
