import { defineConfig } from "vitest/config";

// Imita chaca/vitest.config.mts. Cada paquete comparte esta config vía
// `projects`, así que `vitest run` en la raíz corre los cinco a la vez.
export default defineConfig({
  test: {
    projects: ["packages/*"],
  },
});
