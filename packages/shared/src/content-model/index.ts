// Superficie pública del área `content-model`: el resto del paquete la importa siempre por este barrel, nunca por
// un archivo interno (lo vigila `import/no-restricted-paths`).

// i18n
export type { Languages, TranslationConfig, Translation, TranslationInput } from "./i18n/languages"

// Parámetros y tipos comunes de contenido
export type { Param } from "./param"
export { CommonType } from "./common-types"

// Enlaces del proyecto
export { CHACA_LINKS } from "./links"

// Utilidad de prueba compartida: la usan también los tests de `docs-content` y
// `blog-content` para recorrer un árbol de bloques (ver `chaca-web/.../page-translations.test.ts`)
export { ContentWalker } from "./testing/content-walker"

// Errores
export { ContentError } from "./content-error"
export { UnsupportedBlockError } from "./errors/unsupported-block-error"

// El documento
export { DocContent } from "./content/doc-content"

// Nodos en línea
export { InlineNode } from "./content/inline/inline-node"
export { Bold } from "./content/inline/bold"
export { ExternalUrl } from "./content/inline/external-url"
export { InlineCode } from "./content/inline/inline-code"
export { Italic } from "./content/inline/italic"
export type { LinkTarget } from "./content/inline/link-target"
export { Literal } from "./content/inline/literal"
export { Localized } from "./content/inline/localized"
export { PageLink } from "./content/inline/page-link"
export { Text } from "./content/inline/text"

// Bloques
export { DocBlock } from "./content/blocks/doc-block"
export { BarChart } from "./content/blocks/bar-chart"
export { BarChartGroup } from "./content/blocks/bar-chart-group"
export { BarChartSeries } from "./content/blocks/bar-chart-series"

// Comparativa de rendimiento: compartida por la página de benchmarks (docs-content) y el post
// `benchmarks-vs-faker` (blog-content), por eso vive aquí y no en ninguno de los dos
export { buildMeasurementSeries } from "./content/blocks/bar-chart/build-measurement-series"
export {
  buildOperationGroup,
  buildOperationTableRow,
} from "./content/blocks/bar-chart/build-operation-chart-row"
export type { OperationRow } from "./content/blocks/bar-chart/published-operations"
export { OPERATIONS } from "./content/blocks/bar-chart/published-operations"
export {
  CHACA_LABEL,
  FAKER_LABEL,
  CHANCE_LABEL,
  FALSO_LABEL,
} from "./content/blocks/bar-chart/library-labels"
export { SCALE_NOTE } from "./content/blocks/bar-chart/scale-note"
export { BulletList } from "./content/blocks/bullet-list"
export { CardGrid } from "./content/blocks/card-grid"
export { CodeExample } from "./content/blocks/code-example"
export { CodeLanguage } from "./content/blocks/code-language"
export { CodeSnippet } from "./content/blocks/code-snippet"
export { CodeTab } from "./content/blocks/code-tab"
export { CodeTabs } from "./content/blocks/code-tabs"
export { ContentCard } from "./content/blocks/content-card"
export { ContentIcon } from "./content/blocks/content-icon"
export { DataTable } from "./content/blocks/data-table"
export { DocImage } from "./content/blocks/doc-image"
export { DocVideo } from "./content/blocks/doc-video"
export { Figure } from "./content/blocks/figure"
export { Heading } from "./content/blocks/heading"
export { HeadingLevel } from "./content/blocks/heading-level"
export { Information } from "./content/blocks/information"
export { InformationType } from "./content/blocks/information-type"
export { ListEntry } from "./content/blocks/list-entry"
export { NumberedList } from "./content/blocks/numbered-list"
export { Paragraph } from "./content/blocks/paragraph"
export { ParamsTable } from "./content/blocks/params-table"
export { Quote } from "./content/blocks/quote"
export { Separator } from "./content/blocks/separator"
export { TableCell } from "./content/blocks/table-cell"
export { VideoFigure } from "./content/blocks/video-figure"
