# Labor 00 – Aufbau und Golden Baseline

**Dokumentstatus:** Arbeitsstand; Golden Baseline noch nicht freigegeben  
**Zweck:** Technische Referenz für spätere kontrollierte Simulationen und SOC-Fallakten.

## 1. Ziel und Zweck

Labor 00 beschreibt den Aufbau und den belegten Ausgangszustand des Purple-Team-Heimlabors. Es ist kein Angriffsszenario. Die Umgebung soll kontrollierte Tests, die Beobachtung technischer Telemetrie und eine nachvollziehbare SOC-Analyse ermöglichen. Ein erfolgreich eingerichtetes System belegt dabei noch keine funktionierende Detection-Kette.

## 2. Architektur und Design

Als VMware-Netzwerkadapterbezeichnungen der LAB-00-Umgebung gelten ausschließlich `Custom (VMnet8)` und `Custom (VMnet0)`. Eine Zuordnung einzelner VMs zu diesen Adaptern, Verbindungen zwischen den Netzen, physische Pfade, Routing und Isolation sind hier nicht belegt. Aus den Namen wird keine Funktion oder Verbindung abgeleitet.

Die ältere Arbeitsquelle [`Purple_Team_Homelab_Baseline_v1_0.md`](../Purple_Team_Homelab_Baseline_v1_0.md) enthält überholte beziehungsweise fehlerhafte Aussagen zur Adapterfunktion und Topologie; sie ist kein gültiger Nachweis des aktuellen Netzwerkzustands. Die Zuordnung der VMs zu den genannten Adaptern, Verbindungen, Routing und Isolation bleiben **noch nicht verifiziert**. Das Netz darf daher nicht als isoliert bezeichnet werden, bevor die Prüfungen im Validierungsprotokoll abgeschlossen sind.

## 3. Netzwerk und bekannte Komponenten

Dokumentiertes IPv4-Netz: `192.168.42.0/24`. Tatsächliche Segmentierung, VLANs, Gateway, Firewall-Regeln und Routing sind **noch nicht verifiziert**. Das vorhandene Netzwerkdiagramm liegt unverändert unter [`assets/Netzwerkdiagramm-Original.png`](assets/Netzwerkdiagramm-Original.png). Es ist eine ältere schematische Portfolio-Abbildung, kein vollständiges oder verifiziertes Ist-Diagramm; Linux01 und FreeRADIUS fehlen darin.

Die einzeln geprüften VMware-Geräteaufnahmen `EV-L00-P01` (Wazuh) und `EV-L00-P03` (FreeRADIUS) zeigen jeweils die Bezeichnungen `Custom (VMnet0)` und `Custom (VMnet8)`. Sie belegen nur die sichtbaren Geräteeinstellungen dieser jeweiligen Screenshots, nicht aktive Verbindungen oder Netzisolation. `EV-L00-P02` ist ein Probe-Screenshot und wurde aus der öffentlichen Galerie entfernt; er ist kein LAB-00-Nachweis. `EV-L00-P04` ist eine VM-Beschreibung mit einer manuell gepflegten Dienst-/Portliste und belegt weder installierte noch aktive oder erreichbare Dienste. Das ältere Diagramm `EV-L00-P05` enthält überholte Netzwerkangaben und wird nicht als aktuelle Topologie verwendet. Die ausstehenden AD- und Telemetrie-Screenshots sind in der Webgalerie als Platzhalter geführt.

## 4. Systeminventar

| System | Adresse | Rolle / bekannter Stand |
|---|---|---|
| DC01 | `192.168.42.40` | Windows Server 2019 Standard Evaluation; AD DS und DNS; Domänencontroller |
| ALICE-PC | `192.168.42.31` | Windows 10 Domänenclient; Domänenbeitritt bestätigt |
| BOB-PC | `192.168.42.30` | Windows 10 Domänenclient; Domänenbeitritt bestätigt |
| Wazuh | `192.168.42.20` | SIEM/Monitoring-System; lokale Agent-Tests sind bestätigt, zentrale Registrierung und Datenfluss bleiben offen |
| Kali Linux | `192.168.42.100` | Security-Test-/Angriffsplattform |
| Linux01 | `192.168.42.213` | Debian-Multifunktionsserver; dokumentierte Dienste sind gegen den Istzustand zu prüfen |
| FreeRADIUS | `192.168.42.131` | RADIUS-Server auf Ubuntu Server 24.04.5; Einbindung/Netzpfad offen |

Zusätzlich sind Metasploitable 2, Metasploitable 3 Linux und Metasploitable 3 Windows als Labor-Komponenten benannt. IP-Adressen, aktuelle Betriebszustände und Netzwerkzuordnung dieser Systeme sind **noch nicht verifiziert**.

## 5. Active Directory und DNS

| Merkmal | Bestätigter Wert |
|---|---|
| DNS-Domäne | `purpleteamlab.test` |
| NetBIOS | `PURPLETEAMLAB` |
| Domain Controller | `DC01.purpleteamlab.test` (`192.168.42.40`) |
| Verzeichnis-/Namensdienste | Active Directory Domain Services und DNS |

Die Domäne wurde eingerichtet und DC01 ist als Domain Controller aktiv. Die DNS-Auflösung der AD-Domäne wurde von ALICE-PC erfolgreich geprüft. Konkrete DNS-Zonen, SRV-Abfrageausgaben, Replikation (falls anwendbar), Zeitquelle und aktuelle DC-Diagnose sind hier nicht als Nachweis hinterlegt.

## 6. Windows-Clients

ALICE-PC und BOB-PC sind der Domäne erfolgreich beigetreten. Für beide wurde `Win32_ComputerSystem` mit `PartOfDomain = True` und `Domain = purpleteamlab.test` bestätigt. Damit ist der Domänenbeitritt abgeschlossen. Das belegt keine installierten Wazuh-Agenten, Sysmon-Erfassung oder zentrale Telemetrie.

## 7. Linux-Server und weitere Laborziele

Linux01 ist als Debian-Multifunktionsserver mit `192.168.42.213` dokumentiert. Eine VMware-Beschreibungsnotiz listet unter anderem SSH, BIND9, Postfix, ProFTPD, Apache, ntpsec, Samba und SNMPd. Weder diese Notiz noch die historische Baseline belegt, dass die Dienste aktuell installiert oder aktiv sind. Ports, Freigaben, Konten und Konfigurationen müssen vor einer Fallakte am System geprüft werden.

FreeRADIUS läuft laut bestätigter Projektangabe auf Ubuntu Server 24.04.5. Router-/Access-Point-Integration und 802.1X-Aufbau sind Ausbauarbeiten; konkrete Verbindungen und Sicherheitsgrenzen sind offen.

## 8. Kali und Angriffsumgebung

Kali Linux ist als kontrollierte Security-Testplattform mit Adresse `192.168.42.100` dokumentiert. Metasploitable-Systeme sind als verwundbare Ziele benannt, ihre Adressierung und Erreichbarkeit sind jedoch nicht hinterlegt. Tests dürfen nur innerhalb des tatsächlich freigegebenen und verifizierten Scopes stattfinden.

## 9. Monitoring und geplante Endpoint-Telemetrie

Wazuh ist als zentrales SIEM/Monitoring-System mit `192.168.42.20` vorhanden. Nach dem Neuaufbau im November 2026 wurden Wazuh-Agent und Sysmon auf DC-01, Alice-PC und Bob-PC installiert, konfiguriert und lokal getestet. Für Sysmon kommt die modulare Konfiguration von Olaf Hartong zum Einsatz. Zentrale Agentenregistrierung, Ereignisübertragung, Verfügbarkeit in Wazuh und Alert-Erzeugung sind nicht nachgewiesen.

Sysmon ist auf DC-01, Alice-PC und Bob-PC installiert, konfiguriert und lokal getestet. Die modulare Konfiguration stammt von Olaf Hartong. Die bestätigten lokalen Tests belegen keine vollständige zentrale Telemetrie- oder Detection-Funktionalität. Ereignisübertragung, zentrale Verfügbarkeit und Regelbewertung bleiben offen.

## 10. Abhängigkeiten für spätere Untersuchungen

- AD-Fallakten benötigen funktionierende DNS-Auflösung, Domain Controller und Domänenclients.
- Network-Discovery-Fallakten benötigen einen dokumentierten Scope, erreichbare Zielsysteme und einen belegten Netzwerkpfad.
- Endpoint-Detection-Fallakten benötigen die tatsächlich aktive Erfassungskette (Windows-Log/Sysmon → Agent → Wazuh) sowie überprüfbare Rohereignisse.
- Analystenbewertungen benötigen Zeitbezug, Rohereignisse und aktive Regelbedingungen; ein Dashboard-Alert allein reicht nicht aus.

## 11. Sicherheitsgrenzen

VM-Zuordnung, tatsächliche Verbindungen, VLANs, ACLs, Firewall-Regeln, externe Erreichbarkeit und Segmentgrenzen sind **noch nicht verifiziert**. Vor Tests ist deshalb die reale Netzreichweite festzustellen. Zugangsdaten, private Hostpfade, MAC-Adressen und Rohlogs gehören nicht in öffentliche Evidenz.

## 12. Offene Arbeiten

1. Registrierung und Kommunikation der installierten Wazuh-Agenten validieren.
2. Ereignisübertragung von jedem Windows-System bis zur zentralen Verfügbarkeit in Wazuh prüfen.
3. Aktive Detection-Regeln und reproduzierbare Ergebnisse dokumentieren.
4. Netzwerkisolation und Segmentierung abschließend überprüfen.
5. Netzwerkdiagramm-Original und tatsächliche Adapter-/VM-Zuordnung abgleichen.
6. Alle Prüfungen im [Validierungsprotokoll](LABOR-00-VALIDIERUNG.md) belegen.
7. Golden Baseline erst nach bestandenem Release Gate freigeben.

## 13. Freigabestatus

Infrastruktur und Domänenbeitritte sind laut bestätigtem Projektstand abgeschlossen. Die Golden Baseline bleibt **offen**, bis insbesondere Isolation, Telemetrie, Datenübertragung und Prüfprotokoll verifiziert sind. Ein Snapshot oder eine erfolgreich eingerichtete Domäne allein ist keine Freigabe.

## Quellen und Pflege

Die historische Arbeitsquelle mit Installationsanleitungen und früheren Prüfschritten liegt weiterhin unter [`../Purple_Team_Homelab_Baseline_v1_0.md`](../Purple_Team_Homelab_Baseline_v1_0.md). Sie ist nicht automatisch ein Nachweis des aktuellen Zustands. Neue Beobachtungen und Evidenzen sind mit Datum, Zeitzone, Prüfmethode und Evidenz-ID in der Fallakte bzw. im Validierungsprotokoll zu erfassen.
