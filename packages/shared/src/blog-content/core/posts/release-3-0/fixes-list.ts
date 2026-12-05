import { BulletList, InlineCode, ListEntry, Text } from "../../../../content-model"

export const FIXES_LIST = new BulletList([
  new ListEntry({
    nodes: [
      new Text({ en: "2.4.0: a ", es: "2.4.0: un campo " }),
      new InlineCode("probability"),
      new Text({
        en: " field did not respect small chances. It picked from a pool of 10 slots, and every option above 0 got at least one: with ",
        es: " no respetaba las probabilidades pequeñas. Elegía de un reparto de 10 casillas, y toda opción por encima de 0 se llevaba al menos una: con ",
      }),
      new InlineCode("chance: 0.001"),
      new Text({ en: " next to ", es: " junto a " }),
      new InlineCode("0.999"),
      new Text({
        en: ", the rare option came out in 9.14% of 20,000 documents with 2.3.1, and in 0.10% with 3.0.1. It now picks by the exact cumulative weight.",
        es: ", la opción rara salía en el 9,14 % de 20 000 documentos con la 2.3.1, y en el 0,10 % con la 3.0.1. Ahora elige por el peso acumulado exacto.",
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new InlineCode("date.between"),
      new Text({ en: " ignored ", es: " ignoraba " }),
      new InlineCode("from"),
      new Text({ en: " and ", es: " y " }),
      new InlineCode("to"),
      new Text({ en: " given as text (", es: " cuando se pasaban como texto (" }),
      new InlineCode('"2020-01-01T00:00:00.000Z"'),
      new Text({
        en: ", as in its own example) and returned any date between 1900 and 2300. It now honours them, and a bound that is not a valid date throws.",
        es: ", como en su propio ejemplo) y devolvía cualquier fecha entre 1900 y 2300. Ahora los respeta, y un límite que no es una fecha válida lanza un error.",
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new InlineCode("distribution.poisson"),
      new Text({ en: " with a ", es: " con un " }),
      new InlineCode("lambda"),
      new Text({
        en: " below 30 could hang forever when the random number was very close to 1. The loops of ",
        es: " menor que 30 podía quedarse colgado para siempre cuando el número aleatorio estaba muy cerca de 1. Además, los bucles de ",
      }),
      new InlineCode("normal"),
      new Text({ en: ", ", es: ", " }),
      new InlineCode("logNormal"),
      new Text({ en: ", ", es: ", " }),
      new InlineCode("poisson"),
      new Text({ en: " and ", es: " y " }),
      new InlineCode("binomial"),
      new Text({
        en: " are now capped at 10,000 tries as well.",
        es: " tienen ahora un tope de 10 000 intentos.",
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new InlineCode("date.timeAgo()"),
      new Text({
        en: ' said "1 days ago". It now says "1 day ago" (and «hace 1 día» in Spanish).',
        es: " decía «hace 1 días». Ahora dice «hace 1 día» (y «1 day ago» en inglés).",
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new InlineCode("lorem.*"),
      new Text({ en: ", ", es: ", " }),
      new InlineCode("datatype.hexadecimal"),
      new Text({ en: " (and so ", es: " (y por tanto " }),
      new InlineCode("id.mongodbId"),
      new Text({ en: ") and ", es: ") e " }),
      new InlineCode("internet.emoji"),
      new Text({
        en: " used their own random generator, not the one Chaca uses everywhere else; they can now be reproduced with a seed.",
        es: " usaban su propio generador aleatorio y no el que Chaca usa en el resto de la librería; ahora se pueden reproducir con una semilla.",
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new InlineCode("word.conjuction()"),
      new Text({
        en: " was missing an ",
        es: " le faltaba una ",
      }),
      new InlineCode("n"),
      new Text({ en: ". It is now ", es: ". Ahora se llama " }),
      new InlineCode("conjunction()"),
      new Text({
        en: ", and the old name still works as a deprecated alias.",
        es: ", y el nombre antiguo sigue funcionando como alias obsoleto.",
      }),
    ],
  }),
])
