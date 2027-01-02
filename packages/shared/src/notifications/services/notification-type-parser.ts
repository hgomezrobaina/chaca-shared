import { NotificationType } from "../constants/notification-type"

interface Props {
  value: string
}

/** Lee la etiqueta que llega por la red: `null` si esta versión no conoce el tipo. */
export class NotificationTypeParser {
  execute({ value }: Props): NotificationType | null {
    const found = Object.values(NotificationType).find((type) => {
      return type === value
    })

    return found ?? null
  }
}
