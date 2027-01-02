import { NotificationType } from "../constants/notification-type"
import { DatasetActivity } from "../core/notification-data"
import {
  ApiKeyExpiringPayload,
  DatasetClonedPayload,
  DatasetLikedPayload,
  NotificationPayload,
  PlanEndedPayload,
  PlanGrantedPayload,
  PlanOfferedPayload,
  PurchaseRefundedPayload,
  PurchaseWithdrawnPayload,
  QuotaReachedPayload,
  QuotaWarningPayload,
} from "../core/notification-payload"

export const PLAN_GRANTED: PlanGrantedPayload = {
  type: NotificationType.BillingPlanGranted,
  data: { accountPlanId: "ap-1", planName: "Pro", endsAt: "2027-03-15T10:00:00.000Z" },
}

export const PLAN_OFFERED: PlanOfferedPayload = {
  type: NotificationType.BillingPlanOffered,
  data: {
    planOfferId: "po-1",
    planName: "Team",
    amountCents: 4900,
    currency: "EUR",
    durationMonths: 12,
    credits: null,
    expiresAt: "2027-02-01T00:00:00.000Z",
  },
}

export const PLAN_ENDED: PlanEndedPayload = {
  type: NotificationType.BillingPlanEnded,
  data: {
    accountPlanId: "ap-2",
    planName: "Pro",
    endedAt: "2027-01-10T00:00:00.000Z",
    defaultPlanName: "Free",
  },
}

export const PURCHASE_REFUNDED: PurchaseRefundedPayload = {
  type: NotificationType.BillingPurchaseRefunded,
  data: { purchaseId: "pu-1", itemName: "Pro plan", amountCents: 1200, currency: "EUR" },
}

export const PURCHASE_WITHDRAWN: PurchaseWithdrawnPayload = {
  type: NotificationType.BillingPurchaseWithdrawn,
  data: {
    purchaseId: "pu-2",
    itemName: "500 credits",
    amountCents: 990,
    currency: "EUR",
    withdrawnAt: "2027-01-05T00:00:00.000Z",
  },
}

const QUOTA_DATA = {
  usageCounterId: "uc-1",
  planName: "Free",
  quota: 10000,
  used: 8000,
  resetsAt: "2027-02-01T00:00:00.000Z",
}

export const QUOTA_WARNING: QuotaWarningPayload = {
  type: NotificationType.UsageQuotaWarning,
  data: QUOTA_DATA,
}

export const QUOTA_REACHED: QuotaReachedPayload = {
  type: NotificationType.UsageQuotaReached,
  data: { ...QUOTA_DATA, used: 10000 },
}

export const API_KEY_EXPIRING: ApiKeyExpiringPayload = {
  type: NotificationType.ApiKeyExpiring,
  data: { apiKeyId: "ak-1", apiKeyName: "ci-pipeline", expiresAt: "2027-01-09T00:00:00.000Z" },
}

const DATASET_DATA = { datasetId: "ds-1", datasetName: "ventas-2026", datasetSlug: "ventas-2026" }

const ONE_KNOWN_ACTOR: DatasetActivity = {
  actorsCount: 1,
  latestActorHandle: "ana",
  datasetLink: { handle: "leo", slug: "ventas-2026" },
}

export const DATASET_LIKED: DatasetLikedPayload = {
  type: NotificationType.DatasetLiked,
  data: DATASET_DATA,
  activity: ONE_KNOWN_ACTOR,
}

export const DATASET_CLONED: DatasetClonedPayload = {
  type: NotificationType.DatasetCloned,
  data: DATASET_DATA,
  activity: ONE_KNOWN_ACTOR,
}

export const ALL_PAYLOADS: NotificationPayload[] = [
  PLAN_GRANTED,
  PLAN_OFFERED,
  PLAN_ENDED,
  PURCHASE_REFUNDED,
  PURCHASE_WITHDRAWN,
  QUOTA_WARNING,
  QUOTA_REACHED,
  API_KEY_EXPIRING,
  DATASET_LIKED,
  DATASET_CLONED,
]
