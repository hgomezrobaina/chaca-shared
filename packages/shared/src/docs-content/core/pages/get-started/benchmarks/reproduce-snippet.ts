import { CodeLanguage, CodeSnippet } from "../../../../../content-model"

const code = `
npm run build:lib
CHACA_BENCH_TARGET=dist npm run bench:competitors
CHACA_BENCH_TARGET=dist npm run bench:uniqueness 10000
CHACA_BENCH_TARGET=dist npm run bench:competitors:size
`

/** Las órdenes exactas de `tasks.md` §3.2-3.4, sobre `dist` para medir a Chaca como un paquete
 * instalado, igual que a los tres competidores. */
export const REPRODUCE_SNIPPET_BLOCK = new CodeSnippet({ code, language: CodeLanguage.Bash })
