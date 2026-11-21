/**
 * Copiado de `chaca-web/src/modules/app/modules/language/interfaces.ts`, no reexportado: `chaca-web`
 * conserva su propia declaración (desvío aprobado, ver pendientes.md P-5). Un test en `chaca-web`
 * (`languages-in-sync.test.ts`) compara los valores de las dos copias y falla si divergen.
 */
export type Languages = "en" | "es"

export type TranslationConfig<V = string> = { [language in Languages]: V }

export type Translation<T, V> = {
  [key in keyof T]: V
}

export type TranslationInput<T, V> = {
  [key in keyof T]: TranslationConfig<V>
}
