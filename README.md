# chaca-shared

Lo que [chaca](https://github.com/hgomezrobaina/chaca) comparte entre sus repos: el contenido (el
sistema de clases, el catálogo de módulos, la documentación y los posts del blog) y la marca (tokens,
tema, logo y fuentes), en un único sitio en vez de copiados entre `chaca-web`, `chaca-web-server`,
`chaca-backoffice` y `chaca-videos`.

Dos paquetes publicados por separado bajo el scope [`@chacajs`](https://www.npmjs.com/org/chacajs).
Specs: [`shared-content-library`](../docs/specs/finished/9994-shared-content-library) y
[`single-shared-package`](../docs/specs/finished/9989-single-shared-package) (el contenido) y
[`brand-rollout`](../docs/specs/finished/9988-brand-rollout) (la marca), en la raíz del workspace.

## Paquetes

| Paquete                                | Qué es                                                                                                                                                                                                | Depende de                    |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| [`@chacajs/shared`](./packages/shared) | El contenido compartido: el modelo de clases, los parámetros de exportación, el catálogo de módulos, la documentación y el blog.                                                                      | `chaca` como `peerDependency` |
| [`@chacajs/brand`](./packages/brand)   | La marca para el código: roles de color en claro y oscuro, tipografía, tema, logo, fuentes y constantes de correo, más el plugin de Vite del tema. Lo generado se commitea a partir de `chaca-brand`. | —                             |

Los dos son independientes: `brand` no importa nada de `shared` y no toca el DOM salvo en
`ThemeController` (lo hace cumplir el lint).

## Desarrollo

```bash
npm install
npm run build         # tsup en los dos paquetes
npm run typecheck     # tsc --noEmit en los dos
npm run lint
npm run test
npm run check:exports # attw --pack: verifica el empaquetado dual CJS/ESM
```

Los consumidores usan los paquetes por ruta local mientras se desarrolla
(`file:../chaca-shared/packages/<paquete>`). El día del lanzamiento cambian a la versión publicada.

## Publicar

Lo hace quien mantiene el repo, no un agente. Cada paquete se versiona y se publica por separado,
con un tag `<paquete>@<versión>` donde `<paquete>` es la carpeta de `packages/`:

```bash
# 1. Subir la versión en packages/<paquete>/package.json y anotarla en su CHANGELOG.md; commit a main.
# 2. Crear y empujar el tag:
git tag shared@1.0.2 && git push origin shared@1.0.2
git tag brand@1.0.0 && git push origin brand@1.0.0
```

El workflow [`publish.yml`](./.github/workflows/publish.yml) se dispara con cualquier tag `*@*`:
comprueba que el commit esté en `main`, que el tag tenga la forma `<paquete>@<versión>` y que la
versión sea la de `packages/<paquete>/package.json`, corre build, typecheck, lint, tests y
`check:exports` sobre todo el workspace, y publica solo ese paquete con `--provenance` (OIDC, sin
`NPM_TOKEN`). Los tags `v*` anteriores son la historia de `@chacajs/shared` y ya no publican nada.

**Un paquete nuevo** no se puede publicar por OIDC la primera vez: npm solo deja configurar el
publicador de confianza de un paquete que ya existe. La primera versión de `@chacajs/brand` se
publica a mano (`npm publish --workspace=packages/brand --access public`) y después se configura el
publicador de confianza para las siguientes.

### Regenerar `@chacajs/brand`

El paquete commitea lo generado y la CI no tiene `chaca-brand` al lado, así que la comprobación es
local:

```bash
npm run generate --workspace=packages/brand        # regenera src/generated, css y assets
npm run check:generated --workspace=packages/brand # falla si lo commiteado se desvió
```
