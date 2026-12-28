import { Binomial } from "./binomial"
import { Exponential } from "./exponential"
import { Geometric } from "./geometric"
import { LogNormal } from "./log-normal"
import { Normal } from "./normal"
import { Pareto } from "./pareto"
import { Poisson } from "./poisson"
import { Uniform } from "./uniform"
import { ModuleSection } from "../../module-section"

export class DistributionSection extends ModuleSection {
  constructor() {
    super({
      name: "Distribution",
      id: "distribution",
      method: "distribution",
      constants: [],
      options: [
        new Binomial(),
        new Exponential(),
        new Geometric(),
        new LogNormal(),
        new Normal(),
        new Pareto(),
        new Poisson(),
        new Uniform(),
      ],
    })
  }
}
