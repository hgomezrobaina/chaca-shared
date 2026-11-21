import { CodeExample, CodeLanguage } from "../../../../content-model"

const CODE = `modules.image.people({ width: 640, height: 480, category: "sports car" })

// before -> https://lexica.art/api/v1/search?q=sports car&width=640&height=480
// now    -> https://loremflickr.com/640/480/sports,car?lock=482`

export const IMAGE_URL_EXAMPLE = new CodeExample({
  code: CODE,
  language: CodeLanguage.Typescript,
  title: { en: "The url generated now", es: "La url que se genera ahora" },
})
