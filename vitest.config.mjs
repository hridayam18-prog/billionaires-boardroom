import { defineConfig } from "vitest/config";

// Packaging copies the repo under dist/. Run source tests once, not those copies.
export default defineConfig({
  test: {
    include: ["app/**/__tests__/**/*.{test,spec}.{js,mjs,ts,tsx}"],
  },
});
