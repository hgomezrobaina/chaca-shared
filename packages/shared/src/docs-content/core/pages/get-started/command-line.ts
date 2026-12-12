import { DocPage } from "../../base/doc-page"
import {
  Bold,
  BulletList,
  DocContent,
  Heading,
  HeadingLevel,
  Information,
  InformationType,
  InlineCode,
  ListEntry,
  PageLink,
  Paragraph,
  Text,
} from "../../../../content-model"
import { CONFIG_FILE_BLOCK } from "./command-line/config-file"
import { CSV_PARAMS_BLOCK } from "./command-line/csv-params"
import { DATATYPES_BLOCK } from "./command-line/datatypes"
import { EXAMPLE_COMMAND_BLOCK } from "./command-line/example-command"
import { EXAMPLE_RESULT_BLOCK } from "./command-line/example-result"
import { EXPORT_PARAMS_BLOCK } from "./command-line/export-params"
import { FOLDER_STRUCTURE_BLOCK } from "./command-line/folder-structure"
import { HELP_EXAMPLE_BLOCK } from "./command-line/help-example"
import { INSTALL_COMMANDS_BLOCK } from "./install-commands"
import { JAVA_PARAMS_BLOCK } from "./command-line/java-params"
import { JSON_PARAMS_BLOCK } from "./command-line/json-params"
import { JS_PARAMS_BLOCK } from "./command-line/js-params"
import {
  MYSQL_PARAMS_BLOCK,
  POSTGRESQL_PARAMS_BLOCK,
  SQLITE_PARAMS_BLOCK,
} from "./command-line/sql-params"
import { PACKAGE_JSON_EXAMPLE_BLOCK } from "./command-line/package-json-example"
import { PYTHON_PARAMS_BLOCK } from "./command-line/python-params"
import { RUN_EXAMPLE_BLOCK } from "./command-line/run-example"
import { TS_PARAMS_BLOCK } from "./command-line/ts-params"
import { YAML_PARAMS_BLOCK } from "./command-line/yaml-params"
import { DATASET, SCHEMA } from "../concepts/concepts-section"
import { OVERVIEW } from "../export/export-section"

export const INSTALL = new Heading({
  level: HeadingLevel.Two,
  id: "instalation",
  title: { es: "Instalación", en: "Installation" },
})
export const RUN = new Heading({
  level: HeadingLevel.Two,
  id: "run",
  title: { es: "Ejecutar CLI", en: "Execute CLI" },
})
export const EXPORT = new Heading({
  level: HeadingLevel.Two,
  id: "export",
  title: { es: "Comandos", en: "Commands" },
})
export const DEFINE_CONFIG = new Heading({
  level: HeadingLevel.Three,
  id: "define-config",
  title: { es: "Definir archivo de configuración", en: "Define config file" },
})
export const EXPORT_EXAMPLE = new Heading({
  level: HeadingLevel.Three,
  id: "export-example",
  title: { es: "Ejemplo", en: "Example" },
})
export const EXPORT_JSON = new Heading({
  level: HeadingLevel.Three,
  id: "json",
  title: { es: "json", en: "json" },
  code: true,
})
export const EXPORT_CSV = new Heading({
  level: HeadingLevel.Three,
  id: "csv",
  title: { en: "csv", es: "csv" },
  code: true,
})
export const EXPORT_JS = new Heading({
  level: HeadingLevel.Three,
  id: "js",
  title: { en: "js", es: "js" },
  code: true,
})
export const EXPORT_POSTGRES = new Heading({
  level: HeadingLevel.Three,
  id: "postgresql",
  title: { en: "postgresql", es: "postgresql" },
  code: true,
})
export const EXPORT_MYSQL = new Heading({
  level: HeadingLevel.Three,
  id: "mysql",
  title: { en: "mysql", es: "mysql" },
  code: true,
})
export const EXPORT_SQLITE = new Heading({
  level: HeadingLevel.Three,
  id: "sqlite",
  title: { en: "sqlite", es: "sqlite" },
  code: true,
})
export const EXPORT_JAVA = new Heading({
  level: HeadingLevel.Three,
  id: "java",
  title: { en: "java", es: "java" },
  code: true,
})
export const EXPORT_PYTHON = new Heading({
  level: HeadingLevel.Three,
  id: "python",
  title: { en: "python", es: "python" },
  code: true,
})
export const EXPORT_TS = new Heading({
  level: HeadingLevel.Three,
  id: "ts",
  title: { en: "ts", es: "ts" },
  code: true,
})
export const EXPORT_YAML = new Heading({
  level: HeadingLevel.Three,
  id: "yaml",
  title: { en: "yaml", es: "yaml" },
  code: true,
})

export class CommandLinePage extends DocPage {
  constructor() {
    super({
      slug: "cli",
      title: { en: "CLI", es: "CLI" },
      description: {
        es: "Aprende acerca de las funcionalidades de Chaca que puedes ejecutar desde la línea de comandos. Permitiendo exportar datos en archivos json, csv, sql, java y más",
        en: "Learn about Chaca's features that you can run from the command line. Allowing you to export data in json, csv, sql, java files and more",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          es: "El CLI (Command Line Interface) de Chaca es una herramienta para desarrolladores que permite crear y exportar datos de ",
          en: "The Chaca CLI (Command Line Interface) is a developer tool that allows you to create and export ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({ es: " y ", en: " and " }),
        new PageLink({ target: DATASET, text: [new Text({ es: "datasets", en: "datasets" })] }),
        new Text({
          es: " desde una terminal de comandos.",
          en: " directly from a command-line terminal.",
        }),
      ]),
      INSTALL,
      new Paragraph([
        new Text({
          es: "Al instalar Chaca dentro de tu proyecto Nodejs ya se tiene acceso a las funcionalidades del CLI.",
          en: "Once Chaca is installed in your Node.js project, you have access to all the CLI features.",
        }),
      ]),
      INSTALL_COMMANDS_BLOCK,
      RUN,
      new Paragraph([
        new Text({
          es: "Una vez instalado Chaca en tu proyecto puedes ejecutar cualquier comando disponible en la librería a través del ejecutable ",
          en: "After installing Chaca in your project, you can run any available command in the library using the ",
        }),
        new InlineCode("chaca"),
        new Text({ es: ".", en: " executable." }),
      ]),
      new Information({
        type: InformationType.Warning,
        title: { es: "Configurar commonjs", en: "Configure commonjs" },
        blocks: [
          new Paragraph([
            new Text({ es: "En tu archivo ", en: "In your " }),
            new InlineCode("package.json"),
            new Text({
              es: " debes tener la siguiente configuración si deseas ejecutar el CLI correctamente.",
              en: " file, you need to have the following configuration to run the CLI correctly.",
            }),
          ]),
          PACKAGE_JSON_EXAMPLE_BLOCK,
        ],
      }),
      RUN_EXAMPLE_BLOCK,
      new Paragraph([
        new Text({
          es: "Si deseas obtener ayuda acerca de cualquiera de los comandos puedes añadir el parámetro ",
          en: "If you want help with any of the commands, you can add the ",
        }),
        new InlineCode("--help"),
        new Text({ es: " de forma individual.", en: " parameter individually." }),
      ]),
      HELP_EXAMPLE_BLOCK,
      EXPORT,
      new Paragraph([
        new Text({
          es: "A continuación se presentan los comandos disponibles, encargados de exportar un ",
          en: "Below are the available commands for exporting a ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " o ", en: " or " }),
        new PageLink({ target: DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
        new Text({
          es: " en cualquiera de los formatos disponibles.",
          en: " in any of the supported formats.",
        }),
      ]),
      new BulletList(
        [
          EXPORT_CSV,
          EXPORT_JAVA,
          EXPORT_JSON,
          EXPORT_JS,
          EXPORT_PYTHON,
          EXPORT_TS,
          EXPORT_YAML,
          EXPORT_POSTGRES,
          EXPORT_MYSQL,
          EXPORT_SQLITE,
        ].map((heading) => {
          return new ListEntry({
            nodes: [
              new PageLink({ target: this, anchor: heading, text: [new Text(heading.title)] }),
            ],
          })
        }),
      ),
      new Information({
        type: InformationType.Tip,
        title: { es: "Documentación de formatos", en: "Formats documentation" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Si deseas conocer las transformaciones que ocurren para cada uno de los formatos hasta llegar al resultado final lo mejor es revisar la ",
              en: "If you want to understand the transformations applied for each format until reaching the final result, it's best to review the ",
            }),
            new PageLink({
              target: OVERVIEW,
              text: [new Text({ es: "documentación", en: "documentation" })],
            }),
            new Text({ es: " de cada uno de ellos.", en: " for each format." }),
          ]),
        ],
      }),
      new Paragraph([
        new Text({
          es: "Al exportar los datos cada uno de los formatos presenta un comando individual y parámetros específicos para transformar el resultado a generar. Pero todos estos tienen los siguientes parámetros en común.",
          en: "When exporting data, each format has its own command and specific parameters for transforming the output. However, they all share the following common parameters.",
        }),
      ]),
      EXPORT_PARAMS_BLOCK,
      DEFINE_CONFIG,
      new Paragraph([
        new Text({
          es: "El archivo el cual su ruta será definida como el parámetro ",
          en: "The file path defined with the ",
        }),
        new InlineCode("--config"),
        new Text({
          es: " debe ser un archivo Javascript que debe exportar uno de los siguientes tipos de dato:",
          en: " parameter must be a JavaScript file exporting one of the following data types:",
        }),
      ]),
      DATATYPES_BLOCK,
      EXPORT_EXAMPLE,
      new Paragraph([
        new Text({
          es: "Antes de exponer la configuración específica de cada uno de los comandos se verá un caso práctico en el cual se exportará un ",
          en: "Before showing the specific configuration for each command, here is a practical example where a ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " ", en: " " }),
        new InlineCode("User"),
        new Text({ es: " en un archivo ", en: " will be exported to a " }),
        new InlineCode("users.json"),
        new Text({ es: ".", en: " file." }),
      ]),
      new Paragraph([
        new Text({
          es: "Para este ejemplo se tiene un proyecto el cual tiene a Chaca como dependencia y que presenta la siguiente estructura de archivos.",
          en: "For this example, we have a project with Chaca as a dependency and the following file structure.",
        }),
      ]),
      FOLDER_STRUCTURE_BLOCK,
      new Paragraph([
        new Text({ es: "El archivo ", en: "The " }),
        new InlineCode("build-users.js"),
        new Text({ es: " será definido en el parámetro ", en: " file will be defined in the " }),
        new InlineCode("--config"),
        new Text({
          es: ". Este archivo tiene el siguiente código.",
          en: " parameter. This file contains the following code.",
        }),
      ]),
      CONFIG_FILE_BLOCK,
      new Paragraph([
        new Text({
          es: "Al ejecutar el siguiente comando en la terminal se creará un archivo ",
          en: "Running the following command in the terminal will create a ",
        }),
        new InlineCode("user.json"),
        new Text({ es: " dentro de la carpeta ", en: " file inside the " }),
        new InlineCode("data"),
        new Text({ es: ".", en: " folder." }),
      ]),
      EXAMPLE_COMMAND_BLOCK,
      new Paragraph([
        new Text({
          es: "Este archivo tendrá los 10 documentos creados del ",
          en: "This file will contain the 10 documents created from the ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " ", en: " " }),
        new InlineCode("User"),
        new Text({ es: ". ", en: ". " }),
        new Bold([
          new Text({
            es: "(Estos datos son una muestra de ejemplo, cada vez que se ejecute el comando se crearán datos diferentes)",
            en: "(These are example data; running the command again will generate different data.)",
          }),
        ]),
      ]),
      EXAMPLE_RESULT_BLOCK,
      EXPORT_JSON,
      JSON_PARAMS_BLOCK,
      EXPORT_CSV,
      CSV_PARAMS_BLOCK,
      EXPORT_JS,
      JS_PARAMS_BLOCK,
      EXPORT_POSTGRES,
      POSTGRESQL_PARAMS_BLOCK,
      EXPORT_MYSQL,
      MYSQL_PARAMS_BLOCK,
      EXPORT_SQLITE,
      SQLITE_PARAMS_BLOCK,
      EXPORT_JAVA,
      JAVA_PARAMS_BLOCK,
      EXPORT_PYTHON,
      PYTHON_PARAMS_BLOCK,
      EXPORT_TS,
      TS_PARAMS_BLOCK,
      EXPORT_YAML,
      YAML_PARAMS_BLOCK,
    ])
  }
}

export const COMMAND_LINE = new CommandLinePage()
