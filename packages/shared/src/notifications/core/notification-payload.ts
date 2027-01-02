import { NotificationType } from "../constants/notification-type"
import {
  ApiKeyExpiringData,
  DatasetActivity,
  DatasetActivityData,
  PlanEndedData,
  PlanGrantedData,
  PlanOfferedData,
  PurchaseRefundedData,
  PurchaseWithdrawnData,
  QuotaData,
} from "./notification-data"

// Una interfaz por tipo, con `type` como etiqueta: servidor y web compilan contra la misma forma.

export interface PlanGrantedPayload {
  type: NotificationType.BillingPlanGranted
  data: PlanGrantedData
}

export interface PlanOfferedPayload {
  type: NotificationType.BillingPlanOffered
  data: PlanOfferedData
}

export interface PlanEndedPayload {
  type: NotificationType.BillingPlanEnded
  data: PlanEndedData
}

export interface PurchaseRefundedPayload {
  type: NotificationType.BillingPurchaseRefunded
  data: PurchaseRefundedData
}

export interface PurchaseWithdrawnPayload {
  type: NotificationType.BillingPurchaseWithdrawn
  data: PurchaseWithdrawnData
}

export interface QuotaWarningPayload {
  type: NotificationType.UsageQuotaWarning
  data: QuotaData
}

export interface QuotaReachedPayload {
  type: NotificationType.UsageQuotaReached
  data: QuotaData
}

export interface ApiKeyExpiringPayload {
  type: NotificationType.ApiKeyExpiring
  data: ApiKeyExpiringData
}

export interface DatasetLikedPayload {
  type: NotificationType.DatasetLiked
  data: DatasetActivityData
  activity: DatasetActivity
}

export interface DatasetClonedPayload {
  type: NotificationType.DatasetCloned
  data: DatasetActivityData
  activity: DatasetActivity
}

export type NotificationPayload =
  | PlanGrantedPayload
  | PlanOfferedPayload
  | PlanEndedPayload
  | PurchaseRefundedPayload
  | PurchaseWithdrawnPayload
  | QuotaWarningPayload
  | QuotaReachedPayload
  | ApiKeyExpiringPayload
  | DatasetLikedPayload
  | DatasetClonedPayload
