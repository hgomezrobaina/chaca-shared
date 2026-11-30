import { defineConfig } from "vitest/config"

export default defineConfig({
  test: {
    // El test de la API pública arma un programa de TypeScript y el de fronteras lanza ESLint con
    // su resolver: en un runner frío superan los 5 s por defecto.
    testTimeout: 30_000,
  },
})
