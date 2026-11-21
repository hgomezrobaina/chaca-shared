import { BulletList, InlineCode, ListEntry, Text } from "../../../../content-model"

export const FIXES_LIST = new BulletList([
  new ListEntry({
    nodes: [
      new InlineCode("chaca.pick"),
      new Text({ en: " and ", es: " e " }),
      new InlineCode("isArray"),
      new Text({ en: " with ", es: " con " }),
      new InlineCode("{ min, max }"),
      new Text({ en: " could never reach ", es: " nunca podían alcanzar " }),
      new InlineCode("max"),
      new Text({
        en: " — the upper bound is now inclusive, as documented.",
        es: " — el límite superior ahora es inclusivo, como indica la documentación.",
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new Text({
        en: "The Java exporter generated code that did not compile (missing semicolons, wrong float literals, invalid ",
        es: "El exportador de Java generaba código que no compilaba (puntos y coma faltantes, literales float incorrectos, tipos ",
      }),
      new InlineCode("bigint"),
      new Text({
        en: " types, reserved-word identifiers). It compiles now.",
        es: " inválidos, identificadores con palabras reservadas). Ahora compila.",
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new Text({
        en: "PostgreSQL export: single quotes in strings are properly escaped, all-null columns get a ",
        es: "Export a PostgreSQL: las comillas simples en strings se escapan correctamente, las columnas donde todo es null reciben tipo ",
      }),
      new InlineCode("TEXT"),
      new Text({
        en: " type, dates keep their time as ",
        es: ", las fechas conservan la hora como ",
      }),
      new InlineCode("TIMESTAMP"),
      new Text({
        en: ", and reserved-word identifiers are double quoted.",
        es: " y los identificadores con palabras reservadas van entre comillas dobles.",
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new Text({
        en: "An array ",
        es: "Un campo ",
      }),
      new InlineCode("ref"),
      new Text({
        en: " field that runs out of values no longer pads the array with ",
        es: " en array que se queda sin valores ya no rellena el array con ",
      }),
      new InlineCode("null"),
      new Text({
        en: " — it stops at the references it could actually resolve, which also makes large ",
        es: " — se detiene en las referencias que pudo resolver, lo que además hace notablemente más rápidos los ",
      }),
      new InlineCode("isArray"),
      new Text({
        en: " refs noticeably faster.",
        es: " grandes con refs.",
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new InlineCode("modules.date.past/soon/between"),
      new Text({ en: " no longer mutate the ", es: " ya no mutan el " }),
      new InlineCode("Date"),
      new Text({ en: " you pass in.", es: " que les pasas." }),
    ],
  }),
  new ListEntry({
    nodes: [
      new Text({
        en: "In CSV, missing values are empty cells instead of the literal string ",
        es: "En CSV los valores ausentes son celdas vacías en lugar del string literal ",
      }),
      new InlineCode("undefined"),
      new Text({
        en: ", and YAML no longer silently drops ",
        es: ", y YAML ya no descarta silenciosamente los valores ",
      }),
      new InlineCode("bigint"),
      new Text({ en: " values.", es: "." }),
    ],
  }),
])
