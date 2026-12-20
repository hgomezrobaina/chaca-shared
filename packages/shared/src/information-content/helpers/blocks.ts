import {
  BulletList,
  DocBlock,
  Heading,
  HeadingLevel,
  InlineNode,
  ListEntry,
  Paragraph,
  Text,
  TranslationConfig,
} from "../../content-model"

/** Un encabezado de sección. Las páginas lo exportan para que otras lo enlacen por su `id`. */
export function section(id: string, title: TranslationConfig): Heading {
  return new Heading({ level: HeadingLevel.Two, id: id, title: title })
}

/** Un párrafo de texto plano en los dos idiomas. */
export function text(content: TranslationConfig): Paragraph {
  return new Paragraph([new Text(content)])
}

/** Un párrafo hecho de fragmentos: texto, enlaces, negritas. */
export function mixed(nodes: InlineNode[]): Paragraph {
  return new Paragraph(nodes)
}

/** Una lista con viñetas donde cada elemento es un texto plano en los dos idiomas. */
export function bullets(items: TranslationConfig[]): DocBlock {
  return new BulletList(
    items.map((item) => {
      return new ListEntry({ nodes: [new Text(item)] })
    }),
  )
}
