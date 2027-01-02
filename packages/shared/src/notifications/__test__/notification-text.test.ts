import { describe, expect, it } from "vitest"
import { NotificationDateText } from "../text/notification-date-text"
import { NotificationMoneyText } from "../text/notification-money-text"

const NBSP = "\u00a0"

describe("NotificationMoneyText", () => {
  const money = new NotificationMoneyText()

  it("keeps the cents", () => {
    expect(money.execute({ amountCents: 1299, currency: "EUR" })).toEqual({
      en: "€12.99",
      es: `12,99${NBSP}€`,
    })
  })

  it("groups the thousands of a seven-figure amount", () => {
    expect(money.execute({ amountCents: 123456789, currency: "EUR" })).toEqual({
      en: "€1,234,567.89",
      es: `1.234.567,89${NBSP}€`,
    })
  })

  it("leaves a four-figure amount ungrouped in Spanish, as the RAE asks", () => {
    expect(money.execute({ amountCents: 123400, currency: "EUR" })).toEqual({
      en: "€1,234.00",
      es: `1234,00${NBSP}€`,
    })
  })

  it("uses the currency of the amount", () => {
    expect(money.execute({ amountCents: 4900, currency: "USD" })).toEqual({
      en: "$49.00",
      es: `49,00${NBSP}US$`,
    })
  })
})

describe("NotificationDateText", () => {
  const date = new NotificationDateText()

  it("writes the day, the short month and the year", () => {
    expect(date.execute({ date: "2028-11-03T12:00:00.000Z" })).toEqual({
      en: "Nov 3, 2028",
      es: "3 nov 2028",
    })
  })

  it("reads the date in UTC so every reader gets the same day", () => {
    expect(date.execute({ date: "2027-02-01T00:00:00.000Z" })).toEqual({
      en: "Feb 1, 2027",
      es: "1 feb 2027",
    })
  })
})
