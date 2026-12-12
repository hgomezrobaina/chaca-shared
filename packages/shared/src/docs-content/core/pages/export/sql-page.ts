import { DocPage } from "../../base/doc-page"
import { DatasetSample } from "../../content/dataset-sample"
import {
  CodeExample,
  CodeLanguage,
  DataTable,
  DocBlock,
  DocContent,
  ExternalUrl,
  Heading,
  HeadingLevel,
  Information,
  InformationType,
  InlineCode,
  Literal,
  Localized,
  PageLink,
  Paragraph,
  ParamsTable,
  TableCell,
  Text,
  TranslationConfig,
} from "../../../../content-model"
import { ARRAY_TRANSFORMATION_BLOCK } from "./sql/array-transformation"
import { KEY_TRANSFORMATION_BLOCK } from "./sql/key-transformation"
import { NULL_TRANFORMATION_BLOCK } from "./sql/null-tranformation"
import { OBJECT_TRANFORMATION_BLOCK } from "./sql/object-tranformation"
import { REF_TRANSFORMATION_BLOCK } from "./sql/ref-transformation"
import { SCHEMA_TRANSFORMATION_BLOCK } from "./sql/schema-transformation"
import { WRONG_OBJECT_EXPORT_BLOCK } from "./sql/wrong-object-export"
import { DATASET, SCHEMA } from "../concepts/concepts-section"
import { KEY, REF } from "../field-types/field-types-section"
import { ExportHeaderBuilder } from "./export-header-builder"
import { PRIMITIVE_JS_URL } from "./sql/domain/urls"

export const TRANSFORMATIONS = new Heading({
  level: HeadingLevel.Two,
  id: "transformations",
  title: { es: "Transformaciones", en: "Transformations" },
})
export const SQL_KEY = new Heading({
  level: HeadingLevel.Three,
  id: "key-fields",
  title: { es: "Campos llave", en: "Key fields" },
})
export const SQL_REF = new Heading({
  level: HeadingLevel.Three,
  id: "ref-field",
  title: { es: "Referencias", en: "Reference fields" },
})
export const NULL_FIELDS = new Heading({
  level: HeadingLevel.Three,
  id: "null-fields",
  title: { es: "Campos nulos", en: "Null fields" },
})
export const NESTED_SCHEMA = new Heading({
  level: HeadingLevel.Three,
  id: "schema",
  title: { es: "Schemas", en: "Schemas" },
})
export const ARRAYS = new Heading({
  level: HeadingLevel.Three,
  id: "arrays",
  title: { es: "Arreglos", en: "Arrays" },
})
export const TYPES = new Heading({
  level: HeadingLevel.Two,
  id: "types",
  title: { es: "Tipos de dato", en: "Data types" },
})

import { SqlDialect } from "./sql-dialect"
import { sqlParams } from "../../../../param-definitions"
interface SqlPageProps {
  slug: string
  title: string
  dialect: SqlDialect
}

/**
 * La página de documentación de los tres dialectos SQL.
 *
 * PostgreSQL, MySQL y SQLite se vuelcan con el mismo generador: comparten opciones y
 * transformaciones, y sólo cambian los tipos de columna que emiten. Por eso es una plantilla
 * instanciada tres veces y no tres páginas.
 */
export class SqlPage extends DocPage {
  private readonly dialect: SqlDialect

  constructor({ slug, title, dialect }: SqlPageProps) {
    super({
      slug,
      title: { en: title, es: title },
      description: {
        es: `Aprende acerca de cómo exportar datos generados en Chaca a formato ${title} y sus posibles configuraciones`,
        en: `Learn how to export data generated in Chaca to ${title} format and its possible configurations`,
      },
    })
    this.dialect = dialect
  }

  content(): DocContent {
    return new DocContent([
      ExportHeaderBuilder.build({ extension: "sql", format: this.dialect.format }),
      new Information({
        type: InformationType.Warning,
        title: {
          es: "¿Qué tipo de dato se puede exportar?",
          en: "What type of data can be exported?",
        },
        blocks: [
          new Paragraph([
            new Text({
              es: "Solo puede exportarse datos en forma de arreglo. Si no cumple con esta condición se lanzará una excepción.",
              en: "Data can only be exported in array form. If this condition is not satisfied, an exception will be thrown.",
            }),
          ]),
        ],
      }),
      this.paramsBlock(),
      new Information({
        type: InformationType.Warning,
        title: { es: "PRIMARY KEYS", en: "PRIMARY KEYS" },
        blocks: [
          new Paragraph([
            new Text({ es: "Si defines el parámetro ", en: "If you set the " }),
            new InlineCode("generateIds"),
            new Text({ es: " en ", en: " parameter to " }),
            new InlineCode("false"),
            new Text({
              es: " debes asegurarte de que en el parámetro ",
              en: " you must ensure that the ",
            }),
            new InlineCode("keys"),
            new Text({
              es: " se definan llaves para cada tabla que se vaya a crear. Si alguna tabla no tiene definida al menos una ",
              en: " parameter defines keys for each table to be created. If any table does not have at least one ",
            }),
            new InlineCode("PRIMARY KEY"),
            new Text({
              es: " se lanzará una excepción.",
              en: " defined, an exception will be thrown.",
            }),
          ]),
        ],
      }),
      this.definitionBlock(),
      new DatasetSample({ format: this.dialect.format, language: CodeLanguage.Sql }),
      new Information({
        type: InformationType.Info,
        title: { en: "Info", es: "Información" },
        blocks: [
          new Paragraph([
            new Text({ es: "Al exportar un ", en: "When exporting a " }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({
              es: " la tabla generada tendrá por defecto el nombre ",
              en: " the generated table will have the name ",
            }),
            new InlineCode("Data"),
            new Text({
              es: ". En el caso de exportar un ",
              en: " by default. In case of exporting a ",
            }),
            new PageLink({ target: DATASET, text: [new Text({ es: "dataset", en: "dataset" })] }),
            new Text({
              es: " cada tabla tendrá el nombre del ",
              en: " each table will have the name of the ",
            }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({ es: " que la crea.", en: " that creates it." }),
          ]),
        ],
      }),
      new Information({
        type: InformationType.Warning,
        title: { es: "Palabras reservadas", en: "Reserved words" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Chaca no valida errores que puedan ocurrir debido a que los campos o los nombres de los ",
              en: "Chaca does not validate errors that may occur due to ",
            }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
            new Text({
              es: " coincidan con palabras reservadas SQL.",
              en: " fields or names matching SQL reserved words.",
            }),
          ]),
        ],
      }),
      TRANSFORMATIONS,
      new Paragraph([
        new Text({
          es: "A diferencia de otros formatos en este se realizan transformaciones en la creación de las tablas según la definición de los campos de un ",
          en: "Unlike other formats, this format performs transformations on tables creation according to the ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: ".", en: " fields definition." }),
      ]),
      SQL_KEY,
      new Paragraph([
        new Text({ es: "Todos los ", en: "All " }),
        new PageLink({ target: KEY, text: [new Text({ es: "campo llave", en: "key fields" })] }),
        new Text({ es: " definidos dentro de un ", en: " defined inside a " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " serán declarados como ", en: " will be declared as " }),
        new InlineCode("PRIMARY KEY"),
        new Text({ es: " dentro de cada tabla.", en: " within each table." }),
      ]),
      KEY_TRANSFORMATION_BLOCK,
      SQL_REF,
      new Paragraph([
        new Text({
          es: "Los campos referencia serán definidos en las tablas SQL como ",
          en: "Reference fields will be defined in the SQL tables as ",
        }),
        new InlineCode("FOREIGN KEYS"),
      ]),
      REF_TRANSFORMATION_BLOCK,
      NULL_FIELDS,
      new Paragraph([
        new Text({
          es: "Por defecto si un campo en ninguno de los objetos posee valor ",
          en: "By default, if a field in none of the objects has a ",
        }),
        new InlineCode("null"),
        new Text({ es: " se le asigna ", en: " value, it is assigned a " }),
        new InlineCode("NOT NULL"),
        new Text({
          es: " en la definición de la tabla SQL a la que pertenece. Pero los campos que fueron definidos con ",
          en: " flag on the definition of the SQL table to which it belongs. However, fields that were defined with ",
        }),
        new InlineCode("possibleNull"),
        new Text({
          es: " mayor a 0 no tendrán la etiqueta ",
          en: " greater than 0 will not have the flag ",
        }),
        new InlineCode("NOT NULL"),
        new Text({
          es: " aunque en ningún documento generado haya tenido valor ",
          en: " even if it has not had a ",
        }),
        new InlineCode("null"),
        new Text({ es: ".", en: " value in any generated document." }),
      ]),
      NULL_TRANFORMATION_BLOCK,
      NESTED_SCHEMA,
      new Paragraph([
        new Localized({
          es: [
            new Literal("En caso de que existan "),
            new PageLink({ target: SCHEMA, text: [new Literal("schemas")] }),
            new Literal(
              " anidados, estos serán convertidos en nuevas tablas que serán referencias a través de los ",
            ),
            new PageLink({ target: REF, text: [new Literal("campos llave")] }),
            new Literal(" del "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal("."),
          ],
          en: [
            new Literal("If there are nested "),
            new PageLink({ target: SCHEMA, text: [new Literal("schemas")] }),
            new Literal(
              ", these will be converted into new tables that will be referenced through the ",
            ),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" "),
            new PageLink({ target: REF, text: [new Literal("key fields")] }),
            new Literal("."),
          ],
        }),
      ]),
      SCHEMA_TRANSFORMATION_BLOCK,
      new Information({
        type: InformationType.Warning,
        title: { es: "Campo llave inexistente", en: "Key field does not exist" },
        blocks: [
          new Paragraph([
            new Text({ es: "Cuando un ", en: "When a " }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({
              es: " va a ser convertido en una tabla SQL siempre va a tener al menos una ",
              en: " is going to be converted to a SQL table, it will always have at least one ",
            }),
            new InlineCode("PRIMARY KEY"),
            new Text({ es: ". Si no se encuentra definido ningún ", en: ". If no " }),
            new PageLink({ target: KEY, text: [new Text({ es: "campo llave", en: "key field" })] }),
            new Text({ es: " dentro del ", en: " is defined on the " }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({
              es: " se creará una de forma automáticade con nombre ",
              en: ", one will be automatically created with the name ",
            }),
            new InlineCode("id"),
            new Text({ es: ".", en: "." }),
          ]),
          new Paragraph([
            new Text({
              es: "Si existe más de un llave dentro del ",
              en: "If there is more than one key within the ",
            }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({
              es: " se referenciarán a todas desde cualquier tabla con la que contenga relación.",
              en: ", all of them will be referenced from any table with which they have a relationship.",
            }),
          ]),
        ],
      }),
      new Information({
        type: InformationType.Warning,
        title: { es: "Uniformidad en los datos", en: "Uniformity on your data" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Los valores existentes en los objetos deben ser uniformes en cuanto a los tipos de datos existentes en cada propiedad. Aunque se admite el valor ",
              en: "The objects values must be uniform in terms of the data types on each property. Although the ",
            }),
            new InlineCode("null"),
            new Text({
              es: " como valor que puede ser asumido por cualquier propiedad",
              en: " value is allowed as a value that can be assumed by any property",
            }),
          ]),
          WRONG_OBJECT_EXPORT_BLOCK,
        ],
      }),
      ARRAYS,
      new Paragraph([
        new Text({
          es: "Los campos que al generarse constituyan arreglos de valores se convertirán en nuevas tablas SQL donde se guardará en cada registro la información de los valores del arreglo. Esta nueva tabla tiene una relación ",
          en: "Fields that are generated as arrays of values will be converted into new SQL tables where the information of the array values will be stored in each record. This new table has a ",
        }),
        new InlineCode("ManyToOne"),
        new Text({ es: " con el ", en: " relationship with the original " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " original.", en: "." }),
      ]),
      ARRAY_TRANSFORMATION_BLOCK,
      new Paragraph([
        new Text({
          es: "Cada valor del arreglo es almacenado dentro de la nueva tabla SQL identificándose con una ",
          en: "Each value of the array is stored inside the new SQL table, identified by a ",
        }),
        new InlineCode("PRIMARY KEY"),
        new Text({
          es: ". En caso de que el valor a guardar sea ",
          en: ". If the value to be saved is a",
        }),
        new ExternalUrl({
          url: PRIMITIVE_JS_URL,
          text: { es: "primitivo de Javascript", en: "Javascript primitive value" },
        }),
        new Text({
          es: ", este se registrará dentro de la columna ",
          en: ", this will be recorded in the ",
        }),
        new InlineCode("value"),
        new Text({
          es: " como se pudo observar en el ejemplo anterior.",
          en: " column as seen in the previous example.",
        }),
      ]),
      new Paragraph([
        new Text({
          es: "En caso contrario, si el valor a guardar es un objeto las columnas de la nueva tabla serán los nombres de las propiedades del objeto.",
          en: "Otherwise, if the value to be saved is an object, the columns of the new table will be the object's properties names.",
        }),
      ]),
      OBJECT_TRANFORMATION_BLOCK,
      TYPES,
      ...this.typesBlocks(),
    ])
  }

  private paramsBlock(): ParamsTable {
    const {
      EXT,
      ZIP_PARAM,
      INDENT,
      SKIP_INVALID,
      DECLARATION,
      GENERATE_IDS,
      REFS,
      KEYS,
      NULLS,
      UNIQUES,
    } = sqlParams(this.dialect.format)

    return new ParamsTable([
      EXT,
      ZIP_PARAM,
      INDENT,
      SKIP_INVALID,
      DECLARATION,
      GENERATE_IDS,
      REFS,
      KEYS,
      NULLS,
      UNIQUES,
    ])
  }

  private definitionBlock(): CodeExample {
    const format = this.dialect.format
    const code = `
// simple config
schema.export({
    filename: 'data',
    location: 'folder',
    format: '${format}'
})

// complex config
schema.export({
    filename: 'data',
    location: 'folder',
    format: {
        ext: '${format}',
        zip: false
    }
})
`

    return new CodeExample({
      code,
      language: CodeLanguage.Typescript,
      title: {
        en: `${this.dialect.label} format definition`,
        es: `Definición del formato ${this.dialect.label}`,
      },
    })
  }

  /** Lo único que de verdad separa a un dialecto de otro: la columna de cada valor y las salvedades. */
  private typesBlocks(): DocBlock[] {
    const label = this.dialect.label
    const notes: TranslationConfig[] = this.dialect.notes

    return [
      new Paragraph([
        new Text({
          es: `Estos son los tipos de columna que se generan en ${label} para cada tipo de valor.`,
          en: `These are the column types generated in ${label} for each kind of value.`,
        }),
      ]),
      new DataTable({
        headers: [
          { es: "Valor", en: "Value" },
          { es: "Columna", en: "Column" },
        ],
        rows: this.dialect.types.map((type) => {
          return [
            new TableCell([new InlineCode(type.value)]),
            new TableCell([new InlineCode(type.column)]),
          ]
        }),
      }),
      ...notes.map((note) => {
        return new Paragraph([new Text(note)])
      }),
    ]
  }
}
