// Lo que el servidor guarda de cada tipo. Las fechas viajan como texto ISO 8601 y el dinero en céntimos con su
// moneda; lo que puede faltar es `null`, nunca un campo opcional.

export interface PlanGrantedData {
  accountPlanId: string
  planName: string
  endsAt: string | null
}

export interface PlanOfferedData {
  planOfferId: string
  planName: string
  amountCents: number
  currency: string
  durationMonths: number | null
  credits: number | null
  expiresAt: string | null
}

export interface PlanEndedData {
  accountPlanId: string
  planName: string
  endedAt: string
  defaultPlanName: string
}

export interface PurchaseRefundedData {
  purchaseId: string
  itemName: string
  amountCents: number
  currency: string
}

export interface PurchaseWithdrawnData {
  purchaseId: string
  itemName: string
  amountCents: number
  currency: string
  withdrawnAt: string
}

export interface QuotaData {
  usageCounterId: string
  planName: string
  quota: number
  used: number
  resetsAt: string
}

export interface ApiKeyExpiringData {
  apiKeyId: string
  apiKeyName: string
  expiresAt: string
}

export interface DatasetActivityData {
  datasetId: string
  datasetName: string
  datasetSlug: string
}

export interface DatasetLink {
  handle: string
  slug: string
}

/** Lo que cambia mientras el grupo está abierto: se calcula al leer, no se guarda en `data`. */
export interface DatasetActivity {
  actorsCount: number
  /** `null`: la cuenta más reciente se eliminó. */
  latestActorHandle: string | null
  /** `null`: el dataset ya no es visible públicamente. */
  datasetLink: DatasetLink | null
}
