import { AddressSection } from "./modules/address/address-section"
import { AnimalSection } from "./modules/animal/animal-section"
import { ColorSection } from "./modules/color/color-section"
import { DatatypeSection } from "./modules/datatype/datatype-section"
import { DateSection } from "./modules/date/date-section"
import { DistributionSection } from "./modules/distribution/distribution-section"
import { FinanceSection } from "./modules/finance/finance-section"
import { IdSection } from "./modules/id/id-section"
import { ImageSection } from "./modules/image/image-section"
import { InternetSection } from "./modules/internet/internet-section"
import { LoremSection } from "./modules/lorem/lorem-section"
import { PersonSection } from "./modules/person/person-section"
import { PhoneSection } from "./modules/phone/phone-section"
import { SystemSection } from "./modules/system/system-section"
import { ScienceSection } from "./modules/science/science-section"
import { VehicleSection } from "./modules/vehicle/vehicle-section"
import { WordSection } from "./modules/word/word-section"
import { ModuleSection } from "./module-section"

/** Las 17 secciones del catálogo, en el orden en que se presentan. */
export const MODULES: ModuleSection[] = [
  new AddressSection(),
  new AnimalSection(),
  new ColorSection(),
  new DatatypeSection(),
  new DateSection(),
  new DistributionSection(),
  new FinanceSection(),
  new IdSection(),
  new ImageSection(),
  new InternetSection(),
  new LoremSection(),
  new PersonSection(),
  new PhoneSection(),
  new SystemSection(),
  new ScienceSection(),
  new VehicleSection(),
  new WordSection(),
]
