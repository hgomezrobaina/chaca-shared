import { Param } from "../../param"
import { TranslationConfig } from "../../i18n/languages"
import { BarChart } from "../../content/blocks/bar-chart"
import { BulletList } from "../../content/blocks/bullet-list"
import { DataTable } from "../../content/blocks/data-table"
import { Danger } from "../../content/blocks/danger"
import { DocBlock } from "../../content/blocks/doc-block"
import { Info } from "../../content/blocks/info"
import { ListEntry } from "../../content/blocks/list-entry"
import { NumberedList } from "../../content/blocks/numbered-list"
import { Paragraph } from "../../content/blocks/paragraph"
import { ParamsTable } from "../../content/blocks/params-table"
import { Quote } from "../../content/blocks/quote"
import { Tip } from "../../content/blocks/tip"
import { Warning } from "../../content/blocks/warning"
import { Bold } from "../../content/inline/bold"
import { InlineNode } from "../../content/inline/inline-node"
import { Italic } from "../../content/inline/italic"
import { Localized } from "../../content/inline/localized"
import { PageLink } from "../../content/inline/page-link"
import { Text } from "../../content/inline/text"

/** Recorre todo el contenido de una página y recoge los nodos que las pruebas necesitan revisar. */
export class ContentWalker {
  readonly texts: Text[] = []
  readonly links: PageLink[] = []

  walkBlocks(blocks: DocBlock[]): void {
    for (const block of blocks) {
      this.walkBlock(block)
    }
  }

  private walkBlock(block: DocBlock): void {
    if (block instanceof Paragraph || block instanceof Quote) {
      this.walkNodes(block.nodes)
    }

    if (block instanceof BulletList || block instanceof NumberedList) {
      for (const entry of block.entries) {
        this.walkEntry(entry)
      }
    }

    if (
      block instanceof Info ||
      block instanceof Tip ||
      block instanceof Warning ||
      block instanceof Danger
    ) {
      this.walkBlocks(block.blocks)
    }

    if (block instanceof ParamsTable) {
      this.walkParams(block.params)
    }

    if (block instanceof DataTable) {
      this.walkTable(block)
    }

    if (block instanceof BarChart) {
      this.pushTranslation(block.caption)
      this.pushTranslation(block.note)

      for (const group of block.groups) {
        this.pushTranslation(group.label)

        for (const series of group.series) {
          this.pushTranslation(series.label)
          this.pushTranslation(series.display)
        }
      }

      this.walkTable(block.table)
    }
  }

  private walkTable(table: DataTable): void {
    for (const row of table.rows) {
      for (const cell of row) {
        this.walkNodes(cell.nodes)
      }
    }
  }

  /** `BarChart` guarda sus textos como `TranslationConfig` plano, no como `Text`: se envuelve
   * aquí para que las pruebas que recorren `texts` (p. ej. "ningún Text vacío en los dos
   * idiomas") también lo cubran, sin duplicar esa comprobación. */
  private pushTranslation(config: TranslationConfig): void {
    this.texts.push(new Text(config))
  }

  private walkEntry(entry: ListEntry): void {
    this.walkNodes(entry.nodes)
    this.walkBlocks(entry.blocks)
  }

  private walkParams(params: Param[]): void {
    for (const param of params) {
      this.walkNodes(param.description)
      this.walkParams(param.params)
    }
  }

  private walkNodes(nodes: InlineNode[]): void {
    for (const node of nodes) {
      if (node instanceof Text) {
        this.texts.push(node)
      }

      if (node instanceof Bold || node instanceof Italic) {
        this.walkNodes(node.nodes)
      }

      if (node instanceof PageLink) {
        this.links.push(node)

        if (node.text !== null) {
          this.walkNodes(node.text)
        }
      }

      if (node instanceof Localized) {
        this.walkNodes(node.nodes.es)
        this.walkNodes(node.nodes.en)
      }
    }
  }
}
