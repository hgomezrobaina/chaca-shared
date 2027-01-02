// Superficie pública del área `notifications`: el contrato de cada aviso entre el servidor y quien lo pinta. El
// resto del paquete la importa siempre por este barrel, nunca por un archivo interno.

export { NotificationType } from "./constants/notification-type"
export { NotificationCategory } from "./constants/notification-category"
export { NotificationChannel } from "./constants/notification-channel"
export { NotificationChannelAvailability } from "./constants/notification-channel-availability"
export type {
  ApiKeyExpiringData,
  DatasetActivity,
  DatasetActivityData,
  DatasetLink,
  PlanEndedData,
  PlanGrantedData,
  PlanOfferedData,
  PurchaseRefundedData,
  PurchaseWithdrawnData,
  QuotaData,
} from "./core/notification-data"
export type {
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
} from "./core/notification-payload"
export { NotificationContent } from "./content/notification-content"
export { NotificationContentBuilder } from "./services/notification-content-builder"
export { NotificationTypeParser } from "./services/notification-type-parser"
export { NotificationCategoryResolver } from "./services/notification-category-resolver"
export { NotificationChannelPolicy } from "./services/notification-channel-policy"
export { NotificationMoneyText } from "./text/notification-money-text"
export { NotificationDateText } from "./text/notification-date-text"
