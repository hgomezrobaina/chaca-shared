import { Browser } from "./browser"
import { DomainName } from "./domain-name"
import { DomainSuffix } from "./domain-suffix"
import { Email } from "./email"
import { EmailProvider } from "./email-provider"
import { Emoji } from "./emoji"
import { HttpMethod } from "./http-method"
import { HttpStatusCode } from "./http-status-code"
import { Ip } from "./ip"
import { Ipv4 } from "./ipv4"
import { Ipv6 } from "./ipv6"
import { Locale } from "./locale"
import { Mac } from "./mac"
import { OauthProvider } from "./oauth-provider"
import { Password } from "./password"
import { Port } from "./port"
import { Protocol } from "./protocol"
import { Url } from "./url"
import { UserAgent } from "./user-agent"
import { Username } from "./username"
import { ModuleSection } from "../../module-section"

export class InternetSection extends ModuleSection {
  constructor() {
    super({
      name: "Internet",
      id: "internet",
      method: "internet",
      constants: [
        "emojis",
        "domainSuffixs",
        "httpStatus",
        "httpMethods",
        "protocols",
        "oauthProviders",
        "locales",
        "emailProviders",
        "browsers",
      ],
      options: [
        new Browser(),
        new DomainName(),
        new DomainSuffix(),
        new Email(),
        new EmailProvider(),
        new Emoji(),
        new HttpMethod(),
        new HttpStatusCode(),
        new Ip(),
        new Ipv4(),
        new Ipv6(),
        new Locale(),
        new Mac(),
        new OauthProvider(),
        new Password(),
        new Port(),
        new Protocol(),
        new Url(),
        new UserAgent(),
        new Username(),
      ],
    })
  }
}
