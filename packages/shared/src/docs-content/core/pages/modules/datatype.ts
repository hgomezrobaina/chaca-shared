import { DocContent, Heading, HeadingLevel } from "../../../../content-model"
import { ModulePage } from "./module-page"
import { ALPHA_NUMERIC_CODE } from "./datatype/domain/alpha-numeric"
import { BIGINT_CODE } from "./datatype/domain/bigint"
import { BINARY_CODE_CODE } from "./datatype/domain/binary-code"
import { BOOLEAN_CODE } from "./datatype/domain/boolean"
import { CHARACTER_CODE } from "./datatype/domain/character"
import { CHARACTERS_CODE } from "./datatype/domain/characters"
import { FLOAT_CODE } from "./datatype/domain/float"
import { HEXADECIMAL_CODE } from "./datatype/domain/hexadecimal"
import { INT_CODE } from "./datatype/domain/int"
import { MATRIX_CODE } from "./datatype/domain/matrix"
import { NUMBER_CODE } from "./datatype/domain/number"
import { OCTAL_CODE } from "./datatype/domain/octal"
import { SPECIAL_CHARACTER_CODE } from "./datatype/domain/special-character"

export const SPECIAL_CHARACTER = new Heading({
  level: HeadingLevel.Two,
  id: "special_character",
  title: { en: "specialCharacter", es: "specialCharacter" },
  code: true,
})

export const BOOLEAN = new Heading({
  level: HeadingLevel.Two,
  id: "boolean",
  title: { en: "boolean", es: "boolean" },
  code: true,
})

export const INT = new Heading({
  level: HeadingLevel.Two,
  id: "int",
  title: { en: "int", es: "int" },
  code: true,
})

export const FLOAT = new Heading({
  level: HeadingLevel.Two,
  id: "float",
  title: { en: "float", es: "float" },
  code: true,
})

export const NUMBER = new Heading({
  level: HeadingLevel.Two,
  id: "number",
  title: { en: "number", es: "number" },
  code: true,
})

export const HEXADECIMAL = new Heading({
  level: HeadingLevel.Two,
  id: "hexadecimal",
  title: { en: "hexadecimal", es: "hexadecimal" },
  code: true,
})

export const MATRIX = new Heading({
  level: HeadingLevel.Two,
  id: "matrix",
  title: { en: "matrix", es: "matrix" },
  code: true,
})

export const CHARACTERS = new Heading({
  level: HeadingLevel.Two,
  id: "characters",
  title: { en: "characters", es: "characters" },
  code: true,
})

export const BINARY_CODE = new Heading({
  level: HeadingLevel.Two,
  id: "binary_code",
  title: { en: "binaryCode", es: "binaryCode" },
  code: true,
})

export const ALPHANUMERIC = new Heading({
  level: HeadingLevel.Two,
  id: "alphanumeric",
  title: { en: "alphaNumeric", es: "alphaNumeric" },
  code: true,
})

export const OCTAL = new Heading({
  level: HeadingLevel.Two,
  id: "octal",
  title: { en: "octal", es: "octal" },
  code: true,
})

export const CHARACTER = new Heading({
  level: HeadingLevel.Two,
  id: "character",
  title: { en: "character", es: "character" },
  code: true,
})

export const BIGINT = new Heading({
  level: HeadingLevel.Two,
  id: "bigint",
  title: { en: "bigint", es: "bigint" },
  code: true,
})

export class DatatypePage extends ModulePage {
  constructor() {
    super({ slug: "datatype", apiId: "datatype", title: { en: "Datatype", es: "Datatype" } })
  }

  content(): DocContent {
    return new DocContent([
      ...this.method({ heading: SPECIAL_CHARACTER, code: SPECIAL_CHARACTER_CODE }),
      ...this.method({ heading: BOOLEAN, code: BOOLEAN_CODE }),
      ...this.method({
        heading: INT,
        code: INT_CODE,
      }),
      ...this.method({
        heading: FLOAT,
        code: FLOAT_CODE,
      }),
      ...this.method({
        heading: NUMBER,
        code: NUMBER_CODE,
      }),
      ...this.method({
        heading: HEXADECIMAL,
        code: HEXADECIMAL_CODE,
      }),
      ...this.method({
        heading: MATRIX,
        code: MATRIX_CODE,
      }),
      ...this.method({
        heading: CHARACTERS,
        code: CHARACTERS_CODE,
      }),
      ...this.method({
        heading: BINARY_CODE,
        code: BINARY_CODE_CODE,
      }),
      ...this.method({
        heading: ALPHANUMERIC,
        code: ALPHA_NUMERIC_CODE,
      }),
      ...this.method({
        heading: OCTAL,
        code: OCTAL_CODE,
      }),
      ...this.method({
        heading: CHARACTER,
        code: CHARACTER_CODE,
      }),
      ...this.method({
        heading: BIGINT,
        code: BIGINT_CODE,
      }),
    ])
  }
}

export const DATATYPE = new DatatypePage()
