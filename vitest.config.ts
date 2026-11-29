import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.ts", "tests/**/*.test.tsx"],
    setupFiles: ["tests/setup.ts"],
    coverage: {
      include: ["src/**/*.{ts,tsx}"],
      thresholds: {
        "src/domain/**/*.ts": { branches: 90 },
        "src/storage/**/*.ts": { branches: 90 },
      },
    },
  },
});
