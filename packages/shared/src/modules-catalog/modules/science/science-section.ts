import { PeriodicTableElement } from "./periodic-table-element"
import { Unit } from "./unit"
import { ModuleSection } from "../../module-section"

export class ScienceSection extends ModuleSection {
  constructor() {
    super({
      name: "Science",
      id: "science",
      method: "science",
      constants: ["units", "periodicTableElements", "unitNames", "elementNames"],
      options: [new PeriodicTableElement(), new Unit()],
    })
  }
}
