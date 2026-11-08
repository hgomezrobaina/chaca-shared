import { DocContent, Heading, HeadingLevel } from "@chacajs/content-model"
import { ModulePage } from "./module-page"
import {
  BEAR_CODE,
  BIRD_CODE,
  CAT_CODE,
  CETACEAN_CODE,
  COW_CODE,
  CROCODILIA_CODE,
  DOG_CODE,
  FISH_CODE,
  HORSE_CODE,
  INSECT_CODE,
  LION_CODE,
  RABBIT_CODE,
  RODENT_CODE,
  SNAKE_CODE,
  TYPE_CODE,
} from "./animal/domain"

export const DOG = new Heading({
  level: HeadingLevel.Two,
  id: "dog",
  title: { en: "dog", es: "dog" },
  code: true,
})

export const BEAR = new Heading({
  level: HeadingLevel.Two,
  id: "bear",
  title: { en: "bear", es: "bear" },
  code: true,
})

export const BIRD = new Heading({
  level: HeadingLevel.Two,
  id: "bird",
  title: { en: "bird", es: "bird" },
  code: true,
})

export const CAT = new Heading({
  level: HeadingLevel.Two,
  id: "cat",
  title: { en: "cat", es: "cat" },
  code: true,
})

export const CETACEAN = new Heading({
  level: HeadingLevel.Two,
  id: "cetacean",
  title: { en: "cetacean", es: "cetacean" },
  code: true,
})

export const COW = new Heading({
  level: HeadingLevel.Two,
  id: "cow",
  title: { en: "cow", es: "cow" },
  code: true,
})

export const CROCODILIA = new Heading({
  level: HeadingLevel.Two,
  id: "crocodilia",
  title: { en: "crocodilia", es: "crocodilia" },
  code: true,
})

export const FISH = new Heading({
  level: HeadingLevel.Two,
  id: "fish",
  title: { en: "fish", es: "fish" },
  code: true,
})

export const HORSE = new Heading({
  level: HeadingLevel.Two,
  id: "horse",
  title: { en: "horse", es: "horse" },
  code: true,
})

export const INSECT = new Heading({
  level: HeadingLevel.Two,
  id: "insect",
  title: { en: "insect", es: "insect" },
  code: true,
})

export const LION = new Heading({
  level: HeadingLevel.Two,
  id: "lion",
  title: { en: "lion", es: "lion" },
  code: true,
})

export const RABBIT = new Heading({
  level: HeadingLevel.Two,
  id: "rabbit",
  title: { en: "rabbit", es: "rabbit" },
  code: true,
})

export const RODENT = new Heading({
  level: HeadingLevel.Two,
  id: "rodent",
  title: { en: "rodent", es: "rodent" },
  code: true,
})

export const SNAKE = new Heading({
  level: HeadingLevel.Two,
  id: "snake",
  title: { en: "snake", es: "snake" },
  code: true,
})

export const TYPE = new Heading({
  level: HeadingLevel.Two,
  id: "type",
  title: { en: "type", es: "type" },
  code: true,
})

export class AnimalPage extends ModulePage {
  constructor() {
    super({ slug: "animal", apiId: "animal", title: { en: "Animal", es: "Animal" } })
  }

  content(): DocContent {
    return new DocContent([
      ...this.method({ heading: DOG, code: DOG_CODE, params: [] }),
      ...this.method({ heading: BEAR, code: BEAR_CODE, params: [] }),
      ...this.method({ heading: BIRD, code: BIRD_CODE, params: [] }),
      ...this.method({ heading: CAT, code: CAT_CODE, params: [] }),
      ...this.method({ heading: CETACEAN, code: CETACEAN_CODE, params: [] }),
      ...this.method({ heading: COW, code: COW_CODE, params: [] }),
      ...this.method({ heading: CROCODILIA, code: CROCODILIA_CODE, params: [] }),
      ...this.method({ heading: FISH, code: FISH_CODE, params: [] }),
      ...this.method({ heading: HORSE, code: HORSE_CODE, params: [] }),
      ...this.method({ heading: INSECT, code: INSECT_CODE, params: [] }),
      ...this.method({ heading: LION, code: LION_CODE, params: [] }),
      ...this.method({ heading: RABBIT, code: RABBIT_CODE, params: [] }),
      ...this.method({ heading: RODENT, code: RODENT_CODE, params: [] }),
      ...this.method({ heading: SNAKE, code: SNAKE_CODE, params: [] }),
      ...this.method({ heading: TYPE, code: TYPE_CODE, params: [] }),
    ])
  }
}

export const ANIMAL = new AnimalPage()
