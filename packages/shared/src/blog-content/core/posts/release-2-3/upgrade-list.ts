import {
  BulletList,
  InlineCode,
  ListEntry,
  Literal,
  Localized,
  Text,
} from "../../../../content-model"

export const UPGRADE_LIST = new BulletList([
  new ListEntry({
    nodes: [
      new Text({
        en: "An error that is not a ",
        es: "Un error que no sea ",
      }),
      new InlineCode("ChacaError"),
      new Text({
        en: ", thrown inside the function of a field, is no longer the error you catch — it arrives wrapped. If you were matching on ",
        es: ", lanzado dentro de la función de un campo, ya no es el error que capturas — llega envuelto. Si comparabas ",
      }),
      new InlineCode("error.message"),
      new Text({ en: ", switch to ", es: ", pasa a " }),
      new InlineCode("error.cause?.message"),
      new Text({ en: " (or ", es: " (o " }),
      new InlineCode("error.originalError"),
      new Text({
        en: "), and move the ",
        es: "), y mueve las comprobaciones ",
      }),
      new InlineCode("instanceof"),
      new Text({
        en: " checks of your own error types to the ",
        es: " de tus propios tipos de error a la cadena de ",
      }),
      new InlineCode("cause"),
      new Text({ en: " chain.", es: "." }),
    ],
  }),
  new ListEntry({
    nodes: [
      new Text({
        en: "Image urls changed host and shape. Any snapshot or assertion matching the old ",
        es: "Las urls de imagen cambiaron de host y de forma. Cualquier snapshot o aserción que comparara el valor antiguo de ",
      }),
      new InlineCode("lexica.art"),
      new Text({ en: " or ", es: " o " }),
      new InlineCode("multiavatar"),
      new Text({
        en: " value needs updating. A ",
        es: " hay que actualizarla. Un ",
      }),
      new InlineCode("width"),
      new Text({ en: " or ", es: " o un " }),
      new InlineCode("height"),
      new Text({
        en: " of ",
        es: " de ",
      }),
      new InlineCode("0"),
      new Text({
        en: " or less is now clamped to ",
        es: " o menos ahora se ajusta a ",
      }),
      new InlineCode("1"),
      new Text({
        en: " instead of producing an invalid url.",
        es: " en lugar de generar una url inválida.",
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new Text({ en: "The ", es: "Los objetos " }),
      new InlineCode("refFields"),
      new Text({ en: " and ", es: " y " }),
      new InlineCode("currentFields"),
      new Localized({
        en: [
          new Literal(" objects a "),
          new InlineCode("ref"),
          new Literal("'s "),
          new InlineCode("where"),
          new Literal(
            " receives are now shared between calls, and must be treated as read-only. Each call used to get a freshly built copy, so a ",
          ),
        ],
        es: [
          new Literal(" que recibe el "),
          new InlineCode("where"),
          new Literal(" de un "),
          new InlineCode("ref"),
          new Literal(
            " ahora se comparten entre llamadas, así que hay que tratarlos como de sólo lectura. Antes cada llamada recibía una copia nueva, así que un ",
          ),
        ],
      }),
      new InlineCode("where"),
      new Text({
        en: " that wrote to one of them saw its change disappear; now that write would be visible to later calls. Reading them — which is all a filter should do — is unaffected.",
        es: " que escribiera en uno de ellos veía desaparecer su cambio; ahora esa escritura la verían las llamadas siguientes. Leerlos, que es lo único que debería hacer un filtro, no cambia.",
      }),
    ],
  }),
])
