import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '32.8.0:0',
  releaseNotes: {
    en_US:
      'Updated draw.io to 32.8.0, which adds Layout Settings to the Layout menu. In Nextcloud, Overwrite in the conflict dialog saves your version. Full list of changes: https://github.com/jgraph/drawio/blob/v32.8.0/ChangeLog',
    es_ES:
      'draw.io actualizado a 32.8.0, que añade Configuración del diseño al menú Diseño. En Nextcloud, Sobrescribir en el diálogo de conflicto guarda tu versión. Lista completa de cambios: https://github.com/jgraph/drawio/blob/v32.8.0/ChangeLog',
    de_DE:
      'draw.io auf 32.8.0 aktualisiert, mit Layout-Einstellungen im Menü Layout. In Nextcloud speichert Überschreiben im Konfliktdialog deine Version. Vollständige Liste der Änderungen: https://github.com/jgraph/drawio/blob/v32.8.0/ChangeLog',
    pl_PL:
      'Zaktualizowano draw.io do 32.8.0, który dodaje Ustawienia układu do menu Układ. W Nextcloud opcja Nadpisz w oknie konfliktu zapisuje twoją wersję. Pełna lista zmian: https://github.com/jgraph/drawio/blob/v32.8.0/ChangeLog',
    fr_FR:
      'draw.io mis à jour vers la version 32.8.0, qui ajoute Paramètres de disposition au menu Disposition. Dans Nextcloud, Ecraser dans la boîte de dialogue de conflit enregistre votre version. Liste complète des changements : https://github.com/jgraph/drawio/blob/v32.8.0/ChangeLog',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
