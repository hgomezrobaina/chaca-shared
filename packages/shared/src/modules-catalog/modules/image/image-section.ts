import { ThreeD } from "./3d"
import { Animal } from "./animal"
import { Architecture } from "./architecture"
import { Art } from "./art"
import { AnimatedAvatar } from "./animated-avatar"
import { Category } from "./category"
import { Event } from "./event"
import { Fashion } from "./fashion"
import { Film } from "./film"
import { Food } from "./food"
import { Health } from "./health"
import { House } from "./house"
import { History } from "./history"
import { Nature } from "./nature"
import { People } from "./people"
import { Spiritual } from "./spiritual"
import { Sport } from "./sport"
import { Street } from "./street"
import { Travel } from "./travel"
import { Wallpaper } from "./wallpaper"
import { ModuleSection } from "../../module-section"

export class ImageSection extends ModuleSection {
  constructor() {
    super({
      name: "Image",
      id: "image",
      method: "image",
      constants: [],
      options: [
        new ThreeD(),
        new Animal(),
        new Architecture(),
        new Art(),
        new AnimatedAvatar(),
        new Category(),
        new Event(),
        new Fashion(),
        new Film(),
        new Food(),
        new Health(),
        new House(),
        new History(),
        new Nature(),
        new People(),
        new Spiritual(),
        new Sport(),
        new Street(),
        new Travel(),
        new Wallpaper(),
      ],
    })
  }
}
