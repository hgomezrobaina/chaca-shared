import { DocBlock, DocImage } from "../../../../content-model"
import {
  JAVA_DECLARATION,
  PYTHON_DECLARATION,
  TS_DECLARATION,
  WEB_EXPAND_ARRAY_OBJECTS,
  WEB_EXPAND_NESTED_OBJECTS,
  WEB_INDENT,
  WEB_LINE_WIDTH,
  WEB_PACKAGE,
  WEB_SEPARATE,
  WEB_SKIP_INVALID,
  WEB_SORT_HEADER,
  WEB_SORT_KEYS,
  WEB_UNWIND_ARRAYS,
  sqlWebParams,
} from "../../../../param-definitions"
import { BLOG_IMAGES } from "../../../constants/blog-images"
import { FormatSectionBuilder } from "../../../helpers/format-section-builder"

const { WEB_GENERATE_IDS, DECLARATION: POSTGRESQL_DECLARATION } = sqlWebParams("postgresql")

export const JSON_SECTION: DocBlock[] = FormatSectionBuilder.build({
  format: "Json",
  image: new DocImage(BLOG_IMAGES.JSON_PARAMS),
  params: [WEB_INDENT, WEB_SEPARATE],
})

export const CSV_SECTION: DocBlock[] = FormatSectionBuilder.build({
  format: "Csv",
  image: new DocImage(BLOG_IMAGES.CSV_PARAMS),
  params: [WEB_EXPAND_ARRAY_OBJECTS, WEB_EXPAND_NESTED_OBJECTS, WEB_SORT_HEADER, WEB_UNWIND_ARRAYS],
})

export const JS_SECTION: DocBlock[] = FormatSectionBuilder.build({
  format: "Javascript",
  image: new DocImage(BLOG_IMAGES.JS_PARAMS),
  params: [WEB_INDENT, WEB_SEPARATE, WEB_SKIP_INVALID],
})

export const TS_SECTION: DocBlock[] = FormatSectionBuilder.build({
  format: "Typescript",
  image: new DocImage(BLOG_IMAGES.TS_PARAMS),
  params: [TS_DECLARATION, WEB_INDENT, WEB_SEPARATE, WEB_SKIP_INVALID],
})

export const YAML_SECTION: DocBlock[] = FormatSectionBuilder.build({
  format: "Yaml",
  image: new DocImage(BLOG_IMAGES.YAML_PARAMS),
  params: [WEB_INDENT, WEB_LINE_WIDTH, WEB_SEPARATE, WEB_SORT_KEYS],
})

export const JAVA_SECTION: DocBlock[] = FormatSectionBuilder.build({
  format: "Java",
  image: new DocImage(BLOG_IMAGES.JAVA_PARAMS),
  params: [JAVA_DECLARATION, WEB_INDENT, WEB_PACKAGE, WEB_SKIP_INVALID],
})

export const POSTGRESQL_SECTION: DocBlock[] = FormatSectionBuilder.build({
  format: "Postgresql",
  image: new DocImage(BLOG_IMAGES.POSTGRES_PARAMS),
  params: [POSTGRESQL_DECLARATION, WEB_GENERATE_IDS, WEB_INDENT, WEB_SKIP_INVALID],
})

export const PYTHON_SECTION: DocBlock[] = FormatSectionBuilder.build({
  format: "Python",
  image: new DocImage(BLOG_IMAGES.PYTHON_PARAMS),
  params: [PYTHON_DECLARATION, WEB_INDENT, WEB_SEPARATE, WEB_SKIP_INVALID],
})
