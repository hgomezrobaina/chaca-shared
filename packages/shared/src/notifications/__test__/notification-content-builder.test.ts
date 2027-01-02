import { describe, expect, it } from "vitest"
import { NotificationContentBuilder } from "../services/notification-content-builder"
import { NotificationPayload } from "../core/notification-payload"
import { ApiKeyExpiringContent } from "../content/api-key-expiring-content"
import { DatasetClonedContent } from "../content/dataset-cloned-content"
import { DatasetLikedContent } from "../content/dataset-liked-content"
import { PlanEndedContent } from "../content/plan-ended-content"
import { PlanGrantedContent } from "../content/plan-granted-content"
import { PlanOfferedContent } from "../content/plan-offered-content"
import { PurchaseRefundedContent } from "../content/purchase-refunded-content"
import { PurchaseWithdrawnContent } from "../content/purchase-withdrawn-content"
import { QuotaReachedContent } from "../content/quota-reached-content"
import { QuotaWarningContent } from "../content/quota-warning-content"
import {
  API_KEY_EXPIRING,
  DATASET_CLONED,
  DATASET_LIKED,
  PLAN_ENDED,
  PLAN_GRANTED,
  PLAN_OFFERED,
  PURCHASE_REFUNDED,
  PURCHASE_WITHDRAWN,
  QUOTA_REACHED,
  QUOTA_WARNING,
} from "./notification-fixtures"

const CASES = [
  { payload: PLAN_GRANTED, content: PlanGrantedContent },
  { payload: PLAN_OFFERED, content: PlanOfferedContent },
  { payload: PLAN_ENDED, content: PlanEndedContent },
  { payload: PURCHASE_REFUNDED, content: PurchaseRefundedContent },
  { payload: PURCHASE_WITHDRAWN, content: PurchaseWithdrawnContent },
  { payload: QUOTA_WARNING, content: QuotaWarningContent },
  { payload: QUOTA_REACHED, content: QuotaReachedContent },
  { payload: API_KEY_EXPIRING, content: ApiKeyExpiringContent },
  { payload: DATASET_LIKED, content: DatasetLikedContent },
  { payload: DATASET_CLONED, content: DatasetClonedContent },
]

describe("NotificationContentBuilder", () => {
  const builder = new NotificationContentBuilder()

  for (const { payload, content } of CASES) {
    it(`builds the content of ${payload.type}`, () => {
      const result = builder.execute({ payload })

      expect(result).toBeInstanceOf(content)
    })
  }

  it("returns null for a type this version does not know", () => {
    // Llega por la red desde un servidor más nuevo que esta versión del paquete.
    const payload = JSON.parse('{"type":"billing.plan.paused","data":{}}') as NotificationPayload

    const result = builder.execute({ payload })

    expect(result).toBeNull()
  })
})
