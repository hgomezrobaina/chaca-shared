import { BulletList, ListEntry, Literal, PageLink } from "../../../../content-model"
import { CSV, JAVA, JS, JSON, POSTGRES, PYTHON, TYPESCRIPT, YAML } from "../export/export-section"

export const FORMATS_LIST = new BulletList(
  [
    { title: "Java", page: JAVA },
    { title: "CSV", page: CSV },
    { title: "Typescript", page: TYPESCRIPT },
    { title: "JSON", page: JSON },
    { title: "Javascript", page: JS },
    { title: "Yaml", page: YAML },
    { title: "PostgreSQL", page: POSTGRES },
    { title: "Python", page: PYTHON },
  ].map((format) => {
    return new ListEntry({
      nodes: [new PageLink({ target: format.page, text: [new Literal(format.title)] })],
    })
  }),
)
