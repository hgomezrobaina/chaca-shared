/** Cada aviso que el servidor puede mandar. La web sabe pintar cada uno; el servidor solo manda sus datos. */
export enum NotificationType {
  BillingPlanGranted = "billing.plan.granted",
  BillingPlanOffered = "billing.plan.offered",
  BillingPlanEnded = "billing.plan.ended",
  BillingPurchaseRefunded = "billing.purchase.refunded",
  BillingPurchaseWithdrawn = "billing.purchase.withdrawn",
  UsageQuotaWarning = "usage.quota.warning",
  UsageQuotaReached = "usage.quota.reached",
  ApiKeyExpiring = "api-key.expiring",
  DatasetLiked = "dataset.liked",
  DatasetCloned = "dataset.cloned",
}
