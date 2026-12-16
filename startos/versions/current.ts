import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '32.8.8:0',
  releaseNotes: {
    en_US:
      'Updated draw.io to 32.8.8, with clearer Copy options in the export dialogs and fixes for SVG exports that could freeze the editor. Full list of changes: https://github.com/jgraph/drawio/blob/v32.8.8/ChangeLog',
    es_ES:
      'draw.io actualizado a 32.8.8, con opciones de copia más claras en los diálogos de exportación y correcciones para exportaciones SVG que podían bloquear el editor. Lista completa de cambios: https://github.com/jgraph/drawio/blob/v32.8.8/ChangeLog',
    de_DE:
      'draw.io auf 32.8.8 aktualisiert, mit klareren Kopieroptionen in den Exportdialogen und Korrekturen für SVG-Exporte, die den Editor einfrieren konnten. Vollständige Liste der Änderungen: https://github.com/jgraph/drawio/blob/v32.8.8/ChangeLog',
    pl_PL:
      'Zaktualizowano draw.io do 32.8.8, z czytelniejszymi opcjami kopiowania w oknach eksportu i poprawkami eksportu SVG, który mógł zawiesić edytor. Pełna lista zmian: https://github.com/jgraph/drawio/blob/v32.8.8/ChangeLog',
    fr_FR:
      "draw.io mis à jour vers la version 32.8.8, avec des options de copie plus claires dans les boîtes de dialogue d'export et des corrections pour les exports SVG qui pouvaient bloquer l'éditeur. Liste complète des changements : https://github.com/jgraph/drawio/blob/v32.8.8/ChangeLog",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
