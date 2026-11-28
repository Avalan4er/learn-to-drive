import { expect } from "@playwright/test";
import { createBdd } from "playwright-bdd";

const { Given, Then } = createBdd();

Given("I am on the app", async ({ page }) => {
  await page.goto("/learn-to-drive/");
});

Then("I see the heading {string}", async ({ page }, heading) => {
  await expect(page.getByRole("heading", { name: heading })).toBeVisible();
});

Then("the app loads without console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.reload();
  await expect(page.getByRole("heading", { name: "Сегодня" })).toBeVisible();
  expect(errors).toEqual([]);
});
