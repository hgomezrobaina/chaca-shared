import {
  COMMON_TYPES,
  DocContent,
  Heading,
  HeadingLevel,
  Param,
  Text,
} from "@chacajs/content-model"
import { TryResult } from "../../content/try-result"
import { COMMON_PARAMS } from "./image/domain/params"
import { ModulePage } from "./module-page"

interface ImageMethod {
  method: string
  apiId: string
}

const METHODS: ImageMethod[] = [
  { apiId: "food", method: "food" },
  { apiId: "event", method: "event" },
  { apiId: "wallpaper", method: "wallpaper" },
  { apiId: "architecture", method: "architecture" },
  { apiId: "nature", method: "nature" },
  { apiId: "fashion", method: "fashion" },
  { apiId: "film", method: "film" },
  { apiId: "people", method: "people" },
  { apiId: "health", method: "health" },
  { apiId: "house", method: "house" },
  { apiId: "street", method: "street" },
  { apiId: "animal", method: "animal" },
  { apiId: "spiritual", method: "spiritual" },
  { apiId: "travel", method: "travel" },
  { apiId: "art", method: "art" },
  { apiId: "history", method: "history" },
  { apiId: "sport", method: "sport" },
  { apiId: "3d", method: "threeDimension" },
]

export const IMAGE_METHODS: Heading[] = METHODS.map((m) => {
  return new Heading({
    level: HeadingLevel.Two,
    id: m.apiId,
    title: { en: m.method, es: m.method },
    code: true,
  })
})

export const CATEGORY = new Heading({
  level: HeadingLevel.Two,
  id: "category",
  title: { en: "category", es: "category" },
  code: true,
})

export const ANIMATED_AVATAR = new Heading({
  level: HeadingLevel.Two,
  id: "animated_avatar",
  title: { en: "animatedAvatar", es: "animatedAvatar" },
  code: true,
})

const CATEGORY_PARAM: Param = {
  name: "category",
  description: [new Text({ es: "Categoría de la imagen", en: "Image category" })],
  params: [],
  required: false,
  types: [COMMON_TYPES.STRING],
}

export class ImagePage extends ModulePage {
  constructor() {
    super({
      slug: "image",
      apiId: "image",
      title: { en: "Image", es: "Image" },
      result: TryResult.Image,
    })
  }

  content(): DocContent {
    return new DocContent([
      ...IMAGE_METHODS.flatMap((heading) => {
        return this.method({ heading: heading, code: null, params: COMMON_PARAMS })
      }),
      ...this.method({ heading: CATEGORY, code: null, params: [...COMMON_PARAMS, CATEGORY_PARAM] }),
      ...this.method({ heading: ANIMATED_AVATAR, code: null, params: [] }),
    ])
  }
}

export const IMAGE = new ImagePage()
