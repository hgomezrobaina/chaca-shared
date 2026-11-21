# @chacajs/content-model

El sistema de clases con el que se escribe todo el contenido de [chaca](https://github.com/hgomezrobaina/chaca):
bloques (`Paragraph`, `CodeExample`, `DataTable`…), nodos en línea (`Bold`, `PageLink`, `Localized`…),
el documento (`DocContent`) y los tipos de i18n (`Languages`, `TranslationConfig`). Es la base de la
que dependen los demás paquetes de [`chaca-shared`](../..): no depende de ninguno.

## Instalación

```bash
npm install @chacajs/content-model
```

## Uso

```ts
import { DocContent, Paragraph, Heading, HeadingLevel, Text } from "@chacajs/content-model"

const content = new DocContent({
  blocks: [
    new Heading({ id: "intro", level: HeadingLevel.H2, text: { en: "Intro", es: "Introducción" } }),
    new Paragraph({ text: [new Text({ en: "Hello", es: "Hola" })] }),
  ],
})
```

## Documentación

El spec completo de la extracción está en
[`docs/specs/finished/shared-content-library/`](../../../docs/specs/finished/shared-content-library) en la raíz del
workspace.

## Licencia

MIT
