import { BulletList, InlineCode, ListEntry, Text } from "../../../../content-model"

export const UPGRADE_LIST = new BulletList([
  new ListEntry({
    nodes: [
      new Text({
        en: "Spanish no longer works without setup. If your code used ",
        es: "El español ya no funciona sin configurarlo. Si tu código usaba ",
      }),
      new InlineCode('language: "es"'),
      new Text({
        en: ", register the language once with ",
        es: ", registra el idioma una vez con ",
      }),
      new InlineCode("modules.registerLocale(es)"),
      new Text({ en: ", imported from ", es: ", importado de " }),
      new InlineCode("chaca/locale/es"),
      new Text({
        en: "; without it, every method returns English values.",
        es: "; sin eso, todos los métodos devuelven valores en inglés.",
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new InlineCode("language"),
      new Text({ en: " is now typed as ", es: " es ahora del tipo " }),
      new InlineCode("Language"),
      new Text({ en: " (", es: " (" }),
      new InlineCode("Language.Spanish"),
      new Text({ en: ", ", es: ", " }),
      new InlineCode("Language.English"),
      new Text({ en: "). The string ", es: "). El texto " }),
      new InlineCode('"es"'),
      new Text({
        en: " still works at runtime but no longer type-checks.",
        es: " sigue funcionando al ejecutar, pero ya no pasa la comprobación de tipos.",
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new InlineCode("LangugeProps"),
      new Text({ en: " was renamed to ", es: " se renombró a " }),
      new InlineCode("LanguageProps"),
      new Text({ en: ".", es: "." }),
    ],
  }),
  new ListEntry({
    nodes: [
      new Text({ en: "The constructors of ", es: "Los constructores de " }),
      new InlineCode("Chaca"),
      new Text({ en: ", ", es: ", " }),
      new InlineCode("Schema"),
      new Text({ en: " and ", es: " y " }),
      new InlineCode("Dataset"),
      new Text({ en: " are now internal, and ", es: " pasan a ser internos, y " }),
      new InlineCode("RandomSource"),
      new Text({ en: " is no longer exported. Use ", es: " ya no se exporta. Usa " }),
      new InlineCode("chaca.schema(...)"),
      new Text({ en: ", ", es: ", " }),
      new InlineCode("chaca.dataset(...)"),
      new Text({ en: " and ", es: " y " }),
      new InlineCode("chaca.seeded({ seed })"),
      new Text({ en: " instead.", es: "." }),
    ],
  }),
  new ListEntry({
    nodes: [
      new InlineCode("utils.sumDateRange"),
      new Text({
        en: " was removed. It only wrapped the ",
        es: " se eliminó. Solo envolvía los setters de ",
      }),
      new InlineCode("Date"),
      new Text({
        en: " setters, changed the date it received and lacked units such as weeks. Replace it with ",
        es: ", modificaba la fecha que recibía y no tenía unidades como las semanas. Sustitúyelo por ",
      }),
      new InlineCode("date.setDate(date.getDate() + 3)"),
      new Text({ en: " or with a date library.", es: " o por una librería de fechas." }),
    ],
  }),
  new ListEntry({
    nodes: [
      new InlineCode("date.between"),
      new Text({
        en: " without bounds, or with text bounds, gives different values than in 3.0.0. With ",
        es: " sin límites, o con límites en texto, da valores distintos a los de la 3.0.0. Con límites de tipo ",
      }),
      new InlineCode("Date"),
      new Text({ en: " bounds, nothing changes.", es: ", no cambia nada." }),
    ],
  }),
  new ListEntry({
    nodes: [
      new Text({ en: "Coming from 2.3, a ", es: "Si vienes de la 2.3, un campo " }),
      new InlineCode("probability"),
      new Text({
        en: " field with small chances gives a different mix than before: the right one. Each ",
        es: " con probabilidades pequeñas da una mezcla distinta a la de antes: la correcta. Cada ",
      }),
      new InlineCode("chance"),
      new Text({
        en: " is a relative weight, so the chances do not need to add up to 1.",
        es: " es un peso relativo, así que las probabilidades no tienen que sumar 1.",
      }),
    ],
  }),
])
