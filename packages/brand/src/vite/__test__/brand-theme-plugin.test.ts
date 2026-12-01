import { runInNewContext } from "node:vm"
import { describe, expect, it } from "vitest"
import { ROLES } from "../../generated/brand-data"
import { THEME_PREFERENCE, resolveColorMode } from "../../theme/color-mode"
import { buildAntiFlickerScript } from "../anti-flicker-script"
import { brandThemePlugin } from "../brand-theme-plugin"

const KEY = "test-theme-preference"

function runScript({ cached, systemDark }: { cached?: string; systemDark: boolean }) {
  const classes = new Set<string>()
  const store = new Map<string, string>(cached === undefined ? [] : [[KEY, cached]])

  store.set("theme", "dark")

  runInNewContext(buildAntiFlickerScript({ storageKey: KEY }), {
    document: {
      documentElement: {
        classList: {
          toggle: (name: string, force: boolean) =>
            force ? classes.add(name) : classes.delete(name),
        },
      },
    },
    window: { matchMedia: () => ({ matches: systemDark }) },
    localStorage: {
      getItem: (key: string) => store.get(key) ?? null,
      removeItem: (key: string) => store.delete(key),
    },
  })

  return { dark: classes.has("dark"), store }
}

describe("brandThemePlugin", () => {
  const { handler } = brandThemePlugin({ storageKey: KEY }).transformIndexHtml
  const { tags } = handler("<html></html>")

  it("injects the anti-flicker script first, with the app storage key", () => {
    const script = tags.find((tag) => tag.tag === "script")

    expect(script?.injectTo).toBe("head-prepend")
    expect(script?.children).toContain(KEY)
  })

  it("injects one theme-color meta per color mode", () => {
    const metas = tags.filter((tag) => tag.tag === "meta")

    expect(metas.map((tag) => [tag.attrs?.media, tag.attrs?.content])).toEqual([
      ["(prefers-color-scheme: light)", ROLES.bg.light],
      ["(prefers-color-scheme: dark)", ROLES.bg.dark],
    ])
  })

  it("injects the favicon, the apple touch icon and the manifest", () => {
    const hrefs = tags.filter((tag) => tag.tag === "link").map((tag) => tag.attrs?.href)

    expect(hrefs).toEqual([
      "/favicon.ico",
      "/favicon.svg",
      "/apple-touch-icon.png",
      "/site.webmanifest",
    ])
  })

  it("injects the style that turns transitions off while switching", () => {
    const style = tags.find((tag) => tag.tag === "style")

    expect(style?.children).toContain(".theme-switching")
  })

  it("leaves the html untouched", () => {
    expect(handler("<html></html>").html).toBe("<html></html>")
  })
})

describe("anti-flicker script", () => {
  for (const preference of Object.values(THEME_PREFERENCE)) {
    for (const systemDark of [false, true]) {
      it(`agrees with resolveColorMode for ${preference} and systemPrefersDark=${systemDark}`, () => {
        const expected = resolveColorMode({ preference, systemPrefersDark: systemDark }) === "dark"

        expect(runScript({ cached: preference, systemDark }).dark).toBe(expected)
      })
    }
  }

  it("falls back to the system when the cache is empty", () => {
    expect(runScript({ systemDark: true }).dark).toBe(true)
  })

  it("falls back to the system when the cache holds the old lowercase value", () => {
    expect(runScript({ cached: "dark", systemDark: false }).dark).toBe(false)
  })

  it("removes the old theme key", () => {
    expect(runScript({ systemDark: false }).store.has("theme")).toBe(false)
  })
})

describe("anti-flicker script without a working browser API", () => {
  function run({
    getItem,
    matchMedia,
  }: {
    getItem: () => string | null
    matchMedia?: () => { matches: boolean }
  }) {
    const classes = new Set<string>()

    runInNewContext(buildAntiFlickerScript({ storageKey: KEY }), {
      document: {
        documentElement: {
          classList: {
            toggle: (name: string, force: boolean) =>
              force ? classes.add(name) : classes.delete(name),
          },
        },
      },
      window: { matchMedia },
      localStorage: {
        getItem,
        removeItem: () => undefined,
      },
    })

    return classes.has("dark")
  }

  it("still follows a dark system when the storage throws", () => {
    const dark = run({
      getItem: () => {
        throw new Error("blocked")
      },
      matchMedia: () => ({ matches: true }),
    })

    expect(dark).toBe(true)
  })

  it("still applies an explicit DARK preference when matchMedia is missing", () => {
    expect(run({ getItem: () => THEME_PREFERENCE.DARK })).toBe(true)
  })
})

describe("brandThemePlugin base", () => {
  it("prefixes the asset links with the Vite base", () => {
    const plugin = brandThemePlugin({ storageKey: KEY })

    plugin.configResolved({ base: "/app" })

    const hrefs = plugin.transformIndexHtml
      .handler("<html></html>")
      .tags.filter((tag) => tag.tag === "link")
      .map((tag) => tag.attrs?.href)

    expect(hrefs).toContain("/app/favicon.ico")
    expect(hrefs).toContain("/app/site.webmanifest")
  })
})
