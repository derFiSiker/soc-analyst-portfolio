---
id: network-discovery
number: "00-002"
title: "Network Discovery & Detection"
status: "Baseline + PL-001-Auswertung verifiziert / Sysmon auf DC-01 und Alice-PC nachinstalliert, zentraler Nachweis und L3-Re-Run ausstehend"
statusEn: "Baseline and PL-001 evaluation verified / Sysmon installed on DC-01 and Alice-PC, central confirmation and L3 re-run pending"
statusKey: in-arbeit
date: "21.12.2026"
tags: [Kali Linux, Wazuh, Wireshark, Network Monitoring]
attack: [T1046, T1018, T1016, T1590]
variant: network
stamp: "DETECTION / TELEMETRY"
repo: network-discovery-monitoring
description: "Kontrollierte Netzwerkerkundung in LAB-00: Host-, Port-, Service- und DNS-/AD-Discovery mit Telemetrie- und Detection-Analyse."
summary: "Netzwerkerkundung, Port-Scans und Service-Enumeration als beobachtbares Verhalten modellieren und mit Detection-Logik verknüpfen."
summaryEn: "Model network discovery, port scans, and service enumeration as observable behavior connected to detection logic."
---

# FALLAKTE 00-002 Network Discovery, Telemetrie und Detection in LAB-00

| Aktenmerkmal | Eintrag |
|---|---|
| **Aktenzeichen** | FALLAKTE 00-002 |
| **Falltyp** | Purple Team / SOC Detection Engineering |
| **Umgebung** | LAB-00 (`192.168.42.0/24` / Domäne `purpleteamlab.test`) |
| **Stand / Status** | 21.12.2026 - Baseline ND-001 bis ND-004 erneut durchgeführt und per Wazuh-API verifiziert; PL-001-Auswertung abgeschlossen. Sysmon auf DC-01 und Alice-PC nach dem Lauf nachinstalliert; zentraler Telemetrie-Nachweis und L3-Re-Run stehen aus. |
| **Quellsystem** | Kali Linux (`192.168.42.100`, Interface `eth0`, Nmap `7.991`, `dig 9.20.31`) |
| **Zielsysteme** | DC-01 (`192.168.42.40`), Alice-PC (`192.168.42.31`), Bob-PC (`192.168.42.30`) |
| **SIEM / Telemetrie** | Wazuh Manager (`192.168.42.20`, v4.14.7), Windows Event Logs, Sysmon (im 2. Lauf nur Bob-PC; DC-01 und Alice-PC nachinstalliert, zentrale Bestätigung ausstehend), Suricata auf `ubuntu-wazuh` |

> **Telemetrie-Gap des 2. Laufs — Sysmon auf DC-01 und Alice-PC nachinstalliert:**
> Am 21.12.2026 lag im Wazuh-Archiv für DC-01 (`Agent 011`) und Alice-PC (`Agent 009`) kein Kanal `Microsoft-Windows-Sysmon/Operational` vor; Sysmon-Events kamen ausschließlich von Bob-PC (`847` Events, `E-021`). Die frühere Golden Baseline beschreibt eine lokale Sysmon-Installation auf den Windows-Systemen, zentral wirksam war sie im 2. Lauf aber nur auf Bob-PC. Dadurch ist die erwartete Sysmon-`EID-3`-basierte Wazuh-Regel `92110` in `PL-001-L3` **nicht reproduziert** (`0` Treffer, `miss` statt `hit`, Exit 3). Nach dem Lauf wurde Sysmon auf DC-01 und Alice-PC nachinstalliert; der zentrale Nachweis im Wazuh-Archiv und der L3-Re-Run stehen noch aus. Vor jedem Push als „Detection-Erfolg“ müssen Sysmon-Dienst/Installation, Ereigniskanal `Microsoft-Windows-Sysmon/Operational` und die `eventchannel`-Erfassung im Wazuh-Agent bestätigt und als Evidenz gesichert werden. Runbook: `lab/fallakten/00-002/setup/05-dc-restore-sysmon-telemetry.md`. Die einzige neue Sichtbarkeit im Lauf war die Default-Suricata-Regel `86601` mit 5 L3-Service-Probe-Alerts (`E-025`); sie ersetzt keinen Endpoint-Nachweis.

---

## 1. Executive Summary

Diese Fallakte untersucht die Sichtbarkeit und Detektierbarkeit von kontrollierten Network-Discovery-Aktivitäten in der Active-Directory-Laborumgebung **LAB-00**. Ziel ist es, die Telemetriekette vom Netzwerkereignis über lokale Windows-/Sysmon-Logs bis zur Auswertung im Wazuh-SIEM zu validieren und Monitoring-Lücken aufzudecken.

**Gesamtergebnis (ND-001 bis ND-004, Lauf vom 21.12.2026):** Am 21.12.2026 wurden vier Discovery-Phasen erneut vollständig durchgeführt: Host Discovery (`ND-001`, `10:07:51`–`10:07:53Z`), TCP-SYN-Portscan (`ND-002`, `10:07:53`–`10:08:04Z`), Service Discovery (`ND-003`, `10:08:04`–`10:08:11Z`) sowie DNS-/AD-Enumeration (`ND-004`, `10:08:11Z`). Aus Angreifersicht lieferten alle Schritte ein vollständiges Infrastruktur- und Active-Directory-Bild: 6 erreichbare Hosts, 13 offene TCP-Ports auf DC-01 (einschließlich `22/tcp`), Dienstbanner inklusive Domäne `purpleteamlab.test` und DNS-SRV-Daten mit SOA-Serial `89`.

Auf Zielseite löste **keine** der erwarteten Wazuh-Regeln einen Treffer aus. Insbesondere die aus der früheren Baseline bekannte WinRM-Regel `92110` wurde in `PL-001-L3` erwartet, aber **nicht reproduziert**: Am 21.12.2026 lagen für DC-01 und Alice-PC keine Sysmon-Events vor; Sysmon-Telemetrie war nur von Bob-PC vorhanden. Die einzige beobachtete Detection kam vom Suricata-Sensor auf `ubuntu-wazuh`: Die Wazuh-Default-Regel `86601` erfasste 5 Alerts zu den Service-Probes aus `PL-001-L3` (4× Nmap-User-Agent auf `5985/tcp`, 1× Applayer-Mismatch auf `135/tcp`). Diese Alerts sind eindeutig `L3` zuzuordnen und gelten nicht als Treffer für `L2` oder `L4`; wegen des 15-Sekunden-Indexierungspuffers fallen sie in überlappende Abfragefenster.

PL-001 ist damit als **Baseline-Loop mit verifizierter API-Auswertung** belegt, aber noch nicht als abgeschlossener Detection-Erfolg: `L1`, `L2` und `L4` sind erwartungsgemäße `miss`-Ergebnisse, `L3` weicht von der Erwartung `hit` ab (Exit 3). Die neuen PL-001-Regeln bleiben `DRAFT`; ein Re-Run nach Wiederherstellung der DC-01-Sysmon-Telemetrie und nach Regel-Deployment steht aus.

---

## 2. Umgebung & Monitoring-Baseline

### 2.1 Beteiligte Systeme und Wazuh-Agents

| System | Rolle | IP-Adresse | Wazuh Agent-ID | Agent-Version | Status (Prüfzeitpunkt 21.12.2026) |
|---|---|---|---|---|---|
| **Kali Linux** | Angreifer / Scan-Quelle | `192.168.42.100` | `006` | `4.14.7` | Aktiv (`eth0` UP) |
| **Wazuh-Manager / Sensor** | Zentrale SIEM-Instanz, Suricata-Logquelle (`ubuntu-wazuh`) | `192.168.42.20` | `000` | `4.14.7` | Aktiv; `/var/log/suricata/eve.json` |
| **Bob-PC** | Windows-Client (Pilotsystem) | `192.168.42.30` | `010` | `4.14.7` | `active`; Sysmon-Telemetrie vorhanden |
| **Alice-PC** | Windows-Client | `192.168.42.31` | `009` | `4.14.7` | `active`; keine Sysmon-Telemetrie am 21.12.2026 |
| **DC-01** | Domain Controller | `192.168.42.40` | `011` | `4.14.7` | `active`; keine Sysmon-Telemetrie am 21.12.2026 |

Die Agent-IDs wurden nach dem Re-Enrollment der Endpoints aktualisiert (`009`, `010`, `011`). Die Verifikation filtert deshalb auf die stabilen Agent-Namen `Alice-PC`, `BOB-PC` und `DC01`; der Sensor wird getrennt über `ubuntu-wazuh` und `/var/log/suricata/eve.json` abgefragt.

*Abgrenzung:* Die im Subnetz sichtbare IP `192.168.42.10` (`F4:A8:0D:B8:6D:91`) gehört zum physischen Management-Adapter für den SSH-Zugriff auf die VMs und ist kein Untersuchungsziel.

### 2.2 Validierte Überwachungskette

Jede Aktivität wurde entlang folgender Kette geprüft:

`Netzwerkaktivität (Kali)` -> `Lokales OS / Sysmon-Log (Host)` -> `Wazuh-Agent` -> `Wazuh-Manager / Archiv` -> `Decoder & Detection-Regel (Alert)`

Ergänzend wurde die netzwerkbasierte Sicht über den Suricata-Sensor auf `ubuntu-wazuh` (`Rule 86601`) ausgewertet. Der Wazuh-Manager-API-Port `:55000` stellt keine Alerts bereit; die Abfragen nutzen den Indexer über den Dashboard-Proxy (`/api/console/proxy`) gegen `wazuh-alerts-*` und `wazuh-archives-*`.

---

## 3. Durchgeführte Aktivitäten & Telemetrie-Analyse

### 3.1 ND-001 Host Discovery (`192.168.42.0/24`)

* **Zeitpunkt & Dauer:** 21.12.2026, `10:07:51Z`–`10:07:53Z` (`11:07:51`–`11:07:53` CET); Nmap-Laufzeit `1,95` s, erfasste Loop-Dauer `2` s.
* **Befehl:** `sudo nmap -sn -n -oA ND-001_Host_Discovery 192.168.42.0/24`
* **Ergebnis (Evidenz E-014):** 6 erreichbare Hosts erkannt: `192.168.42.10` (`F4:A8:0D:B8:6D:91`), `192.168.42.20` (`00:0C:29:06:4C:83`), `192.168.42.30` (`00:0C:29:AD:6B:4E`), `192.168.42.31` (`00:0C:29:20:04:14`), `192.168.42.40` (`00:0C:29:DC:13:B5`) und `192.168.42.100` (Scan-Quelle selbst).
* **Telemetrie & Detection (Evidenz E-015, E-021):**
  * API-Verifikation für das Fenster `10:07:51Z`–`10:08:08Z` (Attacke plus 15-s-Puffer): Erwartung `miss`, Ergebnis `miss`, Regel-Treffer `0`, Ziel-Kontext `0`, Sensor-Kontext `0`.
  * Im Archivfenster lagen auf DC-01 zwei System-Events, auf Alice-PC und Bob-PC keine Events; es gab kein Sysmon-Netzwerkereignis.
  * **Einordnung:** Da Kali und die Ziele im selben Layer-2-Segment liegen, nutzt privilegiertes `nmap -sn` lokale ARP-Requests. Sysmon `Event ID 3` greift erst ab Layer 3/4; für L1 ist noch keine aktive PL-001-Regel deployed.

### 3.2 ND-002 Port Discovery (`192.168.42.30`, `192.168.42.31`, `192.168.42.40`)

* **Zeitpunkt & Dauer:** 21.12.2026, `10:07:53Z`–`10:08:04Z` (`11:07:53`–`11:08:04` CET); Nmap-Laufzeit `10,72` s, erfasste Loop-Dauer `11` s.
* **Befehl:** `sudo nmap -sS -n --reason -oA ND-002_Port_Discovery 192.168.42.30 192.168.42.31 192.168.42.40`
* **Ergebnis (Evidenz E-016):**

| Zielsystem | IP-Adresse | Offene TCP-Ports (`syn-ack`, `ttl 128`) | Gefilterte/geschlossene Ports | Einordnung / Fingerprint |
|---|---|---|---|---|
| **Bob-PC** | `192.168.42.30` | keine | 1000 gefiltert (`no-response`) | Windows-Client, aktive Firewall; MAC `00:0C:29:AD:6B:4E` |
| **Alice-PC** | `192.168.42.31` | keine | 1000 gefiltert (`no-response`) | Windows-Client, identisches Exposure; MAC `00:0C:29:20:04:14` |
| **DC-01** | `192.168.42.40` | `22`, `53`, `88`, `135`, `139`, `389`, `445`, `464`, `593`, `636`, `3268`, `3269`, `5985` | 987 geschlossen (`reset`) | Active-Directory-Domain-Controller-Profil; MAC `00:0C:29:DC:13:B5`; `22/tcp` (`ssh`) neu gegenüber der früheren Baseline |

* **Telemetrie & Detection (Evidenz E-017, E-021):**
  * Regelabfrage `100111` im Fenster `10:07:53Z`–`10:08:19Z`: `0` Treffer; Erwartung `miss`, Ergebnis `miss` (erfüllt).
  * Ziel-Kontext: `1` Alert auf DC-01 (Regel `61102`, *Windows System error event*, `10:08:11.871Z`); kein Bezug zum Scan.
  * Sensor-Kontext: `5` Alerts der Regel `86601` im Fenster, die jedoch zeitlich und inhaltlich zu den Service-Probes aus `PL-001-L3` gehören (siehe Abschnitt 3.3) und nicht dem SYN-Scan `L2`.
  * Im Archivfenster: DC-01 `5` System-Events, Alice-PC und Bob-PC `0`; kein Sysmon-Netzwerkereignis (`Event ID 3`).

### 3.3 ND-003 Service Discovery (Zielsysteme LAB-00)

* **Zeitpunkt & Dauer:** Clients (`.30`, `.31`) und DC-01 (`.40`) starteten am 21.12.2026 um `10:08:04Z` (`11:08:04` CET). Nmap-Laufzeit Clients `0,73` s, DC-01 `6,73` s; erfasste Loop-Dauer `7` s (`10:08:04Z`–`10:08:11Z`).
* **Befehle:**
  * `sudo nmap -sV -n --reason -p 135 -oA ND-003_Service_Discovery_Clients 192.168.42.30 192.168.42.31`
  * `sudo nmap -sV -n --reason -p 53,88,135,139,389,445,464,593,636,3268,3269,5985 -oA ND-003_Service_Discovery_DC01 192.168.42.40`
* **Ergebnis (Evidenz E-018, E-019):**
  * **Bob-PC (`192.168.42.30`):** `135/tcp` gefiltert (`no-response`).
  * **Alice-PC (`192.168.42.31`):** `135/tcp` gefiltert (`no-response`).
  * **DC-01 / `192.168.42.40` (`00:0C:29:DC:13:B5`):** Host `DC01`, OS Windows.
    * `53/tcp` Simple DNS Plus
    * `88/tcp` Microsoft Windows Kerberos (`server time: 2026-12-21 10:08:10Z`)
    * `135/tcp` Microsoft Windows RPC
    * `139/tcp` Microsoft Windows netbios-ssn
    * `389/tcp` und `3268/tcp` Microsoft Windows Active Directory LDAP (Domain `purpleteamlab.test`, Site `Default-First-Site-Name`)
    * `593/tcp` Microsoft Windows RPC over HTTP 1.0
    * `5985/tcp` Microsoft HTTPAPI httpd 2.0 (SSDP/UPnP)
    * `445/tcp` (`microsoft-ds?`), `464/tcp` (`kpasswd5?`) unbestätigt; `636/tcp` und `3269/tcp` `tcpwrapped`
* **Telemetrie & Detection (Evidenz E-020, E-021, E-025):**
  * Regelabfrage `92110` im Fenster `10:08:04Z`–`10:08:26Z`: `0` Treffer; Erwartung `hit`, Ergebnis `miss` (Abweichung, Exit 3).
  * Ziel-Kontext: `3` Alerts auf DC-01, ausschließlich Hintergrundereignisse: Regel `61102` (*Windows System error event*, `10:08:11.871Z`), Regel `60106` (*Windows Logon Success*, `10:08:24.776Z`) und Regel `60137` (*Windows User Logoff*, `10:08:24.784Z`). Kein Bezug zur Scan-Quelle.
  * Archivfenster: DC-01 `8` Events (`5` System, `3` Security), Alice-PC und Bob-PC `0`. Für DC-01 und Alice-PC lagen am gesamten 21.12.2026 **keine Sysmon-Events** vor; Sysmon war nur von Bob-PC vorhanden (`847` Events, Kanal `Microsoft-Windows-Sysmon/Operational`). Damit war die erwartete Sysmon-EID-3-basierte Regel `92110` in diesem Lauf nicht reproduzierbar.
  * **Netzwerksensor (Default-Regel `86601`, nicht PL-001-Custom):** `5` Alerts auf `ubuntu-wazuh` (Agent `000`, `/var/log/suricata/eve.json`). Die Suricata-Events liegen bei `10:08:11.739685Z`–`10:08:11.907328Z`; die Wazuh-Erfassung im Index erfolgte mit rund 2 s Verzögerung um `10:08:13.248Z`–`10:08:13.249Z`.
    * 4× SID `2024364` *ET SCAN Possible Nmap User-Agent Observed*: `192.168.42.100` (Ports `57004`, `57008`, `57010`, `57024`) -> `192.168.42.40:5985`; HTTP `GET /nmaplowercheck1797847691`, `POST /sdk`, `GET /evox/about`, `GET /HNAP1`; User-Agent `Nmap Scripting Engine`; Antwort `404`.
    * 1× SID `2260000` *SURICATA Applayer Mismatch protocol both directions*: `192.168.42.100:33365` -> `192.168.42.40:135`.
  * **Einordnung:** Die Sensor-Alerts stammen eindeutig aus dem Service-Probing in `PL-001-L3`. Wegen des 15-s-Nachlaufpuffers erscheinen sie auch in den Abfragefenstern von `L2` und `L4`; sie sind keine L2-SYN- oder L4-DNS-Detektion. Die frühere Beobachtung eines `92110`-Alerts aus der ersten Baseline ist mit dem aktuellen Telemetriestand nicht reproduzierbar.

### 3.4 ND-004 DNS & Active Directory Discovery (`purpleteamlab.test`)

* **Zeitraum & Dauer:** 21.12.2026, `10:08:11Z` (`11:08:11` CET); drei Abfragen, erfasste Loop-Dauer `0` s.
* **Befehle:**
  * `dig @192.168.42.40 purpleteamlab.test SOA +time=2 +tries=1`
  * `dig @192.168.42.40 _ldap._tcp.dc._msdcs.purpleteamlab.test SRV +time=2 +tries=1`
  * `dig @192.168.42.40 _kerberos._tcp.purpleteamlab.test SRV +time=2 +tries=1`
* **Ergebnis (Evidenz E-022):** Alle Antworten über UDP/53 mit `NOERROR` und autoritativ (`aa`):
  * **Zone / DC-Hostname:** `purpleteamlab.test` wird von `dc01.purpleteamlab.test.` bedient; `SOA` Serial `89`, Kontakt `hostmaster.purpleteamlab.test.`; Additional-A-Records `dc01.purpleteamlab.test.` -> `192.168.42.40` und `192.168.134.134`.
  * **LDAP SRV:** `_ldap._tcp.dc._msdcs.purpleteamlab.test` -> `dc01.purpleteamlab.test.:389` (Priorität `0`, Weight `100`).
  * **Kerberos SRV:** `_kerberos._tcp.purpleteamlab.test` -> `dc01.purpleteamlab.test.:88` (Priorität `0`, Weight `100`).
* **Telemetrie & Detection (Evidenz E-023, E-021):**
  * Kein Regel-Mapping für L4 (Entwurfsregeln noch `DRAFT`); erwartet und beobachtet: `miss`, Regel-Treffer `0`.
  * Ziel-Kontext: dieselben `3` DC-01-Hintergrundalerts wie in `L3` (Regeln `61102`, `60106`, `60137`); kein DNS-/Query-Bezug.
  * Archivfenster: DC-01 `6` Events (`3` Security, `3` System), Alice-PC und Bob-PC `0`; keine Sysmon-Events auf DC-01.
  * Sensor-Kontext: `5` Alerts der Regel `86601`, die aus `PL-001-L3` stammen (siehe Abschnitt 3.3); keine DNS-bezogenen Alerts.
  * Quellseitig hinterlassen die unprivilegierten `dig`-Aufrufe keine Audit-/Command-Spur.

---

## 4. Findings & Monitoring-Lücken

* **F-001 Blind Spot bei Layer-2 Host Discovery (ARP-Sweep):**
  * **Beobachtung:** Der ARP-Host-Scan (`ND-001`) enumerierte 6 Hosts im Subnetz, erzeugte aber weder Ziel-Kontext noch Sensor-Alerts im Wazuh-Fenster (`E-015`: `0/0/0`).
  * **Auswirkung:** Aktive Hosts im Segment lassen sich ohne Endpoint- oder Netzwerktelemetrie enumerieren.
  * **Gegenmaßnahme (Empfehlung):** Netzwerksensorik mit ARP-Erfassung (Suricata-ARP-Events/Zeek/ARP-Watch) oder NAC/Inventory-Abgleich ergänzen; die reservierte PL-001-SID `1000001` bleibt bis zum Nachweis ungetestet.

* **F-002 Fehlende Target-Detection bei halboffenem TCP-SYN-Scan (`-sS`):**
  * **Beobachtung:** Der SYN-Scan (`ND-002`) fand auf den Clients keine offenen Ports (1000 gefiltert) und auf DC-01 13 offene Ports. Regel `100111` blieb mit `0` Treffern ohne Hit; auf DC-01 entstand kein Sysmon-`EID 3`. Die `5` Sensor-Alerts im L2-Fenster stammen aus `L3`, nicht aus dem SYN-Scan.
  * **Auswirkung:** Ein Angreifer kann offene Dienste und Domain-Controller-Rollen (`22`, `53`, `88`, `389`, `445`, `5985`) kartieren, ohne auf den Windows-Zielen eine SIEM-Warnung auszulösen.
  * **Gegenmaßnahme (Empfehlung):** Windows-Firewall-Droplogging (`pfirewall.log`) mit Weiterleitung an Wazuh aktivieren, die Entwurfsregeln `100110`/`100111` gegen echte Telemetrie testen und die Suricata-SYN-Regel `1000002` einführen.

* **F-003 WinRM-Regel `92110` nicht reproduziert; DC-01 ohne Sysmon-Telemetrie; Service-Probes nur über Default-Suricata `86601` sichtbar:**
  * **Beobachtung:** `PL-001-L3` erwartete einen `92110`-Treffer (wie in der früheren Baseline), beobachtete aber `0` Treffer. Die Tagesauswertung (`E-021`) zeigt fehlende Sysmon-Events auf DC-01 und Alice-PC; nur Bob-PC lieferte Sysmon-Daten. Gleichzeitig erfasste die Wazuh-Default-Regel `86601` fünf Suricata-Alerts zu den Nmap-Service-Probes auf `5985/tcp` und `135/tcp` (`E-025`).
  * **Auswirkung:** Die erwartete WinRM-False-Positive-Diskussion ist ohne DC-01-Sysmon-Telemetrie nicht prüfbar; zudem fehlt auf DC-01 die Endpoint-Sicht auf WinRM-Verbindungen. Der Netzwerksensor sieht den Probe-Charakter, liefert aber keine Session-/Authentifizierungskorrelation und erzeugt durch überlappende 15-s-Fenster Mehrfachzuordnungen.
  * **Gegenmaßnahme (Empfehlung):** Sysmon-Erfassung und Agent-Konfiguration auf DC-01 (und Alice-PC) wiederherstellen und den L3-Lauf wiederholen; danach `92110` gezielt mit einer lokalen Kindregel entschärfen und mit Session-Kontext korrelieren (Entwurf `100120`/`100121`). Die Suricata-Regel `1000004` (DRAFT) sowie Default `86601` als Netzwerkkontext ergänzen und im Loop-Log gegen Negativtests absichern.

* **F-004 Fehlende Telemetrie bei unauthentifizierter DNS- und AD-SRV-Discovery (`ND-004`):**
  * **Beobachtung:** Die drei `dig`-Abfragen lieferten Zone, DC-Hostnamen (`dc01.purpleteamlab.test`), SOA-Serial `89` sowie LDAP- (`389/tcp`) und Kerberos-SRV (`88/tcp`). Auf DC-01 entstand kein DNS-/Sysmon-Ereignis; im L4-Fenster gab es nur Hintergrund-Kontext und die aus L3 stammenden Sensor-Alerts.
  * **Auswirkung:** Active-Directory-Strukturen und kritische Dienste lassen sich über unauthentifizierte DNS-Abfragen kartieren, ohne Endpoint- oder SIEM-Spuren zu erzeugen.
  * **Gegenmaßnahme (Empfehlung):** DNS-Diagnoseprotokollierung auf DC-01 aktivieren (`setup/02-dc-enable-dns-logging.ps1`), die Entwurfsregeln `100130`–`100132` und Sigma/`1000003` gegen echte Logs testen oder netzwerkbasierte DNS-Telemetrie ergänzen.

---

## 5. Abschlussfazit - Gesamtübersicht ND-001 bis ND-004

| Test-ID | Aktivität & Methode | Angreifer-Ergebnis (Kali) | Ziel-Telemetrie & Wazuh-Regel | Sensor-Telemetrie (`ubuntu-wazuh`) | Kernerkenntnis |
|---|---|---|---|---|---|
| **ND-001** | Host Discovery (`nmap -sn`, ARP) | 6 aktive Hosts im Subnetz erkannt | `miss`, Regel-Treffer `0`, Ziel-Kontext `0`; keine Sysmon-EID-3 | `0` Alerts | Endpoint-Telemetrie deckt Layer-2-ARP-Sweeps nicht ab (`F-001`). |
| **ND-002** | Port Discovery (`nmap -sS`) | Clients: 1000 Ports gefiltert; DC-01: 13 offene Ports inkl. `22` und `5985` | Regel `100111`: `0` Treffer, erwartet/beobachtet `miss`; Kontext `1` (Hintergrund); kein Sysmon-EID-3 | `5` Alerts (`86601`), aber aus L3 stammend | Halboffene SYN-Scans bleiben ohne Firewall-Droplog/NIDS blind (`F-002`). |
| **ND-003** | Service Discovery (`nmap -sV`) | Banner, Domain, OS und Serverzeit erkannt | Regel `92110`: `0` Treffer, erwartet `hit`, beobachtet `miss`; Kontext `3` (Hintergrund); DC-01 ohne Sysmon | `5` Alerts (`86601`: 4× Nmap-UA, 1× Applayer-Mismatch) | Fehlende DC-01-Sysmon-Telemetrie verhindert die Reproduktion von `92110`; Sensor erfasst Probes (`F-003`). |
| **ND-004** | DNS-/AD-Discovery (`dig`, UDP/53) | `SOA` Serial `89`, LDAP- (`389`) und Kerberos-SRV (`88`) erhalten | kein Regel-Mapping; erwartet/beobachtet `miss`; Kontext `3` (Hintergrund); kein DNS-Event | `5` Alerts (`86601`) aus L3, keine DNS-Alerts | Unauthentifizierte DNS-/AD-Aufklärung ist ohne DNS-Query-Logging blind (`F-004`). |

**Gesamtfazit für das Detection Engineering in LAB-00:** Die zweite Baseline bestätigt die Lücken F-001, F-002 und F-004. Bei F-003 ist der erwartete Wazuh-Treffer `92110` wegen fehlender DC-01-Sysmon-Telemetrie nicht reproduzierbar; als einzige neue Sichtbarkeit zeigt der Suricata-Sensor auf `ubuntu-wazuh` die Service-Probes über die Default-Regel `86601`. Für belastbare Detection braucht LAB-00 (1) wiederhergestellte Sysmon-Telemetrie auf DC-01 und Alice-PC, (2) Windows-Firewall-Droplogging für verworfene Scan-Pakete, (3) DNS-Query-Logging auf dem Domain Controller und (4) den kontrollierten Re-Run der PL-001-Entwurfsregeln mit Hit- und Negativtest.

---

## 6. Evidenzregister

**Hinweis zur Nummerierung:** E-001 bis E-013 dokumentieren die frühere Messreihe vom 09.–10.12.2026 und sind durch den zweiten Lauf vom 21.12.2026 abgelöst; die damaligen Rohdaten liegen nicht mehr vor. Aktuelle Nachweise sind E-014 bis E-025. Evidenz-IDs werden nicht wiederverwendet.

| ID | Beleg / Artefakt | Quelle | Dokumentierte Aussage / Status |
|---|---|---|---|
| **E-001** | Interface- & Routing-Check (`ip -br addr`, `ip route`) | Kali Linux (`192.168.42.100`) | Historischer Vorgängerbeleg (1. Lauf); nicht mehr aktueller Nachweis |
| **E-002** | Systemzeit & Tool-Version (`date -Is`, `nmap --version`) | Kali Linux (`Nmap 7.991`) | Historischer Vorgängerbeleg (1. Lauf); Toolstand im 2. Lauf bestätigt |
| **E-003** | Nmap Host-Discovery-Output (`ND-001_Host_Discovery.*`) | Kali Linux | Historischer Vorgängerbeleg; ersetzt durch E-014 |
| **E-004** | Wazuh Agent Overview & Keepalives | Wazuh Dashboard | Historischer Vorgängerbeleg; aktuelle Agent-IDs `006`, `009`, `010`, `011`, `000` |
| **E-005** | Wazuh Archiv-Events aus der ersten Messreihe | `wazuh-archives-4.x-2026.12.09` | Historischer Vorgängerbeleg; ersetzt durch E-015/E-021 |
| **E-006** | Nmap Port-Discovery-Output (`ND-002_Port_Discovery.nmap`) | Kali Linux | Historischer Vorgängerbeleg; ersetzt durch E-016 |
| **E-007** | Kali `sudo`-Archiveintrag (Rule `5402`, Agent `006`) | `wazuh-archives-4.x-2026.12.09` | Historischer Vorgängerbeleg; im 2. Lauf nicht separat kuratiert |
| **E-008** | Threat-Hunting- & Alert-Prüfung ND-002 | Wazuh Dashboard | Historischer Vorgängerbeleg; ersetzt durch E-017 |
| **E-009** | Nmap Service-Discovery-Outputs | Kali Linux | Historischer Vorgängerbeleg; ersetzt durch E-018/E-019 |
| **E-010** | Kali `sudo`-Archiveintrag ND-003 | `wazuh-archives-4.x-2026.12.10` | Historischer Vorgängerbeleg; im 2. Lauf nicht separat kuratiert |
| **E-011** | DC-01 Sysmon `EID 3` & Wazuh Rule `92110` | Erste Messreihe | Historischer Vorgängerbeleg; im 2. Lauf nicht reproduziert (siehe E-020/E-021) |
| **E-012** | DNS- & AD-SRV-Abfragen (`ND-004_DNS_Discovery.txt`) | Kali Linux | Historischer Vorgängerbeleg; ersetzt durch E-022 |
| **E-013** | Threat-Hunting-Prüfung ND-004 | Wazuh Archive | Historischer Vorgängerbeleg; ersetzt durch E-023/E-025 |
| **E-014** | Nmap Host-Discovery-Output (`E-014-nd-001-host-discovery.nmap`) | Kali Linux | 6 erreichbare Hosts am 21.12.2026; Laufzeit `1,95` s |
| **E-015** | Wazuh-Verifikation ND-001 (`E-015-nd-001-wazuh-verify.json`) | Dashboard-Proxy (`wazuh-alerts-*`) | Fenster `10:07:51`–`10:08:08Z`: `miss` erwartet/beobachtet, Regel-Treffer `0`, Ziel-Kontext `0`, Sensor `0` |
| **E-016** | Nmap Port-Discovery-Output (`E-016-nd-002-port-discovery.nmap`) | Kali Linux | Clients 1000 Ports gefiltert; DC-01 13 offene Ports inkl. `22/tcp`; Laufzeit `10,72` s |
| **E-017** | Wazuh-Verifikation ND-002 (`E-017-nd-002-wazuh-verify.json`) | Dashboard-Proxy | Regel `100111`: `0` Treffer, `miss` erwartet/beobachtet; Ziel-Kontext `1`, Sensor `5` (aus L3) |
| **E-018** | Nmap Service-Discovery Clients (`E-018-nd-003-service-discovery-clients.nmap`) | Kali Linux | `135/tcp` auf Bob-PC und Alice-PC gefiltert (`no-response`) |
| **E-019** | Nmap Service-Discovery DC-01 (`E-019-nd-003-service-discovery-dc01.nmap`) | Kali Linux | Dienste/Banner inkl. Domain `purpleteamlab.test`, Host `DC01`, OS Windows; Laufzeit `6,73` s |
| **E-020** | Wazuh-Verifikation ND-003 (`E-020-nd-003-wazuh-verify.json`) | Dashboard-Proxy | Regel `92110`: `0` Treffer, erwartet `hit` / beobachtet `miss`; Ziel-Kontext `3`, Sensor `5` (`86601`) |
| **E-021** | Sysmon-Abdeckung 21.12.2026 (`E-021-nd-003-sysmon-coverage-2026-12-21.json`) | `wazuh-archives-*` | DC-01 und Alice-PC ohne Sysmon-Events; nur Bob-PC mit `847` Sysmon-Events; L3-Abweichung erklärt |
| **E-022** | DNS-/AD-SRV-Abfragen (`E-022-nd-004-dns-discovery.txt`) | Kali Linux (`dig 9.20.31`) | `NOERROR`/`aa`; SOA-Serial `89`; LDAP-SRV `:389`, Kerberos-SRV `:88` auf `dc01.purpleteamlab.test.` |
| **E-023** | Wazuh-Verifikation ND-004 (`E-023-nd-004-wazuh-verify.json`) | Dashboard-Proxy | Kein Regel-Mapping; `miss`; Ziel-Kontext `3` (Hintergrund), Sensor `5` (aus L3) |
| **E-024** | PL-001-Verifikationsübersicht (`E-024-pl-001-verify-run-20261221T100751Z.json`) | Dashboard-Proxy | L1/L2/L4 `matched=true`, L3 `matched=false`; gültige namensbasierte Prüfung `10:16:25`–`10:16:27Z` |
| **E-025** | Suricata-Default-Alerts L3 (`E-025-pl-001-l3-suricata-86601-extract.json`) | `wazuh-alerts-*`, `ubuntu-wazuh` | 5× Regel `86601`: 4× Nmap-UA auf `5985/tcp`, 1× Applayer-Mismatch auf `135/tcp`; Event-Zeit `10:08:11.739`–`.907Z` |

---

## 7. PL-001 Purple Loop — Baseline-Lauf und nächste Iteration

Der dokumentierte Stand aus ND-001 bis ND-004 ist die **Baseline**. PL-001 macht daraus einen iterativen Detection-Engineering-Prozess:

1. **Attack:** denselben kontrollierten Recon-Schritt im autorisierten LAB-00 wiederholen.
2. **Detect:** Quell-, Host- und Netzwerksensor-Telemetrie sowie Wazuh/Suricata prüfen.
3. **Lücke finden:** erwartete gegen tatsächlich beobachtete Events und Alerts abgleichen.
4. **Regel schreiben:** eine Detection-Regel für das belegte Verhalten erstellen oder gezielt nachschärfen.
5. **Re-Run:** denselben Angriff mit der neuen Regel erneut ausführen und auf Regressionen prüfen.
6. **Beweis sichern:** Zeitfenster, Regel-ID, Ergebnis und Rohdaten im PL-001-Loop-Log und Evidenzregister festhalten.

### 7.1 Durchgeführter Baseline-Lauf (Run-ID `20261221T100751Z`)

`run-all.sh` führte ND-001 bis ND-004 am 21.12.2026 zwischen `10:07:51Z` und `10:08:11Z` aus. `verify-run.sh` stellte die Verifikation auf stabile Agent-Namen (`Alice-PC`, `BOB-PC`, `DC01`) um und fragte zusätzlich den Sensor `ubuntu-wazuh` (`/var/log/suricata/eve.json`) ab. Die erste API-Abfrage um `10:12:50`–`10:12:51Z` hatte noch alte Agent-IDs (`007`, `008`, `009`) gefiltert und ist im `loop-log.md` als ungültig korrigiert; gültig ist die Abfrage um `10:16:25`–`10:16:27Z` (`E-024`).

| Loop | Finding | Attacke | Erwartung / Regel | Ergebnis | Regel-Treffer | Ziel-Kontext | Sensor-Kontext | Abfragefenster UTC |
|---|---|---|---|---|---|---|---|---|
| **L1** | F-001 | `nd-001-host-discovery.sh` | `miss` / keine Regel | `miss` (matched) | `0` | `0` | `0` | `10:07:51`–`10:08:08Z` |
| **L2** | F-002 | `nd-002-port-discovery.sh` | `miss` / `100111` | `miss` (matched) | `0` | `1` (Hintergrund) | `5` (aus L3) | `10:07:53`–`10:08:19Z` |
| **L3** | F-003 | `nd-003-service-discovery.sh` | `hit` / `92110` | `miss` (Abweichung) | `0` | `3` (Hintergrund) | `5` (`86601`) | `10:08:04`–`10:08:26Z` |
| **L4** | F-004 | `nd-004-dns-discovery.sh` | `miss` / keine Regel | `miss` (matched) | `0` | `3` (Hintergrund) | `5` (aus L3) | `10:08:11`–`10:08:26Z` |

**Fenster- und Sensorhinweis:** Das Abfragefenster enthält nach Attack-Ende einen 15-Sekunden-Indexierungspuffer. Dadurch überlappen sich aufeinanderfolgende Loop-Fenster (L2/L3 von `10:08:04`–`10:08:19Z`, L3/L4 von `10:08:11`–`10:08:26Z`). Ziel-Kontext (DC-01-Regeln `61102`, `60106`, `60137`) und Sensor-Alerts (`86601`) sind daher getrennt ausgewiesen und entscheiden bei Loops ohne Regel-ID nicht über das Ergebnis. Die fünf `86601`-Alerts gehören zeitlich und inhaltlich zu den L3-Service-Probes.

### 7.2 Status und nächste Schritte

**Status:** Der PL-001-Baseline-Lauf und die API-Verifikation sind abgeschlossen. Keine der Entwurfsregeln ist `TESTED`; alle Regeln in `detection/` bleiben `DRAFT`. Die erwartete L3-Detection `92110` kann erst wieder geprüft werden, wenn DC-01 wieder Sysmon-Events an Wazuh liefert. Die Findings F-001 bis F-004 und die Baseline-Ergebnisse ND-001 bis ND-004 bleiben die dokumentierte Ausgangsbasis.

**Nächste Schritte:**

1. Nach der Sysmon-Nachinstallation auf DC-01 und Alice-PC die zentrale Ankunft im Wazuh-Archiv und die Agent-Konfiguration nachweisen; die Tagesabdeckung als Evidenz (`E-026`) sichern.
2. PL-001-L3 mit erwartetem `92110`-Hit und anschließendem Negativ-/False-Positive-Test wiederholen.
3. Firewall-Droplogging (`setup/01`), DNS-Logging (`setup/02`) und die PL-001-Regeln (`100110`/`100111`, `100120`/`100121`, `100130`–`100132`, Suricata `1000002`–`1000004`) gegen echte Telemetrie testen und im Loop-Log dokumentieren.
4. Rohnachweise in `lab/fallakten/00-002/runs/20261221T100751Z/` belassen (gitignored); kuratierte Auszüge liegen unter `docs/fallakten/evidence/00-002/`.
