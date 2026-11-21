/**
 * Lo que puede devolver un módulo de `chaca`. Son estos seis tipos, verificados contra la firma
 * real de cada uno de los 145 métodos públicos — 123 `string`, 15 `number`, 2 `Date`, 1 `boolean`,
 * 1 `bigint` y 1 `number[][]` (`datatype.matrix`, la única que devuelve una matriz).
 *
 * *(Corrección 2026-11-08: la cuenta original, hecha al diseñar, decía «cinco tipos» y no incluía
 * `matrix`; se verificó entonces leyendo las firmas, pero no se intentó compilar contra ellas de
 * verdad. Al escribir el `generate()` de cada módulo, `tsc` lo encontró.)*
 */
export type ModuleValue = string | number | bigint | boolean | Date | number[][]
