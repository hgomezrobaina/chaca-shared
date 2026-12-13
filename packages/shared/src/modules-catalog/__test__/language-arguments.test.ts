import { modules } from "chaca"
import { es } from "chaca/locale/es"
import { beforeAll, describe, expect, it } from "vitest"
import { ArgumentType } from "../argument-type"
import { ModuleArguments } from "../module-arguments"
import { ModulesSearcher } from "../modules-searcher"

/**
 * `modules` is `chaca`'s singleton: every `generate()` below reads through it, so `es` must be
 * registered on it before any of these run (`chaca`'s silent fallback to `en` otherwise — regla 1
 * of `docs/specs/finished/locale-completeness/requirements.md`). Scoped to this file: Vitest gives each test
 * file its own module registry, so this registration never reaches `module-generate.test.ts` or any
 * other file that imports the same singleton.
 */
beforeAll(() => {
  modules.registerLocale(es)
})

/**
 * The 31 modules whose `language` argument this plan added (`tasks.md` §7.1). The 10 modules that
 * already had it (`word.*`, `person.{first_name,last_name,full_name}`) are covered by
 * `module-arguments.test.ts`'s frozen fixture and by `chaca`'s own locale suite, not repeated here.
 */
const LANGUAGE_AWARE_MODULES = [
  { section: "address", module: "cardinal_direction" },
  { section: "address", module: "country" },
  { section: "address", module: "ordinal_direction" },
  { section: "animal", module: "type" },
  { section: "color", module: "human" },
  { section: "date", module: "month" },
  { section: "date", module: "time_ago" },
  { section: "date", module: "weekday" },
  { section: "finance", module: "account_type" },
  { section: "finance", module: "currency_money_name" },
  { section: "finance", module: "subscription_plan" },
  { section: "finance", module: "transaction" },
  { section: "lorem", module: "paragraph" },
  { section: "lorem", module: "paragraphs" },
  { section: "lorem", module: "sentence" },
  { section: "lorem", module: "sentences" },
  { section: "lorem", module: "slug" },
  { section: "lorem", module: "word" },
  { section: "lorem", module: "words" },
  { section: "person", module: "gender" },
  { section: "person", module: "job_area" },
  { section: "person", module: "job_level" },
  { section: "person", module: "language" },
  { section: "person", module: "prefix" },
  { section: "person", module: "sex" },
  { section: "person", module: "zodiac_sign" },
  { section: "science", module: "periodic_table_element" },
  { section: "science", module: "unit" },
  { section: "vehicle", module: "bicycle" },
  { section: "vehicle", module: "fuel" },
  { section: "vehicle", module: "type" },
]

const searcher = new ModulesSearcher()

function findModule(section: string, module: string) {
  const result = searcher.findModule({ section, module })

  if (result.errors !== null) {
    throw new Error(`${section}.${module} not found`)
  }

  return result.data
}

/** Checks a value belongs to the Spanish locale for the given module, per `chaca/locale/es`. */
const SPANISH_VALUE_CHECKS: Record<string, (value: unknown) => void> = {
  "address.cardinal_direction": (value) => {
    expect(es.address.cardinalDirections).toContain(value)
  },
  "address.country": (value) => {
    expect(es.address.countries.map((c) => c.country)).toContain(value)
  },
  "address.ordinal_direction": (value) => {
    expect(es.address.ordinalDirections).toContain(value)
  },
  "animal.type": (value) => {
    expect(es.animal.types).toContain(value)
  },
  "color.human": (value) => {
    expect(es.color.human).toContain(value)
  },
  "date.month": (value) => {
    expect(es.date.months).toContain(value)
  },
  "date.time_ago": (value) => {
    expect(value).toMatch(/^hace \d+ (años?|segundos?|minutos?|días?|horas?|mes|meses)$/)
  },
  "date.weekday": (value) => {
    expect(es.date.weekDays).toContain(value)
  },
  "finance.account_type": (value) => {
    expect(es.finance.accountTypes).toContain(value)
  },
  "finance.currency_money_name": (value) => {
    expect(Object.values(es.finance.currencyNames)).toContain(value)
  },
  "finance.subscription_plan": (value) => {
    expect(es.finance.subscriptionPlans).toContain(value)
  },
  "finance.transaction": (value) => {
    expect(es.finance.transactionTypes).toContain(value)
  },
  "person.gender": (value) => {
    expect(es.person.genders).toContain(value)
  },
  "person.job_area": (value) => {
    expect(es.person.jobAreas).toContain(value)
  },
  "person.job_level": (value) => {
    expect(es.person.jobLevels).toContain(value)
  },
  "person.language": (value) => {
    expect(es.person.languages).toContain(value)
  },
  "person.prefix": (value) => {
    expect([...es.person.prefixes.male, ...es.person.prefixes.female]).toContain(value)
  },
  "person.sex": (value) => {
    expect(es.person.sexs).toContain(value)
  },
  "person.zodiac_sign": (value) => {
    expect(es.person.zodiacSigns).toContain(value)
  },
  "science.periodic_table_element": (value) => {
    expect(Object.values(es.science.elements)).toContain(value)
  },
  "science.unit": (value) => {
    expect(Object.values(es.science.units)).toContain(value)
  },
  "vehicle.bicycle": (value) => {
    expect(es.vehicle.bicycles).toContain(value)
  },
  "vehicle.fuel": (value) => {
    expect(es.vehicle.fuels).toContain(value)
  },
  "vehicle.type": (value) => {
    expect(es.vehicle.types).toContain(value)
  },
}

/** The 7 `lorem.*` modules return free text built from `es.lorem.words`, not a fixed category. */
const LOREM_MODULES = new Set([
  "lorem.paragraph",
  "lorem.paragraphs",
  "lorem.sentence",
  "lorem.sentences",
  "lorem.slug",
  "lorem.word",
  "lorem.words",
])

function expectOnlySpanishVocabulary(text: string): void {
  const words = text
    .toLowerCase()
    .replace(/[.,]/g, "")
    .split(/[\s-]+/)
    .filter((word) => word.length > 0)

  for (const word of words) {
    expect(es.lorem.words).toContain(word)
  }
}

describe("the 31 modules whose language argument this plan added", () => {
  it.each(LANGUAGE_AWARE_MODULES)(
    "$section.$module declares a bilingual language argument (E2E-18)",
    ({ section, module }) => {
      const found = findModule(section, module)
      const argument = found.args.find((a) => a.name === "language")

      expect(argument, `${section}.${module} has no "language" argument`).toBeDefined()
      expect(argument?.label.en.length).toBeGreaterThan(0)
      expect(argument?.label.es.length).toBeGreaterThan(0)
      expect(argument?.description.en.length).toBeGreaterThan(0)
      expect(argument?.description.es.length).toBeGreaterThan(0)

      const config = argument?.config

      expect(config?.type).toBe(ArgumentType.Select)

      if (config?.type === ArgumentType.Select) {
        expect(new Set(config.values)).toEqual(new Set(["en", "es"]))
      }
    },
  )

  it.each(LANGUAGE_AWARE_MODULES)(
    "$section.$module generates a Spanish value when language: 'es' is selected (E2E-19)",
    ({ section, module }) => {
      const found = findModule(section, module)
      const args = new ModuleArguments({ values: { language: "es" } })
      const result = found.generate(args)

      expect(typeof result).toBe("string")

      const key = `${section}.${module}`

      if (LOREM_MODULES.has(key)) {
        expectOnlySpanishVocabulary(result as string)
      } else {
        SPANISH_VALUE_CHECKS[key](result)
      }
    },
  )
})
