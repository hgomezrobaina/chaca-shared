import { DocContent, Heading, HeadingLevel } from "@chacajs/content-model"
import { ModulePage } from "./module-page"
import { CARDINAL_DIRECTION_CODE } from "./address/domain/cardinal"
import { COUNTRY_CODE as COUNTRY_CODE_DATA, COUNTRY_PARAMS } from "./address/domain/country"
import { COUNTRY_CODE_CODE } from "./address/domain/country-code"
import { LATITUDE_CODE, LATITUDE_PARAMS } from "./address/domain/latitude"
import { LONGITUDE_CODE, LONGITUDE_PARAMS } from "./address/domain/longitude"
import { ORDINAL_DIRECTION_CODE } from "./address/domain/ordinal-direction"
import { TIME_ZONE_CODE } from "./address/domain/time-zone"
import { ZIP_CODE_CODE } from "./address/domain/zip"
import { ZIP_PARAMS } from "./address/domain/zip-params"

export const ZIP_CODE = new Heading({
  level: HeadingLevel.Two,
  id: "zip_code",
  title: { en: "zipCode", es: "zipCode" },
  code: true,
})

export const TIME_ZONE = new Heading({
  level: HeadingLevel.Two,
  id: "time_zone",
  title: { en: "timeZone", es: "timeZone" },
  code: true,
})

export const CARDINAL_DIRECTION = new Heading({
  level: HeadingLevel.Two,
  id: "cardinal_direction",
  title: { en: "cardinalDirection", es: "cardinalDirection" },
  code: true,
})

export const COUNTRY = new Heading({
  level: HeadingLevel.Two,
  id: "country",
  title: { en: "country", es: "country" },
  code: true,
})

export const COUNTRY_CODE = new Heading({
  level: HeadingLevel.Two,
  id: "country_code",
  title: { en: "countryCode", es: "countryCode" },
  code: true,
})

export const ORDINAL_DIRECTION = new Heading({
  level: HeadingLevel.Two,
  id: "ordinal_direction",
  title: { en: "ordinalDirection", es: "ordinalDirection" },
  code: true,
})

export const LONGITUDE = new Heading({
  level: HeadingLevel.Two,
  id: "longitude",
  title: { en: "longitude", es: "longitude" },
  code: true,
})

export const LATITUDE = new Heading({
  level: HeadingLevel.Two,
  id: "latitude",
  title: { en: "latitude", es: "latitude" },
  code: true,
})

export class AddressPage extends ModulePage {
  constructor() {
    super({ slug: "address", apiId: "address", title: { en: "Address", es: "Address" } })
  }

  content(): DocContent {
    return new DocContent([
      ...this.method({ heading: ZIP_CODE, code: ZIP_CODE_CODE, params: ZIP_PARAMS }),
      ...this.method({ heading: TIME_ZONE, code: TIME_ZONE_CODE, params: [] }),
      ...this.method({ heading: CARDINAL_DIRECTION, code: CARDINAL_DIRECTION_CODE, params: [] }),
      ...this.method({ heading: COUNTRY, code: COUNTRY_CODE_DATA, params: COUNTRY_PARAMS }),
      ...this.method({ heading: COUNTRY_CODE, code: COUNTRY_CODE_CODE, params: [] }),
      ...this.method({ heading: ORDINAL_DIRECTION, code: ORDINAL_DIRECTION_CODE, params: [] }),
      ...this.method({ heading: LONGITUDE, code: LONGITUDE_CODE, params: LONGITUDE_PARAMS }),
      ...this.method({ heading: LATITUDE, code: LATITUDE_CODE, params: LATITUDE_PARAMS }),
    ])
  }
}

export const ADDRESS = new AddressPage()
