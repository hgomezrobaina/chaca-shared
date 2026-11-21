import { CodeTab } from "./code-tab"
import { DocBlock } from "./doc-block"
import { Heading } from "./heading"

export class CodeTabs extends DocBlock {
  readonly tabs: CodeTab[]

  constructor(tabs: CodeTab[]) {
    super()
    this.tabs = tabs
  }

  headings(): Heading[] {
    return []
  }
}
