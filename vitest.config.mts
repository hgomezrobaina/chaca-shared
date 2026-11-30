import { defineConfig } from "vitest/config"

// Imita chaca/vitest.config.mts. Cada paquete comparte esta config vía
// `projects`, así que `vitest run` en la raíz corre los paquetes del workspace (`packages/shared` y
// `packages/brand`).
export default defineConfig({
  test: {
    projects: ["packages/*"],
  },
})
