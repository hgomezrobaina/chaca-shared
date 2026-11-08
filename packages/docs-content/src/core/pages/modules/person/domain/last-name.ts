import { Param } from "@chacajs/content-model"
import { LANGUAGE_ARGUMENT } from "../shared/domain/language"

export const LAST_NAME_CODE = `
modules.person.lastName() // 'Scott'
`

export const LAST_NAME_PARAMS: Param[] = [LANGUAGE_ARGUMENT]
