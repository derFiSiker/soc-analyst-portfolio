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

```bash
cd lab/fallakten/00-002

# Trockenlauf (nur Befehle anzeigen, keine Pakete senden)
DRY_RUN=1 bash attack/nd-002-port-discovery.sh

# Loop mit manueller Dashboard-Prüfung
./run-loop.sh --loop L2 --attack attack/nd-002-port-discovery.sh \
  --verify manual --rule-id 100111 --note "Baseline vor Regel"

# Loop mit automatischer Indexer-Abfrage
export WAZUH_INDEXER_USER='...' WAZUH_INDEXER_PASS='...'
./run-loop.sh --loop L2 --attack attack/nd-002-port-discovery.sh \
  --verify api --rule-id 100111 --expect hit

# Negativtest (kein Alert erwartet)
./run-loop.sh --loop L2 --attack attack/nd-002-port-discovery.sh \
  --verify api --rule-id 100111 --expect miss --note "Admin-Traffic, kein Scan"
```

`run-loop.sh` schreibt:

- `loop-log.md` — append-only Nachweis (Ergebnis, Zeitfenster, Regel-ID)
- `runs/<run-id>/attack-output.txt`, `result.json`, ggf. `query.json` und `verify-response.json`

`runs/` ist gitignored. Kuratierte, geprüfte Auszüge kommen später nach
`docs/fallakten/evidence/00-002/`.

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

## Regeln

Regeln liegen unter `detection/` und werden mit
`python3 lab/tools/validate_detection.py` geprüft. Status `DRAFT` heißt: noch
nicht gegen echte Telemetrie getestet.
