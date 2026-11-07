import { DocBlock } from "./doc-block"
import { Heading } from "./heading"
import { ListEntry } from "./list-entry"

export class NumberedList extends DocBlock {
  readonly entries: ListEntry[]

  constructor(entries: ListEntry[]) {
    super()
    this.entries = entries
  }

  headings(): Heading[] {
    return this.entries.flatMap((entry) => {
      return entry.headings()
    })
  }
}
