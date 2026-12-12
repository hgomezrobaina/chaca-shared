import { DocPage } from "../../base/doc-page"
import {
  DocContent,
  Information,
  InformationType,
  InlineCode,
  PageLink,
  Paragraph,
  Text,
} from "../../../../content-model"
import { DEFINITION_BLOCK } from "./key/definition"
import { FIELDS_LIST_BLOCK } from "./key/fields-list"
import { PARAMS_BLOCK } from "./key/params"
import { REF } from "./ref"
import { SCHEMA } from "../concepts/concepts-section"
import { POSTGRES } from "../export/export-section"

export class KeyPage extends DocPage {
  constructor() {
    super({
      slug: "key",
      title: { en: "Key", es: "Key" },
      description: {
        es: "Aprende a utilizar el campo key para definir campos que puedan ser referenciados por otros campos desde schemas externos",
        en: "Learn how to use the key field to define fields that can be referenced by other fields from external schemas",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Text({
          es: "Los campos llave declaran al campo definido como una de las llaves del ",
          en: "Key fields declare the defined field as one of the keys ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " (similar a una ", en: " (similar to a " }),
        new InlineCode("PRIMARY KEY"),
        new Text({
          es: " en SQL). No todos los campos pueden ser declarados como campos llave, solo pueden ser declarados de esta forma los siguientes:",
          en: " in SQL). Not all fields can be declared as key fields, only the next ones can be declared this way:",
        }),
      ]),
      FIELDS_LIST_BLOCK,
      new Information({
        type: InformationType.Info,
        title: { en: "Info", es: "Información" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Estos campos no sufren ninguna alteración en el valor generado, solo tienen la función de indicar qué campos pueden ser referenciados.",
              en: "These fields do not suffer any alteration in the generated value, they only have the function of indicating which fields can be referenced.",
            }),
          ]),
        ],
      }),
      DEFINITION_BLOCK,
      PARAMS_BLOCK,
      new Information({
        type: InformationType.Danger,
        title: { es: "Valores nulos", en: "Null values" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Si este tipo de campo devuelve un valor ",
              en: "If this field type returns a ",
            }),
            new InlineCode("null"),
            new Text({
              es: " se lanzará una excepción.",
              en: " value, an exception will be thrown.",
            }),
          ]),
        ],
      }),
      new Information({
        type: InformationType.Tip,
        title: { es: "Exportar a PostgreSQL", en: "Export to PostgreSQL" },
        blocks: [
          new Paragraph([
            new Text({
              es: "En caso de exportar los datos generados del ",
              en: "If you export the data generated from the ",
            }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({ es: " en formato ", en: " in " }),
            new PageLink({
              target: POSTGRES,
              text: [new Text({ es: "PostgreSQL", en: "PostgreSQL" })],
            }),
            new Text({
              es: ", estos campos se verán reflejados en la definición de las tablas como ",
              en: " format, these fields will be reflected in the definition of the tables as ",
            }),
            new InlineCode("PRIMARY KEY"),
            new Text({ es: ".", en: "." }),
          ]),
        ],
      }),
      new Information({
        type: InformationType.Info,
        title: { en: "Info", es: "Información" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Los campos llave son los únicos que pueden ser referenciados por un ",
              en: "Key fields are the only ones that can be referenced by a ",
            }),
            new PageLink({
              target: REF,
              text: [new Text({ es: "campo referencia", en: "reference field" })],
            }),
            new Text({ es: " proveniente de otro ", en: " from another " }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({ es: ".", en: "." }),
          ]),
        ],
      }),
      new Information({
        type: InformationType.Info,
        title: { en: "Info", es: "Información" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Estos campos no pueden ser configurados con los parámetros ",
              en: "These fields cannot be set with the parameters ",
            }),
            new InlineCode("isArray"),
            new Text({ es: " y ", en: " and " }),
            new InlineCode("possibleNull"),
          ]),
        ],
      }),
    ])
  }
}

export const KEY = new KeyPage()
