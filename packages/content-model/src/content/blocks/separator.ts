import { DocBlock } from "./doc-block"
import { Heading } from "./heading"

export class Separator extends DocBlock {
  headings(): Heading[] {
    return []
  }
}
