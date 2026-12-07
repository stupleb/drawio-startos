import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '32.8.2:0',
  releaseNotes: {
    en_US:
      'Updated draw.io to 32.8.2, which keeps shapes from being dropped into locked or read-only diagrams, draws the grid of PNG exports in their own colors, and hardens the diagram viewer. Full list of changes: https://github.com/jgraph/drawio/blob/v32.8.2/ChangeLog',
    es_ES:
      'draw.io actualizado a 32.8.2, que impide soltar formas en diagramas bloqueados o de solo lectura, dibuja la cuadrícula de las exportaciones PNG en sus propios colores y refuerza el visor de diagramas. Lista completa de cambios: https://github.com/jgraph/drawio/blob/v32.8.2/ChangeLog',
    de_DE:
      'draw.io auf 32.8.2 aktualisiert: Formen lassen sich nicht mehr in gesperrte oder schreibgeschützte Diagramme ziehen, PNG-Exporte zeichnen ihr Raster in ihren eigenen Farben, und der Diagrammbetrachter ist gehärtet. Vollständige Liste der Änderungen: https://github.com/jgraph/drawio/blob/v32.8.2/ChangeLog',
    pl_PL:
      'Zaktualizowano draw.io do 32.8.2, który nie pozwala upuszczać kształtów w zablokowanych lub tylko do odczytu diagramach, rysuje siatkę eksportów PNG w ich własnych kolorach i wzmacnia przeglądarkę diagramów. Pełna lista zmian: https://github.com/jgraph/drawio/blob/v32.8.2/ChangeLog',
    fr_FR:
      'draw.io mis à jour vers la version 32.8.2, qui empêche de déposer des formes dans les diagrammes verrouillés ou en lecture seule, dessine la grille des exports PNG dans leurs propres couleurs et renforce la visionneuse de diagrammes. Liste complète des changements : https://github.com/jgraph/drawio/blob/v32.8.2/ChangeLog',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
