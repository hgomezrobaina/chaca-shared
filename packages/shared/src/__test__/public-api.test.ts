import { beforeAll, describe, expect, it } from "vitest"
import { resolve } from "path"
import ts from "typescript"
import * as publicApi from "../index"

/**
 * La API pública de `@chacajs/shared`, congelada el 2026-11-21 antes de fundir los cinco paquetes:
 * los 153 nombres que sumaban los barrels de `content-model`, `param-definitions`,
 * `modules-catalog`, `docs-content` y `blog-content`. Si un `export *` de `src/index.ts` llegara a
 * tener dos nombres iguales, TypeScript lo deja fuera del módulo sin dar error: aquí se nota como un
 * nombre que falta.
 */
// Exportaciones que existen en tiempo de ejecución: clases, funciones, constantes y enums.
const FROZEN_VALUES = [
  "ApiEndpoint",
  "ABOUT_PAGE",
  "ACCEPTABLE_USE_DOCUMENT",
  "COOKIES_DOCUMENT",
  "CardGrid",
  "ContentCard",
  "ContentIcon",
  "FAKE_LEGAL_CONTEXT",
  "InformationPage",
  "LEGAL_DOCUMENT_VERSIONS",
  "LEGAL_NOTICE_DOCUMENT",
  "LegalContext",
  "LegalDocument",
  "LegalDocumentId",
  "PRIVACY_DOCUMENT",
  "REFUNDS_DOCUMENT",
  "SUBPROCESSORS_DOCUMENT",
  "TERMS_DOCUMENT",
  "RESERVED_HANDLES",
  "NotificationCategory",
  "NotificationCategoryResolver",
  "NotificationChannel",
  "NotificationChannelAvailability",
  "NotificationChannelPolicy",
  "NotificationContent",
  "NotificationContentBuilder",
  "NotificationDateText",
  "NotificationMoneyText",
  "NotificationType",
  "NotificationTypeParser",
  "ApiPlayground",
  "ApiUrlBuilder",
  "ArgumentType",
  "BENCHMARKS",
  "BENCHMARKS_METHOD",
  "BLOG_POSTS",
  "BarChart",
  "BarChartGroup",
  "BarChartSeries",
  "BlogContext",
  "BlogPost",
  "Bold",
  "BuildDocSearchIndex",
  "BulletList",
  "CHACA_LABEL",
  "CHACA_LINKS",
  "CHANCE_LABEL",
  "COMMON_PARAMS",
  "CSV_PARAMS",
  "CURRENT_FIELDS_PARAM",
  "CUSTOM",
  "CodeExample",
  "CodeLanguage",
  "CodeSnippet",
  "CodeTab",
  "CodeTabs",
  "CommonType",
  "ContentError",
  "ContentWalker",
  "DATASET",
  "DATASET_PAGE",
  "DATASET_STORE_PARAM",
  "DOCS",
  "DOCS_IMAGE",
  "DataTable",
  "DatasetSample",
  "DocBlock",
  "DocContent",
  "DocContext",
  "DocImage",
  "DocPage",
  "DocSection",
  "DocVideo",
  "ENUM",
  "EXPORT_OVERVIEW",
  "ExternalUrl",
  "FAKER_LABEL",
  "FAKE_AUTHOR_IMAGE",
  "FAKE_CONTACT_US",
  "FAKE_DOC_CONTEXT",
  "FAKE_POST_VIDEO",
  "FAKE_POST_VIDEOS",
  "FALSO_LABEL",
  "Figure",
  "GetDocRoutes",
  "Heading",
  "HeadingLevel",
  "HttpMethod",
  "INTRODUCTION",
  "InlineCode",
  "InlineNode",
  "Information",
  "InformationType",
  "InvalidModuleArgumentError",
  "Italic",
  "JAVA_DECLARATION",
  "JAVA_PARAMS",
  "JSON_PARAMS",
  "JS_PARAMS",
  "ListEntry",
  "Literal",
  "Localized",
  "MODULES",
  "MODULES_OVERVIEW",
  "Module",
  "ModuleArgument",
  "ModuleArguments",
  "MissingPostVideoError",
  "ModuleArgumentsValidator",
  "ModuleNotFoundError",
  "ModuleSection",
  "ModulesSearchError",
  "ModulesSearcher",
  "NESTED_SCHEMA",
  "NumberedList",
  "OPERATIONS",
  "PICK",
  "PROBABILITY",
  "PYTHON_DECLARATION",
  "PYTHON_PARAMS",
  "SEED",
  "PageLink",
  "PageNotAttachedError",
  "Paragraph",
  "ParamsTable",
  "Quote",
  "REF",
  "REF_FIELDS_PARAM",
  "SCALE_NOTE",
  "SCHEMA",
  "SCHEMA_PAGE",
  "SEQUENCE",
  "SEQUENTIAL",
  "SectionNotFoundError",
  "Separator",
  "StubPage",
  "TS_DECLARATION",
  "TS_PARAMS",
  "TableCell",
  "Text",
  "TryResult",
  "UTILS",
  "UnsupportedBlockError",
  "VideoFigure",
  "WEB_EXPAND_ARRAY_OBJECTS",
  "WEB_EXPAND_NESTED_OBJECTS",
  "WEB_INDENT",
  "WEB_LINE_WIDTH",
  "WEB_PACKAGE",
  "WEB_SEPARATE",
  "WEB_SKIP_INVALID",
  "WEB_SORT_HEADER",
  "WEB_SORT_KEYS",
  "WEB_UNWIND_ARRAYS",
  "YAML_PARAMS",
  "buildDeclarationParam",
  "buildMeasurementSeries",
  "buildOperationGroup",
  "buildOperationTableRow",
  "sqlParams",
  "sqlWebParams",
]

// Exportaciones que solo existen para el compilador: interfaces y alias de tipo.
const FROZEN_TYPES = [
  "ArgumentBooleanConfig",
  "InformationPageProps",
  "LegalHolder",
  "ApiKeyExpiringData",
  "ApiKeyExpiringPayload",
  "DatasetActivity",
  "DatasetActivityData",
  "DatasetClonedPayload",
  "DatasetLikedPayload",
  "DatasetLink",
  "NotificationPayload",
  "PlanEndedData",
  "PlanEndedPayload",
  "PlanGrantedData",
  "PlanGrantedPayload",
  "PlanOfferedData",
  "PlanOfferedPayload",
  "PurchaseRefundedData",
  "PurchaseRefundedPayload",
  "PurchaseWithdrawnData",
  "PurchaseWithdrawnPayload",
  "QuotaData",
  "QuotaReachedPayload",
  "QuotaWarningPayload",
  "ArgumentConfig",
  "ArgumentDateConfig",
  "ArgumentNumberConfig",
  "ArgumentSelectConfig",
  "ArgumentTextConfig",
  "ArgumentsValidation",
  "DocSearchItem",
  "Languages",
  "LinkTarget",
  "ModuleArgumentValue",
  "ModuleArgumentValues",
  "ModuleValue",
  "ModulesSearchResult",
  "OperationRow",
  "Param",
  "PostAuthor",
  "RequestParam",
  "Translation",
  "TranslationConfig",
  "TranslationInput",
  "WebParam",
]

const ENTRY = resolve(__dirname, "../index.ts")

interface ExportsByCharacter {
  values: string[]
  types: string[]
}

function exportsByCharacter(): ExportsByCharacter {
  const program = ts.createProgram([ENTRY], {
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    target: ts.ScriptTarget.ES2022,
    strict: true,
    skipLibCheck: true,
    noEmit: true,
  })
  const checker = program.getTypeChecker()
  const source = program.getSourceFile(ENTRY)
  const entryModule = source ? checker.getSymbolAtLocation(source) : undefined

  if (!entryModule) {
    throw new Error("src/index.ts has no exports")
  }

  const result: ExportsByCharacter = { values: [], types: [] }

  for (const symbol of checker.getExportsOfModule(entryModule)) {
    const target = symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
    const isValue = (target.flags & ts.SymbolFlags.Value) !== 0

    result[isValue ? "values" : "types"].push(symbol.getName())
  }

  result.values.sort()
  result.types.sort()

  return result
}

describe("the public API of @chacajs/shared", () => {
  let compilerView: ExportsByCharacter

  // Armar el programa recorre todo el paquete: se hace una vez, no por test.
  beforeAll(() => {
    compilerView = exportsByCharacter()
  })

  it("exports exactly the frozen runtime values", () => {
    expect(Object.keys(publicApi).sort()).toEqual([...FROZEN_VALUES].sort())
  })

  it("exports exactly the frozen types, each one as a type only", () => {
    const { types } = compilerView

    expect(types).toEqual([...FROZEN_TYPES].sort())
  })

  it("keeps every frozen value a value for the compiler too", () => {
    const { values } = compilerView

    expect(values).toEqual([...FROZEN_VALUES].sort())
  })

  it("exports 206 names in total", () => {
    expect(FROZEN_VALUES.length + FROZEN_TYPES.length).toBe(206)
  })
})
