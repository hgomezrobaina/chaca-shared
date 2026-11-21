import { BulletList, InlineCode, ListEntry, Text } from "../../../../content-model"

export const ERRORS_LIST = new BulletList([
  new ListEntry({
    nodes: [
      new InlineCode("ValueGenerationError"),
      new Text({
        en: " — the value function of the field itself threw.",
        es: " — falló la función de valor del propio campo.",
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new InlineCode("PossibleNullFunctionError"),
      new Text({ en: " — its ", es: " — falló su función " }),
      new InlineCode("possibleNull"),
      new Text({ en: " function threw.", es: "." }),
    ],
  }),
  new ListEntry({
    nodes: [
      new InlineCode("IsArrayFunctionError"),
      new Text({ en: " — its ", es: " — falló su función " }),
      new InlineCode("isArray"),
      new Text({ en: " function threw.", es: "." }),
    ],
  }),
  new ListEntry({
    nodes: [
      new InlineCode("RefWhereFunctionError"),
      new Text({ en: " — the ", es: " — falló la función " }),
      new InlineCode("where"),
      new Text({ en: " function of a ", es: " de un " }),
      new InlineCode("ref"),
      new Text({
        en: " threw. It also names the field being referenced.",
        es: ". Además nombra el campo al que se referencia.",
      }),
    ],
  }),
  new ListEntry({
    nodes: [
      new InlineCode("SchemaCountFunctionError"),
      new Text({ en: " — the ", es: " — falló la función " }),
      new InlineCode("documents"),
      new Text({
        en: " function of a schema threw. This one is not a ",
        es: " de un esquema. Esta no es un ",
      }),
      new InlineCode("FieldGenerationError"),
      new Text({
        en: ", since it is not tied to any field or document.",
        es: ", porque no está ligada a ningún campo ni a ningún documento.",
      }),
    ],
  }),
])
