/**
 * El árbol de la documentación: las seis secciones, en el orden en que se muestran.
 *
 * Las secciones se construyen aquí, y no junto a sus páginas, para que un dato pueda pedirle una
 * página a su grupo sin arrastrar consigo a todas las demás.
 */
import { DocSection } from "../core/base/doc-section"
import {
  INTRODUCTION,
  USAGE,
  COMMAND_LINE,
  UTILS,
  BENCHMARKS,
} from "../core/pages/get-started/get-started-section"
import {
  SCHEMA,
  SCHEMA_FIELD,
  DATASET,
  DATASET_STORE,
  SEED,
} from "../core/pages/concepts/concepts-section"
import {
  CUSTOM,
  ENUM,
  KEY,
  REF,
  SEQUENCE,
  SEQUENTIAL,
  PROBABILITY,
  PICK,
} from "../core/pages/field-types/field-types-section"
import {
  OVERVIEW,
  ADDRESS,
  ANIMAL,
  COLOR,
  DATATYPE,
  DATE,
  DISTRIBUTION,
  FINANCE,
  ID,
  IMAGE,
  INTERNET,
  LOREM,
  PERSON,
  PHONE,
  SCIENCE,
  SYSTEM,
  VEHICLE,
  WORD,
} from "../core/pages/modules/modules-section"
import {
  OVERVIEW as EXPORT_OVERVIEW,
  CSV,
  JAVA,
  JS,
  JSON,
  POSTGRES,
  MYSQL,
  SQLITE,
  PYTHON,
  TYPESCRIPT,
  YAML,
} from "../core/pages/export/export-section"
import {
  API_OVERVIEW,
  MODULE_VALUE,
  SCHEMA_OBJECT,
  SCHEMA_ARRAY,
  API_DATASET,
  TRANSFORM_DATASET,
  TRANSFORM_SCHEMA,
} from "../core/pages/api/api-section"

export const GET_STARTED_SECTION = new DocSection({
  url: "guides",
  title: { en: "Guides", es: "Guías" },
  pages: [INTRODUCTION, USAGE, COMMAND_LINE, UTILS, BENCHMARKS],
})

export const CONCEPTS_SECTION = new DocSection({
  url: "core-concepts",
  title: { en: "Core Concepts", es: "Conceptos" },
  pages: [SCHEMA, SCHEMA_FIELD, DATASET, DATASET_STORE, SEED],
})

export const FIELD_TYPES_SECTION = new DocSection({
  url: "field-types",
  title: { en: "Field types", es: "Tipos de campo" },
  pages: [CUSTOM, ENUM, KEY, REF, SEQUENCE, SEQUENTIAL, PROBABILITY, PICK],
})

export const MODULES_SECTION = new DocSection({
  url: "modules",
  title: { en: "Modules", es: "Módulos" },
  pages: [
    OVERVIEW,
    ADDRESS,
    ANIMAL,
    COLOR,
    DATATYPE,
    DATE,
    DISTRIBUTION,
    FINANCE,
    ID,
    IMAGE,
    INTERNET,
    LOREM,
    PERSON,
    PHONE,
    SCIENCE,
    SYSTEM,
    VEHICLE,
    WORD,
  ],
})

export const EXPORT_SECTION = new DocSection({
  url: "export",
  title: { en: "Extensions", es: "Extensiones" },
  pages: [EXPORT_OVERVIEW, CSV, JAVA, JS, JSON, POSTGRES, MYSQL, SQLITE, PYTHON, TYPESCRIPT, YAML],
})

export const API_SECTION = new DocSection({
  url: "rest-api",
  title: { en: "REST API", es: "API REST" },
  pages: [
    API_OVERVIEW,
    MODULE_VALUE,
    SCHEMA_OBJECT,
    SCHEMA_ARRAY,
    API_DATASET,
    TRANSFORM_DATASET,
    TRANSFORM_SCHEMA,
  ],
})

export const DOCS = [
  GET_STARTED_SECTION,
  CONCEPTS_SECTION,
  FIELD_TYPES_SECTION,
  MODULES_SECTION,
  EXPORT_SECTION,
  API_SECTION,
]
