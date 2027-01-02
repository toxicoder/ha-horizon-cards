import { defineConfig } from "vitest/config";

/**
 * Unit-test scope for the Horizon card pack.
 *
 * Tests are colocated with the source they exercise and run in a jsdom environment so Lit custom
 * elements can be rendered and inspected through their shadow roots. The coverage gate measures
 * the shipping source under src and excludes test files, the testing helpers, and the entry point
 * (which only registers cards and logs a banner).
 */
export default defineConfig({
  // Lit's decorators rely on legacy field semantics: `useDefineForClassFields: false` keeps class
  // fields from shadowing the prototype accessors `@property` installs (which would silently break
  // reflection and change detection), and `experimentalDecorators: true` selects the decorator
  // transform the source is written against. esbuild defaults these from the target, so pin them.
  esbuild: {
    tsconfigRaw: {
      compilerOptions: {
        target: "es2022",
        useDefineForClassFields: false,
        experimentalDecorators: true,
      },
    },
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
      include: ["src/**/*.ts"],
      exclude: [
        "src/**/*.test.ts",
        "src/testing/**",
        "src/index.ts",
      ],
    },
  },
});
