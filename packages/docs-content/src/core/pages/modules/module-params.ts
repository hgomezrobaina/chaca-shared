import { CommonType, Param, Text } from "@chacajs/content-model"
import { ArgumentConfig, ArgumentType, MODULES } from "@chacajs/modules-catalog"

interface Props {
  section: string
  module: string
}

/**
 * Los parámetros de un método de la documentación, leídos del catálogo en vez de repetidos a
 * mano: `@chacajs/modules-catalog` ya tiene el nombre, la descripción, el tipo y el valor por
 * defecto de cada uno.
 */
export function paramsFor({ section, module }: Props): Param[] {
  const found = MODULES.find((candidate) => {
    return candidate.id === section
  })?.options.find((candidate) => {
    return candidate.id === module
  })

  if (!found) {
    throw new Error(`${section}.${module} no está en el catálogo`)
  }

  return found.args.map((argument) => {
    return {
      name: argument.name,
      description: [new Text(argument.description)],
      params: [],
      required: false,
      types: types(argument.config),
      default: argument.config.default,
    }
  })
}

function types(config: ArgumentConfig): string[] {
  if (config.type === ArgumentType.Select) {
    return config.values.map((value) => {
      return `'${value}'`
    })
  } else if (config.type === ArgumentType.Number) {
    return [CommonType.Number]
  } else if (config.type === ArgumentType.Text) {
    return [CommonType.String]
  } else if (config.type === ArgumentType.Date) {
    return [CommonType.Date]
  } else {
    return [CommonType.Boolean]
  }
}
