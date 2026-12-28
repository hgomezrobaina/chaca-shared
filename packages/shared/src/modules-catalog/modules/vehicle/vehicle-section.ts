import { Bicycle } from "./bicycle"
import { Fuel } from "./fuel"
import { Manufacturer } from "./manufacturer"
import { Model } from "./model"
import { Type } from "./type"
import { Vehicle } from "./vehicle"
import { Vin } from "./vin"
import { ModuleSection } from "../../module-section"

export class VehicleSection extends ModuleSection {
  constructor() {
    super({
      name: "Vehicle",
      id: "vehicle",
      method: "vehicle",
      constants: ["manufacturers", "models", "wmi", "bicycles", "fuels", "vehicleTypes"],
      options: [
        new Bicycle(),
        new Fuel(),
        new Manufacturer(),
        new Model(),
        new Type(),
        new Vehicle(),
        new Vin(),
      ],
    })
  }
}
