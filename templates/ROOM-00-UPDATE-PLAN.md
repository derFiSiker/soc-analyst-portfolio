# Room00 – Vorschlag zur Überarbeitung

## Ziel von Room00
Room00 dokumentiert Aufbau und technische Ausgangslage des Labs: Systeme, Rollen, physische und logische Verbindungen, Monitoring und Untersuchungsbereiche. Es ist die Referenz für spätere Rooms – kein Angriffsszenario.

## 1. Zentrale Korrektur
Das bisherige Diagramm zeigt die AD-Umgebung auf der Opferseite und Kali/Wazuh auf Angreifer-/Monitoringseite. Der Debian-Multifunktionsserver fehlt, obwohl er Ziel der in ROOM-01 beschriebenen Network-Discovery-Untersuchung ist. Er muss im Diagramm und Systeminventar ergänzt werden.

## 2. Empfohlene Gliederung
1. Lab Overview
2. Physical Setup
3. Network Architecture
4. System Inventory
5. Logical Lab Areas
6. Telemetry & Monitoring
7. Use-Case Scope
8. Current State & Planned Extensions

## 3. Bestätigte Systemübersicht
| System | IP | Rolle |
|---|---|---|
| DC-01 | `192.168.42.40` | Windows Server 2019, AD, DNS, Fileserver |
| Bob-PC | `192.168.42.30` | Windows-10-Client |
| Alice-PC | `192.168.42.31` | Windows-10-Client |
| Kali | `192.168.42.100` | Angriffsplattform |
| Wazuh | `192.168.42.20` | SIEM / Monitoring |
| Debian-Multifunktionsserver | `192.168.42.213` | Debian 13, Linux-Zielsystem; Ziel in ROOM-01 |
| FreeRADIUS | `192.168.42.131` | Netzwerkzugang / WLAN-Enterprise-Ausbaupfad |

Subnetz `192.168.42.0/24`; AD-Domäne `redteamlab.local`. Installierte und aktive Debian-Dienste erst nach Prüfung der realen Konfiguration aufführen.

## 4. Netzwerkdarstellung – zwei Ebenen

### Physische Verbindung
- Desktop: Linux Mint und VMware Workstation Pro
- Laptop: Windows 11 und VMware Workstation Pro
- TP-Link TL-SG-108 verbindet ausschließlich Laptop und Desktop
- Switch nicht mit Heimrouter/Heimnetz verbunden
- ausschließlich VMnet0 im Bridged-Modus
- keine weiteren virtuellen Netzwerke oder zusätzlichen VM-Netzwerkadapter

### Logische Gruppierung im Labornetz
- AD-/Windows-Umgebung: DC-01, Alice-PC, Bob-PC
- Linux-Zielsystem: Debian-Multifunktionsserver
- Angriffsplattform: Kali
- Monitoring: Wazuh
- Netzwerkzugang / zukünftiger WLAN-Ausbau: FreeRADIUS

Die Gruppierung ist funktional, nicht physische oder VLAN-Segmentierung. Alle genannten Systeme liegen nach aktuellem Stand im selben Subnetz. VM-Host-Zuordnung und Wazuh-Platzierung nur einzeichnen, wenn anhand der realen VMware-/Host-Konfiguration bestätigt.

## 5. Use-Case-Kontexte sauber trennen

### AD-/Windows-Use-Cases
Geplante Untersuchungsfelder wie Kerberoasting, Pass-the-Hash und Lateral Movement beziehen sich auf die AD-Domäne, den Domain Controller und die Windows-Clients. Voraussetzungen und Telemetrie werden pro Use-Case festgelegt.

### Linux-/Netzwerk-Use-Cases
ROOM-01 untersucht Network Discovery gegen Debian `192.168.42.213`. Der Multifunktionsserver muss deshalb in Room00 als eigenständiges Zielsystem sichtbar sein.

Der Multifunktionsserver muss nicht verworfen werden. Seine Dienste werden aber nicht pauschal in jeden Use-Case hineingezogen. Mailserver-Banner, DNS-Dienst des Debian-Servers und DNS-Dienst des Domain Controllers sind getrennte Komponenten und dürfen nicht ohne technische Prüfung gleichgesetzt werden.

### WLAN-Enterprise
FreeRADIUS und die LANCOM-Geräte bilden einen separaten Ausbaupfad. Diese Erweiterung klar als geplant/ausgelagert kennzeichnen und nicht mit dem aktuellen ROOM-01-Scope vermischen.

## 6. Konkrete Room00-Änderungen
1. Debian `192.168.42.213` in Diagramm ergänzen.
2. Debian 13 und Rolle im Inventar aufnehmen.
3. Explizit erklären, dass ROOM-01 dieses System als Ziel nutzt.
4. AD-/Windows- und Linux-/Netzwerk-Untersuchungsbereiche unterscheiden.
5. Wazuh als Monitoring/SIEM, nicht als Angreifer darstellen.
6. Physische Topologie und logische Gruppierung visuell unterscheiden.
7. Keine unbestätigten VLANs, Netzwerksegmente, Adapter oder VM-Host-Zuordnungen einzeichnen.
8. Debian-Dienste nur nach realer Konfigurationsprüfung nennen.
9. Bestehende korrekte Room00-Inhalte erhalten.
10. Room00 mit einem Verweis auf ROOM-01 ergänzen.

## 7. Textvorschlag für Room00
> Das Lab umfasst neben der Active-Directory-Umgebung ein Linux-Zielsystem für netzwerk- und dienstbezogene Untersuchungen. Der Debian-Multifunktionsserver (`192.168.42.213`) wird unter anderem in ROOM-01 für die Simulation und Analyse von Network-Discovery-Aktivitäten verwendet. Die Windows-Domänenumgebung mit Domain Controller und Clients bildet dagegen die Grundlage für AD-bezogene Angriffsszenarien. Beide Untersuchungsbereiche werden im selben Labornetz betrieben, in der Dokumentation jedoch nach ihrem jeweiligen Zweck getrennt betrachtet. Wazuh stellt die zentrale Monitoring- und SIEM-Komponente dar.

Dieser Text beschreibt eine funktionale Trennung, keine technische Netzsegmentierung.

## 8. Vor Veröffentlichung aus der Realität ergänzen
- Zuordnung jeder VM zu Desktop oder Laptop
- tatsächliche Platzierung/Host-Zuordnung des Wazuh-Servers
- tatsächlich installierte und aktive Debian-Dienste
- tatsächliche Telemetriequellen des Debian-Servers
- tatsächliche Darstellung der Verbindungen im bestehenden Room00

Diese Punkte blockieren den Workflow nicht; sie müssen vor verbindlichen technischen Aussagen in Room00 anhand der realen Konfiguration bestätigt werden.
