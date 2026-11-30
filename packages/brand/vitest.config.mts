import { defineConfig } from "vitest/config"

export default defineConfig({
  test: {
    // El test de la API pública arma un programa de TypeScript: en un runner frío supera los 5 s
    // por defecto.
    testTimeout: 30_000,
  },
})
