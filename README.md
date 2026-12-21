# SOC-Analyst-Portfolio — LAB-00

Detection-Engineering- und Purple-Team-Portfolio von Marco Lütkemüller.
Das Repository verbindet eine öffentliche Portfolio-Website mit einer
nachvollziehbaren, dateibasierten Detection- und Fallakten-Pipeline.

> Alle Aktivitäten laufen ausschließlich im autorisierten, isolierten LAB-00
> (`192.168.42.0/24`, Domäne `purpleteamlab.test`). Keine echten Ziele, keine
> Fremdsysteme.

## Repo-Karte

| Pfad | Inhalt |
|---|---|
| `docs/fallakten/` | Veröffentlichte Fallakten als Markdown mit YAML-Front-Matter (Quelle für die Website) |
| `docs/fallakten/evidence/` | Interne Originalbelege je Fallakte und Phase (nicht veröffentlicht) |
| `docs/labor-00/` | Aufbau, Golden Baseline und Validierung von LAB-00 |
| `docs/workflows/` | Übergreifende Workflows (z. B. Vulnerability Scanning) |
| `detection/` | Detection-as-Code: Sigma (kanonisch), Suricata, Wazuh, YARA |
| `lab/` | Ausführbarer Purple-Loop-Harness, Attack-Skripte, Setup-Runbooks, Loop-Log |
| `evidence/` | Kuratierte, geprüfte Belege für eine Veröffentlichung |
| `source/` | React/Vite-Portfolio, Content-Pipeline und IONOS-Static-Build |
| `templates/` | Vorlagen für Fallakten, Reports, Playbooks und Publikationen |
| `scripts/` | PowerShell-Baseline-Checks für LAB-00 |

## LAB-00

| System | Rolle | Adresse |
|---|---|---|
| Kali Linux | Angreifer / Scan-Quelle, Wazuh Agent `006` | `192.168.42.100` |
| Wazuh Manager / Sensor | SIEM, Dashboard, Indexer, Suricata (`ubuntu-wazuh`), Agent `000` | `192.168.42.20` |
| Bob-PC | Windows-Client, Agent `010`, Sysmon-Telemetrie vorhanden | `192.168.42.30` |
| Alice-PC | Windows-Client, Agent `009`; im 2. Lauf ohne Sysmon-Events, danach nachinstalliert | `192.168.42.31` |
| DC-01 | Domain Controller, Agent `011`; im 2. Lauf ohne Sysmon-Events, danach nachinstalliert | `192.168.42.40` |

Domäne: `purpleteamlab.test`. Details: [`docs/labor-00/LABOR-00-GOLDEN-BASELINE.md`](docs/labor-00/LABOR-00-GOLDEN-BASELINE.md).

> **Offener Telemetrie-Nachweis (Stand 21.12.2026):** Am zweiten Messlauf lag Sysmon-Telemetrie nur von Bob-PC vor; DC-01 und Alice-PC lieferten keine Sysmon-Events (kein Kanal `Microsoft-Windows-Sysmon/Operational` im Wazuh-Archiv). Dadurch war die erwartete L3-Regel `92110` im 2. Lauf nicht reproduzierbar. Sysmon wurde danach auf DC-01 und Alice-PC nachinstalliert; der zentrale Nachweis im Wazuh-Archiv und der L3-Re-Run stehen noch aus. Runbook: [`lab/fallakten/00-002/setup/05-dc-restore-sysmon-telemetry.md`](lab/fallakten/00-002/setup/05-dc-restore-sysmon-telemetry.md). Die Agent-IDs wurden nach dem Re-Enrollment aktualisiert; die Loop-Verifikation filtert auf stabile Agent-Namen.

## Fallakten

| Fallakte | Thema | Status |
|---|---|---|
| `00-001` | LAB-00 Foundation | Infrastruktur eingerichtet / Baseline offen |
| `00-002` | Network Discovery & Detection | Baseline + PL-001-Auswertung verifiziert / Sysmon nachinstalliert, zentraler Nachweis und L3-Re-Run ausstehend |

Die Fallakten `00-003` bis `00-006` sind geplant. Die Website zeigt sie als
Platzhalter.

## Purple Loop (PL-001)

Der Purple Loop ist der Kern des Detection Engineerings in diesem Repo:

**Attack → Detect → Lücke finden → Regel schreiben → Re-Run → Beweis sichern**

- Attack-Skripte: `lab/fallakten/00-002/attack/`
- Loop-Runner: `lab/fallakten/00-002/run-loop.sh`
- Nachweis: `lab/fallakten/00-002/loop-log.md`
- Regeln: `detection/` (Sigma = kanonisch, Suricata/Wazuh = lauffähig)

Eine Regel gilt erst als `TESTED`, wenn ein Hit-Run **und** ein Negativ-/FP-Run
im Loop-Log dokumentiert sind. Details: [`detection/README.md`](detection/README.md).

## Website veröffentlichen

Die Website liest die Fallakten direkt aus `docs/fallakten/`:

1. Neue Datei `docs/fallakten/Fallakte NN-NNN.md` mit YAML-Front-Matter anlegen
   (`id`, `number`, `title`, `status`, `date`, …).
2. Optional eine kuratierte DE/EN-Karte in
   `source/client/src/content/portfolioContent.ts` ergänzen.
3. Commit und Push auf `main`. Die IONOS-Deploy-Now-Pipeline baut
   `source/` und veröffentlicht die statische Seite.

Der Manifest-Generator läuft automatisch vor Dev-Server und Build:

```bash
cd source
./node_modules/.bin/pnpm install
./node_modules/.bin/pnpm dev          # lokale Vorschau
./node_modules/.bin/pnpm build:ionos  # statischer Export nach source/ionos-static/
```

`source/ionos-static/` ist ein lokales Build-Artefakt und wird nicht mehr
versioniert; die CI erzeugt es bei jedem Deploy neu.

## Detection validieren

```bash
python3 lab/tools/validate_detection.py
node source/scripts/generate-case-manifest.mjs
node source/scripts/sync-github-case-files.mjs
```

Die GitHub-CI prüft zusätzlich Shell-Syntax und die Synchronität von Manifest
und GitHub-Repo-Kopien.

## Sicherheit

- Keine Zugangsdaten, Tokens, privaten Schlüssel oder Rohlogs einchecken.
- Evidenz vor Veröffentlichung auf IP-Adressen, Hostnamen, personenbezogene
  Daten und sensible Konfiguration prüfen.
- Freigabe-Check: [`evidence/README.md`](evidence/README.md).
