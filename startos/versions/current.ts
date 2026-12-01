import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '32.7.10:0',
  releaseNotes: {
    en_US:
      'Updated draw.io to 32.7.10. In Nextcloud, Ctrl+S saves without closing the diagram and new blank diagrams are saved; SVG export gains an Optimize option for smaller files. Full list of changes: https://github.com/jgraph/drawio/blob/v32.7.10/ChangeLog',
    es_ES:
      'draw.io actualizado a 32.7.10. En Nextcloud, Ctrl+S guarda sin cerrar el diagrama y los diagramas nuevos en blanco se guardan; la exportación SVG añade la opción Optimizar para archivos más pequeños. Lista completa de cambios: https://github.com/jgraph/drawio/blob/v32.7.10/ChangeLog',
    de_DE:
      'draw.io auf 32.7.10 aktualisiert. In Nextcloud speichert Strg+S, ohne das Diagramm zu schließen, und neue leere Diagramme werden gespeichert; der SVG-Export erhält die Option Optimieren für kleinere Dateien. Vollständige Liste der Änderungen: https://github.com/jgraph/drawio/blob/v32.7.10/ChangeLog',
    pl_PL:
      'Zaktualizowano draw.io do 32.7.10. W Nextcloud Ctrl+S zapisuje bez zamykania diagramu, a nowe puste diagramy są zapisywane; eksport SVG zyskuje opcję Optymalizuj dla mniejszych plików. Pełna lista zmian: https://github.com/jgraph/drawio/blob/v32.7.10/ChangeLog',
    fr_FR:
      "draw.io mis à jour vers la version 32.7.10. Dans Nextcloud, Ctrl+S enregistre sans fermer le diagramme et les nouveaux diagrammes vierges sont enregistrés ; l'export SVG gagne l'option Optimiser pour des fichiers plus petits. Liste complète des changements : https://github.com/jgraph/drawio/blob/v32.7.10/ChangeLog",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
