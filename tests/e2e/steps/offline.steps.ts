import { createBdd } from "playwright-bdd";

const { Given, When } = createBdd();

Given("the app is ready offline", async ({ page }) => {
  await page.goto("/learn-to-drive/");
  // The precached shell is only served once the worker is active.
  await page.waitForFunction(() =>
    navigator.serviceWorker.ready.then(
      (registration) => registration.active !== null,
    ),
  );
});

When("I go offline and reload", async ({ page, context }) => {
  await context.setOffline(true);
  await page.reload();
});
