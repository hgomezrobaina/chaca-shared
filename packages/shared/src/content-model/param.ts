import { InlineNode } from "./content/inline/inline-node"

/**
 * Movido desde `chaca-web/src/modules/shared/modules/markdown/components/Markdown/components/Params/domain.ts`.
 * Vivía bajo `components/` a pesar de ser dominio: `params-table.ts` (que sí es dominio) lo importaba
 * de ahí, lo que impedía extraer el modelo sin arrastrar los componentes de render.
 */
export interface Param {
  name: string
  description: InlineNode[]
  required: boolean
  params: Param[]
  types: string[]
  default?: string
  alias?: string
}
