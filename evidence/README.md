# Evidenzverwaltung

Diese Ablage ist für bewusst freigegebene, bereinigte Evidenz bestimmt. Keine Rohlogs, EVTX-Dateien, PCAPs, Passwörter, Tokens, privaten Schlüssel, MAC-Adressen oder privaten Hostpfade einchecken. Interne Originale je Fallakte und Phase liegen unter `docs/fallakten/evidence/` und werden nicht veröffentlicht.

## Struktur

```text
evidence/
├── labor-00/screenshots/
├── labor-00/artifacts/
└── fallakten/<fall-id>/screenshots/ und artifacts/
```

Für die Website freigegebene Dateien werden zusätzlich nach `source/client/public/evidence/<labor-oder-fall-id>/` kopiert und in den Evidenzdaten der jeweiligen Fallseite registriert. Screenshots möglichst als optimierte WebP/JPEG-Vorschau plus optionales Original ablegen. Jeder Eintrag erhält eine stabile ID, Titel, Quelle, Kategorie, tatsächlichen Erstellungszeitpunkt inklusive Zeitzone, technische Aussage, Bildunterschrift und aussagekräftigen Alt-Text. Nicht bekannte Angaben als „nicht dokumentiert“ kennzeichnen.

Die React-Komponente `EvidenceGallery` unterstützt Bilder mit Dialog-Vergrößerung sowie direkte Artefakt-Links und klar markierte Platzhalter für noch fehlende Nachweise. Die ursprünglichen Probe-Screenshots bleiben intern unter `evidence/labor-00/screenshots/`; die bisherigen öffentlichen Probe-Kopien wurden durch die vier aktuellen Aufnahmen vom 04.12.2026 ersetzt. Die ältere Netzwerkdiagramm-Abbildung bleibt ausdrücklich als Entwurf gekennzeichnet. Metadaten und offene Screenshot-/Protokollpunkte werden in `source/client/src/content/evidence.ts` gepflegt. Die vier neuen Aufnahmen sind als vor Veröffentlichung zu prüfen markiert.

## Freigabe-Check

Vor Veröffentlichung Bild und Metadaten auf Zugangsdaten, personenbezogene Daten, interne Adressen, Hostnamen und sensible Konfiguration prüfen. Nur gezielt bereinigte und freigegebene Kopien in die Website übernehmen; die technische Aussage darf durch Bereinigung nicht verfälscht werden.
