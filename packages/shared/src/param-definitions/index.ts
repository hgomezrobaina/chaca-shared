// Superficie pública del área `param-definitions`: el resto del paquete la importa siempre por este barrel, nunca por
// un archivo interno (lo vigila `import/no-restricted-paths`).

export type { WebParam } from "./core/web-param"

export { COMMON_PARAMS } from "./constants/common-params"
export { CSV_PARAMS } from "./constants/csv-params"
export { JAVA_PARAMS } from "./constants/java-params"
export { JSON_PARAMS } from "./constants/json-params"
export { JS_PARAMS } from "./constants/js-params"
export { PYTHON_PARAMS } from "./constants/python-params"
export { sqlParams } from "./constants/sql-params"
export { TS_PARAMS } from "./constants/ts-params"
export { YAML_PARAMS } from "./constants/yaml-params"
export { REF_FIELDS_PARAM } from "./constants/ref-where-params"
export { SCHEMA_PAGE, DATASET_PAGE } from "./constants/doc-links"

export {
  WEB_INDENT,
  WEB_SEPARATE,
  WEB_SKIP_INVALID,
  buildDeclarationParam,
} from "./constants/web/common-web-params"
export {
  WEB_EXPAND_ARRAY_OBJECTS,
  WEB_EXPAND_NESTED_OBJECTS,
  WEB_SORT_HEADER,
  WEB_UNWIND_ARRAYS,
} from "./constants/web/csv-web-params"
export { WEB_PACKAGE, JAVA_DECLARATION } from "./constants/web/java-web-params"
export { PYTHON_DECLARATION } from "./constants/web/python-web-params"
export { sqlWebParams } from "./constants/web/sql-web-params"
export { TS_DECLARATION } from "./constants/web/ts-web-params"
export { WEB_SORT_KEYS, WEB_LINE_WIDTH } from "./constants/web/yaml-web-params"
