import { fileURLToPath } from "node:url";
import { resolve, dirname } from "node:path";
import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Sub-package entry points — each gets its own ESM + CJS chunk
const entries: Record<string, string> = {
  index: resolve(__dirname, "src/index.ts"),
  "array/index": resolve(__dirname, "src/array/index.ts"),
  "object/index": resolve(__dirname, "src/object/index.ts"),
  "string/index": resolve(__dirname, "src/string/index.ts"),
  "number/index": resolve(__dirname, "src/number/index.ts"),
  "function/index": resolve(__dirname, "src/function/index.ts"),
  "is/index": resolve(__dirname, "src/is/index.ts"),
  "types/index": resolve(__dirname, "src/types/index.ts"),
};

export default defineConfig({
  build: {
    target: "es2022",
    lib: {
      entry: entries,
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    rollupOptions: {
      external: [],
      output: {
        preserveModules: true,
        preserveModulesRoot: "src",
        exports: "named",
      },
    },
    sourcemap: true,
    emptyOutDir: true,
    minify: false,
  },

  plugins: [
    dts({
      insertTypesEntry: true,
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.test.ts", "src/**/*.spec.ts"],
    }),
  ],
});
