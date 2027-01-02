import { describe, expect, it } from "vitest"
import { RESERVED_HANDLES } from "../reserved-handles"

// Los nombres fijos de la lista y las rutas de la web que una cuenta intentaría tomar primero.
const REQUIRED_HANDLES = [
  "chaca",
  "admin",
  "api",
  "www",
  "support",
  "help",
  "about",
  "pricing",
  "terms",
  "privacy",
  "legal",
  "status",
  "security",
  "team",
  "org",
  "explore",
  "search",
  "new",
  "edit",
  "user",
  "users",
  "dataset",
  "assets",
  "static",
  "public",
  "sitemap",
  "robots",
  "favicon",
  "community",
  "datasets",
  "docs",
  "blog",
  "settings",
  "login",
]

describe("RESERVED_HANDLES", () => {
  it("is written in lowercase", () => {
    const notLowercase = RESERVED_HANDLES.filter((handle) => {
      return handle !== handle.toLowerCase()
    })

    expect(notLowercase).toEqual([])
  })

  it("has no repeated value", () => {
    expect(new Set(RESERVED_HANDLES).size).toBe(RESERVED_HANDLES.length)
  })

  it.each(REQUIRED_HANDLES)("reserves %s", (handle) => {
    expect(RESERVED_HANDLES).toContain(handle)
  })
})
