import {
  Information,
  InformationType,
  InlineCode,
  Paragraph,
  Text,
} from "../../../../content-model"

export const EXPORT_WARNING = new Information({
  type: InformationType.Warning,
  title: { en: "export in the browser", es: "export en el navegador" },
  blocks: [
    new Paragraph([
      new InlineCode("export"),
      new Text({
        en: " (which writes files to disk) is not available in the browser build and throws a descriptive error pointing you to ",
        es: " (que escribe archivos en disco) no está disponible en el build de navegador y lanza un error descriptivo que te dirige a ",
      }),
      new InlineCode("transform"),
      new Text({
        en: ". In Node, ",
        es: ". En Node, ",
      }),
      new InlineCode("export"),
      new Text({
        en: " keeps working exactly as before.",
        es: " sigue funcionando exactamente igual que antes.",
      }),
    ]),
  ],
})
