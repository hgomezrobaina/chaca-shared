import { BulletList, ListEntry, Literal, PageLink } from "../../../../../content-model"
import {
  ENUM,
  PICK,
  PROBABILITY,
  SEQUENCE,
  SEQUENTIAL,
} from "../../field-types/field-types-section"

export const FIELDS_LIST_BLOCK = new BulletList([
  new ListEntry({
    nodes: [new PageLink({ target: () => SEQUENCE, text: [new Literal("Sequence")] })],
  }),
  new ListEntry({
    nodes: [new PageLink({ target: () => SEQUENTIAL, text: [new Literal("Sequential")] })],
  }),
  new ListEntry({ nodes: [new PageLink({ target: () => PICK, text: [new Literal("Pick")] })] }),
  new ListEntry({ nodes: [new PageLink({ target: () => ENUM, text: [new Literal("Enum")] })] }),
  new ListEntry({
    nodes: [new PageLink({ target: () => PROBABILITY, text: [new Literal("Probability")] })],
  }),
])
