import { Options } from "tsup"

/**
 * Base compartida de los paquetes del workspace (hoy uno solo, `packages/shared`). Cada
 * `packages/*\/tsup.config.ts` la extiende con su propio `entry` — imita
 * `chaca/tsup.config.ts:3-10`.
 *
 * `platform: "neutral"` porque el paquete no toca `fs` ni el DOM: el mismo
 * build sirve a Vite (chaca-web), a Node/NestJS (chaca-web-server) y a
 * Remotion (chaca-videos).
 */
export const sharedTsupOptions: Options = {
  target: "es2020",
  sourcemap: true,
  dts: true,
  treeshake: true,
  splitting: false,
  platform: "neutral",
  format: ["cjs", "esm"],
  clean: true,
}
