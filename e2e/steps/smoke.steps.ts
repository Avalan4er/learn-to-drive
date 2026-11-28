import { expect } from "@playwright/test";
import { createBdd } from "playwright-bdd";

const { Given, Then } = createBdd();

Given("I am on the app", async ({ page }) => {
  await page.goto("/learn-to-drive/");
});

Then("I see the heading {string}", async ({ page }, heading) => {
  await expect(page.getByRole("heading", { name: heading })).toBeVisible();
});
