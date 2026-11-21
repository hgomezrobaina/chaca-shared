import { DocContent, Heading, HeadingLevel } from "../../../../content-model"
import { ModulePage } from "./module-page"
import { ANYTIME_CODE } from "./date/domain/anytime"
import { BETWEEN_CODE } from "./date/domain/between"
import { BIRTHDATE_CODE } from "./date/domain/birthdate"
import { FUTURE_CODE } from "./date/domain/future"
import { MONTH_CODE } from "./date/domain/month"
import { PAST_CODE } from "./date/domain/past"
import { SOON_CODE } from "./date/domain/soon"
import { TIME_AGO_CODE } from "./date/domain/time-ago"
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
      ...this.method({
        heading: SOON,
        code: SOON_CODE,
      }),
      ...this.method({
        heading: PAST,
        code: PAST_CODE,
      }),
      ...this.method({
        heading: FUTURE,
        code: FUTURE_CODE,
      }),
      ...this.method({ heading: MONTH, code: MONTH_CODE }),
      ...this.method({ heading: WEEK_DAY, code: WEEK_DAY_CODE }),
      ...this.method({
        heading: BIRTHDATE,
        code: BIRTHDATE_CODE,
      }),
      ...this.method({
        heading: BETWEEN,
        code: BETWEEN_CODE,
      }),
      ...this.method({
        heading: TIME_AGO,
        code: TIME_AGO_CODE,
      }),
      ...this.method({
        heading: ANYTIME,
        code: ANYTIME_CODE,
      }),
    ])
  }
}

export const DATE = new DatePage()
