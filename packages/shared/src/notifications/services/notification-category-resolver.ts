import { NotificationCategory } from "../constants/notification-category"
import { NotificationType } from "../constants/notification-type"

interface Props {
  type: NotificationType
}

export class NotificationCategoryResolver {
  execute({ type }: Props): NotificationCategory {
    switch (type) {
      case NotificationType.BillingPlanGranted:
      case NotificationType.BillingPlanOffered:
      case NotificationType.BillingPlanEnded:
      case NotificationType.BillingPurchaseRefunded:
      case NotificationType.BillingPurchaseWithdrawn:
        return NotificationCategory.Billing
      case NotificationType.UsageQuotaWarning:
      case NotificationType.UsageQuotaReached:
        return NotificationCategory.Usage
      case NotificationType.ApiKeyExpiring:
        return NotificationCategory.ApiKeys
      case NotificationType.DatasetLiked:
      case NotificationType.DatasetCloned:
        return NotificationCategory.Community
    }
  }
}
