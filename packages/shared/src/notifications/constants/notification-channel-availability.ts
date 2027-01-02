export enum NotificationChannelAvailability {
  /** El usuario lo puede apagar. */
  Optional = "optional",
  /** Siempre activo: los comprobantes y los cambios del plan. */
  Mandatory = "mandatory",
  /** La categoría no usa ese canal. */
  Unavailable = "unavailable",
}
