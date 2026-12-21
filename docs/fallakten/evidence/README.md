# Evidenz-Ablage je Fallakte

Ablage für die Originalbelege zu den Evidenzregister-Einträgen (Abschnitt 6) der
Fallakten in `docs/fallakten/`. Die Website zeigt für jeden Eintrag zunächst
einen Platzhalter („Artefakt ausstehend — wird ergänzt“); die echten Dateien
werden erst nach Prüfung veröffentlicht.

## Abgrenzung der Ablagen

| Ablage | Zweck | Veröffentlicht |
|---|---|---|
| `docs/fallakten/evidence/` | Interne Originale bzw. kuratierte Originalauszüge je Fallakte und Phase | Nein |
| `evidence/` | Kuratierte, geprüfte Kopien für Portfolio und Freigabe | Nur nach Prüfung |
| `source/client/public/evidence/` | Tatsächlich von der Website ausgelieferte Dateien | Ja |

Originale bleiben unverändert in dieser Ablage. Für die Website wird eine
bereinigte Kopie erstellt; die technische Aussage darf durch die Bereinigung
nicht verfälscht werden. Der Freigabe-Check steht in `evidence/README.md`.

## Struktur

Eine Ebene pro Fallakte, darunter eine Ebene pro Phase
(`LAB-001…003` in 00-001, `ND-001…004` in 00-002). Für 00-002 kommt der
Purple-Loop-Ordner `PL-001/` für die Verifikations- und Sensorauszüge hinzu:

```text
docs/fallakten/evidence/
├── 00-001/            # Fallakte 00-001 (E-001–E-008)
│   ├── LAB-001/       # Domänenanbindung Alice-PC
│   ├── LAB-002/       # Wazuh-Agent
│   └── LAB-003/       # Sysmon
└── 00-002/            # Fallakte 00-002 (E-001–E-025; aktuell E-014–E-025)
    ├── ND-001/        # Host Discovery
    ├── ND-002/        # Port Discovery
    ├── ND-003/        # Service Discovery
    ├── ND-004/        # DNS & AD Discovery
    └── PL-001/        # Purple-Loop-Verifikation und Sensorauszüge
```

Die Einträge E-001 bis E-013 der Fallakte 00-002 sind historische Vorgängerbelege
aus der ersten Messreihe; die aktuellen Nachweise des zweiten Laufs vom
21.12.2026 liegen als E-014 bis E-025 in den Phasenordnern.

## Namenskonvention

Dateien nach Evidenz-ID benennen, z. B.:

```text
00-002/ND-001/E-014-nd-001-host-discovery.nmap
00-002/ND-003/E-019-nd-003-service-discovery-dc01.nmap
00-002/PL-001/E-025-pl-001-l3-suricata-86601-extract.json
00-001/LAB-002/E-007-wazuh-dienststart.txt
```

## Veröffentlichen (Platzhalter ersetzen)

1. Bereinigte, geprüfte Kopie nach
   `source/client/public/evidence/fallakten/<00-00x>/` kopieren
   (Darstellungsformat WebP/JPEG für Bilder; keine Rohlogs, PCAPs mit
   sensiblen Inhalten, Zugangsdaten oder privaten Hostpfade —
   Freigabe-Check in der Root-Datei `evidence/README.md` beachten).
2. In `source/client/src/pages/CaseFilePage.tsx` den Platzhalter-
   `<div className="casefile-evidence-placeholder">` des Eintrags durch
   `<img src="/evidence/fallakten/<00-00x>/<dateiname>">` ersetzen
   (an der Stelle ist ein Kommentar hinterlegt).
3. `pnpm build:ionos` ausführen und die Detailseite prüfen.

Originale bleiben hier als interne Ablage; veröffentlicht wird nur die
bereinigte Kopie unter `source/client/public/evidence/`.
