import { TranslationConfig } from "./i18n/languages"

/**
 * Repite la forma de `ChacaError` (`chaca-web/src/modules/app/domain/exceptions/chaca-error.ts`) en
 * vez de importarla: el paquete no puede depender de la app. Funciona porque `ChacaError` no tiene
 * miembros privados, así que un error del paquete es estructuralmente asignable donde se espera uno
 * de la app, y porque nadie usa `instanceof ChacaError` en `chaca-web` (verificado: cero coincidencias).
 */
export abstract class ContentError {
  abstract id(): string
  abstract msg(): TranslationConfig
}
