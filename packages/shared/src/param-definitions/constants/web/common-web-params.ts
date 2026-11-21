import { InlineNode } from "@chacajs/content-model"
import { WebParam } from "../../core/web-param"
import { COMMON_PARAMS } from "../common-params"

const { INDENT, SKIP_INVALID, SEPARATE } = COMMON_PARAMS

export const WEB_INDENT: WebParam = {
  description: INDENT.description,
  title: { en: "Indent", es: "Sangría" },
}

export const WEB_SKIP_INVALID: WebParam = {
  description: SKIP_INVALID.description,
  title: { en: "Skip invalid datatypes", es: "Omitir datos inválidos" },
}

export const WEB_SEPARATE: WebParam = {
  description: SEPARATE.description,
  title: { en: "Separate files", es: "Archivos separados" },
}

export function buildDeclarationParam(description: InlineNode[]): WebParam {
  return {
    title: { en: "Declaration only", es: "Solo definiciones" },
    description: description,
  }
}
