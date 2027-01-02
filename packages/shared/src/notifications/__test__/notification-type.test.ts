import { describe, expect, it } from "vitest"
import { NotificationCategory } from "../constants/notification-category"
import { NotificationType } from "../constants/notification-type"
import { NotificationCategoryResolver } from "../services/notification-category-resolver"
import { NotificationTypeParser } from "../services/notification-type-parser"

const CATEGORY_OF: Record<NotificationType, NotificationCategory> = {
  [NotificationType.BillingPlanGranted]: NotificationCategory.Billing,
  [NotificationType.BillingPlanOffered]: NotificationCategory.Billing,
  [NotificationType.BillingPlanEnded]: NotificationCategory.Billing,
  [NotificationType.BillingPurchaseRefunded]: NotificationCategory.Billing,
  [NotificationType.BillingPurchaseWithdrawn]: NotificationCategory.Billing,
  [NotificationType.UsageQuotaWarning]: NotificationCategory.Usage,
  [NotificationType.UsageQuotaReached]: NotificationCategory.Usage,
  [NotificationType.ApiKeyExpiring]: NotificationCategory.ApiKeys,
  [NotificationType.DatasetLiked]: NotificationCategory.Community,
  [NotificationType.DatasetCloned]: NotificationCategory.Community,
}

describe("NotificationTypeParser", () => {
  const parser = new NotificationTypeParser()

  for (const type of Object.values(NotificationType)) {
    it(`reads "${type}"`, () => {
      expect(parser.execute({ value: type })).toBe(type)
    })
  }

  it("returns null for a type this version does not know", () => {
    expect(parser.execute({ value: "billing.plan.paused" })).toBeNull()
  })

  it("returns null for the name of the enum member instead of its value", () => {
    expect(parser.execute({ value: "BillingPlanGranted" })).toBeNull()
  })
})

describe("NotificationCategoryResolver", () => {
  const resolver = new NotificationCategoryResolver()

  for (const type of Object.values(NotificationType)) {
    it(`puts ${type} in ${CATEGORY_OF[type]}`, () => {
      expect(resolver.execute({ type })).toBe(CATEGORY_OF[type])
    })
  }
})
