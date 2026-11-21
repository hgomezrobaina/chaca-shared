import { TranslationConfig, BulletList, ListEntry, Text } from "../../../../../content-model"

/** Las operaciones en las que Chaca queda por debajo de algún competidor, por más del suelo de
 * ruido de 10 puntos (`tasks.md` §3.7) — o, para `city`, sin equivalente propio. Regla de negocio
 * 4: se publica todo lo medido, incluidas las derrotas. */
const ENTRIES: TranslationConfig[] = [
  {
    es: "Correo: chaca tarda 2,9 µs; falso es el más rápido, con 1,3 µs.",
    en: "Email: chaca takes 2.9 µs; falso is the fastest, at 1.3 µs.",
  },
  {
    es: "Decimal: chaca tarda 311 ns; faker es el más rápido, con 236 ns.",
    en: "Float: chaca takes 311 ns; faker is the fastest, at 236 ns.",
  },
  {
    es: "Hexadecimal: chaca tarda 3,4 µs; falso es el más rápido, con 407 ns.",
    en: "Hexadecimal: chaca takes 3.4 µs; falso is the fastest, at 407 ns.",
  },
  {
    es: "Alfanumérico: chaca tarda 1,8 µs; falso es el más rápido, con 437 ns.",
    en: "Alphanumeric: chaca takes 1.8 µs; falso is the fastest, at 437 ns.",
  },
  {
    es: "Palabra: chaca tarda 893 ns; falso es el más rápido, con 270 ns.",
    en: "Word: chaca takes 893 ns; falso is the fastest, at 270 ns.",
  },
  {
    es: "País: chaca tarda 1,3 µs; falso es el más rápido, con 286 ns.",
    en: "Country: chaca takes 1.3 µs; falso is the fastest, at 286 ns.",
  },
  {
    es: "Código postal: chaca tarda 3,2 µs; faker (898 ns) y falso (890 ns) van empatados por delante, dentro del margen de ruido entre ellos.",
    en: "Zip code: chaca takes 3.2 µs; faker (898 ns) and falso (890 ns) are tied ahead of it, within the noise margin between them.",
  },
  {
    es: "Ciudad: chaca no tiene un generador equivalente; faker (3,4 µs), chance (4,8 µs) y falso (276 ns) sí lo tienen.",
    en: "City: chaca has no equivalent generator; faker (3.4 µs), chance (4.8 µs) and falso (276 ns) do.",
  },
]

export const BEHIND_LIST_BLOCK = new BulletList(
  ENTRIES.map((entry) => {
    return new ListEntry({ nodes: [new Text(entry)] })
  }),
)
