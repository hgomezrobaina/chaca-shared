import { describe, expect, it } from "vitest"
import { NotificationCategory } from "../constants/notification-category"
import { NotificationChannel } from "../constants/notification-channel"
import { NotificationChannelAvailability } from "../constants/notification-channel-availability"
import { NotificationChannelPolicy } from "../services/notification-channel-policy"

const { Optional, Mandatory, Unavailable } = NotificationChannelAvailability

const TABLE = [
  {
    category: NotificationCategory.Billing,
    channel: NotificationChannel.InApp,
    availability: Optional,
  },
  {
    category: NotificationCategory.Billing,
    channel: NotificationChannel.Email,
    availability: Mandatory,
  },
  {
    category: NotificationCategory.Usage,
    channel: NotificationChannel.InApp,
    availability: Optional,
  },
  {
    category: NotificationCategory.Usage,
    channel: NotificationChannel.Email,
    availability: Optional,
  },
  {
    category: NotificationCategory.ApiKeys,
    channel: NotificationChannel.InApp,
    availability: Optional,
  },
  {
    category: NotificationCategory.ApiKeys,
    channel: NotificationChannel.Email,
    availability: Optional,
  },
  {
    category: NotificationCategory.Community,
    channel: NotificationChannel.InApp,
    availability: Optional,
  },
  {
    category: NotificationCategory.Community,
    channel: NotificationChannel.Email,
    availability: Unavailable,
  },
]

describe("NotificationChannelPolicy", () => {
  const policy = new NotificationChannelPolicy()

  for (const { category, channel, availability } of TABLE) {
    it(`makes the ${channel} channel of ${category} ${availability}`, () => {
      expect(policy.execute({ category, channel })).toBe(availability)
    })
  }
})
