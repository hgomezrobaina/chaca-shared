import { ROLES } from "../generated/brand-data"
import { COLOR_MODE } from "../theme/color-mode"
import { buildAntiFlickerScript } from "./anti-flicker-script"

interface Props {
  /** La clave de `localStorage` de la app (la web y el backoffice usan una distinta). */
  storageKey: string
}

interface HtmlTag {
  tag: string
  attrs?: Record<string, string>
  children?: string
  injectTo: "head" | "head-prepend"
}

/** Lo mínimo de un plugin de Vite que usamos, para no depender de `vite` en el paquete. */
export interface BrandThemePlugin {
  name: string
  /** Vite avisa de su `base`: los enlaces a los archivos de la marca la llevan delante. */
  configResolved(config: { base: string }): void
  transformIndexHtml: {
    order: "pre"
    handler: (html: string) => { html: string; tags: HtmlTag[] }
  }
}

const SWITCHING_STYLE =
  ".theme-switching *,.theme-switching *::before,.theme-switching *::after{transition:none!important}"

function themeColorTag({ mode, color }: { mode: COLOR_MODE; color: string }): HtmlTag {
  return {
    tag: "meta",
    attrs: { name: "theme-color", content: color, media: `(prefers-color-scheme: ${mode})` },
    injectTo: "head",
  }
}

function linkTag(attrs: Record<string, string>): HtmlTag {
  return { tag: "link", attrs, injectTo: "head" }
}

/**
 * Inyecta en `index.html` lo que la marca necesita antes de pintar: el script anti-parpadeo
 * del tema, los `theme-color` de cada modo, el favicon, el manifest y el estilo que apaga las
 * transiciones durante el cambio de tema.
 *
 * Los archivos (`/favicon.ico`, `/site.webmanifest`…) los copia la app desde
 * `@chacajs/brand/assets/web/` a la raíz de su salida.
 */
export function brandThemePlugin({ storageKey }: Props): BrandThemePlugin {
  let base = "/"

  return {
    name: "chacajs-brand-theme",
    configResolved: (config) => {
      base = config.base.endsWith("/") ? config.base : `${config.base}/`
    },
    transformIndexHtml: {
      order: "pre",
      handler: (html) => ({
        html,
        tags: [
          {
            tag: "script",
            children: buildAntiFlickerScript({ storageKey }),
            injectTo: "head-prepend",
          },
          { tag: "style", children: SWITCHING_STYLE, injectTo: "head" },
          themeColorTag({ mode: COLOR_MODE.LIGHT, color: ROLES.bg.light }),
          themeColorTag({ mode: COLOR_MODE.DARK, color: ROLES.bg.dark }),
          linkTag({ rel: "icon", href: `${base}favicon.ico`, sizes: "32x32" }),
          linkTag({ rel: "icon", href: `${base}favicon.svg`, type: "image/svg+xml" }),
          linkTag({ rel: "apple-touch-icon", href: `${base}apple-touch-icon.png` }),
          linkTag({ rel: "manifest", href: `${base}site.webmanifest` }),
        ],
      }),
    },
  }
}
