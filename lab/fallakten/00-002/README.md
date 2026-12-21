# PL-001 — Purple Loop für Fallakte 00-002 (Network Discovery)

Werkzeuge für den Loop **Attack → Detect → Lücke → Regel → Re-Run → Beweis**
zur Fallakte 00-002. Die inhaltliche Doku bleibt in
`docs/fallakten/Fallakte 00-002.md`; hier liegen Skripte, Setup und Loop-Log.

**Portfolio-Stand:** Die ND-001–ND-004-Baseline ist dokumentiert. PL-001 ist
für die erste iterative Detection-Prüfung vorbereitet; bis ein Lauf samt
Re-Run im `loop-log.md` belegt ist, gelten die neuen Regeln als unvalidiert.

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

## Ausführung

Immer im Verzeichnis `lab/fallakten/00-002`:

```bash
# 0) Trockenlauf einzelner Schritte (zeigt nur die Befehle)
DRY_RUN=1 bash attack/nd-002-port-discovery.sh

# 1) Baseline: ND-001 bis ND-004 in einem gemeinsamen Run
./run-all.sh

# 2) Wazuh-Zugang für die Verifikation hinterlegen (einmalig)
cp lab/.wazuh-api.env.example lab/.wazuh-api.env
#   WAZUH_DASHBOARD_PASS=... eintragen (Datei ist gitignored)

# 3) Treffer gegen Wazuh prüfen und Loop-Log ergänzen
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
`lab/.wazuh-api.env`) und prüft standardmäßig nur die Ziel-Agents `007,008,009`
(`TARGET_AGENT_IDS` überschreibbar). Pro Loop entstehen `verify.json`,
`verify-context.json` und `verify-summary.json`; das Ergebnis wird unten an
`loop-log.md` angehängt.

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
| `setup/03-wazuh-agent-localfiles.xml` | localfile-Blöcke für Wazuh-Agent |
| `setup/04-suricata-sensor.md` | Sensor-Runbook |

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
