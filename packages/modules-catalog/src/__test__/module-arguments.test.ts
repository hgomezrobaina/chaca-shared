import { describe, expect, it } from "vitest"
import { ArgumentType, MODULES } from "../index"

/** Los 130 argumentos del catálogo, con su tipo — congelados, igual que los ids. */
const EXPECTED_ARGUMENTS: { section: string; module: string; name: string; type: ArgumentType }[] =
  [
    { section: "address", module: "country", name: "continent", type: ArgumentType.Select },
    { section: "address", module: "latitude", name: "max", type: ArgumentType.Number },
    { section: "address", module: "latitude", name: "min", type: ArgumentType.Number },
    { section: "address", module: "latitude", name: "precision", type: ArgumentType.Number },
    { section: "address", module: "longitude", name: "max", type: ArgumentType.Number },
    { section: "address", module: "longitude", name: "min", type: ArgumentType.Number },
    { section: "address", module: "longitude", name: "precision", type: ArgumentType.Number },
    { section: "address", module: "zip_code", name: "format", type: ArgumentType.Text },
    { section: "color", module: "cmyk", name: "format", type: ArgumentType.Select },
    {
      section: "color",
      module: "color_by_css_color_space",
      name: "format",
      type: ArgumentType.Select,
    },
    {
      section: "color",
      module: "color_by_css_color_space",
      name: "space",
      type: ArgumentType.Select,
    },
    { section: "color", module: "hsl", name: "format", type: ArgumentType.Select },
    { section: "color", module: "hsl", name: "includeAlpha", type: ArgumentType.Boolean },
    { section: "color", module: "hwb", name: "format", type: ArgumentType.Select },
    { section: "color", module: "lch", name: "format", type: ArgumentType.Select },
    { section: "color", module: "rgb", name: "casing", type: ArgumentType.Select },
    { section: "color", module: "rgb", name: "format", type: ArgumentType.Select },
    { section: "color", module: "rgb", name: "includeAlpha", type: ArgumentType.Boolean },
    { section: "color", module: "rgb", name: "prefix", type: ArgumentType.Text },
    { section: "datatype", module: "alphanumeric", name: "banned", type: ArgumentType.Text },
    { section: "datatype", module: "alphanumeric", name: "case", type: ArgumentType.Select },
    { section: "datatype", module: "alphanumeric", name: "length", type: ArgumentType.Number },
    { section: "datatype", module: "alphanumeric", name: "prefix", type: ArgumentType.Text },
    { section: "datatype", module: "bigint", name: "max", type: ArgumentType.Number },
    { section: "datatype", module: "bigint", name: "min", type: ArgumentType.Number },
    { section: "datatype", module: "binary_code", name: "length", type: ArgumentType.Number },
    { section: "datatype", module: "character", name: "case", type: ArgumentType.Select },
    { section: "datatype", module: "characters", name: "case", type: ArgumentType.Select },
    { section: "datatype", module: "characters", name: "length", type: ArgumentType.Number },
    { section: "datatype", module: "float", name: "max", type: ArgumentType.Number },
    { section: "datatype", module: "float", name: "min", type: ArgumentType.Number },
    { section: "datatype", module: "float", name: "precision", type: ArgumentType.Number },
    { section: "datatype", module: "hexadecimal", name: "case", type: ArgumentType.Select },
    { section: "datatype", module: "hexadecimal", name: "length", type: ArgumentType.Number },
    { section: "datatype", module: "int", name: "max", type: ArgumentType.Number },
    { section: "datatype", module: "int", name: "min", type: ArgumentType.Number },
    { section: "datatype", module: "matrix", name: "max", type: ArgumentType.Number },
    { section: "datatype", module: "matrix", name: "min", type: ArgumentType.Number },
    { section: "datatype", module: "matrix", name: "precision", type: ArgumentType.Number },
    { section: "datatype", module: "matrix", name: "x_size", type: ArgumentType.Number },
    { section: "datatype", module: "matrix", name: "y_size", type: ArgumentType.Number },
    { section: "datatype", module: "number", name: "max", type: ArgumentType.Number },
    { section: "datatype", module: "number", name: "min", type: ArgumentType.Number },
    { section: "datatype", module: "number", name: "precision", type: ArgumentType.Number },
    {
      section: "datatype",
      module: "numeric",
      name: "allowLeadingZeros",
      type: ArgumentType.Boolean,
    },
    { section: "datatype", module: "numeric", name: "banned", type: ArgumentType.Text },
    { section: "datatype", module: "numeric", name: "length", type: ArgumentType.Number },
    { section: "datatype", module: "numeric", name: "prefix", type: ArgumentType.Text },
    { section: "datatype", module: "octal", name: "length", type: ArgumentType.Number },
    { section: "datatype", module: "octal", name: "prefix", type: ArgumentType.Text },
    { section: "date", module: "anytime", name: "refDate", type: ArgumentType.Date },
    { section: "date", module: "between", name: "from", type: ArgumentType.Date },
    { section: "date", module: "between", name: "to", type: ArgumentType.Date },
    { section: "date", module: "birthdate", name: "max", type: ArgumentType.Number },
    { section: "date", module: "birthdate", name: "min", type: ArgumentType.Number },
    { section: "date", module: "birthdate", name: "mode", type: ArgumentType.Select },
    { section: "date", module: "birthdate", name: "refDate", type: ArgumentType.Date },
    { section: "date", module: "future", name: "refDate", type: ArgumentType.Date },
    { section: "date", module: "future", name: "years", type: ArgumentType.Number },
    { section: "date", module: "past", name: "refDate", type: ArgumentType.Date },
    { section: "date", module: "past", name: "years", type: ArgumentType.Number },
    { section: "date", module: "soon", name: "days", type: ArgumentType.Number },
    { section: "date", module: "soon", name: "refDate", type: ArgumentType.Date },
    { section: "date", module: "time_ago", name: "unit", type: ArgumentType.Select },
    { section: "distribution", module: "binomial", name: "probability", type: ArgumentType.Number },
    { section: "distribution", module: "binomial", name: "trials", type: ArgumentType.Number },
    { section: "distribution", module: "exponential", name: "rate", type: ArgumentType.Number },
    {
      section: "distribution",
      module: "geometric",
      name: "probability",
      type: ArgumentType.Number,
    },
    { section: "distribution", module: "log_normal", name: "mean", type: ArgumentType.Number },
    {
      section: "distribution",
      module: "log_normal",
      name: "standardDeviation",
      type: ArgumentType.Number,
    },
    { section: "distribution", module: "normal", name: "mean", type: ArgumentType.Number },
    {
      section: "distribution",
      module: "normal",
      name: "standardDeviation",
      type: ArgumentType.Number,
    },
    { section: "distribution", module: "pareto", name: "scale", type: ArgumentType.Number },
    { section: "distribution", module: "pareto", name: "shape", type: ArgumentType.Number },
    { section: "distribution", module: "poisson", name: "lambda", type: ArgumentType.Number },
    { section: "distribution", module: "uniform", name: "max", type: ArgumentType.Number },
    { section: "distribution", module: "uniform", name: "min", type: ArgumentType.Number },
    { section: "finance", module: "amount", name: "max", type: ArgumentType.Number },
    { section: "finance", module: "amount", name: "min", type: ArgumentType.Number },
    { section: "finance", module: "amount", name: "precision", type: ArgumentType.Number },
    { section: "finance", module: "amount", name: "symbol", type: ArgumentType.Text },
    { section: "finance", module: "pin", name: "length", type: ArgumentType.Number },
    { section: "image", module: "category", name: "category", type: ArgumentType.Text },
    { section: "image", module: "category", name: "height", type: ArgumentType.Number },
    { section: "image", module: "category", name: "width", type: ArgumentType.Number },
    { section: "internet", module: "email", name: "firstName", type: ArgumentType.Text },
    { section: "internet", module: "email", name: "lastName", type: ArgumentType.Text },
    { section: "internet", module: "email", name: "provider", type: ArgumentType.Text },
    { section: "internet", module: "emoji", name: "emoji", type: ArgumentType.Select },
    { section: "internet", module: "password", name: "length", type: ArgumentType.Number },
    { section: "internet", module: "password", name: "memorable", type: ArgumentType.Boolean },
    { section: "internet", module: "password", name: "prefix", type: ArgumentType.Text },
    { section: "internet", module: "url", name: "secure", type: ArgumentType.Boolean },
    { section: "internet", module: "username", name: "firstName", type: ArgumentType.Text },
    { section: "internet", module: "username", name: "lastName", type: ArgumentType.Text },
    { section: "lorem", module: "paragraph", name: "count", type: ArgumentType.Number },
    { section: "lorem", module: "paragraphs", name: "maxSentences", type: ArgumentType.Number },
    { section: "lorem", module: "paragraphs", name: "minSentences", type: ArgumentType.Number },
    { section: "lorem", module: "paragraphs", name: "paragraphsCount", type: ArgumentType.Number },
    { section: "lorem", module: "paragraphs", name: "separator", type: ArgumentType.Text },
    { section: "lorem", module: "sentence", name: "wordsMax", type: ArgumentType.Number },
    { section: "lorem", module: "sentence", name: "wordsMin", type: ArgumentType.Number },
    { section: "lorem", module: "sentences", name: "sentencesCount", type: ArgumentType.Number },
    { section: "lorem", module: "sentences", name: "separator", type: ArgumentType.Text },
    { section: "lorem", module: "sentences", name: "wordsMax", type: ArgumentType.Number },
    { section: "lorem", module: "sentences", name: "wordsMin", type: ArgumentType.Number },
    { section: "lorem", module: "slug", name: "wordCount", type: ArgumentType.Number },
    { section: "lorem", module: "words", name: "count", type: ArgumentType.Number },
    { section: "person", module: "first_name", name: "language", type: ArgumentType.Select },
    { section: "person", module: "first_name", name: "sex", type: ArgumentType.Select },
    { section: "person", module: "full_name", name: "language", type: ArgumentType.Select },
    { section: "person", module: "full_name", name: "sex", type: ArgumentType.Select },
    { section: "person", module: "last_name", name: "language", type: ArgumentType.Select },
    { section: "person", module: "prefix", name: "sex", type: ArgumentType.Select },
    { section: "phone", module: "call_duration", name: "max", type: ArgumentType.Number },
    { section: "phone", module: "call_duration", name: "min", type: ArgumentType.Number },
    { section: "phone", module: "number", name: "format", type: ArgumentType.Text },
    {
      section: "science",
      module: "periodic_table_element",
      name: "type",
      type: ArgumentType.Select,
    },
    { section: "science", module: "unit", name: "type", type: ArgumentType.Select },
    { section: "system", module: "cron", name: "includeNonStandard", type: ArgumentType.Boolean },
    { section: "system", module: "cron", name: "includeYear", type: ArgumentType.Boolean },
    { section: "system", module: "filename", name: "ext", type: ArgumentType.Text },
    { section: "vehicle", module: "vin", name: "year", type: ArgumentType.Number },
    { section: "word", module: "adjective", name: "language", type: ArgumentType.Select },
    { section: "word", module: "adverb", name: "language", type: ArgumentType.Select },
    { section: "word", module: "conjuction", name: "language", type: ArgumentType.Select },
    { section: "word", module: "interjection", name: "language", type: ArgumentType.Select },
    { section: "word", module: "noun", name: "language", type: ArgumentType.Select },
    { section: "word", module: "preposition", name: "language", type: ArgumentType.Select },
    { section: "word", module: "verb", name: "language", type: ArgumentType.Select },
  ]

describe("the catalog's arguments", () => {
  it(`are the 130 expected ones, with their type`, () => {
    const found = MODULES.flatMap((section) => {
      return section.options.flatMap((module) => {
        return module.args.map((argument) => {
          return {
            section: section.id,
            module: module.id,
            name: argument.name,
            type: argument.config.type,
          }
        })
      })
    }).sort((a, b) => {
      return (
        a.section.localeCompare(b.section) ||
        a.module.localeCompare(b.module) ||
        a.name.localeCompare(b.name)
      )
    })

    expect(found).toEqual(EXPECTED_ARGUMENTS)
  })

  it("every argument id() comes out as 'section.module.argument'", () => {
    for (const section of MODULES) {
      for (const module of section.options) {
        for (const argument of module.args) {
          const id = argument.id({ section: section.id, module: module.id })

          expect(id).toBe(`${section.id}.${module.id}.${argument.name}`)
        }
      }
    }
  })

  it("every label and description are in both languages", () => {
    for (const section of MODULES) {
      for (const module of section.options) {
        for (const argument of module.args) {
          const where = `${section.id}.${module.id}.${argument.name}`

          expect(argument.label.en.length, where).toBeGreaterThan(0)
          expect(argument.label.es.length, where).toBeGreaterThan(0)
          expect(argument.description.en.length, where).toBeGreaterThan(0)
          expect(argument.description.es.length, where).toBeGreaterThan(0)
        }
      }
    }
  })
})
