import { AccountType } from "./account-type"
import { Amount } from "./amount"
import { Bic } from "./bic"
import { BitcoinAddress } from "./bitcoin-address"
import { CreditCardCvv } from "./credit-card-cvv"
import { CreditCard } from "./credit-card"
import { CurrencyMoneyName } from "./currency-money-name"
import { EthereumAddress } from "./ethereum-address"
import { LitecoinAddress } from "./litecoin-address"
import { MoneyCode } from "./money-code"
import { MoneySymbol } from "./money-symbol"
import { Pin } from "./pin"
import { RoutingNumber } from "./routing-number"
import { SubscriptionPlan } from "./subscription-plan"
import { Transaction } from "./transaction"
import { ModuleSection } from "../../module-section"

export class FinanceSection extends ModuleSection {
  constructor() {
    super({
      name: "Finance",
      id: "finance",
      method: "finance",
      constants: [
        "ibans",
        "moneyInfo",
        "accountTypes",
        "transactionTypes",
        "subscriptionPlans",
        "currencyNames",
      ],
      options: [
        new AccountType(),
        new Amount(),
        new Bic(),
        new BitcoinAddress(),
        new CreditCardCvv(),
        new CreditCard(),
        new CurrencyMoneyName(),
        new EthereumAddress(),
        new LitecoinAddress(),
        new MoneyCode(),
        new MoneySymbol(),
        new Pin(),
        new RoutingNumber(),
        new SubscriptionPlan(),
        new Transaction(),
      ],
    })
  }
}
