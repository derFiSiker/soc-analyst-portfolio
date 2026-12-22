# PL-001 Loop-Log — Fallakte 00-002

Append-only Nachweis aller Purple-Loop-Runs für PL-001 (Recon Detection).
Jeder Eintrag wird von `run-loop.sh` geschrieben.

**Bewertung:** `hit` = erwartete Detection beobachtet, `miss` = keine Detection,
`inconclusive` = nicht auswertbar.

## Runs

### PL-001-L1 · 2026-12-21T10:07:51Z
- Run-ID: `20261221T100751Z`
- Attacke: `nd-001-host-discovery.sh` (Exit 0, 2s)
- Zeitfenster UTC: `2026-12-21T10:07:51Z` – `2026-12-21T10:08:08Z`
- Erwartung: `miss` · Ergebnis: **`skipped`** · Prüfung: `skip`
- Notiz: 2. Lauf Baseline: ARP-Sweep
- Rohdaten: `lab/fallakten/00-002/runs/20261221T100751Z/PL-001-L1/`

### PL-001-L2 · 2026-12-21T10:07:53Z
- Run-ID: `20261221T100751Z`
- Attacke: `nd-002-port-discovery.sh` (Exit 0, 11s)
- Zeitfenster UTC: `2026-12-21T10:07:53Z` – `2026-12-21T10:08:19Z`
- Erwartung: `miss` · Ergebnis: **`skipped`** · Prüfung: `skip`
- Regel-ID: `100111`
- Notiz: 2. Lauf Baseline: SYN-Scan
- Rohdaten: `lab/fallakten/00-002/runs/20261221T100751Z/PL-001-L2/`

### PL-001-L3 · 2026-12-21T10:08:04Z
- Run-ID: `20261221T100751Z`
- Attacke: `nd-003-service-discovery.sh` (Exit 0, 7s)
- Zeitfenster UTC: `2026-12-21T10:08:04Z` – `2026-12-21T10:08:26Z`
- Erwartung: `hit` · Ergebnis: **`skipped`** · Prüfung: `skip`
- Regel-ID: `92110`
- Notiz: 2. Lauf Baseline: Service-Probe (92110 erwartet)
- Rohdaten: `lab/fallakten/00-002/runs/20261221T100751Z/PL-001-L3/`

### PL-001-L4 · 2026-12-21T10:08:11Z
- Run-ID: `20261221T100751Z`
- Attacke: `nd-004-dns-discovery.sh` (Exit 0, 0s)
- Zeitfenster UTC: `2026-12-21T10:08:11Z` – `2026-12-21T10:08:26Z`
- Erwartung: `miss` · Ergebnis: **`skipped`** · Prüfung: `skip`
- Notiz: 2. Lauf Baseline: DNS/AD-Enumeration
- Rohdaten: `lab/fallakten/00-002/runs/20261221T100751Z/PL-001-L4/`

### PL-001-L1 · Verifikation · 2026-12-21T10:12:50Z
- Run-ID: `20261221T100751Z`
- Zeitfenster UTC: `2026-12-21T10:07:51Z` – `2026-12-21T10:08:08Z`
- Prüfung: `api` (dashboard) · Ergebnis: **`miss`** (erwartet `miss`, Treffer 0, Ziel-Kontext 0)
- Rohdaten: `lab/fallakten/00-002/runs/20261221T100751Z/PL-001-L1/verify.json`

### PL-001-L2 · Verifikation · 2026-12-21T10:12:50Z
- Run-ID: `20261221T100751Z`
- Zeitfenster UTC: `2026-12-21T10:07:53Z` – `2026-12-21T10:08:19Z`
- Prüfung: `api` (dashboard) · Ergebnis: **`miss`** (erwartet `miss`, Treffer 0, Ziel-Kontext 0)
- Regel-ID: `100111`
- Rohdaten: `lab/fallakten/00-002/runs/20261221T100751Z/PL-001-L2/verify.json`

### PL-001-L3 · Verifikation · 2026-12-21T10:12:51Z
- Run-ID: `20261221T100751Z`
- Zeitfenster UTC: `2026-12-21T10:08:04Z` – `2026-12-21T10:08:26Z`
- Prüfung: `api` (dashboard) · Ergebnis: **`miss`** (erwartet `hit`, Treffer 0, Ziel-Kontext 0)
- Regel-ID: `92110`
- Rohdaten: `lab/fallakten/00-002/runs/20261221T100751Z/PL-001-L3/verify.json`

### PL-001-L4 · Verifikation · 2026-12-21T10:12:51Z
- Run-ID: `20261221T100751Z`
- Zeitfenster UTC: `2026-12-21T10:08:11Z` – `2026-12-21T10:08:26Z`
- Prüfung: `api` (dashboard) · Ergebnis: **`miss`** (erwartet `miss`, Treffer 0, Ziel-Kontext 0)
- Rohdaten: `lab/fallakten/00-002/runs/20261221T100751Z/PL-001-L4/verify.json`

### Korrekturhinweis · 2026-12-21T10:15:53Z
- Die vorherige API-Verifikation (10:12:50Z–10:12:51Z) filterte auf die alten Agent-IDs `007,008,009`.
- Nach dem Re-Enrollment der Endpoints lauten die aktuellen Zuordnungen: Alice-PC `009`, BOB-PC `010`, DC01 `011`.
- Die vorherigen Verifikationsblöcke sind deshalb ungültig und bleiben nur als Audit-Spur erhalten.
- Die Verifikation wurde auf stabile Agent-Namen (`Alice-PC,BOB-PC,DC01`) umgestellt und erneut ausgeführt; zusätzlich werden Suricata-Alerts des Sensors auf `ubuntu-wazuh` (/var/log/suricata/eve.json) als Kontext erfasst.


### PL-001-L1 · Verifikation · 2026-12-21T10:16:25Z
- Run-ID: `20261221T100751Z`
- Zeitfenster UTC: `2026-12-21T10:07:51Z` – `2026-12-21T10:08:08Z`
- Prüfung: `api` (dashboard) · Ergebnis: **`miss`** (erwartet `miss`, Regel-Treffer 0, Ziel-Kontext 0, Sensor-Kontext 0)
- Kontext: `lab/fallakten/00-002/runs/20261221T100751Z/PL-001-L1/verify-context.json`, Sensor: `.../verify-sensor.json`

### PL-001-L2 · Verifikation · 2026-12-21T10:16:26Z
- Run-ID: `20261221T100751Z`
- Zeitfenster UTC: `2026-12-21T10:07:53Z` – `2026-12-21T10:08:19Z`
- Prüfung: `api` (dashboard) · Ergebnis: **`miss`** (erwartet `miss`, Regel-Treffer 0, Ziel-Kontext 1, Sensor-Kontext 5)
- Regel-ID: `100111`
- Rohdaten: `lab/fallakten/00-002/runs/20261221T100751Z/PL-001-L2/verify.json`
- Kontext: `lab/fallakten/00-002/runs/20261221T100751Z/PL-001-L2/verify-context.json`, Sensor: `.../verify-sensor.json`

### PL-001-L3 · Verifikation · 2026-12-21T10:16:26Z
- Run-ID: `20261221T100751Z`
- Zeitfenster UTC: `2026-12-21T10:08:04Z` – `2026-12-21T10:08:26Z`
- Prüfung: `api` (dashboard) · Ergebnis: **`miss`** (erwartet `hit`, Regel-Treffer 0, Ziel-Kontext 3, Sensor-Kontext 5)
- Regel-ID: `92110`
- Rohdaten: `lab/fallakten/00-002/runs/20261221T100751Z/PL-001-L3/verify.json`
- Kontext: `lab/fallakten/00-002/runs/20261221T100751Z/PL-001-L3/verify-context.json`, Sensor: `.../verify-sensor.json`

### PL-001-L4 · Verifikation · 2026-12-21T10:16:27Z
- Run-ID: `20261221T100751Z`
- Zeitfenster UTC: `2026-12-21T10:08:11Z` – `2026-12-21T10:08:26Z`
- Prüfung: `api` (dashboard) · Ergebnis: **`miss`** (erwartet `miss`, Regel-Treffer 0, Ziel-Kontext 3, Sensor-Kontext 5)
- Kontext: `lab/fallakten/00-002/runs/20261221T100751Z/PL-001-L4/verify-context.json`, Sensor: `.../verify-sensor.json`

### Blockerhinweis · 2026-12-21
- Tagesauswertung (`E-021`, `wazuh-archives-*`): DC-01 und Alice-PC lieferten am 21.12.2026 keine Sysmon-Events; Kanal `Microsoft-Windows-Sysmon/Operational` nur bei Bob-PC (`847` Events).
- Damit ist die erwartete L3-Regel `92110` im 2. Lauf nicht reproduzierbar (`miss` statt `hit`, Exit 3); das ist ein offener Umgebungs-Blocker, kein Detection-Erfolg.
- Vor einem erneuten L3-Lauf Sysmon-Installation/Dienst und Wazuh-`eventchannel` auf DC-01/Alice-PC prüfen und wiederherstellen: `setup/05-dc-restore-sysmon-telemetry.md`.

### PL-001-L3 · 2026-12-21T15:30:42Z
- Run-ID: `20261221T153042Z`
- Attacke: `nd-003-service-discovery.sh` (Exit 0, 14s)
- Zeitfenster UTC: `2026-12-21T15:30:42Z` – `2026-12-21T15:31:11Z`
- Erwartung: `hit` · Ergebnis: **`skipped`** · Prüfung: `skip`
- Regel-ID: `92110`
- Notiz: L3-Re-Run nach Sysmon-Nachinstallation
- Rohdaten: `lab/fallakten/00-002/runs/20261221T153042Z/PL-001-L3/`

### PL-001-L3 · Verifikation · 2026-12-21T15:30:59Z
- Run-ID: `20261221T153042Z`
- Zeitfenster UTC: `2026-12-21T15:30:42Z` – `2026-12-21T15:31:11Z`
- Prüfung: `api` (dashboard) · Ergebnis: **`miss`** (erwartet `hit`, Regel-Treffer 0, Ziel-Kontext 0, Sensor-Kontext 0)
- Regel-ID: `92110`
- Rohdaten: `lab/fallakten/00-002/runs/20261221T153042Z/PL-001-L3/verify.json`
- Kontext: `lab/fallakten/00-002/runs/20261221T153042Z/PL-001-L3/verify-context.json`, Sensor: `.../verify-sensor.json`

### PL-001-L3 · Verifikation · 2026-12-21T15:34:01Z
- Run-ID: `20261221T153042Z`
- Zeitfenster UTC: `2026-12-21T15:30:42Z` – `2026-12-21T15:31:11Z`
- Prüfung: `api` (dashboard) · Ergebnis: **`hit`** (erwartet `hit`, Regel-Treffer 9, Ziel-Kontext 12, Sensor-Kontext 5)
- Regel-ID: `92110`
- Rohdaten: `lab/fallakten/00-002/runs/20261221T153042Z/PL-001-L3/verify.json`
- Kontext: `lab/fallakten/00-002/runs/20261221T153042Z/PL-001-L3/verify-context.json`, Sensor: `.../verify-sensor.json`

### PL-001-L3-neg · 2026-12-21T15:34:39Z
- Run-ID: `20261221T153439Z`
- Attacke: `nd-003-negative.sh` (Exit 0, 0s)
- Zeitfenster UTC: `2026-12-21T15:34:39Z` – `2026-12-21T15:34:54Z`
- Erwartung: `miss` · Ergebnis: **`skipped`** · Prüfung: `skip`
- Regel-ID: `92110`
- Notiz: Negativtest: Nicht-WinRM-Ports 445/389, 92110 darf nicht feuern
- Rohdaten: `lab/fallakten/00-002/runs/20261221T153439Z/PL-001-L3-neg/`

### PL-001-L3-fp · 2026-12-21T15:34:39Z
- Run-ID: `20261221T153439Z`
- Attacke: `nd-003-fp-winrm.sh` (Exit 0, 0s)
- Zeitfenster UTC: `2026-12-21T15:34:39Z` – `2026-12-21T15:34:54Z`
- Erwartung: `hit` · Ergebnis: **`skipped`** · Prüfung: `skip`
- Regel-ID: `92110`
- Notiz: FP-Test: einzelner WinRM-Client-Request ohne Scan, 92110 feuert erwartet
- Rohdaten: `lab/fallakten/00-002/runs/20261221T153439Z/PL-001-L3-fp/`

### PL-001-L3-fp · Verifikation · 2026-12-21T15:35:12Z
- Run-ID: `20261221T153439Z`
- Zeitfenster UTC: `2026-12-21T15:34:39Z` – `2026-12-21T15:34:54Z`
- Prüfung: `api` (dashboard) · Ergebnis: **`hit`** (erwartet `hit`, Regel-Treffer 1, Ziel-Kontext 2, Sensor-Kontext 2)
- Regel-ID: `92110`
- Rohdaten: `lab/fallakten/00-002/runs/20261221T153439Z/PL-001-L3-fp/verify.json`
- Kontext: `lab/fallakten/00-002/runs/20261221T153439Z/PL-001-L3-fp/verify-context.json`, Sensor: `.../verify-sensor.json`

### PL-001-L3-neg · Verifikation · 2026-12-21T15:35:13Z
- Run-ID: `20261221T153439Z`
- Zeitfenster UTC: `2026-12-21T15:34:39Z` – `2026-12-21T15:34:54Z`
- Prüfung: `api` (dashboard) · Ergebnis: **`hit`** (erwartet `miss`, Regel-Treffer 1, Ziel-Kontext 2, Sensor-Kontext 2)
- Regel-ID: `92110`
- Rohdaten: `lab/fallakten/00-002/runs/20261221T153439Z/PL-001-L3-neg/verify.json`
- Kontext: `lab/fallakten/00-002/runs/20261221T153439Z/PL-001-L3-neg/verify-context.json`, Sensor: `.../verify-sensor.json`

### PL-001-L3-neg2 · 2026-12-21T15:35:20Z
- Run-ID: `20261221T153519Z`
- Attacke: `nd-003-negative.sh` (Exit 0, 0s)
- Zeitfenster UTC: `2026-12-21T15:35:20Z` – `2026-12-21T15:35:35Z`
- Erwartung: `miss` · Ergebnis: **`skipped`** · Prüfung: `skip`
- Regel-ID: `92110`
- Notiz: Negativtest isoliert: Nicht-WinRM-Ports 445/389, getrennt vom FP-Test
- Rohdaten: `lab/fallakten/00-002/runs/20261221T153519Z/PL-001-L3-neg2/`

### PL-001-L3-neg2 · Verifikation · 2026-12-21T15:35:53Z
- Run-ID: `20261221T153519Z`
- Zeitfenster UTC: `2026-12-21T15:35:20Z` – `2026-12-21T15:35:35Z`
- Prüfung: `api` (dashboard) · Ergebnis: **`miss`** (erwartet `miss`, Regel-Treffer 0, Ziel-Kontext 8, Sensor-Kontext 0)
- Regel-ID: `92110`
- Rohdaten: `lab/fallakten/00-002/runs/20261221T153519Z/PL-001-L3-neg2/verify.json`
- Kontext: `lab/fallakten/00-002/runs/20261221T153519Z/PL-001-L3-neg2/verify-context.json`, Sensor: `.../verify-sensor.json`

### Korrekturhinweis · 2026-12-22
- Die L3-Verifikation um `15:30:59Z` lief vor dem Indexierungspuffer und meldete `miss` (0 Treffer). Die Wiederholung um `15:34:01Z` gegen dasselbe Fenster belegt **`hit`** mit 9 Treffern der Regel `92110`; gültig ist der zweite Lauf (`E-027`).
- Der erste Negativlauf `PL-001-L3-neg` (`20261221T153439Z`) startete in derselben Sekunde wie der FP-Test `PL-001-L3-fp`. Sein einzelner `92110`-Treffer stammt aus dem WinRM-Request des FP-Tests, nicht aus den Verbindungen auf `445/tcp`/`389/tcp`; der Lauf ist als Fensterüberlappung verworfen.
- Gültiger Negativtest ist `PL-001-L3-neg2` (`20261221T153519Z`): 0 Treffer bei 8 Endpoint-Kontext-Events (`E-029`).
- Beobachtete Quell-IP der `92110`-Alerts ist `192.168.42.10` (NAT-/Management-Sicht), nicht die Kali-Adresse `192.168.42.100`; die Attributionsgrenze ist in `F-003` dokumentiert.
