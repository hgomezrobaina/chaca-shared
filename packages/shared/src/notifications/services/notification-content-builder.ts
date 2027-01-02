import { NotificationType } from "../constants/notification-type"
import { NotificationPayload } from "../core/notification-payload"
import { ApiKeyExpiringContent } from "../content/api-key-expiring-content"
import { DatasetClonedContent } from "../content/dataset-cloned-content"
import { DatasetLikedContent } from "../content/dataset-liked-content"
import { NotificationContent } from "../content/notification-content"
import { PlanEndedContent } from "../content/plan-ended-content"
import { PlanGrantedContent } from "../content/plan-granted-content"
import { PlanOfferedContent } from "../content/plan-offered-content"
import { PurchaseRefundedContent } from "../content/purchase-refunded-content"
import { PurchaseWithdrawnContent } from "../content/purchase-withdrawn-content"
import { QuotaReachedContent } from "../content/quota-reached-content"
import { QuotaWarningContent } from "../content/quota-warning-content"

interface Props {
  payload: NotificationPayload
}

/**
 * La única conversión de la etiqueta a su clase. Un tipo que esta versión no conoce (el servidor va por delante de
 * la web) devuelve `null`: quien pinta lo descarta en vez de romper.
 */
export class NotificationContentBuilder {
  execute({ payload }: Props): NotificationContent | null {
    switch (payload.type) {
      case NotificationType.BillingPlanGranted:
        return new PlanGrantedContent({ data: payload.data })
      case NotificationType.BillingPlanOffered:
        return new PlanOfferedContent({ data: payload.data })
      case NotificationType.BillingPlanEnded:
        return new PlanEndedContent({ data: payload.data })
      case NotificationType.BillingPurchaseRefunded:
        return new PurchaseRefundedContent({ data: payload.data })
      case NotificationType.BillingPurchaseWithdrawn:
        return new PurchaseWithdrawnContent({ data: payload.data })
      case NotificationType.UsageQuotaWarning:
        return new QuotaWarningContent({ data: payload.data })
      case NotificationType.UsageQuotaReached:
        return new QuotaReachedContent({ data: payload.data })
      case NotificationType.ApiKeyExpiring:
        return new ApiKeyExpiringContent({ data: payload.data })
      case NotificationType.DatasetLiked:
        return new DatasetLikedContent({ data: payload.data, activity: payload.activity })
      case NotificationType.DatasetCloned:
        return new DatasetClonedContent({ data: payload.data, activity: payload.activity })
      default:
        return null
    }
  }
}
