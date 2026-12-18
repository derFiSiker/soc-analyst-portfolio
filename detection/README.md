# Detection-as-Code — PL-001 (Fallakte 00-002)

Alle Regeln liegen hier als Datei, nicht im Dashboard. Der Loop-Log der
zugehörigen Fallakte dokumentiert jeden Run (Attacke → erwartete Detection →
Ergebnis). Eine Regel ist erst `TESTED`, wenn ein Eintrag im Loop-Log das
belegt.

## Regelindex

| ID | Typ | Loop | Beschreibung | Status |
|---|---|---|---|---|
| `1000001` | Suricata | PL-001-L1 | ARP-Sweep — SID reserviert (kein Regel-Support, siehe Datei) | `DRAFT` |
| `1000002` | Suricata | PL-001-L2 | TCP-SYN-Portscan (Threshold) | `DRAFT` |
| `1000003` | Suricata | PL-001-L4 | AD-SRV-/DNS-Enumeration | `DRAFT` |
| `1000004` | Suricata | PL-001-L3 | WinRM-Service-Probe (5985/tcp) | `DRAFT` |
| `100110` / `100111` | Wazuh | PL-001-L2 | `pfirewall.log`-Basis + Drop-Burst | `DRAFT` |
| `100120` / `100121` | Wazuh | PL-001-L3 | WinRM-Probe (`92110`) entschärfen + echte Session | `DRAFT` |
| Sigma `pl-001-l3` | Sigma | PL-001-L3 | WinRM-Probe/Tuning, kanonisches Artefakt | `DRAFT` |
| Sigma `pl-001-l4` | Sigma | PL-001-L4 | DNS-SRV-/AD-Enumeration | `DRAFT` |

## Status-Lebenszyklus

```
DRAFT ──▶ TESTED ──▶ DEPLOYED ──▶ RETIRED
```

- `DRAFT`: Regelidee, noch nicht gegen echte Telemetrie geprüft. Feldnamen und
  Thresholds sind ausdrücklich unbestätigt.
- `TESTED`: Im Loop-Log ist mindestens ein HIT-Run und ein Negativ-/FP-Run
  dokumentiert (Loop-ID + Run-ID).
- `DEPLOYED`: Regel ist in der Zielumgebung aktiv (Suricata-Konfig, Wazuh
  `local_rules.xml`, Sigma-Konvertierung). Deployment-Ort im Index vermerken.
- `RETIRED`: durch neue Regel ersetzt; Datei bleibt mit Begründung.

## ID-Konventionen

| Bereich | Belegung |
|---|---|
| Suricata lokale SIDs | `1000001`–`1000099` |
| Wazuh lokale Regeln | `100100`–`100199` |
| Sigma `id` | UUIDv4, pro Regel fest |

Wazuh-Regeln unter `100xxx` kollidieren nicht mit Built-in-Regeln und werden
über `local_rules.xml` eingespielt. Built-in-Regeln wie `92110` werden **nicht
editiert**, sondern über eine lokale Kindregel (Level 0) entschärft bzw.
übersteuert.

## Aufbau

```
detection/
├── sigma/network-discovery/   # kanonische, portierbare Detection-Logik
├── suricata/                  # lauffähige Suricata-Regeln
├── wazuh/                     # lauffähige Wazuh-Decoder/Regeln
└── yara/                      # reserviert
```

## Validierung

```bash
python3 lab/tools/validate_detection.py
```

Prüft YAML-/Sigma-Pflichtfelder, Suricata-SID-Eindeutigkeit und Wazuh-XML.
Läuft zusätzlich in `.github/workflows/detection-ci.yml`.

## Wichtig

Sigma-Regeln sind das kanonische, portierbare Artefakt. Die lauffähigen Regeln
für das eigene Labor sind die Suricata- und Wazuh-Dateien. Eine automatische
Sigma→Wazuh-Konvertierung ist **nicht** eingerichtet; die Wazuh-Regeln werden
manuell äquivalent gehalten und bei Änderungen zusammen mit der Sigma-Regel
angepasst.
