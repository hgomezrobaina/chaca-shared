import { ModuleArgumentValues } from "./module-argument-value"

interface Props {
  values: ModuleArgumentValues
}

/**
 * Lee los argumentos que llegan de fuera con el tipo que el módulo declaró. Un argumento ausente
 * devuelve `undefined`: el método de `chaca` aplica entonces su propio valor por defecto.
 */
export class ModuleArguments {
  private readonly values: ModuleArgumentValues

  constructor({ values }: Props) {
    this.values = values
  }

  number(name: string): number | undefined {
    const value = this.values[name]

    return typeof value === "number" ? value : undefined
  }

  /**
   * `datatype.bigint` es el único módulo que necesita un `bigint` de verdad: nadie puede enviar
   * uno por HTTP (JSON no tiene ese tipo), así que esto convierte el `number` que sí llega.
   */
  bigInt(name: string): bigint | undefined {
    const value = this.values[name]

    return typeof value === "number" ? BigInt(Math.trunc(value)) : undefined
  }

  text(name: string): string | undefined {
    const value = this.values[name]

    return typeof value === "string" ? value : undefined
  }

  bool(name: string): boolean | undefined {
    const value = this.values[name]

    return typeof value === "boolean" ? value : undefined
  }

  /**
   * Un argumento `DATE` llega como `Date` cuando lo construye código del mismo proceso, o como
   * string cuando viene de JSON (HTTP no tiene un tipo `Date`) — imita `chaca`, que acepta las dos
   * formas (`ArgDate = Date | string`, `chaca/src/modules/date/index.ts:351-358`).
   */
  date(name: string): Date | undefined {
    const value = this.values[name]

    if (value instanceof Date) {
      return value
    }

    return typeof value === "string" ? new Date(value) : undefined
  }

  select(name: string): string | undefined {
    const value = this.values[name]

    return typeof value === "string" ? value : undefined
  }

  /**
   * `internet.password` es el único módulo que necesita un `RegExp` de verdad: por HTTP solo llega
   * el patrón como texto (JSON no tiene un tipo `RegExp`), así que esto construye el `RegExp` que
   * `chaca` espera, sin banderas.
   */
  regExp(name: string): RegExp | undefined {
    const value = this.values[name]

    return typeof value === "string" ? new RegExp(value) : undefined
  }
}
