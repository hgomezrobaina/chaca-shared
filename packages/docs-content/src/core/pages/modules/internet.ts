import { DocContent, Heading, HeadingLevel } from "@chacajs/content-model"
import { ModulePage } from "./module-page"
import { BROWSER_CODE } from "./internet/domain/browser"
import { DOMAIN_NAME_CODE } from "./internet/domain/domain-name"
import { DOMAIN_SUFFIX_CODE } from "./internet/domain/domain-suffix"
import { EMAIL_CODE, EMAIL_PARAMS } from "./internet/domain/email"
import { EMAIL_PROVIDER_CODE } from "./internet/domain/email-provider"
import { EMOJI_CODE, EMOJI_PARAMS } from "./internet/domain/emoji"
import { HTTP_METHOD_CODE } from "./internet/domain/http-method"
import { HTTP_STATUS_CODE_CODE } from "./internet/domain/http-status-code"
import { IP_CODE } from "./internet/domain/ip"
import { IPV4_CODE } from "./internet/domain/ipv4"
import { IPV6_CODE } from "./internet/domain/ipv6"
import { LOCALE_CODE } from "./internet/domain/locale"
import { MAC_CODE } from "./internet/domain/mac"
import { OAUTH_PROVIDER_CODE } from "./internet/domain/oauth-provider"
import { PASSWORD_CODE, PASSWORD_PARAMS } from "./internet/domain/password"
import { PORT_CODE } from "./internet/domain/port"
import { PROTOCOL_CODE } from "./internet/domain/protocol"
import { URL_CODE } from "./internet/domain/url"
import { USER_AGENT_CODE } from "./internet/domain/user-agent"
import { USERNAME_CODE, USERNAME_PARAMS } from "./internet/domain/username"

export const BROWSER_TITLE = new Heading({
  level: HeadingLevel.Two,
  id: "browser",
  title: { en: "browser", es: "browser" },
  code: true,
})

export const DOMAIN_NAME_TITLE = new Heading({
  level: HeadingLevel.Two,
  id: "domain_name",
  title: { en: "domainName", es: "domainName" },
  code: true,
})

export const DOMAIN_SUFFIX = new Heading({
  level: HeadingLevel.Two,
  id: "domain_suffix",
  title: { en: "domainSuffix", es: "domainSuffix" },
  code: true,
})

export const EMAIL = new Heading({
  level: HeadingLevel.Two,
  id: "email",
  title: { en: "email", es: "email" },
  code: true,
})

export const LOCALE = new Heading({
  level: HeadingLevel.Two,
  id: "locale",
  title: { en: "locale", es: "locale" },
  code: true,
})

export const PORT = new Heading({
  level: HeadingLevel.Two,
  id: "port",
  title: { en: "port", es: "port" },
  code: true,
})

export const PROTOCOL = new Heading({
  level: HeadingLevel.Two,
  id: "protocol",
  title: { en: "title", es: "title" },
  code: true,
})

export const EMAIL_PROVIDER = new Heading({
  level: HeadingLevel.Two,
  id: "email_provider",
  title: { en: "emailProvider", es: "emailProvider" },
  code: true,
})

export const PASSWORD = new Heading({
  level: HeadingLevel.Two,
  id: "password",
  title: { en: "password", es: "password" },
  code: true,
})

export const MAC = new Heading({
  level: HeadingLevel.Two,
  id: "mac",
  title: { en: "mac", es: "mac" },
  code: true,
})

export const URL = new Heading({
  level: HeadingLevel.Two,
  id: "url",
  title: { en: "url", es: "url" },
  code: true,
})

export const HTTP_METHOD = new Heading({
  level: HeadingLevel.Two,
  id: "http_method",
  title: { en: "httpMethod", es: "httpMethod" },
  code: true,
})

export const OAUTH_PROVIDER = new Heading({
  level: HeadingLevel.Two,
  id: "oauth_provider",
  title: { en: "oauthProvider", es: "oauthProvider" },
  code: true,
})

export const USER_AGENT = new Heading({
  level: HeadingLevel.Two,
  id: "user_agent",
  title: { en: "user_agent", es: "user_agent" },
  code: true,
})

export const USERNAME = new Heading({
  level: HeadingLevel.Two,
  id: "username",
  title: { en: "username", es: "username" },
  code: true,
})

export const HTTP_STATUS_CODE = new Heading({
  level: HeadingLevel.Two,
  id: "http_status_code",
  title: { en: "httpStatusCode", es: "httpStatusCode" },
  code: true,
})

export const IPV4 = new Heading({
  level: HeadingLevel.Two,
  id: "ipv4",
  title: { en: "ipv4", es: "ipv4" },
  code: true,
})

export const IPV6 = new Heading({
  level: HeadingLevel.Two,
  id: "ipv6",
  title: { en: "ipv6", es: "ipv6" },
  code: true,
})

export const EMOJI = new Heading({
  level: HeadingLevel.Two,
  id: "emoji",
  title: { en: "emoji", es: "emoji" },
  code: true,
})

export const IP = new Heading({
  level: HeadingLevel.Two,
  id: "ip",
  title: { en: "ip", es: "ip" },
  code: true,
})

export class InternetPage extends ModulePage {
  constructor() {
    super({ slug: "internet", apiId: "internet", title: { en: "Internet", es: "Internet" } })
  }

  content(): DocContent {
    return new DocContent([
      ...this.method({ heading: BROWSER_TITLE, code: BROWSER_CODE, params: [] }),
      ...this.method({ heading: DOMAIN_NAME_TITLE, code: DOMAIN_NAME_CODE, params: [] }),
      ...this.method({ heading: DOMAIN_SUFFIX, code: DOMAIN_SUFFIX_CODE, params: [] }),
      ...this.method({ heading: EMAIL, code: EMAIL_CODE, params: EMAIL_PARAMS }),
      ...this.method({ heading: LOCALE, code: LOCALE_CODE, params: [] }),
      ...this.method({ heading: PORT, code: PORT_CODE, params: [] }),
      ...this.method({ heading: PROTOCOL, code: PROTOCOL_CODE, params: [] }),
      ...this.method({ heading: EMAIL_PROVIDER, code: EMAIL_PROVIDER_CODE, params: [] }),
      ...this.method({ heading: PASSWORD, code: PASSWORD_CODE, params: PASSWORD_PARAMS }),
      ...this.method({ heading: MAC, code: MAC_CODE, params: [] }),
      ...this.method({ heading: URL, code: URL_CODE, params: [] }),
      ...this.method({ heading: HTTP_METHOD, code: HTTP_METHOD_CODE, params: [] }),
      ...this.method({ heading: OAUTH_PROVIDER, code: OAUTH_PROVIDER_CODE, params: [] }),
      ...this.method({ heading: USER_AGENT, code: USER_AGENT_CODE, params: [] }),
      ...this.method({ heading: USERNAME, code: USERNAME_CODE, params: USERNAME_PARAMS }),
      ...this.method({ heading: HTTP_STATUS_CODE, code: HTTP_STATUS_CODE_CODE, params: [] }),
      ...this.method({ heading: IPV4, code: IPV4_CODE, params: [] }),
      ...this.method({ heading: IPV6, code: IPV6_CODE, params: [] }),
      ...this.method({ heading: EMOJI, code: EMOJI_CODE, params: EMOJI_PARAMS }),
      ...this.method({ heading: IP, code: IP_CODE, params: [] }),
    ])
  }
}

export const INTERNET = new InternetPage()
