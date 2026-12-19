import { defineConfig } from "vite";

export default defineConfig({
  build: {
    outDir: "../custom_components/nachschub/frontend",
    emptyOutDir: true,
    lib: {
      entry: "src/index.ts",
      formats: ["es"],
      fileName: () => "nachschub-cards.js",
    },
    minify: true,
  },
  test: {
    environment: "happy-dom",
    include: ["test/**/*.test.ts"],
  },
});
