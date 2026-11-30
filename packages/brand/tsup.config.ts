import { defineConfig } from "tsup"
import { sharedTsupOptions } from "../../tsup.config"

export default defineConfig({
  ...sharedTsupOptions,
  entry: { index: "src/index.ts", vite: "src/vite/index.ts" },
})
