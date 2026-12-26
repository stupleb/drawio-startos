import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '33.0.9:0',
  releaseNotes: {
    en_US:
      'Updated draw.io to 33.0.9. draw.io now uses about a third less memory. Full list of changes: https://github.com/jgraph/drawio/blob/v33.0.9/ChangeLog',
    es_ES:
      'draw.io actualizado a 33.0.9. draw.io ahora usa alrededor de un tercio menos de memoria. Lista completa de cambios: https://github.com/jgraph/drawio/blob/v33.0.9/ChangeLog',
    de_DE:
      'draw.io auf 33.0.9 aktualisiert. draw.io braucht jetzt etwa ein Drittel weniger Arbeitsspeicher. Vollständige Liste der Änderungen: https://github.com/jgraph/drawio/blob/v33.0.9/ChangeLog',
    pl_PL:
      'Zaktualizowano draw.io do 33.0.9. draw.io zużywa teraz o około jedną trzecią mniej pamięci. Pełna lista zmian: https://github.com/jgraph/drawio/blob/v33.0.9/ChangeLog',
    fr_FR:
      'draw.io mis à jour vers la version 33.0.9. draw.io utilise désormais environ un tiers de mémoire en moins. Liste complète des changements : https://github.com/jgraph/drawio/blob/v33.0.9/ChangeLog',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
