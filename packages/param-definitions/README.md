# @chacajs/param-definitions

Qué significa cada parámetro del formulario de exportación de datasets de chaca (csv, json,
python, java, sql, ts, yaml…): etiqueta, descripción y valor por defecto, en los dos idiomas.
Lo comparten la documentación, el blog y el formulario de exportación de `chaca-web`. Depende de
[`@chacajs/content-model`](../content-model).

## Instalación

```bash
npm install @chacajs/param-definitions
```

## Uso

```ts
import { CSV_PARAMS, WEB_SEPARATE } from "@chacajs/param-definitions"

// Los parámetros de un formato concreto, más los que se ofrecen solo en la web (no en la CLI)
const csvFormParams = [...CSV_PARAMS, WEB_SEPARATE]
```

## Documentación

El spec completo de la extracción está en
[`docs/specs/finished/shared-content-library/`](../../../docs/specs/finished/shared-content-library) en la raíz del
workspace.

## Licencia

MIT
