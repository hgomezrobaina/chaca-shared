import {
  BulletList,
  DocContent,
  ExternalUrl,
  Heading,
  HeadingLevel,
  InlineCode,
  ListEntry,
  Paragraph,
  Text,
} from "@chacajs/content-model"
import { BlogPost } from "../blog-post"
import { ERRORS_EXAMPLE } from "./release-2-2/errors-example"
import { EXPORT_WARNING } from "./release-2-2/export-warning"
import { FIXES_LIST } from "./release-2-2/fixes-list"
import { SQL_EXAMPLE } from "./release-2-2/sql-example"
import { TRANSFORM_EXAMPLE } from "./release-2-2/transform-example"

const CHANGELOG_URL = "https://github.com/hgomezrobaina/chaca/blob/main/CHANGELOG.md"

export const BROWSER = new Heading({
  level: HeadingLevel.Two,
  id: "browser",
  title: { en: "Chaca is now isomorphic", es: "Chaca ahora es isomórfica" },
})

export const SQL = new Heading({
  level: HeadingLevel.Two,
  id: "sqlite-mysql",
  title: {
    en: "New export formats: SQLite and MySQL",
    es: "Nuevos formatos de exportación: SQLite y MySQL",
  },
})

export const ERRORS = new Heading({
  level: HeadingLevel.Two,
  id: "errors",
  title: { en: "A single Errors namespace", es: "Un único namespace Errors" },
})

export const FIXES = new Heading({
  level: HeadingLevel.Two,
  id: "fixes",
  title: { en: "40+ fixes", es: "Más de 40 fixes" },
})

class Release22Post extends BlogPost {
  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          en: "Chaca 2.2.0 is out. Until now the library only ran in Node — this version changes that, and also brings two new SQL export formats, a cleaner way to handle errors and a long list of bug fixes.",
          es: "Chaca 2.2.0 ya está disponible. Hasta ahora la librería solo funcionaba en Node — esta versión cambia eso, y además trae dos nuevos formatos de exportación SQL, una forma más limpia de manejar errores y una larga lista de bugs corregidos.",
        }),
      ]),
      BROWSER,
      new Paragraph([
        new Text({
          en: "You can now install and use Chaca in any browser app — React, Vue, Svelte, vanilla JS. No configuration needed: your bundler automatically resolves the browser-safe build through the package ",
          es: "Ahora puedes instalar y usar Chaca en cualquier aplicación de navegador — React, Vue, Svelte, JS vanilla. Sin configuración: tu bundler resuelve automáticamente el build seguro para navegador a través del mapa de ",
        }),
        new InlineCode("exports"),
        new Text({
          en: " map. The package also ships both ESM and CommonJS builds, each with its own type definitions.",
          es: " del paquete. El paquete además incluye builds en ESM y CommonJS, cada uno con sus propias definiciones de tipos.",
        }),
      ]),
      new Paragraph([
        new Text({
          en: "The key piece is ",
          es: "La pieza clave es ",
        }),
        new InlineCode("transform"),
        new Text({
          en: ", which serializes your data to any supported format fully in memory — no filesystem involved. That makes it the natural way to get file contents in the browser, for example to trigger a download:",
          es: ", que serializa tus datos a cualquier formato soportado completamente en memoria — sin tocar el sistema de archivos. Eso lo convierte en la forma natural de obtener el contenido de un archivo en el navegador, por ejemplo para lanzar una descarga:",
        }),
      ]),
      TRANSFORM_EXAMPLE,
      new Paragraph([
        new InlineCode("transform"),
        new Text({ en: " supports every format: ", es: " soporta todos los formatos: " }),
        new InlineCode("json"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("csv"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("yaml"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("postgresql"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("sqlite"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("mysql"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("java"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("python"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("typescript"),
        new Text({ en: " and ", es: " y " }),
        new InlineCode("javascript"),
        new Text({ en: ".", es: "." }),
      ]),
      EXPORT_WARNING,
      SQL,
      new Paragraph([
        new Text({
          en: "Two new SQL targets join ",
          es: "Dos nuevos destinos SQL se suman a ",
        }),
        new InlineCode("postgresql"),
        new Text({
          en: ", sharing all of its options (",
          es: ", compartiendo todas sus opciones (",
        }),
        new InlineCode("keys"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("uniques"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("nulls"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("refs"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("generateIds"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("declarationOnly"),
        new Text({
          en: ", ...). Both are also available from the CLI (",
          es: ", ...). Ambos están disponibles también desde la CLI (",
        }),
        new InlineCode("chaca sqlite"),
        new Text({ en: ", ", es: ", " }),
        new InlineCode("chaca mysql"),
        new Text({ en: ").", es: ")." }),
      ]),
      SQL_EXAMPLE,
      new BulletList([
        new ListEntry({
          nodes: [
            new InlineCode("sqlite"),
            new Text({ en: ": ", es: ": " }),
            new InlineCode("PRAGMA foreign_keys = ON"),
            new Text({ en: ", ", es: ", " }),
            new InlineCode("INTEGER PRIMARY KEY"),
            new Text({
              en: " for generated ids, ",
              es: " para ids generados, ",
            }),
            new InlineCode("TEXT"),
            new Text({
              en: " for strings and ISO dates, ",
              es: " para strings y fechas ISO, ",
            }),
            new InlineCode("REAL"),
            new Text({ en: " for floats.", es: " para floats." }),
          ],
        }),
        new ListEntry({
          nodes: [
            new InlineCode("mysql"),
            new Text({ en: ": ", es: ": " }),
            new InlineCode("INT AUTO_INCREMENT PRIMARY KEY"),
            new Text({ en: ", ", es: ", " }),
            new InlineCode("DATETIME(3)"),
            new Text({
              en: " for dates, table-level ",
              es: " para fechas, constraints ",
            }),
            new InlineCode("FOREIGN KEY"),
            new Text({
              en: " constraints, and reserved words safely quoted with backticks.",
              es: " a nivel de tabla, y palabras reservadas protegidas con backticks.",
            }),
          ],
        }),
      ]),
      ERRORS,
      new Paragraph([
        new Text({
          en: "Every Chaca exception is now grouped under one namespace, so error handling is easier to discover:",
          es: "Todas las excepciones de Chaca están ahora agrupadas bajo un solo namespace, lo que hace el manejo de errores mucho más fácil de descubrir:",
        }),
      ]),
      ERRORS_EXAMPLE,
      new Paragraph([
        new Text({
          en: "The existing flat exports keep working, and three error classes announced in 2.0.0 but never actually exported are finally reachable.",
          es: "Los exports planos existentes siguen funcionando, y tres clases de error anunciadas en la 2.0.0 pero que nunca se llegaron a exportar por fin son accesibles.",
        }),
      ]),
      FIXES,
      new Paragraph([
        new Text({
          en: "This release closes a long list of bugs. Some highlights:",
          es: "Esta versión cierra una larga lista de bugs. Algunos destacados:",
        }),
      ]),
      FIXES_LIST,
      new Paragraph([
        new Text({
          en: "The full list — including a few small behavior changes worth checking (",
          es: "La lista completa — incluidos algunos pequeños cambios de comportamiento que conviene revisar (",
        }),
        new InlineCode("ethereumAddress"),
        new Text({
          en: " now includes the ",
          es: " ahora incluye el prefijo ",
        }),
        new InlineCode("0x"),
        new Text({
          en: " prefix, ",
          es: ", la salida CSS de ",
        }),
        new InlineCode("color.rgb"),
        new Text({
          en: " CSS output no longer carries the hex prefix, and the ",
          es: " ya no lleva el prefijo hexadecimal, y se corrigieron los typos de ",
        }),
        new InlineCode("continent"),
        new Text({
          en: " typos were corrected) — is in the ",
          es: ") — está en el ",
        }),
        new ExternalUrl({ url: CHANGELOG_URL, text: { en: "changelog", es: "changelog" } }),
        new Text({ en: ".", es: "." }),
      ]),
    ])
  }
}

export const RELEASE_2_2_POST = new Release22Post({
  id: "chaca-2-2",
  date: new Date(2026, 7, 2),
  time: 6,
  title: {
    en: "Chaca 2.2: mock data generation, now in the browser",
    es: "Chaca 2.2: generación de datos de prueba, ahora en el navegador",
  },
  image: "/images/blog/release-2-2.webp",
  authorName: "Héctor Gómez",
  description: {
    en: "Chaca 2.2 makes the library isomorphic — the same API now works in Node and in the browser. It also adds SQLite and MySQL export formats, groups every exception under an Errors namespace and closes more than 40 bugs.",
    es: "Chaca 2.2 convierte la librería en isomórfica — la misma API ahora funciona en Node y en el navegador. Además añade los formatos de exportación SQLite y MySQL, agrupa todas las excepciones bajo el namespace Errors y cierra más de 40 bugs.",
  },
})
