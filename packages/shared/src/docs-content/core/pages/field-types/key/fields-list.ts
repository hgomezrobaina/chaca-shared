import { BulletList, ListEntry, Literal, PageLink } from "../../../../../content-model"
import { CUSTOM } from "../custom"
import { REF } from "../ref"
import { SEQUENCE } from "../sequence"

export const FIELDS_LIST_BLOCK = new BulletList([
  new ListEntry({ nodes: [new PageLink({ target: () => CUSTOM, text: [new Literal("Custom")] })] }),
  new ListEntry({
    nodes: [new PageLink({ target: () => SEQUENCE, text: [new Literal("Sequence")] })],
  }),
  new ListEntry({
    nodes: [new PageLink({ target: () => REF, text: [new Literal("Reference")] })],
  }),
])
