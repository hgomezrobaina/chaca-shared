# @chacajs/modules-catalog

El catálogo de los módulos de [`chaca`](https://github.com/hgomezrobaina/chaca) que el playground y
la API de chaca ofrecen: 17 secciones, sus módulos, los argumentos de cada uno (con su validación) y
el generador que llama al método real de `chaca`. Un único sitio en vez de copiarlo entre
`chaca-web` y `chaca-web-server`. Depende de [`@chacajs/content-model`](../content-model); declara
`chaca` como `peerDependency`.

## Instalación

```bash
npm install @chacajs/modules-catalog chaca
```

## Uso

```ts
import { ModulesSearcher, ModuleArgumentsValidator } from "@chacajs/modules-catalog"

const searcher = new ModulesSearcher()
const found = searcher.findModule({ section: "internet", module: "password" })

if (found.errors === null) {
  const validator = new ModuleArgumentsValidator()
  const validation = validator.execute({ module: found.data, values: { memorable: true } })
}
```

## Documentación

El spec completo de la extracción está en
[`docs/specs/finished/shared-content-library/`](../../../docs/specs/finished/shared-content-library) en la raíz del
workspace.

## Licencia

MIT
