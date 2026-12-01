import { beforeEach, describe, expect, it } from "vitest"
import { COLOR_MODE, THEME_PREFERENCE } from "../color-mode"
import { ThemeController, type ThemeEnvironment } from "../theme-controller"

const KEY = "test-theme-preference"

class FakeSystem {
  matches = false
  private listeners: (() => void)[] = []

  addEventListener(_type: "change", listener: () => void) {
    this.listeners.push(listener)
  }

  removeEventListener(_type: "change", listener: () => void) {
    this.listeners = this.listeners.filter((current) => current !== listener)
  }

  setDark(value: boolean) {
    this.matches = value
    this.listeners.forEach((listener) => listener())
  }

  get listenerCount() {
    return this.listeners.length
  }
}

function setup({ cached, systemDark = false }: { cached?: string; systemDark?: boolean } = {}) {
  const classes = new Set<string>()
  const store = new Map<string, string>(cached === undefined ? [] : [[KEY, cached]])
  const system = new FakeSystem()
  const frames: (() => void)[] = []

  system.matches = systemDark

  const environment: ThemeEnvironment = {
    root: {
      classList: {
        toggle: (name, force) => {
          const on = force ?? !classes.has(name)

          if (on) classes.add(name)
          else classes.delete(name)

          return on
        },
        remove: (name) => {
          classes.delete(name)
        },
      },
    },
    storage: {
      getItem: (key) => store.get(key) ?? null,
      setItem: (key, value) => void store.set(key, value),
      removeItem: (key) => void store.delete(key),
    },
    matchMedia: () => system,
    nextFrame: (callback) => void frames.push(callback),
  }

  const controller = new ThemeController({ storageKey: KEY, environment })

  return { controller, classes, store, system, frames }
}

describe("ThemeController", () => {
  let scene: ReturnType<typeof setup>

  beforeEach(() => {
    scene = setup()
  })

  it("starts following the system when nothing is cached", () => {
    scene.controller.start()

    expect(scene.controller.preference).toBe(THEME_PREFERENCE.SYSTEM)
    expect(scene.classes.has("dark")).toBe(false)
  })

  it("applies the cached preference on start", () => {
    const dark = setup({ cached: THEME_PREFERENCE.DARK })

    dark.controller.start()

    expect(dark.controller.colorMode).toBe(COLOR_MODE.DARK)
    expect(dark.classes.has("dark")).toBe(true)
  })

  it("applies and caches a changed preference", () => {
    scene.controller.start()
    scene.controller.changePreference(THEME_PREFERENCE.DARK)

    expect(scene.classes.has("dark")).toBe(true)
    expect(scene.store.get(KEY)).toBe("DARK")
  })

  it("follows the system while the preference is SYSTEM", () => {
    scene.controller.start()
    scene.system.setDark(true)

    expect(scene.controller.colorMode).toBe(COLOR_MODE.DARK)
    expect(scene.classes.has("dark")).toBe(true)
  })

  it("ignores the system once the preference is explicit", () => {
    scene.controller.start()
    scene.controller.changePreference(THEME_PREFERENCE.LIGHT)
    scene.system.setDark(true)

    expect(scene.controller.colorMode).toBe(COLOR_MODE.LIGHT)
    expect(scene.classes.has("dark")).toBe(false)
  })

  it("ignores the old lowercase cache value", () => {
    const old = setup({ cached: "dark" })

    old.controller.start()

    expect(old.controller.preference).toBe(THEME_PREFERENCE.SYSTEM)
    expect(old.classes.has("dark")).toBe(false)
  })

  it("ignores an unknown cache value", () => {
    const unknown = setup({ cached: "purple" })

    expect(unknown.controller.preference).toBe(THEME_PREFERENCE.SYSTEM)
  })

  it("clears the cache and goes back to the system on reset", () => {
    scene.controller.start()
    scene.controller.changePreference(THEME_PREFERENCE.DARK)
    scene.controller.reset()

    expect(scene.store.has(KEY)).toBe(false)
    expect(scene.controller.preference).toBe(THEME_PREFERENCE.SYSTEM)
    expect(scene.classes.has("dark")).toBe(false)
  })

  it("turns transitions off for one frame while the mode changes", () => {
    scene.controller.start()
    scene.controller.changePreference(THEME_PREFERENCE.DARK)

    expect(scene.classes.has("theme-switching")).toBe(true)

    scene.frames.forEach((frame) => frame())

    expect(scene.classes.has("theme-switching")).toBe(false)
  })

  it("stops listening to the system after stop", () => {
    scene.controller.start()
    scene.controller.stop()

    expect(scene.system.listenerCount).toBe(0)
  })

  it("notifies subscribers and stops after unsubscribing", () => {
    const seen: COLOR_MODE[] = []
    const unsubscribe = scene.controller.subscribe(({ colorMode }) => seen.push(colorMode))

    scene.controller.changePreference(THEME_PREFERENCE.DARK)
    unsubscribe()
    scene.controller.changePreference(THEME_PREFERENCE.LIGHT)

    expect(seen).toEqual([COLOR_MODE.DARK])
  })

  it("keeps working when the storage throws", () => {
    const throwing = () => {
      throw new Error("blocked")
    }
    const system = new FakeSystem()
    const classes = new Set<string>()
    const environment: ThemeEnvironment = {
      root: {
        classList: {
          toggle: (name, force) => {
            if (force) classes.add(name)
            else classes.delete(name)

            return Boolean(force)
          },
          remove: (name) => void classes.delete(name),
        },
      },
      storage: { getItem: throwing, setItem: throwing, removeItem: throwing },
      matchMedia: () => system,
      nextFrame: (callback) => callback(),
    }
    const controller = new ThemeController({ storageKey: KEY, environment })

    expect(controller.preference).toBe(THEME_PREFERENCE.SYSTEM)

    controller.changePreference(THEME_PREFERENCE.DARK)

    expect(controller.colorMode).toBe(COLOR_MODE.DARK)
    expect(classes.has("dark")).toBe(true)
  })
})
