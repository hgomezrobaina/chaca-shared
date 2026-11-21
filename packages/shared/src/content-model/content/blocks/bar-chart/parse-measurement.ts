const UNIT_SCALE: Record<string, number> = {
  ns: 1,
  µs: 1_000,
  ms: 1_000_000,
  B: 1,
  KB: 1_000,
  MB: 1_000_000,
  "%": 1,
}

/** Convierte una cifra medida («499 ns», «897,5 KB», «99,90 %») a un número comparable dentro de
 * su propia unidad, para el ancho de una barra. Nunca se compara entre unidades distintas. */
export function parseMeasurement(value: string): number {
  const match = value.replace(",", ".").match(/^([\d.]+)\s*(ns|µs|ms|KB|MB|B|%)$/)

  if (match === null) {
    throw new Error(`Formato de medición desconocido: ${value}`)
  }

  const [, amount, unit] = match

  return Number(amount) * UNIT_SCALE[unit]
}
