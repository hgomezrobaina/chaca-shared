import { DocContent, Heading, HeadingLevel } from "@chacajs/content-model"
import { ModulePage } from "./module-page"
import { ACCOUNT_TYPE_CODE } from "./finance/domain/account-type"
import { AMOUNT_CODE, AMOUNT_PARAMS } from "./finance/domain/amount"
import { BIC_CODE } from "./finance/domain/bic"
import { BITCOIN_CODE } from "./finance/domain/bitcoin"
import { CREDIT_CARD_CODE } from "./finance/domain/credit-card"
import { CREDIT_CARD_CVV_CODE } from "./finance/domain/credit-card-cvv"
import { CURRENCY_MONEY_NAME_CODE } from "./finance/domain/currency-money-name"
import { ETHEREUM_CODE } from "./finance/domain/ethereum"
import { LITECOIN_CODE } from "./finance/domain/litecoin"
import { MONEY_CODE_CODE } from "./finance/domain/money-code"
import { MONEY_SYMBOL_CODE } from "./finance/domain/money-symbol"
import { PIN_CODE, PIN_PARAMS } from "./finance/domain/pin"
import { ROUTING_NUMBER_CODE } from "./finance/domain/routing-number"
import { SUBSCRIPTION_PLAN_CODE } from "./finance/domain/subscription-plan"
import { TRANSACTION_CODE } from "./finance/domain/transaction"

export const TRANSACTION = new Heading({
  level: HeadingLevel.Two,
  id: "transaction",
  title: { en: "transaction", es: "transaction" },
  code: true,
})

export const SUBSCRIPTION_PLAN = new Heading({
  level: HeadingLevel.Two,
  id: "subscription_plan",
  title: { en: "subscriptionPlan", es: "subscriptionPlan" },
  code: true,
})

export const PIN = new Heading({
  level: HeadingLevel.Two,
  id: "pin",
  title: { en: "pin", es: "pin" },
  code: true,
})

export const BITCOIN = new Heading({
  level: HeadingLevel.Two,
  id: "bitcoin_address",
  title: { en: "bitcoinAddress", es: "bitcoinAddress" },
  code: true,
})

export const CREDIT_CARD = new Heading({
  level: HeadingLevel.Two,
  id: "credit_card",
  title: { en: "creditCard", es: "creditCard" },
  code: true,
})

export const ETHEREUM = new Heading({
  level: HeadingLevel.Two,
  id: "ethereum_address",
  title: { en: "ethereumAddress", es: "ethereumAddress" },
  code: true,
})

export const ACCOUNT_TYPE = new Heading({
  level: HeadingLevel.Two,
  id: "account_type",
  title: { en: "accountType", es: "accountType" },
  code: true,
})

export const BIC = new Heading({
  level: HeadingLevel.Two,
  id: "bic",
  title: { en: "bic", es: "bic" },
  code: true,
})

export const ROUTING_NUMBER = new Heading({
  level: HeadingLevel.Two,
  id: "routing_number",
  title: { en: "routingNumber", es: "routingNumber" },
  code: true,
})

export const CREDIT_CARD_CVV = new Heading({
  level: HeadingLevel.Two,
  id: "credit_card_cvv",
  title: { en: "creditCardCvv", es: "creditCardCvv" },
  code: true,
})

export const MONEY_SYMBOL = new Heading({
  level: HeadingLevel.Two,
  id: "money_symbol",
  title: { en: "moneySymbol", es: "moneySymbol" },
  code: true,
})

export const AMOUNT = new Heading({
  level: HeadingLevel.Two,
  id: "amount",
  title: { en: "amount", es: "amount" },
  code: true,
})

export const CURRENCY_MONEY_NAME = new Heading({
  level: HeadingLevel.Two,
  id: "currency_money_name",
  title: { en: "currency_money_name", es: "currency_money_name" },
  code: true,
})

export const MONEY_CODE = new Heading({
  level: HeadingLevel.Two,
  id: "money_code",
  title: { en: "moneyCode", es: "moneyCode" },
  code: true,
})

export const LITECOIN = new Heading({
  level: HeadingLevel.Two,
  id: "litecoin",
  title: { en: "litecoinAddress", es: "litecoinAddress" },
  code: true,
})

export class FinancePage extends ModulePage {
  constructor() {
    super({ slug: "finance", apiId: "finance", title: { en: "Finance", es: "Finance" } })
  }

  content(): DocContent {
    return new DocContent([
      ...this.method({ heading: TRANSACTION, code: TRANSACTION_CODE, params: [] }),
      ...this.method({ heading: SUBSCRIPTION_PLAN, code: SUBSCRIPTION_PLAN_CODE, params: [] }),
      ...this.method({ heading: PIN, code: PIN_CODE, params: PIN_PARAMS }),
      ...this.method({ heading: BITCOIN, code: BITCOIN_CODE, params: [] }),
      ...this.method({ heading: CREDIT_CARD, code: CREDIT_CARD_CODE, params: [] }),
      ...this.method({ heading: ETHEREUM, code: ETHEREUM_CODE, params: [] }),
      ...this.method({ heading: ACCOUNT_TYPE, code: ACCOUNT_TYPE_CODE, params: [] }),
      ...this.method({ heading: BIC, code: BIC_CODE, params: [] }),
      ...this.method({ heading: ROUTING_NUMBER, code: ROUTING_NUMBER_CODE, params: [] }),
      ...this.method({ heading: CREDIT_CARD_CVV, code: CREDIT_CARD_CVV_CODE, params: [] }),
      ...this.method({ heading: MONEY_SYMBOL, code: MONEY_SYMBOL_CODE, params: [] }),
      ...this.method({ heading: AMOUNT, code: AMOUNT_CODE, params: AMOUNT_PARAMS }),
      ...this.method({ heading: CURRENCY_MONEY_NAME, code: CURRENCY_MONEY_NAME_CODE, params: [] }),
      ...this.method({ heading: MONEY_CODE, code: MONEY_CODE_CODE, params: [] }),
      ...this.method({ heading: LITECOIN, code: LITECOIN_CODE, params: [] }),
    ])
  }
}

export const FINANCE = new FinancePage()
