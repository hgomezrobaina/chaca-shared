import { Param } from "@chacajs/content-model"
import { LENGTH } from "../shared/domain/length"

export const BINARY_CODE_CODE = `
modules.datatype.binaryCode() // '00101'
modules.datatype.binaryCode({ length: 6 }) // '010100'
`

export const BINARY_CODE_PARAMS: Param[] = [LENGTH]
