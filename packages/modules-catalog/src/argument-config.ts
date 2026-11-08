import { ArgumentType } from "./argument-type"

/** Uno de un conjunto cerrado de valores, y solo uno de ellos. */
export interface ArgumentSelectConfig {
  type: ArgumentType.Select
  values: string[]
}

/**
 * Los cuatro campos extra son opcionales y aditivos — imita
 * `chaca-web-server/src/modules/modules/domain/core/entities/module-argument.ts:30-45`. La mayoría
 * de los módulos `NUMBER` no declara ninguno; `distribution` es el primero en usarlos.
 */
export interface ArgumentNumberConfig {
  type: ArgumentType.Number
  /** Mínimo admitido, inclusive salvo que `exclusiveMin` sea `true`. */
  min?: number
  /** Máximo admitido, inclusive. */
  max?: number
  /** Si solo admite valores enteros. */
  integer?: boolean
  /** Si `min` es exclusivo: el argumento debe ser estrictamente mayor, no igual. */
  exclusiveMin?: boolean
}

export interface ArgumentTextConfig {
  type: ArgumentType.Text
}

export interface ArgumentDateConfig {
  type: ArgumentType.Date
}

export interface ArgumentBooleanConfig {
  type: ArgumentType.Boolean
}

export type ArgumentConfig =
  | ArgumentSelectConfig
  | ArgumentNumberConfig
  | ArgumentTextConfig
  | ArgumentDateConfig
  | ArgumentBooleanConfig
