import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"

/** Lee archivos del repo `chaca-brand` y falla con un mensaje claro si no está clonado al lado. */
export class BrandSource {
  constructor({ dir }) {
    this.dir = dir

    if (!existsSync(dir)) {
      throw new Error(
        `No se encontró el repo 'chaca-brand' en ${dir}. El generador espera que esté clonado ` +
          `como hermano de 'chaca-shared'.`,
      )
    }
  }

  path(relative) {
    return join(this.dir, relative)
  }

  text(relative) {
    const file = this.path(relative)

    if (!existsSync(file)) {
      throw new Error(`No se encontró chaca-brand/${relative} en ${this.dir}.`)
    }

    return readFileSync(file, "utf8")
  }

  json(relative) {
    return JSON.parse(this.text(relative))
  }
}
