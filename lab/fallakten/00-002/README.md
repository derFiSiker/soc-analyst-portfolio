# PL-001 — Purple Loop für Fallakte 00-002 (Network Discovery)

Werkzeuge für den Loop **Attack → Detect → Lücke → Regel → Re-Run → Beweis**
zur Fallakte 00-002. Die inhaltliche Doku bleibt in
`docs/fallakten/Fallakte 00-002.md`; hier liegen Skripte, Setup und Loop-Log.

**Telemetrie nachgewiesen, L3-Re-Run belegt:** Im 2. Lauf am 21.12.2026
lieferten DC-01 (`Agent 011`) und Alice-PC (`Agent 009`) keine Sysmon-Events
(nur Bob-PC: `847` Events, `E-021`). Nach der Sysmon-Nachinstallation ist die
zentrale Ankunft im Wazuh-Archiv belegt (`E-026`): Alice-PC ab `11:29Z`,
DC-01 ab `14:51Z`. Der L3-Re-Run (`20261221T153042Z`) löste Regel `92110`
**9×** auf DC-01 aus (`E-027`). Ein einzelner WinRM-Request löste dieselbe
Regel aus (`E-028`, FP), Verbindungen auf `445/tcp`/`389/tcp` nicht
(`E-029`, Negativtest). `92110` ist eine bestehende Wazuh-Regel und nicht
scan-spezifisch; die PL-001-Entwurfsregeln bleiben `DRAFT`.

**Portfolio-Stand:** Die ND-001–ND-004-Baseline wurde am 21.12.2026 erneut
durchgeführt und per Wazuh-API verifiziert (Run `20261221T100751Z`): L1/L2/L4
sind erwartungsgemäße `miss`-Ergebnisse; L3 wich im 2. Lauf wegen fehlender
DC-01-Sysmon-Telemetrie von `hit` ab und wurde im Re-Run `20261221T153042Z`
mit `hit` (9 Treffer) reproduziert. Die Default-Suricata-Regel `86601` erfasste
5 L3-Service-Probe-Alerts auf `ubuntu-wazuh`. Die PL-001-Regeln bleiben
`DRAFT`, bis Tuning (FP) und ein vollständiger Re-Run belegt sind.

## Voraussetzungen

- Kali Linux `192.168.42.100` im Lab-Netz, `nmap`, `dig`, `jq`
- Optional für API-Verifikation: `curl` und Zugangsdaten zum Wazuh-Indexer
- Für L1–L4 Netzwerksensorik: siehe `setup/04-suricata-sensor.md`
- Nur im autorisierten LAB-00 ausführen (`192.168.42.0/24`)

## Loop-Matrix

| Loop | Finding | Attack | Erwartete Detection | Regel |
|---|---|---|---|---|
| L1 | F-001 | `attack/nd-001-host-discovery.sh` | ARP-Sweep | SID `1000001` (reserviert, Sensor nötig) |
| L2 | F-002 | `attack/nd-002-port-discovery.sh` | SYN-Scan | Suricata `1000002`, Wazuh `100111` |
| L3 | F-003 | `attack/nd-003-service-discovery.sh` | WinRM-Probe (FP-Tuning) | Wazuh `100120`/`100121`, Suricata `1000004` |
| L4 | F-004 | `attack/nd-004-dns-discovery.sh` | DNS-/AD-SRV-Abfrage | Suricata `1000003`, Wazuh `100130`–`100132` |

**Testskripte für L3:** `attack/nd-003-fp-winrm.sh` (einzelner WinRM-Request,
FP-Nachweis) und `attack/nd-003-negative.sh` (TCP auf `445/tcp`/`389/tcp`,
Negativtest). Beide laufen ohne `sudo`.

## Ausführung

Immer im Verzeichnis `lab/fallakten/00-002`:

```bash
# 0) Trockenlauf einzelner Schritte (zeigt nur die Befehle)
DRY_RUN=1 bash attack/nd-002-port-discovery.sh

# 1) Baseline: ND-001 bis ND-004 in einem gemeinsamen Run
./run-all.sh

# 2) Nach Sysmon-Nachinstallation auf DC-01/Alice-PC zentrale Telemetrie
#    nachweisen (E-026, erledigt):
#    siehe setup/05-dc-restore-sysmon-telemetry.md
#
# 3) Wazuh-Zugang für die Verifikation hinterlegen (einmalig)
cp lab/.wazuh-api.env.example lab/.wazuh-api.env
#   WAZUH_DASHBOARD_PASS=... eintragen (Datei ist gitignored)

# 4) Treffer gegen Wazuh prüfen und Loop-Log ergänzen
./verify-run.sh
```

`run-all.sh` fragt einmal nach `sudo` (nötig für `nmap -sn`/`-sS`), führt
ND-001 bis ND-004 mit `--verify skip` aus und legt pro Loop einen Ordner an:

```text
runs/<RUN_ID>/
├── PL-001-L1/  attack-output.txt, result.json
├── PL-001-L2/  ...
├── PL-001-L3/  ...
└── PL-001-L4/  ...
```

`verify-run.sh` liest die Zeitfenster aus `result.json`, fragt den
Wazuh-Indexer über das Dashboard-Proxying ab (`/api/console/proxy`, Zugänge in
`lab/.wazuh-api.env`) und filtert standardmäßig auf die stabilen Agent-Namen
`Alice-PC,BOB-PC,DC01` (`TARGET_AGENT_NAMES` bzw. optional `TARGET_AGENT_IDS`
überschreibbar). Zusätzlich fragt es den Sensor `ubuntu-wazuh` an
`/var/log/suricata/eve.json` getrennt ab (`SENSOR_AGENT_NAMES`,
`SENSOR_LOCATION`). Pro Loop entstehen `verify.json` (nur bei Regel-ID),
`verify-context.json`, `verify-sensor.json` und `verify-summary.json`; das
Ergebnis wird unten an `loop-log.md` angehängt. Kontext- und Sensor-Alerts sind
informativ und entscheiden bei Loops ohne Regel-ID nicht über das Ergebnis.

> **L3-Stand:** `run-all.sh` erwartet für L3 weiterhin einen `92110`-Treffer.
> Im 2. Lauf (`20261221T100751Z`) blieb L3 `miss` (Exit 3), weil DC-01 und
> Alice-PC keine Sysmon-Events lieferten. Nach der Sysmon-Nachinstallation ist
> die zentrale Ankunft belegt (`E-026`); der L3-Re-Run (`20261221T153042Z`)
> lieferte `hit` mit 9 Treffern (`E-027`). FP- und Negativtest: `E-028`,
> `E-029`. Die PL-001-Entwurfsregeln bleiben `DRAFT`. Nachweis:
> `setup/05-dc-restore-sysmon-telemetry.md`.

> **Hinweis:** Das Manager-API (`:55000`) liefert keine Alerts. Alerts liegen
> im Indexer (`wazuh-alerts-*`); deshalb der Dashboard-Proxy (oder direkt
> `WAZUH_INDEXER_URL`, falls `:9200` von Kali erreichbar ist).

Einzelne Loops oder manuelle Prüfung bleiben möglich:

```bash
./run-loop.sh --loop L2 --attack attack/nd-002-port-discovery.sh \
  --verify manual --rule-id 100111 --note "manuelle Dashboard-Prüfung"

./run-loop.sh --loop L2 --attack attack/nd-002-port-discovery.sh \
  --verify api --rule-id 100111 --expect hit
```

`run-loop.sh` schreibt:

- `loop-log.md` — append-only Nachweis (Ergebnis, Zeitfenster, Regel-ID)
- `runs/<RUN_ID>/<LOOP_ID>/attack-output.txt`, `result.json`, ggf.
  `query.json` und `verify-response.json`

`runs/` und `lab/.wazuh-api.env` sind gitignored. Kuratierte, geprüfte Auszüge
kommen nach `docs/fallakten/evidence/00-002/`.

## Exit-Codes

| Code | Bedeutung |
|---|---|
| 0 | Erwartung erfüllt |
| 3 | Erwartung verletzt (z. B. `hit` erwartet, `miss` beobachtet) |
| 4 | nicht auswertbar (`inconclusive`/`skipped`) |
| 2 | Aufruffehler |

## Setup (einmalig)

| Datei | Zweck |
|---|---|
| `setup/01-dc-enable-pfirewall-droplog.ps1` | Droplogging auf DC-01 |
| `setup/02-dc-enable-dns-logging.ps1` | DNS-Diagnoseprotokoll auf DC-01 |
| `setup/03-wazuh-agent-localfiles.xml` | localfile-Blöcke für Wazuh-Agent (inkl. Sysmon-eventchannel) |
| `setup/04-suricata-sensor.md` | Sensor-Runbook |
| `setup/05-dc-restore-sysmon-telemetry.md` | Sysmon-Telemetrie auf DC-01/Alice-PC nachweisen und L3-Re-Run vorbereiten |

## Werkzeuge

| Datei | Zweck |
|---|---|
| `run-all.sh` | Baseline ND-001 bis ND-004 in einem gemeinsamen Run |
| `run-loop.sh` | Einzelner Loop inkl. Zeitfenster und Protokoll |
| `verify-run.sh` | API-Verifikation gegen Wazuh + Loop-Log-Eintrag |
| `lab/tools/wazuh_alerts.py` | Indexer-/Dashboard-Abfrage (Alerts) |
| `lab/.wazuh-api.env.example` | Vorlage für die Zugangsdaten |

## Regeln

Regeln liegen unter `detection/` und werden mit
`python3 lab/tools/validate_detection.py` geprüft. Status `DRAFT` heißt: noch
nicht gegen echte Telemetrie getestet.
