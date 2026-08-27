import { fileURLToPath, URL } from "node:url";
import vue from "@vitejs/plugin-vue";
import dts from "vite-plugin-dts";
import { defineConfig } from "vite";

// Library build: src/index.ts → dist/vue-guarded-save.js (es) + .umd.cjs +
// generated .d.ts. The playground is a plain app root, excluded from the lib
// build (build only compiles what src/index.ts reaches).
export default defineConfig({
  plugins: [
    vue(),
    dts({
      tsconfigPath: "./tsconfig.json",
      insertTypesEntry: true,
      // tsconfig includes playground for typechecking, but its types don't ship.
      exclude: ["playground/**/*"],
    }),
  ],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  build: {
    lib: {
      entry: fileURLToPath(new URL("./src/index.ts", import.meta.url)),
      name: "VueGuardedSave",
      fileName: "vue-guarded-save",
    },
    rollupOptions: {
      // vue + vue-router are peers — never bundled.
      external: ["vue", "vue-router"],
      output: { globals: { vue: "Vue", "vue-router": "VueRouter" } },
    },
  },
});
