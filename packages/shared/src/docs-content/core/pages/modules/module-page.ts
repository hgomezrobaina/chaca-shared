import {
  CodeExample,
  CodeLanguage,
  DocBlock,
  DocContent,
  Heading,
  Param,
  ParamsTable,
  TranslationConfig,
} from "../../../../content-model"
import { HttpMethod } from "../../../constants/http-method"
import { DocPage } from "../../base/doc-page"
import { ApiPlayground } from "../../content/api-playground"
import { TryResult } from "../../content/try-result"
import { paramsFor } from "./module-params"

interface ModulePageProps {
  slug: string
  title: TranslationConfig
  apiId: string
  result?: TryResult
}

interface MethodProps {
  heading: Heading
  code: string | null
  /**
   * Solo para los métodos cuya descripción el catálogo no puede expresar —un enlace a otra
   * página—; el resto lee sus parámetros del catálogo.
   */
  params?: Param[]
}

/**
 * Una página de la sección de módulos: un encabezado por método, con sus parámetros, un ejemplo y
 * el widget para probar la ruta de la API que lo genera.
 */
export abstract class ModulePage extends DocPage {
  readonly apiId: string
  private readonly result: TryResult

  constructor({ slug, title, apiId, result = TryResult.Json }: ModulePageProps) {
    super({
      slug: slug,
      title: title,
      description: {
        es: `Aprende sobre los módulos existentes en la sección ${title.en} para generar datos mock`,
        en: `Learn about existing modules in the ${title.en} section to generate mock data`,
      },
    })
    this.apiId = apiId
    this.result = result
  }

  methodUrl(sub: string): string {
    return `api/v1/module/${this.apiId}/${sub}`
  }

  protected method({ heading, code, params: override }: MethodProps): DocBlock[] {
    const params = override ?? paramsFor({ section: this.apiId, module: heading.id })
    const blocks: DocBlock[] = [heading]

    if (params.length > 0) {
      blocks.push(new ParamsTable(params))
    }

    if (code !== null) {
      blocks.push(
        new CodeExample({
          title: { en: "Examples", es: "Ejemplos" },
          code: code,
          language: CodeLanguage.Typescript,
        }),
      )
    }

    blocks.push(
      new ApiPlayground({
        method: HttpMethod.Post,
        url: this.methodUrl(heading.id),
        result: this.result,
        body: "{}",
        initialFetch: true,
        bodyEnabled: params.length > 0,
      }),
    )

    return blocks
  }

  abstract content(): DocContent
}
