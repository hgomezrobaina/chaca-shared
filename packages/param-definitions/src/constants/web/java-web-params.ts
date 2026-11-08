import { WebParam } from "../../core/web-param"
import { JAVA_PARAMS } from "../java-params"
import { buildDeclarationParam } from "./common-web-params"

const { DECLARATION, PACKAGE } = JAVA_PARAMS

export const WEB_PACKAGE: WebParam = {
  description: PACKAGE.description,
  title: { en: "Package", es: "Package" },
}

export const JAVA_DECLARATION = buildDeclarationParam(DECLARATION.description)
