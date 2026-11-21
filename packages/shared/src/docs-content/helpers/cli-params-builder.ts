import { Param, ParamsTable } from "@chacajs/content-model"

/** Presenta los parámetros de un comando del CLI con el prefijo `--` y el alias con `-`. */
export class CliParamsBuilder {
  static build(params: Param[]): ParamsTable {
    return new ParamsTable(
      params.map((param) => {
        return {
          ...param,
          name: `--${param.name}`,
          alias: param.alias ? `-${param.alias}` : undefined,
        }
      }),
    )
  }
}
