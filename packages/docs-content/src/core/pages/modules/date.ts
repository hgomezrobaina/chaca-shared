import { DocContent, Heading, HeadingLevel } from "@chacajs/content-model"
import { ModulePage } from "./module-page"
import { ANYTIME_CODE, ANYTIME_PARAMS } from "./date/domain/anytime"
import { BETWEEN_CODE, BETWEEN_PARAMS } from "./date/domain/between"
import { BIRTHDATE_CODE, BIRTHDATE_PARAMS } from "./date/domain/birthdate"
import { FUTURE_CODE, FUTURE_PARAMS } from "./date/domain/future"
import { MONTH_CODE } from "./date/domain/month"
import { PAST_CODE, PAST_PARAMS } from "./date/domain/past"
import { SOON_CODE, SOON_PARAMS } from "./date/domain/soon"
import { TIME_AGO_CODE, TIME_AGO_PARAMS } from "./date/domain/time-ago"
import { WEEK_DAY_CODE } from "./date/domain/week-day"

export const SOON = new Heading({
  level: HeadingLevel.Two,
  id: "soon",
  title: { en: "soon", es: "soon" },
  code: true,
})

export const PAST = new Heading({
  level: HeadingLevel.Two,
  id: "past",
  title: { en: "past", es: "past" },
  code: true,
})

export const FUTURE = new Heading({
  level: HeadingLevel.Two,
  id: "future",
  title: { en: "future", es: "future" },
  code: true,
})

export const MONTH = new Heading({
  level: HeadingLevel.Two,
  id: "month",
  title: { en: "month", es: "month" },
  code: true,
})

export const WEEK_DAY = new Heading({
  level: HeadingLevel.Two,
  id: "weekday",
  title: { en: "weekDay", es: "weekDay" },
  code: true,
})

export const BIRTHDATE = new Heading({
  level: HeadingLevel.Two,
  id: "birthdate",
  title: { en: "birthdate", es: "birthdate" },
  code: true,
})

export const BETWEEN = new Heading({
  level: HeadingLevel.Two,
  id: "between",
  title: { en: "between", es: "between" },
  code: true,
})

export const TIME_AGO = new Heading({
  level: HeadingLevel.Two,
  id: "time_ago",
  title: { en: "timeAgo", es: "timeAgo" },
  code: true,
})

export const ANYTIME = new Heading({
  level: HeadingLevel.Two,
  id: "anytime",
  title: { en: "anytime", es: "anytime" },
  code: true,
})

export class DatePage extends ModulePage {
  constructor() {
    super({ slug: "date", apiId: "date", title: { en: "Date", es: "Date" } })
  }

  content(): DocContent {
    return new DocContent([
      ...this.method({ heading: SOON, code: SOON_CODE, params: SOON_PARAMS }),
      ...this.method({ heading: PAST, code: PAST_CODE, params: PAST_PARAMS }),
      ...this.method({ heading: FUTURE, code: FUTURE_CODE, params: FUTURE_PARAMS }),
      ...this.method({ heading: MONTH, code: MONTH_CODE, params: [] }),
      ...this.method({ heading: WEEK_DAY, code: WEEK_DAY_CODE, params: [] }),
      ...this.method({ heading: BIRTHDATE, code: BIRTHDATE_CODE, params: BIRTHDATE_PARAMS }),
      ...this.method({ heading: BETWEEN, code: BETWEEN_CODE, params: BETWEEN_PARAMS }),
      ...this.method({ heading: TIME_AGO, code: TIME_AGO_CODE, params: TIME_AGO_PARAMS }),
      ...this.method({ heading: ANYTIME, code: ANYTIME_CODE, params: ANYTIME_PARAMS }),
    ])
  }
}

export const DATE = new DatePage()
