import {
  DocContent,
  DocImage,
  Figure,
  Heading,
  HeadingLevel,
  PageLink,
  Paragraph,
  Text,
} from "../../../content-model"
import { DATASET, EXPORT_OVERVIEW as OVERVIEW, SCHEMA } from "../../../docs-content"
import { BlogPost } from "../blog-post"
import { BLOG_IMAGES } from "../../constants/blog-images"
import {
  CSV_SECTION,
  JAVA_SECTION,
  JSON_SECTION,
  JS_SECTION,
  POSTGRESQL_SECTION,
  PYTHON_SECTION,
  TS_SECTION,
  YAML_SECTION,
} from "./web-export-dataset-params/format-sections"

export const CSV = new Heading({
  level: HeadingLevel.Two,
  id: "csv",
  title: { en: "Csv", es: "Csv" },
})

export const JSON_HEADING = new Heading({
  level: HeadingLevel.Two,
  id: "json",
  title: { en: "Json", es: "Json" },
})

export const JS = new Heading({
  level: HeadingLevel.Two,
  id: "javascript",
  title: { en: "Javascript", es: "Javascript" },
})

export const TS = new Heading({
  level: HeadingLevel.Two,
  id: "typescript",
  title: { en: "Typescript", es: "Typescript" },
})

export const YAML = new Heading({
  level: HeadingLevel.Two,
  id: "yaml",
  title: { en: "Yaml", es: "Yaml" },
})

export const JAVA = new Heading({
  level: HeadingLevel.Two,
  id: "java",
  title: { en: "Java", es: "Java" },
})

export const POSTGRESQL = new Heading({
  level: HeadingLevel.Two,
  id: "postgresql",
  title: { en: "Postgresql", es: "Postgresql" },
})

export const PYTHON = new Heading({
  level: HeadingLevel.Two,
  id: "python",
  title: { en: "Python", es: "Python" },
})

class WebExportDatasetParamsPost extends BlogPost {
  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          en: "Until now in Chaca, the export process of ",
          es: "Hasta este momento en Chaca el proceso de exportación de ",
        }),
        new PageLink({
          target: () => DATASET,
          text: [new Text({ en: "Datasets", es: "Datasets" })],
        }),
        new Text({ en: " or ", es: " o " }),
        new PageLink({ target: () => SCHEMA, text: [new Text({ en: "Schemas", es: "Schemas" })] }),
        new Text({
          en: " from the web was limited to selecting the file format to export and defining the file name in the following form.",
          es: " desde la web se limitaba a la selección del formato del archivo a exportar y la definición del nombre del archivo en el siguiente formulario.",
        }),
      ]),
      new Figure({ image: new DocImage(BLOG_IMAGES.BEFORE_EXPORT_MODAL) }),
      new Paragraph([
        new Text({
          en: "From now on, the generated data can be exported in a more customized way, by integrating the configuration parameters used in the ",
          es: "A partir de ahora se pueden exportar los datos generados de forma más personalizada, integrando los parámetros de configuración utilizados en el ",
        }),
        new PageLink({ target: () => OVERVIEW, text: [new Text({ en: "SDK", es: "SDK" })] }),
        new Text({
          en: " during export. This post will explain how to use these new settings.",
          es: " a la hora de exportar. En este post se expondrá la forma de utilizar estas nuevas configuraciones.",
        }),
      ]),
      JSON_HEADING,
      ...JSON_SECTION,
      CSV,
      ...CSV_SECTION,
      JS,
      ...JS_SECTION,
      TS,
      ...TS_SECTION,
      YAML,
      ...YAML_SECTION,
      JAVA,
      ...JAVA_SECTION,
      POSTGRESQL,
      ...POSTGRESQL_SECTION,
      PYTHON,
      ...PYTHON_SECTION,
    ])
  }
}

export const WEB_EXPORT_PARAMS_POST = new WebExportDatasetParamsPost({
  id: "new-export-dataset-extension-params",
  date: new Date(2025, 8, 12),
  time: 8,
  title: {
    en: "New configurations for Dataset export on the web",
    es: "Nuevas configuraciones para la exportación de Datasets en la web",
  },
  image: "/images/blog/web-export-params.webp",
  authorName: "Héctor Gómez",
  description: {
    es: "Hemos integrado nuevas configuraciones para las extensiones de archivos a la hora de exportar Schemas y Datasets desde la web de Chaca. En este artículo aprenderás como utilizarlas de forma correcta.",
    en: "We’ve integrated new settings for file extensions when exporting Schemas and Datasets from Chaca’s web platform. In this article, you’ll learn how to use them properly.",
  },
})
