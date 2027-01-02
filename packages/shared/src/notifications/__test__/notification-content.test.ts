import { describe, expect, it } from "vitest"
import { NotificationCategory } from "../constants/notification-category"
import { NotificationType } from "../constants/notification-type"
import { DatasetActivity } from "../core/notification-data"
import { NotificationPayload } from "../core/notification-payload"
import { NotificationContentBuilder } from "../services/notification-content-builder"
import { NotificationContent } from "../content/notification-content"
import {
  API_KEY_EXPIRING,
  PLAN_ENDED,
  PLAN_GRANTED,
  PLAN_OFFERED,
  PURCHASE_REFUNDED,
  PURCHASE_WITHDRAWN,
  QUOTA_REACHED,
  QUOTA_WARNING,
} from "./notification-fixtures"

const NBSP = "\u00a0"

function contentOf(payload: NotificationPayload): NotificationContent {
  const content = new NotificationContentBuilder().execute({ payload })

  if (content === null) {
    throw new Error(`no content for ${payload.type}`)
  }

  return content
}

function likedWith(activity: DatasetActivity): NotificationContent {
  const data = { datasetId: "ds-1", datasetName: "ventas-2026", datasetSlug: "ventas-2026" }

  return contentOf({ type: NotificationType.DatasetLiked, data, activity })
}

function clonedWith(activity: DatasetActivity): NotificationContent {
  const data = { datasetId: "ds-1", datasetName: "ventas-2026", datasetSlug: "ventas-2026" }

  return contentOf({ type: NotificationType.DatasetCloned, data, activity })
}

const LINK = { handle: "leo", slug: "ventas-2026" }

describe("the content of each notification type", () => {
  describe("billing.plan.granted", () => {
    it("says until when the plan is active when it has an end", () => {
      const content = contentOf(PLAN_GRANTED)

      expect(content.category()).toBe(NotificationCategory.Billing)
      expect(content.title()).toEqual({
        en: "You've been granted the Pro plan",
        es: "Se te otorgó el plan Pro",
      })
      expect(content.description()).toEqual({
        en: "It's active until Mar 15, 2027.",
        es: "Está activo hasta el 15 mar 2027.",
      })
    })

    it("says the plan is active now when it has no end", () => {
      const content = contentOf({ ...PLAN_GRANTED, data: { ...PLAN_GRANTED.data, endsAt: null } })

      expect(content.description()).toEqual({
        en: "It's active on your account now.",
        es: "Ya está activo en tu cuenta.",
      })
    })
  })

  describe("billing.plan.offered", () => {
    it("gives the price and the deadline when the offer expires", () => {
      const content = contentOf(PLAN_OFFERED)

      expect(content.category()).toBe(NotificationCategory.Billing)
      expect(content.title()).toEqual({
        en: "You have an offer for the Team plan",
        es: "Tienes una oferta del plan Team",
      })
      expect(content.description()).toEqual({
        en: "Price: €49.00. Valid until Feb 1, 2027.",
        es: `Precio: 49,00${NBSP}€. Válida hasta el 1 feb 2027.`,
      })
    })

    it("gives only the price when the offer does not expire", () => {
      const content = contentOf({
        ...PLAN_OFFERED,
        data: { ...PLAN_OFFERED.data, expiresAt: null },
      })

      expect(content.description()).toEqual({ en: "Price: €49.00.", es: `Precio: 49,00${NBSP}€.` })
    })
  })

  it("billing.plan.ended names the plan the account moved to", () => {
    const content = contentOf(PLAN_ENDED)

    expect(content.category()).toBe(NotificationCategory.Billing)
    expect(content.title()).toEqual({ en: "Your Pro plan has ended", es: "Tu plan Pro terminó" })
    expect(content.description()).toEqual({
      en: "Your account is now on the Free plan.",
      es: "Tu cuenta pasó al plan Free.",
    })
  })

  it("billing.purchase.refunded gives the amount and the item", () => {
    const content = contentOf(PURCHASE_REFUNDED)

    expect(content.category()).toBe(NotificationCategory.Billing)
    expect(content.title()).toEqual({
      en: "Your purchase was refunded",
      es: "Se reembolsó tu compra",
    })
    expect(content.description()).toEqual({
      en: "We refunded €12.00 for Pro plan.",
      es: `Te reembolsamos 12,00${NBSP}€ por Pro plan.`,
    })
  })

  it("billing.purchase.withdrawn gives the item and the refunded amount", () => {
    const content = contentOf(PURCHASE_WITHDRAWN)

    expect(content.category()).toBe(NotificationCategory.Billing)
    expect(content.title()).toEqual({
      en: "Your purchase was withdrawn",
      es: "Se retiró tu compra",
    })
    expect(content.description()).toEqual({
      en: "500 credits was withdrawn and €9.90 was refunded.",
      es: `Se retiró 500 credits y se reembolsaron 9,90${NBSP}€.`,
    })
  })

  describe("the quota notices", () => {
    const description = {
      en: "8,000 of 10,000 requests on the Free plan. The counter resets on Feb 1, 2027.",
      es: "8000 de 10.000 peticiones del plan Free. El contador se reinicia el 1 feb 2027.",
    }

    it("usage.quota.warning tells the 80% and the numbers with the separator of each language", () => {
      const content = contentOf(QUOTA_WARNING)

      expect(content.category()).toBe(NotificationCategory.Usage)
      expect(content.title()).toEqual({
        en: "You've used 80% of your API quota",
        es: `Usaste el 80${NBSP}% de tu cuota de API`,
      })
      expect(content.description()).toEqual(description)
    })

    it("usage.quota.reached shares the description and changes the title", () => {
      const content = contentOf(QUOTA_REACHED)

      expect(content.category()).toBe(NotificationCategory.Usage)
      expect(content.title()).toEqual({
        en: "You've reached your API quota",
        es: "Agotaste tu cuota de API",
      })
      expect(content.description()).toEqual({
        en: "10,000 of 10,000 requests on the Free plan. The counter resets on Feb 1, 2027.",
        es: "10.000 de 10.000 peticiones del plan Free. El contador se reinicia el 1 feb 2027.",
      })
    })
  })

  it("api-key.expiring names the key and the date", () => {
    const content = contentOf(API_KEY_EXPIRING)

    expect(content.category()).toBe(NotificationCategory.ApiKeys)
    expect(content.title()).toEqual({
      en: "The API key \u201cci-pipeline\u201d is about to expire",
      es: "La API key \u00abci-pipeline\u00bb está por expirar",
    })
    expect(content.description()).toEqual({
      en: "It expires on Jan 9, 2027.",
      es: "Expira el 9 ene 2027.",
    })
  })

  describe("dataset.liked", () => {
    it("names the only account that liked the dataset", () => {
      const content = likedWith({ actorsCount: 1, latestActorHandle: "ana", datasetLink: LINK })

      expect(content.category()).toBe(NotificationCategory.Community)
      expect(content.title()).toEqual({
        en: "New like on ventas-2026",
        es: "Nuevo me gusta en ventas-2026",
      })
      expect(content.description()).toEqual({ en: "ana liked it.", es: "A ana le gusta." })
    })

    it("names the latest account and counts the rest with the separator of each language", () => {
      const content = likedWith({ actorsCount: 1235, latestActorHandle: "ana", datasetLink: LINK })

      expect(content.title()).toEqual({
        en: "New likes on ventas-2026",
        es: "Nuevos me gusta en ventas-2026",
      })
      expect(content.description()).toEqual({
        en: "ana and 1,234 more liked it.",
        es: "A ana y 1234 más les gusta.",
      })
    })

    it("counts one person when the only account was deleted", () => {
      const content = likedWith({ actorsCount: 1, latestActorHandle: null, datasetLink: null })

      expect(content.description()).toEqual({
        en: "1 person liked it.",
        es: "A 1 persona le gusta.",
      })
    })

    it("counts people when the latest account was deleted", () => {
      const content = likedWith({ actorsCount: 3, latestActorHandle: null, datasetLink: LINK })

      expect(content.description()).toEqual({
        en: "3 people liked it.",
        es: "A 3 personas les gusta.",
      })
    })
  })

  describe("dataset.cloned", () => {
    it("names the only account that cloned the dataset", () => {
      const content = clonedWith({ actorsCount: 1, latestActorHandle: "ana", datasetLink: LINK })

      expect(content.category()).toBe(NotificationCategory.Community)
      expect(content.title()).toEqual({ en: "ventas-2026 was cloned", es: "Clonaron ventas-2026" })
      expect(content.description()).toEqual({ en: "ana cloned it.", es: "ana lo clonó." })
    })

    it("names the latest account and counts the rest", () => {
      const content = clonedWith({ actorsCount: 3, latestActorHandle: "ana", datasetLink: LINK })

      expect(content.title()).toEqual({ en: "ventas-2026 was cloned", es: "Clonaron ventas-2026" })
      expect(content.description()).toEqual({
        en: "ana and 2 more cloned it.",
        es: "ana y 2 más lo clonaron.",
      })
    })

    it("counts one person when the only account was deleted", () => {
      const content = clonedWith({ actorsCount: 1, latestActorHandle: null, datasetLink: LINK })

      expect(content.description()).toEqual({
        en: "1 person cloned it.",
        es: "1 persona lo clonó.",
      })
    })

    it("counts people with the separator of each language when the latest account was deleted", () => {
      const content = clonedWith({ actorsCount: 2500, latestActorHandle: null, datasetLink: LINK })

      expect(content.description()).toEqual({
        en: "2,500 people cloned it.",
        es: "2500 personas lo clonaron.",
      })
    })
  })
})
