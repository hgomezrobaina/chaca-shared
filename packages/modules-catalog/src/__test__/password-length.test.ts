import { describe, expect, it } from "vitest"
import { MODULES, ModuleArguments } from "../index"

/**
 * El bug que motivó este plan: la web declaraba el argumento `len`, el server `length`, y `chaca`
 * solo acepta `length` — quien escribía `len` en el playground recibía una contraseña de 15
 * caracteres, el valor por defecto, sin ningún aviso. Fijado donde no pueda volver.
 */
describe("internet.password", () => {
  it("declares the 'length' argument, not 'len'", () => {
    const section = MODULES.find((candidate) => candidate.id === "internet")
    const password = section?.options.find((candidate) => candidate.id === "password")
    const argumentNames = password?.args.map((argument) => argument.name)

    expect(argumentNames).toContain("length")
    expect(argumentNames).not.toContain("len")
  })

  it("respects the requested length", () => {
    const section = MODULES.find((candidate) => candidate.id === "internet")
    const password = section?.options.find((candidate) => candidate.id === "password")

    if (!password) {
      throw new Error("internet.password no está en el catálogo")
    }

    const value = password.generate(new ModuleArguments({ values: { length: 30 } }))

    expect(typeof value).toBe("string")
    expect((value as string).length).toBe(30)
  })

  it("respects the requested pattern", () => {
    const section = MODULES.find((candidate) => candidate.id === "internet")
    const password = section?.options.find((candidate) => candidate.id === "password")

    if (!password) {
      throw new Error("internet.password no está en el catálogo")
    }

    const value = password.generate(
      new ModuleArguments({ values: { length: 20, pattern: "^[A-Z]+$" } }),
    )

    expect(value).toMatch(/^[A-Z]+$/)
  })
})
