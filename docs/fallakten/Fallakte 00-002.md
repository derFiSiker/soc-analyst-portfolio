---
id: network-discovery
number: "00-002"
title: "Network Discovery & Detection"
status: "Baseline abgeschlossen / erster Purple-Loop-Lauf ausstehend"
statusEn: "Baseline complete / first Purple Loop run pending"
statusKey: purple-loop-ready
date: "10.12.2026"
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

| **Stand / Status** | 10.12.2026 - Baseline ND-001 bis ND-004 abgeschlossen; erster PL-001-Purple-Loop-Lauf ausstehend |

| **Quellsystem** | Kali Linux (`192.168.42.100`, Interface `eth0`, Nmap `7.991`, `dig 9.20.30`) |

| **Zielsysteme** | DC-01 (`192.168.42.40`), Alice-PC (`192.168.42.31`), Bob-PC (`192.168.42.30`) |

| **SIEM / Telemetrie** | Wazuh Manager (`192.168.42.20`, v4.14.7), Windows Event Logs, Sysmon |

  

---

  

## 1. Executive Summary

  

Diese Fallakte untersucht die Sichtbarkeit und Detektierbarkeit von kontrollierten Network-Discovery-Aktivitäten in der Active-Directory-Laborumgebung **LAB-00**. Ziel ist es, die Telemetriekette vom Netzwerkereignis über lokale Windows-/Sysmon-Logs bis zur Auswertung im Wazuh-SIEM zu validieren und Monitoring-Lücken aufzudecken.

  

**Gesamtergebnis (ND-001 bis ND-004):** Zwischen dem 09.12.2026 und 10.12.2026 wurden vier typische Aufklärungsphasen durchgeführt: Host Discovery (`ND-001`), TCP-SYN-Portscan (`ND-002`), Service Discovery (`ND-003`) sowie DNS-/AD-Enumeration (`ND-004`). Während aus Angreifersicht alle vier Schritte ein vollständiges Infrastruktur- und Active-Directory-Bild lieferten, blieb die Aktivität auf Zielseite weitgehend unentdeckt: Weder der lokale ARP-Sweep (`ND-001`) noch der halboffene SYN-Scan (`ND-002`) noch die unauthentifizierten UDP/53-DNS-Abfragen (`ND-004`) erzeugten zielseitige Detection-Events. Erst beim aktiven Service-Probing (`ND-003`, `nmap -sV`) entstand auf `DC-01` ein verwertbares Sysmon-Netzwerkereignis (`Event ID 3`) inklusive Wazuh-Regelauslösung (`Rule 92110` / `T1021.006`) durch den Probe auf WinRM (`5985/tcp`).

Die abgeschlossene Baseline ist der Startpunkt, nicht das Ende der Fallakte. PL-001 führt die Findings erstmals durch einen wiederholbaren Purple-Loop: **Attack → Detect → Lücke finden → Regel schreiben → Re-Run → Beweis sichern**. Das Loop-Gerüst ist vorbereitet; ein erster verifizierter Lauf ist noch nicht protokolliert.

  

---

  

## 2. Umgebung & Monitoring-Baseline

  

### 2.1 Beteiligte Systeme und Wazuh-Agents

  

| System | Rolle | IP-Adresse | Wazuh Agent-ID | Agent-Version | Status (Prüfzeitpunkt) |

|---|---|---|---|---|---|

| **Kali Linux** | Angreifer / Scan-Quelle | `192.168.42.100` | `006` | `4.14.7` | Aktiv (`eth0` UP) |

| **Wazuh-Manager** | Zentrale SIEM-Instanz | `192.168.42.20` | - | `4.14.7` | Aktiv |

| **Bob-PC** | Windows-Client (Pilotsystem) | `192.168.42.30` | `009` | `4.14.7` | `active` |

| **Alice-PC** | Windows-Client | `192.168.42.31` | `007` | `4.14.7` | `active` |

| **DC-01** | Domain Controller | `192.168.42.40` | `008` | `4.14.7` | `active` |

  

*Abgrenzung:* Die im Subnetz sichtbare IP `192.168.42.10` (`F4:A8:0D:B8:6D:91`) gehört zum physischen Management-Adapter für den SSH-Zugriff auf die VMs und ist kein Untersuchungsziel.

  

### 2.2 Validierte Überwachungskette

Jede Aktivität wurde entlang folgender Kette geprüft:  

`Netzwerkaktivität (Kali)` -> `Lokales OS / Sysmon-Log (Host)` -> `Wazuh-Agent` -> `Wazuh-Manager / Archiv` -> `Decoder & Detection-Regel (Alert)`

  

---

  

## 3. Durchgeführte Aktivitäten & Telemetrie-Analyse

  

### 3.1 ND-001 Host Discovery (`192.168.42.0/24`)

  

* **Zeitpunkt & Dauer:** 09.12.2026, ca. 12:23 Uhr CET (Laufzeit: `1,93` s)

* **Befehl:** `sudo nmap -sn -n -oA ND-001_Host_Discovery 192.168.42.0/24`

* **Ergebnis (Evidenz E-003):** 6 erreichbare Hosts im Subnetz erkannt (`192.168.42.10`, `.20`, `.30`, `.31`, `.40`, `.100`).

* **Telemetrie & Detection (`Bob-PC` / Agent `009`):**

  * Im Archiv (`wazuh-archives-4.x-2026.12.09`) lagen im Umfeld lediglich zwei unbeteiligte Systemereignisse vor: Sysmon `EID 22` (`lsass.exe` DNS-Abfrage nach `BOB-PC` um `11:24:01.694Z` - kein Bezug, da Nmap mit `-n` lief) und Sysmon `EID 7` (`explorer.exe` lädt `taskschd.dll` um `11:29:37.190Z` - reguläre Windows-Aktivität).

  * **Einordnung:** Da Kali und die Ziele im selben Layer-2-Segment liegen, nutzt privilegiertes `nmap -sn` lokale ARP-Requests. Sysmon `Event ID 3` greift erst ab Layer 3/4, weshalb zielseitig keine Netzwerk-Telemetrie entsteht.

  

---

  

### 3.2 ND-002 Port Discovery (`192.168.42.30`, `192.168.42.31`, `192.168.42.40`)

  

* **Zeitpunkt & Beleg Scan-Start:** `09.12.2026`, `18:18:31` (`+01:00`) bzw. `2026-12-09T17:18:31.822Z` - belegt durch den `sudo`-Archiveintrag von **Agent `006` (`Kali`)** im Index `wazuh-archives-4.x-2026.12.09` (Rule `5402`, `journald`, Laufzeit: `8,56` s).

* **Befehl:** `sudo nmap -sS -n --reason -oA ND-002_Port_Discovery 192.168.42.30 192.168.42.31 192.168.42.40`

* **Ergebnis (Evidenz E-006):**

  

| Zielsystem | IP-Adresse | Offene TCP-Ports (`syn-ack`, `ttl 128`) | Gefilterte Ports (`no-response`) | Einordnung / Fingerprint |

|---|---|---|---|---|

| **Bob-PC** | `192.168.42.30` | `135/tcp` (`msrpc`) | 999 | Windows-Client, aktive Firewall |

| **Alice-PC** | `192.168.42.31` | `135/tcp` (`msrpc`) | 999 | Windows-Client, identisches Exposure |

| **DC-01** | `192.168.42.40` | `53`, `88`, `135`, `139`, `389`, `445`, `464`, `593`, `636`, `3268`, `3269`, `5985` | 988 | Active-Directory-Domain-Controller-Profil |

  

* **Telemetrie & Detection (`Agent 006`, `007`, `008`, `009`):**

  * **Quellseite (`Agent 006`):** `sudo`-Befehl über `journald` (Rule `5402`, MITRE `T1548.003`) im Archiv verifiziert.

  * **Zielseite (`Agent 007`, `008`, `009`):** Im Fenster `18:18`-`18:21` CET zeigten sich auf `DC01` reguläre Authentifizierungs-/Kerberos-Events sowie unbeteiligte Sysmon-Events (z. B. `EID 11` `svchost.exe` / `lastalive0.dat` um `18:08:11` CET). Ein Sysmon-Netzwerkereignis (`EID 3`) oder Wazuh-Alert für `192.168.42.100` entstand **nicht**, da Nmap bei `-sS` nach `SYN-ACK` per `RST` abbricht, ohne den TCP-Handshake abzuschließen.

  

---

  

### 3.3 ND-003 Service Discovery (Zielsysteme LAB-00)

  

* **Zeitpunkt & Beleg Scan-Start:**

  * Clients (`.30`, `.31`): `10.12.2026`, `13:50:24` (`+01:00`) / Nmap-Start `13:51 +0100` (Laufzeit: `6,69` s)

  * DC-01 (`.40`): `10.12.2026`, `13:53:32` (`+01:00`) / Nmap-Start `13:53 +0100` (Laufzeit: `6,77` s); im Archiv (`Agent 006`, Rule `5402`) um `2026-12-10T12:53:49.704Z` (`13:53:49 +01:00`) belegt

* **Befehle:**

  * `sudo nmap -sV -n --reason -p 135 -oA ND-003_Service_Discovery_Clients 192.168.42.30 192.168.42.31`

  * `sudo nmap -sV -n --reason -p 53,88,135,139,389,445,464,593,636,3268,3269,5985 -oA ND-003_Service_Discovery_DC01 192.168.42.40`

* **Erkannte Dienste & Versionen (`syn-ack`, `ttl 128`, Windows):**

  * **192.168.42.30 (`00:0C:29:AD:6B:4E`):** `135/tcp` (`msrpc`) - Microsoft Windows RPC

  * **192.168.42.31 (`00:0C:29:20:04:14`):** `135/tcp` (`msrpc`) - Microsoft Windows RPC

  * **DC-01 / `192.168.42.40` (`00:0C:29:36:EA:BE`):**

    * Identifiziert: `53/tcp` (Simple DNS Plus), `88/tcp` (Microsoft Windows Kerberos, Serverzeit `12:53:53Z`), `135/tcp` (Microsoft Windows RPC), `139/tcp` (Microsoft Windows netbios-ssn), `389/tcp` & `3268/tcp` (Microsoft Windows Active Directory LDAP, Domain `purpleteamlab.test`, Site `Default-First-Site-Name`), `593/tcp` (Microsoft Windows RPC over HTTP 1.0), `5985/tcp` (Microsoft HTTPAPI httpd 2.0)

    * Unbestätigt / gewrappt: `445/tcp` (`microsoft-ds?`), `464/tcp` (`kpasswd5?`), `636/tcp` (`tcpwrapped`), `3269/tcp` (`tcpwrapped`)

* **Telemetrie & Detection (`DC01` / `Agent 008`):**

  * **Sysmon Event ID 3** (`NetworkConnect`, `utcTime`: `2026-12-10 12:53:53.027` / `13:53:53 +01:00`) von `192.168.42.100:47192` auf `192.168.42.40:5985` (`tcp`, `initiated: false`, `Image: System`).

  * **Wazuh-Regel `92110` (Level `4`):** *"Detected WinRM activity from 192.168.42.100 to 192.168.42.40"* (`MITRE T1021.006` / `T1021`).

  * **Einordnung:** Durch den vollständigen Verbindungsaufbau und die Service-Probes bei `-sV` entstand auf `DC01` erstmals zielseitige Netzwerk- und Detection-Telemetrie.

  

---

  

### 3.4 ND-004 DNS & Active Directory Discovery (`purpleteamlab.test`)

  

* **Zeitraum:** `10.12.2026`, `14:08:57` bis `14:10:36` (`+01:00`) / `13:08:57Z` bis `13:10:36Z` (Einzelabfragen: `14:09:32`, `14:09:58`, `14:10:18 CET`)

* **Befehle:**

  * `dig @192.168.42.40 purpleteamlab.test SOA +time=2 +tries=1`

  * `dig @192.168.42.40 _ldap._tcp.dc._msdcs.purpleteamlab.test SRV +time=2 +tries=1`

  * `dig @192.168.42.40 _kerberos._tcp.purpleteamlab.test SRV +time=2 +tries=1`

* **Erhaltene DNS- & AD-Informationen (UDP/53, `NOERROR`, `aa`):**

  * **Zone / DC-Hostname:** `purpleteamlab.test` wird autoritativ durch `dc01.purpleteamlab.test.` (`192.168.42.40`) bedient (`SOA` Serial `70`, `hostmaster.purpleteamlab.test.`).

  * **LDAP SRV:** `_ldap._tcp.dc._msdcs.purpleteamlab.test` -> `dc01.purpleteamlab.test.:389` (Prio `0`, Weight `100`).

  * **Kerberos SRV:** `_kerberos._tcp.purpleteamlab.test` -> `dc01.purpleteamlab.test.:88` (Prio `0`, Weight `100`).

* **Telemetrie & Detection (`DC01` / `Agent 008` & `Kali` / `Agent 006`):**

  * **Zielseite (`DC01`, Agent `008`):** Im Zeitraum `14:08:50`-`14:10:45` CET lagen 8 Archiveinträge vor - ausschließlich reguläre Windows-Logon-/Logoff-Events ohne Bezug zu `192.168.42.100` oder UDP/53.

  * **Quellseite (`Kali`, Agent `006`):** Im selben Zeitraum 6 Archiveinträge (`CRON`/`systemd` - `phpsessionclean.service`), kein Audit-/Command-Log der unprivilegierten `dig`-Aufrufe.

  

---

  

## 4. Findings & Monitoring-Lücken

  

* **F-001 Blind Spot bei Layer-2 Host Discovery (ARP-Sweep):**  

  * **Beobachtung:** Ein unauthentifizierter ARP-Host-Scan im lokalen Subnetz (`ND-001`) bleibt auf Endpoint-Ebene (Windows Event Logs / Sysmon) unsichtbar und löst im Wazuh-SIEM keinen Alert aus.

  * **Auswirkung:** Aktive Hosts im Segment lassen sich ohne Endpoint-Telemetrie enumerieren.

  * **Gegenmaßnahme (Empfehlung):** Einsatz netzwerkbasierter Sensoren (z. B. Suricata/Zeek auf Span-Port/Gateway oder ARP-Watch/NAC) zur Erkennung von Layer-2-Reconnaissance.

  

* **F-002 Fehlende Endpoint-Telemetrie und Detection bei halboffenem TCP-SYN-Scan (`-sS`):**  

  * **Beobachtung:** Der TCP-SYN-Portscan (`ND-002`) gegen `DC-01`, `Alice-PC` und `Bob-PC` erzeugte trotz aktiver Wazuh-Agents (`007`, `008`, `009`) und laufendem Sysmon weder ein Sysmon-Netzwerkereignis (`Event ID 3`) noch einen Detection-Alert im Wazuh-Dashboard. Lediglich auf dem überwachten Quellsystem (`Kali`, Agent `006`) wurde die `sudo`-Ausführung protokolliert.

  * **Auswirkung:** Ein Angreifer auf einem nicht überwachten System kann offene Dienste und Domain-Controller-Rollen (`53`, `88`, `389`, `445`, `5985`) kartieren, ohne auf den Windows-Zielen eine SIEM-Warnung auszulösen.

  * **Gegenmaßnahme (Empfehlung):** Aktivierung des Windows-Firewall-Droploggings (`pfirewall.log`) mit Weiterleitung an Wazuh sowie Ergänzung eines netzwerkbasierten IDS (z. B. Suricata) zur Erkennung von SYN-Scan-Mustern.

  

* **F-003 Auslösung der WinRM-Detection-Regel (`92110` / `T1021.006`) durch `nmap -sV`-Service-Probing:**  

  * **Beobachtung:** Während des Service-Scans (`ND-003`, `nmap -sV`) gegen `DC-01` (`192.168.42.40`) erzeugte die aktive Service-Erkennung auf Port `5985/tcp` ein Sysmon-Netzwerkereignis (`Event ID 3`, Quelle `192.168.42.100:47192`) und löste auf `DC01` (`Agent 008`) Wazuh-Regel `92110` (Level `4`, *Detected WinRM activity*, `MITRE T1021.006`) aus - ohne dass eine tatsächliche WinRM-Sitzung oder Authentifizierung stattfand.

  * **Auswirkung:** Service-Discovery-Probes können Alerts für *Lateral Movement* (`T1021.006`) auslösen und im SOC Fehlalarme erzeugen oder echte WinRM-Zugriffe überlagern.

  * **Gegenmaßnahme (Empfehlung):** Kontextprüfung in Detection-Regeln schärfen (Korrelation mit HTTP-/WinRM-Payloads oder Authentifizierungs-/Session-Events) und `nmap -sV`-Probes im SOC-Kontext als Scan-Signatur einordnen.

  

* **F-004 Fehlende Telemetrie bei unauthentifizierter DNS- und AD-SRV-Discovery (`ND-004`):**  

  * **Beobachtung:** Gezielte `dig`-Abfragen (`SOA`, `_ldap._tcp.dc._msdcs.purpleteamlab.test SRV`, `_kerberos._tcp.purpleteamlab.test SRV`) gegen `DC-01` (`192.168.42.40`, UDP/53) lieferten vollständige Informationen zu Zone, DC-Hostname (`dc01.purpleteamlab.test`) sowie LDAP- (`389/tcp`) und Kerberos-Diensten (`88/tcp`), ohne auf `DC01` (`Agent 008`) oder `Kali` (`Agent 006`) verwertbare Discovery- oder DNS-Query-Events zu hinterlassen.

  * **Auswirkung:** Ein Angreifer kann Active-Directory-Strukturen und kritische Dienste über unauthentifizierte DNS-Abfragen kartieren, ohne Endpoint- oder SIEM-Spuren zu erzeugen.

  * **Gegenmaßnahme (Empfehlung):** DNS-Query-/Analytical-Logging auf dem DNS-Server aktivieren oder netzwerkbasierte DNS-Telemetrie ergänzen und auffällige `SRV`- bzw. Zonenabfragen überwachen.

  

---

  

## 5. Abschlussfazit - Gesamtübersicht ND-001 bis ND-004

  

| Test-ID | Aktivität & Methode | Angreifer-Ergebnis (Kali) | Quell-Telemetrie (`Agent 006`) | Ziel-Telemetrie (`007`-`009`) | Wazuh Detection / Rule | Kernerkenntnis |

|---|---|---|---|---|---|---|

| **ND-001** | Host Discovery (`nmap -sn`, ARP) | 6 aktive Hosts im Subnetz erkannt | `sudo`-Ausführung (nicht gesondert ausgewertet) | Kein Sysmon `EID 3` (ARP auf Layer 2) | Keine | Endpoint-Telemetrie deckt Layer-2-ARP-Sweeps nicht ab (`F-001`). |

| **ND-002** | Port Discovery (`nmap -sS`) | Clients: `135/tcp`; DC-01: 12 offene AD-Ports | `sudo`-Log verifiziert (`17:18:31.822Z`, Rule `5402`) | Kein Sysmon `EID 3` (halboffener Scan ohne Handshake) | Keine | Halboffene SYN-Scans bleiben ohne Firewall-Droplog/NIDS unsichtbar (`F-002`). |

| **ND-003** | Service Discovery (`nmap -sV`) | Dienste, Banner, Domain & Serverzeit erkannt | `sudo`-Log verifiziert (`12:53:49.704Z`, Rule `5402`) | Sysmon `EID 3` auf `DC01` (`5985/tcp` von `.100:47192`) | **Rule `92110`** (Level 4, `T1021.006`) | Erst aktive Service-Probes lösen EID 3 & Rule-Treffer aus - inkl. False-Positive-Kontext (`F-003`). |

| **ND-004** | DNS & AD Discovery (`dig`, UDP/53) | `SOA`, LDAP- (`389`) & Kerberos-SRV (`88`) erhalten | Keine `dig`-Spur (unprivilegierter Aufruf) | Kein DNS-/Sysmon-Event zu `.100` | Keine | Unauthentifizierte DNS-/AD-Aufklärung ist ohne DNS-Query-Logging blind (`F-004`). |

  

**Gesamtfazit für das Detection Engineering in LAB-00:**  

Eine rein hostbasierte Überwachung mit Standard-Windows-Logs und Sysmon reicht für die frühzeitige Erkennung von Netzwerk-Reconnaissance nicht aus: Von vier typischen Discovery-Schritten war auf den Zielsystemen nur **ein einziger Probe (`ND-003`, Port `5985/tcp`)** sichtbar. Um die Aufklärungsphase zuverlässig abzudecken, sind drei gezielte Verbesserungen sinnvoll: (1) **Netzwerksensorik (Suricata/Zeek)** für ARP-, SYN-Scan- und DNS-Traffic, (2) **Windows-Firewall-Droplogging** für verworfene Portscan-Pakete sowie (3) **DNS-Query-Logging** auf dem Domain Controller.

  

---

  

## 6. Evidenzregister

  

| ID | Beleg / Artefakt | Quelle | Status |

|---|---|---|---|

| **E-001** | Interface- & Routing-Check (`ip -br addr`, `ip route`) | Kali Linux (`192.168.42.100`) | Gesichert |

| **E-002** | Systemzeit & Tool-Version (`date -Is`, `nmap --version`) | Kali Linux (`Nmap 7.991`) | Gesichert |

| **E-003** | Nmap Host-Discovery-Output (`ND-001_Host_Discovery.*`) | Kali Linux | Gesichert |

| **E-004** | Wazuh Agent Overview & Keepalives (`006`-`009`) | Wazuh Dashboard | Gesichert |

| **E-005** | Wazuh Archiv-Events (`EID 22`, `EID 7` für Agent `009`) | `wazuh-archives-4.x-2026.12.09` | Gesichert |

| **E-006** | Nmap Port-Discovery-Output (`ND-002_Port_Discovery.nmap`) | Kali Linux | Gesichert |

| **E-007** | Kali `sudo`-Archiveintrag (`17:18:31.822Z`, Rule `5402`, Agent `006`) | `wazuh-archives-4.x-2026.12.09` | Gesichert |

| **E-008** | Threat-Hunting- & Alert-Prüfung (`ND-002` Fenster `18:18`-`18:21` CET) | Wazuh Dashboard (`007`, `008`, `009`) | Gesichert |

| **E-009** | Nmap Service-Discovery-Outputs (`ND-003_Service_Discovery_Clients.*` & `_DC01.*`) | Kali Linux | Gesichert |

| **E-010** | Kali `sudo`-Archiveintrag (`12:53:49.704Z`, Rule `5402`, Agent `006`) | `wazuh-archives-4.x-2026.12.10` | Gesichert |

| **E-011** | DC01 Sysmon `EID 3` & Wazuh Rule `92110` (`12:53:53.027Z`, Port `5985/tcp`) | `wazuh-archives-4.x-2026.12.10` | Gesichert |

| **E-012** | DNS- & AD-SRV-Abfragen (`ND-004_DNS_Discovery.txt`, `dig` `SOA`/`SRV`) | Kali Linux | Gesichert |

| **E-013** | Threat-Hunting-Prüfung (`ND-004` Fenster `14:08:50`-`14:10:45` CET, `Agent 006` & `008`) | `wazuh-archives-4.x-2026.12.10` | Gesichert |

---

## 7. PL-001 Purple Loop — nächste Untersuchungsphase

Der dokumentierte Stand aus ND-001 bis ND-004 ist die **Baseline**. PL-001 macht daraus einen iterativen Detection-Engineering-Prozess:

1. **Attack:** denselben kontrollierten Recon-Schritt im autorisierten LAB-00 wiederholen.
2. **Detect:** Quell-, Host- und Netzwerksensor-Telemetrie sowie Wazuh/Suricata prüfen.
3. **Lücke finden:** erwartete gegen tatsächlich beobachtete Events und Alerts abgleichen.
4. **Regel schreiben:** eine Detection-Regel für das belegte Verhalten erstellen oder gezielt nachschärfen.
5. **Re-Run:** denselben Angriff mit der neuen Regel erneut ausführen und auf Regressionen prüfen.
6. **Beweis sichern:** Zeitfenster, Regel-ID, Ergebnis und Rohdaten im PL-001-Loop-Log und Evidenzregister festhalten.

**Status:** Das Runner- und Testgerüst ist vorhanden. Der erste Lauf und der dazugehörige Re-Run sind noch offen; deshalb wird keine der neuen Regeln als erfolgreich validiert dargestellt. Die Findings F-001 bis F-004 und die Ergebnisse ND-001 bis ND-004 bleiben die dokumentierte Ausgangsbasis.