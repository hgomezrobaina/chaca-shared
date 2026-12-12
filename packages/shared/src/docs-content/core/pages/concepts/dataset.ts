import { DocPage } from "../../base/doc-page"
import {
  Bold,
  BulletList,
  DocContent,
  DocImage,
  Figure,
  Heading,
  HeadingLevel,
  Information,
  InformationType,
  InlineCode,
  ListEntry,
  Literal,
  Localized,
  PageLink,
  Paragraph,
  Text,
} from "../../../../content-model"
import { CLIENT_SCHEMA_DEFINITION_BLOCK } from "./dataset/client-schema-definition"
import { DATASET_DEFINITION_BLOCK } from "./dataset/dataset-definition"
import { DATASET_PARAMS_BLOCK } from "./dataset/dataset-params"
import { ECOMMERCE_DATASET_DEFINITION_BLOCK } from "./dataset/ecommerce-dataset-definition"
import { ECOMMERCE_EXAMPLE_BLOCK } from "./dataset/ecommerce-example"
import { ECOMMERCE_GENERATE_BLOCK } from "./dataset/ecommerce-generate"
import { EXPORT_DEFINITION_BLOCK } from "./dataset/export-definition"
import { EXPORT_PARAMS_BLOCK } from "./dataset/export-params"
import { FORMATS_LIST } from "../shared/formats-list"
import { GENERATE_DEFINITION_BLOCK } from "./dataset/generate-definition"
import { LIKE_SCHEMA_DEFINITION_BLOCK } from "./dataset/like-schema-definition"
import { NEW_ECOMMERCE_DATASET_BLOCK } from "./dataset/new-ecommerce-dataset"
import { PRODUCT_SCHEMA_DEFINITION_BLOCK } from "./dataset/product-schema-definition"
import { SCHEMA_COUNT_FUNCTION_DEFINITION_BLOCK } from "./dataset/schema-count-function-definition"
import { TRANSFORM_DEFINITION_BLOCK } from "./dataset/transform-definition"
import { TRANSFORM_EXAMPLE_BLOCK } from "./dataset/transform-example"
import { TRANSFORM_PARAMS_BLOCK } from "./dataset/transform-params"
import { USER_CLIENT_DATASET_DEFINITION_BLOCK } from "./dataset/user-client-dataset-definition"
import { USER_SCHEMA_DEFINITION_BLOCK } from "./dataset/user-schema-definition"
import { DATASET_STORE, GET_CURRENT_SCHEMA_VALUES } from "./dataset-store"
import { SCHEMA } from "./schema"
import { OVERVIEW } from "../export/export-section"
import { REF } from "../field-types/field-types-section"
import { DOCS_IMAGE } from "../../../constants/image"

export const DEFINITION = new Heading({
  level: HeadingLevel.Two,
  id: "definition",
  title: { es: "Definir un dataset", en: "Define a dataset" },
})
export const FUNCTION_SCHEMA_COUNT = new Heading({
  level: HeadingLevel.Two,
  id: "variable-schema-count",
  title: { en: "Variable Quantities", es: "Cantidades variables" },
})
export const GENERATE = new Heading({
  level: HeadingLevel.Two,
  id: "generate",
  title: { es: "Generar datos", en: "Generate dataset data" },
})
export const EXPORT_DATA = new Heading({
  level: HeadingLevel.Two,
  id: "export",
  title: { es: "Exportar datos  generados", en: "Export dataset data" },
})
export const TRANSFORM_DATA = new Heading({
  level: HeadingLevel.Two,
  id: "transform",
  title: { es: "Transformar datos", en: "Transform data" },
})
export const HOW_CREATE_DATA = new Heading({
  level: HeadingLevel.Two,
  id: "how-create-data",
  title: { es: "¿Cómo se generan los datos?", en: "How is data generated?" },
})
export const GENERATION_SEQUENCE = new Heading({
  level: HeadingLevel.Three,
  id: "generation-sequence",
  title: { es: "Secuencia de ejecución", en: "Execution sequence" },
})
export const EXAMPLE = new Heading({
  level: HeadingLevel.Three,
  id: "example",
  title: { es: "Ejemplo", en: "Example" },
})
export const CYCLIC_DEPENDENCE = new Heading({
  level: HeadingLevel.Three,
  id: "cyclic-dependence",
  title: { es: "Dependencia cíclica", en: "Cyclic dependence" },
})

export class DatasetPage extends DocPage {
  constructor() {
    super({
      slug: "dataset",
      title: { en: "Dataset", es: "Dataset" },
      description: {
        es: "Aprende sobre cómo funcionan los datasets en Chaca para relacionar varios schemas y obtener datos más realistas",
        en: "Learn how datasets work in Chaca to relate multiple schemas and generate more realistic data",
      },
    })
  }

  content(): DocContent {
    return new DocContent([
      new Paragraph([
        new Localized({
          es: [
            new Literal("Los "),
            new InlineCode("Dataset"),
            new Literal(" constituyen un conjunto de n cantidad de "),
            new PageLink({ target: SCHEMA, text: [new Literal("schemas")] }),
            new Literal(
              " que pueden o no estar relacionados entre sí. Estos son similares al modelado de una base de datos de cualquier software en desarrollo.",
            ),
          ],
          en: [
            new InlineCode("Datasets"),
            new Literal(" are a set of n number of "),
            new PageLink({ target: SCHEMA, text: [new Literal("schemas")] }),
            new Literal(
              " that may or may not be related to each other. These are similar to the database modeling in any software development.",
            ),
          ],
        }),
      ]),
      DEFINITION,
      new Paragraph([
        new Text({ es: "Para definir un ", en: "To define a " }),
        new InlineCode("Dataset"),
        new Text({ es: " se deben definir en primera instancia los ", en: ", its " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({
          es: " que lo componen. Para esto se utiliza el método ",
          en: " must first be defined. For this, the ",
        }),
        new InlineCode("chaca.dataset"),
        new Text({
          es: ", el cual recibe un arreglo con la configuración de los ",
          en: " method is used, which receives an array with the ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({ es: " que lo componen.", en: " configuration." }),
      ]),
      DATASET_DEFINITION_BLOCK,
      DATASET_PARAMS_BLOCK,
      new Information({
        type: InformationType.Danger,
        title: { es: "Nombres para los schemas", en: "Schema names" },
        blocks: [
          new Paragraph([
            new Text({ es: "En caso de que se defina un ", en: "If a " }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({
              es: " con un nombre vacío se lanzará una excepción.",
              en: " is defined with an empty name, an exception will be thrown.",
            }),
          ]),
          new Paragraph([
            new Text({ es: "Tampoco pueden definirse dos o más ", en: "Two or more " }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
            new Text({
              es: " con nombres iguales.",
              en: " with the same name cannot be defined either.",
            }),
          ]),
        ],
      }),
      new Paragraph([
        new Text({
          es: "Por ejemplo, para el contexto de un E-commerce existen dos entidades comunes en el dominio: la entidad ",
          en: "For example, in the context of an E-commerce there are two common entities in the domain:",
        }),
        new InlineCode("User"),
        new Text({ es: " y la entidad ", en: " and " }),
        new InlineCode("Product"),
        new Text({
          es: ". Para simular el modelado de un ",
          en: " entity. To simulate the modeling of a ",
        }),
        new InlineCode("Dataset"),
        new Text({
          es: " con estas entidades primero empezaremos definiendo los ",
          en: " with these entities we will start by defining the ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({ es: " de ambas entidades.", en: " of both entities." }),
      ]),
      USER_SCHEMA_DEFINITION_BLOCK,
      PRODUCT_SCHEMA_DEFINITION_BLOCK,
      new Information({
        type: InformationType.Tip,
        title: { es: "Relación entre schemas", en: "Schema relations" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Nótese que la relación entre ambos ",
              en: "Note that the relationship between both ",
            }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
            new Text({ es: " está definida a través del ", en: " is defined through the " }),
            new PageLink({
              target: REF,
              text: [new Text({ es: "campo referencia", en: "reference field" })],
            }),
            new Text({ es: " ", en: " " }),
            new InlineCode("userId"),
            new Text({ es: " en el schema ", en: " inside the schema " }),
            new InlineCode("Product"),
            new Text({ es: ".", en: "." }),
          ]),
        ],
      }),
      new Paragraph([
        new Text({ es: "Una vez definidos los ", en: "Once the " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({
          es: " solo resta definir el ",
          en: " have been defined, all that remains is to define the ",
        }),
        new InlineCode("Dataset"),
        new Text({ es: ".", en: "." }),
      ]),
      ECOMMERCE_DATASET_DEFINITION_BLOCK,
      FUNCTION_SCHEMA_COUNT,
      new Paragraph([
        new Text({
          es: "La cantidad de documentos a generar de un ",
          en: "The number of documents to generate from a ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " no siempre resulta ser un valor fijo, sino que depende de información generada en el ",
          en: " is not always a fixed value, but rather depends on the information generated in the ",
        }),
        new InlineCode("Dataset"),
        new Text({
          es: " hasta ese momento. Debido a esto Chaca permite que esta cantidad pueda ser definida a través de una función que tiene acceso a todo el ",
          en: " up to that point. Because of this, Chaca allows this amount to be defined through a function that has access to the entire ",
        }),
        new InlineCode("Dataset"),
        new Text({ es: " a través de su ", en: " via its " }),
        new PageLink({ target: DATASET_STORE, text: [new Text({ es: "Store", en: "Store" })] }),
        new Text({ es: ".", en: "." }),
      ]),
      SCHEMA_COUNT_FUNCTION_DEFINITION_BLOCK,
      new Paragraph([
        new Text({ es: "Por ejemplo, En el ", en: "For example, in the " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " ", en: " " }),
        new InlineCode("User"),
        new Text({
          es: " definido anteriormente, estos pueden tener diferentes roles (",
          en: " defined earlier, users can have different roles (",
        }),
        new InlineCode("client"),
        new Text({ es: ", ", en: ", " }),
        new InlineCode("worker"),
        new Text({ es: ", ", en: ", " }),
        new InlineCode("admin"),
        new Text({ es: ").", en: ")." }),
      ]),
      USER_SCHEMA_DEFINITION_BLOCK,
      new Paragraph([
        new Text({
          es: "Para almacenar la información de cada cliente se crea un ",
          en: "To store information about each client, a ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " ", en: " " }),
        new InlineCode("Client"),
        new Text({
          es: ", que contiene su fecha de nacimiento (",
          en: " is created, which contains their date of birth (",
        }),
        new InlineCode("birthdate"),
        new Text({ es: "), país de origen (", en: "), country of origin (" }),
        new InlineCode("country"),
        new Text({
          es: ") y el usuario al cual pertenece la información (",
          en: "), and the user to whom the information belongs (",
        }),
        new InlineCode("userId"),
        new Text({ es: ").", en: ")." }),
      ]),
      CLIENT_SCHEMA_DEFINITION_BLOCK,
      new Paragraph([
        new Text({ es: "A diferencia del ", en: "Unlike the " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " ", en: " " }),
        new InlineCode("User"),
        new Text({
          es: " la cantidad de documentos a generar para el ",
          en: ", the number of documents to generate for the ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " ", en: " " }),
        new InlineCode("Client"),
        new Text({
          es: " debería ser exactamente la cantidad de usuarios que se hayan generado con el rol ",
          en: " should be exactly the number of users generated with the role ",
        }),
        new InlineCode("client"),
        new Text({
          es: ". Esto se puede lograr definiendo el ",
          en: ". This can be achieved by defining the ",
        }),
        new InlineCode("Dataset"),
        new Text({ es: " de la siguiente forma.", en: " as follows." }),
      ]),
      USER_CLIENT_DATASET_DEFINITION_BLOCK,
      new Information({
        type: InformationType.Warning,
        title: { es: "Obter datos del schema actual", en: "Get data from the current schema" },
        blocks: [
          new Paragraph([
            new Text({ es: "Al acceder al método ", en: "When accessing the " }),
            new PageLink({
              target: DATASET_STORE,
              anchor: GET_CURRENT_SCHEMA_VALUES,
              text: [new Text({ es: "store.currentDocuments", en: "store.currentDocuments" })],
            }),
            new Text({
              es: " siempre devolverá un arreglo vacío debido a que se calcula la cantidad de documentos a generar antes de crear los datos del ",
              en: " method, it will always return an empty array, since the number of documents to generate is calculated before creating the data for the current ",
            }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({ es: " actual.", en: "." }),
          ]),
        ],
      }),
      GENERATE,
      new Paragraph([
        new Text({
          es: "Para generar los datos de un ",
          en: "To generate the data for a defined ",
        }),
        new InlineCode("Dataset"),
        new Text({ es: " definido se debe utilizar el método ", en: " you must use the" }),
        new InlineCode("generate"),
        new Text({
          es: ". Este devuelve un objeto en el cual cada propiedad es el nombre del ",
          en: " method. This returns an object in which each property is the name of the ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " junto con sus datos.", en: " with its data." }),
      ]),
      GENERATE_DEFINITION_BLOCK,
      new Paragraph([
        new Text({ es: "Al generar el ", en: "Generating the " }),
        new InlineCode("Dataset"),
        new Text({
          es: " definido en la sección anterior se obtendría el siguiente resultado.",
          en: " defined in the previous section would return the following result.",
        }),
      ]),
      ECOMMERCE_GENERATE_BLOCK,
      EXPORT_DATA,
      new Paragraph([
        new Text({
          es: "Para generar y exportar los datos de un ",
          en: "To generate and export data from a ",
        }),
        new InlineCode("Dataset"),
        new Text({ es: " se utiliza el método ", en: " the " }),
        new InlineCode("export"),
        new Text({
          es: ". Esto genera los archivos necesarios para guardar los datos y retorna la ubicación de los archivos. Se puede exportar archivos en cualquiera de los siguientes formatos:",
          en: " method is used. This generates the files needed to save the data and returns the location of the files. Files can be exported in any of the following formats:",
        }),
      ]),
      FORMATS_LIST,
      EXPORT_DEFINITION_BLOCK,
      EXPORT_PARAMS_BLOCK,
      new Information({
        type: InformationType.Info,
        title: { en: "Info", es: "Información" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Cada formato de exportación tiene diferentes parámetros de configuración. Revisa la documentación de cada uno para verlos.",
              en: "Each export format has different configuration parameters. Check the documentation for each one to see them.",
            }),
          ]),
        ],
      }),
      new Paragraph([
        new Text({
          es: "Continuando con el ejemplo anterior el siguiente código genera y exporta los datos en un archivo ",
          en: "Continuing with the previous example, the following code generates and exports the data in a ",
        }),
        new InlineCode("ecommerce.json"),
        new Text({ es: " dentro de la carpeta ", en: " file inside the " }),
        new InlineCode("data"),
        new Text({ es: ".", en: " folder." }),
      ]),
      ECOMMERCE_EXAMPLE_BLOCK,
      TRANSFORM_DATA,
      new Paragraph([
        new Text({
          es: "Para generar y transformar los datos de un ",
          en: "To generate and transform the data from a ",
        }),
        new InlineCode("Dataset"),
        new Text({ es: " en uno de los ", en: " into one of the " }),
        new PageLink({
          target: OVERVIEW,
          text: [new Text({ es: "formatos definidos", en: "defined formats" })],
        }),
        new Text({ es: " se utiliza el método ", en: ", the " }),
        new InlineCode("transform"),
        new Text({ es: ".", en: " method is used." }),
      ]),
      TRANSFORM_DEFINITION_BLOCK,
      TRANSFORM_PARAMS_BLOCK,
      new Paragraph([
        new Text({
          es: "Continuando con el ejemplo anterior el siguiente código genera y transforma los datos del ",
          en: "Continuing with the previous example, the following code generates and transforms the data from the ",
        }),
        new InlineCode("Dataset"),
        new Text({ es: " en un archivo ", en: " into a file " }),
        new InlineCode("ecommerce.json"),
        new Text({ es: ".", en: "." }),
      ]),
      TRANSFORM_EXAMPLE_BLOCK,
      HOW_CREATE_DATA,
      new Paragraph([
        new Text({
          es: "En ciertas ocasiones la generación de datos puede provocar errores debido a la jerarquía a la hora de crear los datos en un ",
          en: "Sometimes data generation can cause errors due to the hierarchy when creating the data from a ",
        }),
        new InlineCode("Dataset"),
        new Text({
          es: ". Por tanto, analizaremos a continuación la secuencia de pasos para generar estos datos.",
          en: ". Therefore, we will analyze below the sequence of steps to generate this data.",
        }),
      ]),
      GENERATION_SEQUENCE,
      new Paragraph([
        new Text({ es: "Cuando se generan los datos de un ", en: "When generating data for a " }),
        new InlineCode("Dataset"),
        new Text({ es: " se comienzan a crear los ", en: ", the " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({
          es: " en orden en el cual aparecen dentro del arreglo. La generación de un ",
          en: " are created in the order in which they appear in the array. The generation of a ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " (si alguno de los campos tiene relación con otro dentro del mismo ",
          en: " (if any of the fields are related to another field in the same ",
        }),
        new InlineCode("Dataset"),
        new Text({ es: " a través de un ", en: " through a " }),
        new PageLink({ target: REF, text: [new Text({ es: "campo ref", en: "ref field" })] }),
        new Text({ es: " o usando la ", en: " or by using the " }),
        new PageLink({ target: DATASET_STORE, text: [new Text({ es: "store", en: "store" })] }),
        new Text({
          es: ") puede ser interrumpida para crear los datos del ",
          en: ") can be interrupted to create the data for the related ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " relacionado hasta que se tengan los datos necesarios para el campo.",
          en: " until the data needed for the field is available.",
        }),
      ]),
      new Information({
        type: InformationType.Info,
        title: { en: "Info", es: "Información" },
        blocks: [
          new Paragraph([
            new Text({
              es: "Este proceso es recursivo, por lo que si el ",
              en: "This process is recursive, so if the referenced ",
            }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({
              es: " referenciado contiene algún campo que dependa de otro ",
              en: " contains any field that depends on another ",
            }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({
              es: ", su generación se verá interrumpida hasta que se tengan todos los datos necesarios. ",
              en: ", its generation will be interrupted until all the necessary data is available. ",
            }),
            new Bold([
              new Text({
                es: "Debido a esto se debe tener cuidado con las dependencias cíclicas.",
                en: "Because of this, care must be taken with cyclic dependencies.",
              }),
            ]),
          ]),
        ],
      }),
      new Paragraph([
        new Text({
          es: "Para que quedé más claro se puede ver la generación de un ",
          en: "To make it clearer, the ",
        }),
        new InlineCode("Dataset"),
        new Text({
          es: " como un proceso en el que intervienen tres pilas de ejecución:",
          en: " generation can be seen as a process involving three execution stacks:",
        }),
      ]),
      new BulletList([
        new ListEntry({ nodes: [new Text({ es: "Completados", en: "Completed" })] }),
        new ListEntry({ nodes: [new Text({ es: "En espera", en: "Waiting" })] }),
        new ListEntry({ nodes: [new Text({ es: "En proceso", en: "In process" })] }),
      ]),
      new Figure({ image: new DocImage(DOCS_IMAGE.STACKS), full: true }),
      new Paragraph([
        new Text({ es: "Todos los ", en: "All " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({ es: " comienzan en la pila de ", en: " start in the " }),
        new Bold([new Text({ es: "En espera", en: "Waiting" })]),
        new Text({
          es: ", pasando de uno en uno a la pila ",
          en: " stack, passing one by one to the ",
        }),
        new Bold([new Text({ es: "En proceso", en: "In Process" })]),
        new Text({ es: ". En la pila ", en: " stack. In the " }),
        new Bold([new Text({ es: "En proceso", en: "In Process" })]),
        new Text({ es: " solo puede haber un ", en: " stack there can only be one " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: ", el cual está generando el arreglo con sus datos, al terminar su generación pasa a la pila ",
          en: ", which is generating the array with its data, when its generation is finished it goes to the ",
        }),
        new Bold([new Text({ es: "Completados", en: "Completed" })]),
        new Text({ es: ". Este proceso a cada ", en: " stack. This process continues for each " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " hasta que todos queden completados.", en: " until all are completed." }),
      ]),
      new Paragraph([
        new Text({ es: "En caso de que en el ", en: "If the " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " que se encuentra en la pila ", en: " that is in the stack " }),
        new Bold([new Text({ es: "En proceso", en: "In process" })]),
        new Text({
          es: " se halle un campo que depende de los datos de otro ",
          en: " contains a field that depends on the data of another ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " este pasa directamente al inicio de la pila ",
          en: ", it goes directly to the beginning of the stack ",
        }),
        new Bold([new Text({ es: "En espera", en: "Waiting" })]),
        new Text({ es: " hasta que el ", en: " until the referenced " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " referenciado termine de generar sus datos.",
          en: " finishes generating its data.",
        }),
      ]),
      new Figure({ image: new DocImage(DOCS_IMAGE.STACKS_DEPENS), full: true }),
      new Information({
        type: InformationType.Tip,
        title: { es: "Dependencias completadas", en: "Completed Dependencies" },
        blocks: [
          new Paragraph([
            new Text({
              es: "En caso de que las dependencias del ",
              en: "In case the dependencies of the ",
            }),
            new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
            new Text({ es: " que se encuentra en la pila ", en: " that is in the stack " }),
            new Bold([new Text({ es: "En proceso", en: "In Process" })]),
            new Text({ es: " se encuentran en la pila ", en: " are in the stack " }),
            new Bold([new Text({ es: "Completados", en: "Completed" })]),
            new Text({
              es: " que se tienen todos los datos requeridos para generarse. Por tanto no es necesario hacer cambios en la secuencia de generación.",
              en: " that has all the data required to be generated. Therefore, it is not necessary to make any changes in the generation sequence.",
            }),
          ]),
        ],
      }),
      EXAMPLE,
      new Paragraph([
        new Text({
          es: "Utilizaremos para representar la secuencia de ejecución el caso de ",
          en: "We will use the previously defined ",
        }),
        new InlineCode("Ecommerce"),
        new Text({
          es: " definido anteriormente, pero se le añadirá un nuevo ",
          en: " case to represent the execution sequence, but a new ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: ": ", en: " will be added: " }),
        new InlineCode("Like"),
        new Text({
          es: ", el cual guarda la información de los likes de cada usuario a los productos. Este ",
          en: ", which stores the information about each user's likes for the products. This ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " queda definido de la siguiente forma.", en: " is defined as follows." }),
      ]),
      LIKE_SCHEMA_DEFINITION_BLOCK,
      new Paragraph([
        new Text({ es: "El ", en: "The " }),
        new InlineCode("Dataset"),
        new Text({ es: " con la incorporación de este ", en: " with the addition of this " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " será definido de la siguiente forma.",
          en: " will be defined as follows.",
        }),
      ]),
      NEW_ECOMMERCE_DATASET_BLOCK,
      new Paragraph([
        new Text({ es: "Al generar el ", en: "When generating the " }),
        new InlineCode("Dataset"),
        new Text({ es: " todos los ", en: " all the " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({ es: " comienzan en la pila ", en: " start on the " }),
        new Bold([new Text({ es: "En espera.", en: "Waiting." })]),
        new Text({
          es: " en el orden en el que fueron definidos.",
          en: " stack in the order in which they were defined.",
        }),
      ]),
      new Figure({ image: new DocImage(DOCS_IMAGE.ECOMMERCE_STACKS), full: true }),
      new Paragraph([
        new Localized({
          es: [
            new Literal("Se comienza con la generación de los "),
            new InlineCode("30"),
            new Literal(" documentos del "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" "),
            new InlineCode("Likes"),
            new Literal(", por lo que este pasa a la pila "),
            new Bold([new Literal("En proceso")]),
            new Literal("."),
          ],
          en: [
            new Literal("The generation of the "),
            new InlineCode("30"),
            new Literal(" documents for the "),
            new InlineCode("Likes"),
            new Literal(" "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" begins, so this is moved to the "),
            new Bold([new Literal("In Process")]),
            new Literal(" stack."),
          ],
        }),
      ]),
      new Figure({ image: new DocImage(DOCS_IMAGE.ECOMMERCE_STEP_1), full: true }),
      new Paragraph([
        new Text({
          es: "Al generar el primer documento llega el momento de crear un valor para el campo ",
          en: "When generating the first document, it is time to create a value for the field ",
        }),
        new InlineCode("userId"),
        new Text({
          es: ", el cual consituye un campo referencia hacia ",
          en: ", which is a reference field for ",
        }),
        new InlineCode("User"),
        new Text({
          es: ". Al buscar un valor para este campo se comprueba de que ",
          en: ". When searching a value for this field, it is verified that ",
        }),
        new InlineCode("User"),
        new Text({
          es: " no se encuentra generado, debido a esto ",
          en: " is not generated, due to this ",
        }),
        new InlineCode("User"),
        new Text({ es: " pasa a la pila ", en: " moves to the " }),
        new Bold([new Text({ es: "En proceso", en: "In process" })]),
        new Text({ es: " y ", en: " stack and " }),
        new InlineCode("Likes"),
        new Text({ es: " pasa al tope de la pila ", en: " moves to the top of the " }),
        new Bold([new Text({ es: "En espera", en: "Waiting" })]),
        new Text({ es: ".", en: " stack." }),
      ]),
      new Figure({ image: new DocImage(DOCS_IMAGE.ECOMMERCE_STEP_2), full: true }),
      new Paragraph([
        new Localized({
          es: [
            new Literal("En el "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" "),
            new InlineCode("User"),
            new Literal(" ningún campo tiene dependencia de valores de otro "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(
              " por lo que sus datos pueden ser generados sin interrupción. Al terminar el proceso ",
            ),
            new InlineCode("User"),
            new Literal(" pasa a la pila "),
            new Bold([new Literal("Completados")]),
            new Literal(" y se continua con el siguiente "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" en la pila "),
            new Bold([new Literal("En espera")]),
            new Literal("."),
          ],
          en: [
            new Literal("In the "),
            new InlineCode("User"),
            new Literal(" "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" no field has dependencies on the values of another "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(
              " so its data can be generated without interruption. When the process is finished ",
            ),
            new InlineCode("User"),
            new Literal(" goes to the "),
            new Bold([new Literal("Completed")]),
            new Literal(" stack and the next "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" continues in the "),
            new Bold([new Literal("Waiting")]),
            new Literal(" stack."),
          ],
        }),
      ]),
      new Figure({ image: new DocImage(DOCS_IMAGE.ECOMMERCE_STEP_3), full: true }),
      new Paragraph([
        new Localized({
          es: [
            new Literal("Al reanudarse la generación de "),
            new InlineCode("Likes"),
            new Literal(" ya se tienen los datos necesarios de "),
            new InlineCode("User"),
            new Literal(" para el campo "),
            new InlineCode("userId"),
            new Literal(". Pero, al llegar al campo "),
            new InlineCode("productId"),
            new Literal(" vuelve a ocurrir una dependencia, en esta ocasión con el "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" "),
            new InlineCode("Product"),
            new Literal(" por lo que se interrumpe nuevamente la genearición de "),
            new InlineCode("Likes"),
            new Literal(" y se comienza el proceso con "),
            new InlineCode("Product"),
            new Literal(" hasta que se tengan los datos necesarios."),
          ],
          en: [
            new Literal("When the generation of "),
            new InlineCode("Likes"),
            new Literal(" is resumed, the necessary data is already available in "),
            new InlineCode("User"),
            new Literal(" for the "),
            new InlineCode("userId"),
            new Literal(" field. However, when reaching the "),
            new InlineCode("productId"),
            new Literal(" field, a dependency occurs again, this time with the "),
            new InlineCode("Product"),
            new Literal(" "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" so the generation of "),
            new InlineCode("Likes"),
            new Literal(" is interrupted again and the process is started with "),
            new InlineCode("Product"),
            new Literal(" until the necessary data is available."),
          ],
        }),
      ]),
      new Figure({ image: new DocImage(DOCS_IMAGE.ECOMMERCE_STEP_4), full: true }),
      new Paragraph([
        new Text({ es: "Al generarse ", en: "When generating " }),
        new InlineCode("Product"),
        new Text({
          es: " ocurre el caso contrario a lo sucedido con ",
          en: " the opposite occurs to what happened with ",
        }),
        new InlineCode("Likes"),
        new Text({
          es: ", en este caso el único campo con depencia de otro ",
          en: ", in this case the only field that depends on another ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " es ", en: " is " }),
        new InlineCode("userId"),
        new Text({
          es: ", pero la dependencia de este campo al ser con ",
          en: ", but the dependency of this field on ",
        }),
        new InlineCode("User"),
        new Text({
          es: " que se encuentra ya completado permite a ",
          en: " which is already completed allows ",
        }),
        new InlineCode("Product"),
        new Text({
          es: " generar sus datos sin interrupción. Una vez culminada la generación de ",
          en: " to generate its data without interruption. Once the generation of ",
        }),
        new InlineCode("Product"),
        new Text({ es: " este pasa a la pila ", en: " is completed, it goes to the " }),
        new Bold([new Text({ es: "Completados", en: "Completed" })]),
        new Text({ es: ".", en: " stack." }),
      ]),
      new Paragraph([
        new Text({ es: "Se sigue el proceso con ", en: "The process continues with " }),
        new InlineCode("Likes"),
        new Text({ es: " (el único ", en: " (the only " }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({
          es: " restante). En esta ocasión todos los campos con dependencias que existen dentro de ",
          en: " remaining). In this case all the fields with dependencies that exist inside ",
        }),
        new InlineCode("Likes"),
        new Text({
          es: " tienen los datos necesarios para generarse por lo que los documentos pueden ser creados sin interrupcion dando por finalizada la creación del ",
          en: " have the necessary data to be generated so that the documents can be created without interruption, thus completing the",
        }),
        new InlineCode("Dataset"),
        new Text({ es: ".", en: " creation." }),
      ]),
      new Figure({ image: new DocImage(DOCS_IMAGE.ECOMMERCE_STEP_5), full: true }),
      CYCLIC_DEPENDENCE,
      new Paragraph([
        new Text({
          es: "Como se comentaba anteriormente en la generación de un ",
          en: "As previously mentioned, when generating a ",
        }),
        new InlineCode("Dataset"),
        new Text({
          es: " puede existir errores debido a la mala definición de los ",
          en: ", there may be errors due to bad definition of the ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({
          es: " o por una dependencia cíclica. La ",
          en: " or due to a cyclic dependency. The ",
        }),
        new PageLink({
          target: DATASET_STORE,
          text: [new Text({ es: "Dataset store", en: "Dataset Store" })],
        }),
        new Text({ es: " o los ", en: " or the " }),
        new PageLink({ target: REF, text: [new Text({ es: "campos ref", en: "ref fields" })] }),
        new Text({
          es: " permiten relacionar schemas de forma sencilla, pero se debe tener cuidado a la hora de como manejar estas relaciones.",
          en: " allow for easy schema relationships, but care must be taken when handling these relationships.",
        }),
      ]),
      new Paragraph([
        new Localized({
          es: [
            new Literal("Como se vio en la sección anterior cuando un campo de un "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" el cual se está generando necesita datos de otro "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" dentro del mismo "),
            new InlineCode("Dataset"),
            new Literal(", el proceso de generación se detiene y se pasa a generar el "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" solicitado. ¿Pero qué ocurre cuando un "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(
              " que se encuentra detenido es solicitado por otro? Pues provoca un ciclo infinito donde nunca se terminan de generar los datos.",
            ),
          ],
          en: [
            new Literal("As seen in the previous section, when a "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" field that is being generated needs data from another "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" inside the same "),
            new InlineCode("Dataset"),
            new Literal(", the generation process stops and the "),
            new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
            new Literal(" requested is generated. "),
            new Bold([
              new Literal("But what happens when a "),
              new PageLink({ target: SCHEMA, text: [new Literal("schema")] }),
              new Literal(" that is stopped is requested by another?"),
            ]),
            new Literal(
              " Well, it causes an infinite cycle where the data is never finished being generated.",
            ),
          ],
        }),
      ]),
      new Figure({ image: new DocImage(DOCS_IMAGE.CIRCULAR_DEPENDENCY), full: true }),
      new Information({
        type: InformationType.Danger,
        title: { es: "Dependencia cíclica", en: "Cyclic dependency" },
        blocks: [
          new Paragraph([
            new Text({
              es: "En caso de que se detecte una dependencia cíclica se lanzará la excepción ",
              en: "If a cyclic dependency is detected, the exception ",
            }),
            new InlineCode("CyclicAccessDataError"),
            new Text({ es: "", en: " will be thrown " }),
          ]),
        ],
      }),
      new Paragraph([
        new Text({
          es: "Para esto, es recomendable que los ",
          en: "For this, it is recommended that the ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schemas", en: "schemas" })] }),
        new Text({
          es: " tengan dependencias unidireccionales evitando que el ciclo de dependencias vuelva a un ",
          en: " have unidirectional dependencies, preventing the dependency cycle from returning to a stopped ",
        }),
        new PageLink({ target: SCHEMA, text: [new Text({ es: "schema", en: "schema" })] }),
        new Text({ es: " detenido.", en: "." }),
      ]),
      new Figure({ image: new DocImage(DOCS_IMAGE.NEW_CIRCULAR_DEPENDENCY), full: true }),
    ])
  }
}

export const DATASET = new DatasetPage()
