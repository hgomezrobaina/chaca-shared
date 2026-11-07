import { Param } from "../../param"
import { DocBlock } from "./doc-block"
import { Heading } from "./heading"

export class ParamsTable extends DocBlock {
  readonly params: Param[]

  constructor(params: Param[]) {
    super()
    this.params = params
  }

  headings(): Heading[] {
    return []
  }
}
