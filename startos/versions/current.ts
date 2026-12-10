import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '32.8.3:0',
  releaseNotes: {
    en_US:
      'Updated draw.io to 32.8.3. Code from File > Embed > HTML loads the viewer from your server, and Visio (VSDX) exports keep more formatting and connector glue. Full list of changes: https://github.com/jgraph/drawio/blob/v32.8.3/ChangeLog',
    es_ES:
      'draw.io actualizado a 32.8.3. El código de Archivo > Insertar > HTML carga el visor desde tu servidor, y las exportaciones a Visio (VSDX) conservan más formato y las conexiones de los conectores. Lista completa de cambios: https://github.com/jgraph/drawio/blob/v32.8.3/ChangeLog',
    de_DE:
      'draw.io auf 32.8.3 aktualisiert. Code aus Datei > Einbetten > HTML lädt den Betrachter von deinem Server, und Visio-Exporte (VSDX) behalten mehr Formatierung und verbundene Verbinder. Vollständige Liste der Änderungen: https://github.com/jgraph/drawio/blob/v32.8.3/ChangeLog',
    pl_PL:
      'Zaktualizowano draw.io do 32.8.3. Kod z Plik > Osadź > HTML ładuje przeglądarkę z twojego serwera, a eksport do Visio (VSDX) zachowuje więcej formatowania i połączeń łączników. Pełna lista zmian: https://github.com/jgraph/drawio/blob/v32.8.3/ChangeLog',
    fr_FR:
      'draw.io mis à jour vers la version 32.8.3. Le code de Fichier > Intégrer > HTML charge la visionneuse depuis votre serveur, et les exports Visio (VSDX) conservent davantage de mise en forme et de connecteurs attachés. Liste complète des changements : https://github.com/jgraph/drawio/blob/v32.8.3/ChangeLog',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
