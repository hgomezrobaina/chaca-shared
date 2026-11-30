import { cpSync, mkdirSync } from "node:fs"
import { dirname, join } from "node:path"

/**
 * Qué archivos de `chaca-brand` viajan en el paquete y dónde quedan en `assets/`.
 * Cada fuente tiene que existir: un archivo que falta rompe la generación, no se omite.
 */
const FONT_FILES = [
  "bricolage-grotesque/BricolageGrotesque",
  "instrument-sans/InstrumentSans",
  "instrument-sans/InstrumentSans-Italic",
  "jetbrains-mono/JetBrainsMono",
]

const LOGO_FILES = [
  "chaca-horizontal-color",
  "chaca-horizontal-color-dark",
  "chaca-vertical-color",
  "chaca-vertical-color-dark",
  "chaca-symbol-color",
  "chaca-wordmark-color",
  "chaca-horizontal-black",
  "chaca-horizontal-white",
  "chaca-symbol-black",
  "chaca-symbol-white",
  "chaca-favicon-color",
]

const WEB_FILES = [
  "favicon.ico",
  "favicon.svg",
  "apple-touch-icon.png",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "site.webmanifest",
]

function copyPlan() {
  const fonts = FONT_FILES.flatMap((file) => [
    [`assets/fonts/${file}.woff2`, `fonts/${file.split("/")[1]}.woff2`],
    [`assets/fonts/${file}.ttf`, `fonts/${file.split("/")[1]}.ttf`],
  ])
  const licenses = ["bricolage-grotesque", "instrument-sans", "jetbrains-mono"].map((dir) => [
    `assets/fonts/${dir}/OFL.txt`,
    `fonts/OFL-${dir}.txt`,
  ])
  const logos = LOGO_FILES.map((file) => [`logo/svg/${file}.svg`, `logo/${file}.svg`])
  const web = WEB_FILES.map((file) => [`exports/web/${file}`, `web/${file}`])
  // El correo lleva el lockup en PNG transparente, uno para cada fondo (design.md § Correos).
  const email = [
    ["exports/logo/horizontal-512.png", "email/chaca-horizontal@2x.png"],
    ["exports/logo/horizontal-dark-512.png", "email/chaca-horizontal-dark@2x.png"],
  ]
  const social = [["applications/og-image.png", "og-default.png"]]

  return [...fonts, ...licenses, ...logos, ...web, ...email, ...social]
}

export function emitAssets({ source, outDir }) {
  for (const [from, to] of copyPlan()) {
    const target = join(outDir, "assets", to)

    mkdirSync(dirname(target), { recursive: true })
    cpSync(source.path(from), target)
  }
}
