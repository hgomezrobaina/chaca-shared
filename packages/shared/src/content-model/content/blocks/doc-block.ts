import { Heading } from "./heading"

export abstract class DocBlock {
  /** Los encabezados que este bloque aporta al índice de la página, en orden de aparición. */
  abstract headings(): Heading[]
}
