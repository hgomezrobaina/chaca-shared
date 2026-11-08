/**
 * Los tipos de argumento que puede declarar un módulo. Son 5, no 6: la web declaraba además
 * `ARGUMENT_TYPE.FLOAT`, pero su config nunca entró en la unión y no tenía ningún uso real — no se
 * trae (verificado: cero coincidencias de `FLOAT` fuera de su propia declaración).
 */
export enum ArgumentType {
  Select = "SELECT",
  Number = "NUMBER",
  Text = "TEXT",
  Date = "DATE",
  Boolean = "BOOLEAN",
}
