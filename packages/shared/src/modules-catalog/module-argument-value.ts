/** Lo que puede valer un argumento de módulo que llega de fuera (HTTP, el playground). */
export type ModuleArgumentValue = string | number | boolean | Date | null

export type ModuleArgumentValues = { [name: string]: ModuleArgumentValue }
