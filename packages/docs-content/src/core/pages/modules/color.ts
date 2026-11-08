import { DocContent, Heading, HeadingLevel } from "@chacajs/content-model"
import { ModulePage } from "./module-page"
import { CMYK_PARAMS, CYMK_CODE } from "./color/domain/cmyk"
import {
  COLOR_BY_CSS_COLOR_SPACE_CODE,
  COLOR_BY_CSS_COLOR_SPACE_PARAMS,
} from "./color/domain/color-by-css-color-space"
import { CSS_SUPPORTED_FUNCTION_CODE } from "./color/domain/css-supported-function"
import { CSS_SUPPORTED_SPACE_CODE } from "./color/domain/css-supported-space"
import { HSL_CODE, HSL_PARAMS } from "./color/domain/hsl"
import { HUMAN_CODE } from "./color/domain/human"
import { HWB_CODE, HWB_PARAMS } from "./color/domain/hwb"
import { LCH_CODE, LCH_PARAMS } from "./color/domain/lch"
import { RGB_CODE, RGB_PARAMS } from "./color/domain/rgb"

export const CSS_SUPPORTED_FUNCTION = new Heading({
  level: HeadingLevel.Two,
  id: "css_supported_function",
  title: { en: "cssSupportedFunction", es: "cssSupportedFunction" },
  code: true,
})

export const CSS_SUPPORTED_SPACE = new Heading({
  level: HeadingLevel.Two,
  id: "css_supported_space",
  title: { en: "cssSupportedSpace", es: "cssSupportedSpace" },
  code: true,
})

export const RGB = new Heading({
  level: HeadingLevel.Two,
  id: "rgb",
  title: { en: "rgb", es: "rgb" },
  code: true,
})

export const CMYK = new Heading({
  level: HeadingLevel.Two,
  id: "cmyk",
  title: { en: "cymk", es: "cymk" },
  code: true,
})

export const HSL = new Heading({
  level: HeadingLevel.Two,
  id: "hsl",
  title: { en: "hsl", es: "hsl" },
  code: true,
})

export const HWB = new Heading({
  level: HeadingLevel.Two,
  id: "hwb",
  title: { en: "hwb", es: "hwb" },
  code: true,
})

export const LCH = new Heading({
  level: HeadingLevel.Two,
  id: "lch",
  title: { en: "lch", es: "lch" },
  code: true,
})

export const COLOR_BY_CSS_COLOR_SPACE = new Heading({
  level: HeadingLevel.Two,
  id: "color_by_css_color_space",
  title: { en: "colorByCssColorSpace", es: "colorByCssColorSpace" },
  code: true,
})

export const HUMAN = new Heading({
  level: HeadingLevel.Two,
  id: "human",
  title: { en: "human", es: "human" },
  code: true,
})

export class ColorPage extends ModulePage {
  constructor() {
    super({ slug: "color", apiId: "color", title: { en: "Color", es: "Color" } })
  }

  content(): DocContent {
    return new DocContent([
      ...this.method({
        heading: CSS_SUPPORTED_FUNCTION,
        code: CSS_SUPPORTED_FUNCTION_CODE,
        params: [],
      }),
      ...this.method({ heading: CSS_SUPPORTED_SPACE, code: CSS_SUPPORTED_SPACE_CODE, params: [] }),
      ...this.method({ heading: RGB, code: RGB_CODE, params: RGB_PARAMS }),
      ...this.method({ heading: CMYK, code: CYMK_CODE, params: CMYK_PARAMS }),
      ...this.method({ heading: HSL, code: HSL_CODE, params: HSL_PARAMS }),
      ...this.method({ heading: HWB, code: HWB_CODE, params: HWB_PARAMS }),
      ...this.method({ heading: LCH, code: LCH_CODE, params: LCH_PARAMS }),
      ...this.method({
        heading: COLOR_BY_CSS_COLOR_SPACE,
        code: COLOR_BY_CSS_COLOR_SPACE_CODE,
        params: COLOR_BY_CSS_COLOR_SPACE_PARAMS,
      }),
      ...this.method({ heading: HUMAN, code: HUMAN_CODE, params: [] }),
    ])
  }
}

export const COLOR = new ColorPage()
