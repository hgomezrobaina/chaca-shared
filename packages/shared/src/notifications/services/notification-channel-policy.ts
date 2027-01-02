import { NotificationCategory } from "../constants/notification-category"
import { NotificationChannel } from "../constants/notification-channel"
import { NotificationChannelAvailability } from "../constants/notification-channel-availability"

interface Props {
  category: NotificationCategory
  channel: NotificationChannel
}

/**
 * Qué puede apagar el usuario. El correo de plan y pagos es obligatorio (comprobantes y cambios del plan) y la
 * comunidad no manda correos.
 */
export class NotificationChannelPolicy {
  execute({ category, channel }: Props): NotificationChannelAvailability {
    if (channel === NotificationChannel.InApp) {
      return NotificationChannelAvailability.Optional
    }

    switch (category) {
      case NotificationCategory.Billing:
        return NotificationChannelAvailability.Mandatory
      case NotificationCategory.Community:
        return NotificationChannelAvailability.Unavailable
      case NotificationCategory.Usage:
      case NotificationCategory.ApiKeys:
        return NotificationChannelAvailability.Optional
    }
  }
}
