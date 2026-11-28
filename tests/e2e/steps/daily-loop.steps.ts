import { createBdd } from "playwright-bdd";

const { Given, When } = createBdd();

const DAY_MS = 86_400_000;

Given("a fresh app with a frozen clock", async ({ page, context }) => {
  await context.clock.install({ time: Date.parse("2026-11-29T10:00:00") });
  await page.goto("/learn-to-drive/");
});

When("a day passes", async ({ context }) => {
  await context.clock.fastForward(DAY_MS);
});
