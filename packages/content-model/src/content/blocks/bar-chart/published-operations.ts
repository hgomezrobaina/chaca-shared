import { TranslationConfig } from "../../../i18n/languages"

export interface OperationRow {
  key: string
  label: TranslationConfig
  /** `null` cuando esa librería no tiene equivalente para la operación. */
  chaca: string | null
  faker: string | null
  chance: string | null
  falso: string | null
}

/** Las 17 operaciones de una sola llamada, de `tasks.md` §3 («Las cifras que se publican»). Se
 * publican todas, ganen o no (regla de negocio 4). Vive aquí, no en una página o un post concreto,
 * para que los dos la lean sin que uno dependa del otro. */
export const OPERATIONS: OperationRow[] = [
  {
    key: "uuid",
    label: { en: "UUID", es: "UUID" },
    chaca: "499 ns",
    faker: "2,9 µs",
    chance: "9,4 µs",
    falso: "5,5 µs",
  },
  {
    key: "full-name",
    label: { en: "Full name", es: "Nombre completo" },
    chaca: "560 ns",
    faker: "5,9 µs",
    chance: "1,8 µs",
    falso: "593 ns",
  },
  {
    key: "first-name",
    label: { en: "First name", es: "Nombre" },
    chaca: "221 ns",
    faker: "531 ns",
    chance: "1,3 µs",
    falso: "354 ns",
  },
  {
    key: "email",
    label: { en: "Email", es: "Correo" },
    chaca: "2,9 µs",
    faker: "5,1 µs",
    chance: "3,0 µs",
    falso: "1,3 µs",
  },
  {
    key: "url",
    label: { en: "URL", es: "URL" },
    chaca: "395 ns",
    faker: "2,6 µs",
    chance: "3,3 µs",
    falso: "518 ns",
  },
  {
    key: "ip",
    label: { en: "IP address", es: "Dirección IP" },
    chaca: "962 ns",
    faker: "6,6 µs",
    chance: "937 ns",
    falso: "2,1 µs",
  },
  {
    key: "int-range",
    label: { en: "Integer in range", es: "Entero en un rango" },
    chaca: "219 ns",
    faker: "227 ns",
    chance: "275 ns",
    falso: "461 ns",
  },
  {
    key: "float",
    label: { en: "Float", es: "Decimal" },
    chaca: "311 ns",
    faker: "236 ns",
    chance: "1,1 µs",
    falso: "447 ns",
  },
  {
    key: "boolean",
    label: { en: "Boolean", es: "Booleano" },
    chaca: "213 ns",
    faker: "231 ns",
    chance: "292 ns",
    falso: "253 ns",
  },
  {
    key: "hexadecimal",
    label: { en: "Hexadecimal", es: "Hexadecimal" },
    chaca: "3,4 µs",
    faker: "883 ns",
    chance: "742 ns",
    falso: "407 ns",
  },
  {
    key: "alphanumeric",
    label: { en: "Alphanumeric", es: "Alfanumérico" },
    chaca: "1,8 µs",
    faker: "1,8 µs",
    chance: null,
    falso: "437 ns",
  },
  {
    key: "word",
    label: { en: "Word", es: "Palabra" },
    chaca: "893 ns",
    faker: "379 ns",
    chance: "3,5 µs",
    falso: "270 ns",
  },
  {
    key: "sentence",
    label: { en: "Sentence", es: "Frase" },
    chaca: "2,2 µs",
    faker: "2,9 µs",
    chance: "48,5 µs",
    falso: "4,3 µs",
  },
  {
    key: "country",
    label: { en: "Country", es: "País" },
    chaca: "1,3 µs",
    faker: "354 ns",
    chance: "804 ns",
    falso: "286 ns",
  },
  {
    key: "zip-code",
    label: { en: "Zip code", es: "Código postal" },
    chaca: "3,2 µs",
    faker: "898 ns",
    chance: "1,8 µs",
    falso: "890 ns",
  },
  {
    key: "city",
    label: { en: "City", es: "Ciudad" },
    chaca: null,
    faker: "3,4 µs",
    chance: "4,8 µs",
    falso: "276 ns",
  },
  {
    key: "past-date",
    label: { en: "Past date", es: "Fecha pasada" },
    chaca: "393 ns",
    faker: "1,0 µs",
    chance: null,
    falso: "1,3 µs",
  },
]
