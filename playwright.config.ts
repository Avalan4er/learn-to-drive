import { defineConfig } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";

const testDir = defineBddConfig({
  features: "e2e/features/*.feature",
  steps: "e2e/steps/*.ts",
});

export default defineConfig({
  testDir,
  reporter: "html",
  use: {
    baseURL: "http://localhost:4173",
    viewport: { width: 360, height: 640 },
  },
  webServer: {
    command: "npm run preview",
    url: "http://localhost:4173/learn-to-drive/",
  },
});
