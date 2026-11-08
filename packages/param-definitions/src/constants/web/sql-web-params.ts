import { WebParam } from "../../core/web-param"
import { sqlParams } from "../sql-params"
import { buildDeclarationParam } from "./common-web-params"

export function sqlWebParams(format: string) {
  const { DECLARATION, GENERATE_IDS } = sqlParams(format)

  const WEB_GENERATE_IDS: WebParam = {
    description: GENERATE_IDS.description,
    title: { en: "Generate ids", es: "Generar ids" },
  }

  return { WEB_GENERATE_IDS, DECLARATION: buildDeclarationParam(DECLARATION.description) }
}
