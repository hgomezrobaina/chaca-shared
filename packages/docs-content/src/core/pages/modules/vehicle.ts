import { DocContent, Heading, HeadingLevel } from "@chacajs/content-model"
import { ModulePage } from "./module-page"
import { BICYCLE_CODE } from "./vehicle/domain/bicycle"
import { FUEL_CODE } from "./vehicle/domain/fuel"
import { MANUFACTURER_CODE } from "./vehicle/domain/manufacturer"
import { MODEL_CODE } from "./vehicle/domain/model"
import { TYPE_CODE } from "./vehicle/domain/type"
import { VEHICLE_CODE } from "./vehicle/domain/vehicle"
import { VIN_CODE, VIN_PARAMS } from "./vehicle/domain/vin"

export const MANUFACTURER = new Heading({
  level: HeadingLevel.Two,
  id: "manufacturer",
  title: { en: "manufacturer", es: "manufacturer" },
  code: true,
})

export const TYPE = new Heading({
  level: HeadingLevel.Two,
  id: "type",
  title: { en: "type", es: "type" },
  code: true,
})

export const BICYCLE = new Heading({
  level: HeadingLevel.Two,
  id: "bicycle",
  title: { en: "bicycle", es: "bicycle" },
  code: true,
})

export const MODEL = new Heading({
  level: HeadingLevel.Two,
  id: "model",
  title: { en: "model", es: "model" },
  code: true,
})

export const FUEL = new Heading({
  level: HeadingLevel.Two,
  id: "fuel",
  title: { en: "fuel", es: "fuel" },
  code: true,
})

export const VEHICLE_METHOD = new Heading({
  level: HeadingLevel.Two,
  id: "vehicle",
  title: { en: "vehicle", es: "vehicle" },
  code: true,
})

export const VIN = new Heading({
  level: HeadingLevel.Two,
  id: "vin",
  title: { en: "vin", es: "vin" },
  code: true,
})

export class VehiclePage extends ModulePage {
  constructor() {
    super({ slug: "vehicle", apiId: "vehicle", title: { en: "Vehicle", es: "Vehicle" } })
  }

  content(): DocContent {
    return new DocContent([
      ...this.method({ heading: MANUFACTURER, code: MANUFACTURER_CODE, params: [] }),
      ...this.method({ heading: TYPE, code: TYPE_CODE, params: [] }),
      ...this.method({ heading: BICYCLE, code: BICYCLE_CODE, params: [] }),
      ...this.method({ heading: MODEL, code: MODEL_CODE, params: [] }),
      ...this.method({ heading: FUEL, code: FUEL_CODE, params: [] }),
      ...this.method({ heading: VEHICLE_METHOD, code: VEHICLE_CODE, params: [] }),
      ...this.method({ heading: VIN, code: VIN_CODE, params: VIN_PARAMS }),
    ])
  }
}

export const VEHICLE = new VehiclePage()
