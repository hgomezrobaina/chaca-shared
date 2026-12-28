import { Bear } from "./bear"
import { Bird } from "./bird"
import { Cat } from "./cat"
import { Cetacean } from "./cetacean"
import { Cow } from "./cow"
import { Crocodilia } from "./crocodilia"
import { Dog } from "./dog"
import { Fish } from "./fish"
import { Horse } from "./horse"
import { Insect } from "./insect"
import { Lion } from "./lion"
import { Rabbit } from "./rabbit"
import { Rodent } from "./rodent"
import { Snake } from "./snake"
import { Type } from "./type"
import { ModuleSection } from "../../module-section"

export class AnimalSection extends ModuleSection {
  constructor() {
    super({
      name: "Animal",
      id: "animal",
      method: "animal",
      constants: [
        "animalTypes",
        "bears",
        "birds",
        "cats",
        "ceteceans",
        "cows",
        "cocodrilas",
        "dogs",
        "hourses",
        "insects",
        "lions",
        "rabbits",
        "rodents",
        "snakes",
        "fishes",
      ],
      options: [
        new Bear(),
        new Bird(),
        new Cat(),
        new Cetacean(),
        new Cow(),
        new Crocodilia(),
        new Dog(),
        new Fish(),
        new Horse(),
        new Insect(),
        new Lion(),
        new Rabbit(),
        new Rodent(),
        new Snake(),
        new Type(),
      ],
    })
  }
}
