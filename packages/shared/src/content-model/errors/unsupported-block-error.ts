import { DocBlock } from "../content/blocks/doc-block"

export class UnsupportedBlockError extends Error {
  constructor(block: DocBlock) {
    super(
      `The block "${block.constructor.name}" cannot be drawn here. Blocks specific to the ` +
        "documentation only work at the top level of a page, not inside a callout or a list entry.",
    )
  }
}
