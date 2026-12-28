import { CardinalDirection } from "./cardinal-direction"
import { Country } from "./country"
import { CountryCode } from "./country-code"
import { Latitude } from "./latitude"
import { Longitude } from "./longitude"
import { OrdinalDirection } from "./ordinal-direction"
import { TimeZone } from "./time-zone"
import { ZipCode } from "./zip-code"
import { ModuleSection } from "../../module-section"

export class AddressSection extends ModuleSection {
  constructor() {
    super({
      name: "Address",
      id: "address",
      method: "address",
      constants: [
        "timeZones",
        "countriesCode",
        "countries",
        "cardinalDirections",
        "ordinalDirection",
      ],
      options: [
        new CardinalDirection(),
        new Country(),
        new CountryCode(),
        new Latitude(),
        new Longitude(),
        new OrdinalDirection(),
        new TimeZone(),
        new ZipCode(),
      ],
    })
  }
}
