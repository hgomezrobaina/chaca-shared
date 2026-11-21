/**
 * Las urls y las anclas de los 4 posts, congeladas contra el volcado real (ejecutando el código,
 * no leyéndolo) — mismo patrón que `EXPECTED_DOC_ANCHORS` en `docs-content`.
 */
export const EXPECTED_POST_ANCHORS: {
  id: string
  link: string
  anchors: string[]
}[] = [
  {
    id: "benchmarks-vs-faker",
    link: "/blog/benchmarks-vs-faker",
    anchors: ["method", "results", "behind"],
  },
  {
    id: "chaca-2-3",
    link: "/blog/chaca-2-3",
    anchors: ["errors", "vin", "images", "performance", "upgrade"],
  },
  {
    id: "chaca-2-2",
    link: "/blog/chaca-2-2",
    anchors: ["browser", "sqlite-mysql", "errors", "fixes"],
  },
  {
    id: "new-export-dataset-extension-params",
    link: "/blog/new-export-dataset-extension-params",
    anchors: ["json", "csv", "javascript", "typescript", "yaml", "java", "postgresql", "python"],
  },
]
