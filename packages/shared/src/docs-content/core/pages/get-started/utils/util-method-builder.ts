import {
  CodeExample,
  CodeLanguage,
  DocBlock,
  Heading,
  Param,
  ParamsTable,
} from "../../../../../content-model"

interface UtilMethodProps {
  heading: Heading
  intro: DocBlock[]
  params: Param[]
  code: string | null
}

/** Estructura común de la documentación de un método de `chaca.utils`. */
export class UtilMethodBuilder {
  static build({ heading, intro, params, code }: UtilMethodProps): DocBlock[] {
    const blocks: DocBlock[] = [heading, ...intro]

    if (params.length > 0) {
      blocks.push(new ParamsTable(params))
    }

    if (code !== null) {
      blocks.push(
        new CodeExample({
          title: { en: "Examples", es: "Ejemplos" },
          code,
          language: CodeLanguage.Typescript,
        }),
      )
    }

    return blocks
  }
}
