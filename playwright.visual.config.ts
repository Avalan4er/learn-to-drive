import { defineConfig } from "@playwright/test";

/** Visual regression, local only: snapshots are gitignored and OS-specific. */
export default defineConfig({
  testDir: "tests/visual",
  reporter: "html",
  updateSnapshots: "none",
  use: {
    baseURL: "http://localhost:4173",
    viewport: { width: 360, height: 640 },
  },
  webServer: {
    command: "npm run preview",
    url: "http://localhost:4173/learn-to-drive/",
  },
});
