import { TranslationConfig } from "../../i18n/languages"

/**
 * Lo mínimo que un enlace necesita saber de su destino. Es estructural a propósito: así el
 * módulo markdown no importa el módulo docs, y cualquier página que tenga esta forma sirve.
 */
export interface LinkTarget {
  readonly redirect: string
  readonly title: TranslationConfig
}
