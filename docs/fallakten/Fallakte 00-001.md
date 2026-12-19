---
id: lab-00-foundation
number: "00-001"
title: "LAB-00 Foundation"
status: "Infrastruktur eingerichtet / Baseline offen"
statusEn: "Infrastructure set up / baseline open"
statusKey: in-arbeit
date: "04.11.2026"
tags: [Security Lab, Virtualisierung, Wazuh, Sysmon, Netzwerkgrundlage]
attack: []
variant: foundation
stamp: "FOUNDATION / VALIDATION"
description: "Technische Aufbau- und Validierungsdokumentation der Active-Directory-Laborumgebung LAB-00."
summary: "Dokumentiert die Entstehung und technische Teilvalidierung des Security-Labors: virtualisierte Umgebung, Systeme und erste Telemetrie mit klar abgegrenzten offenen Prüfpunkten."
summaryEn: "Documents the creation and initial technical validation of the security lab: its virtualized environment, systems, and first telemetry components, with open checks clearly identified."
---

# FALLAKTE 00-001 - Aufbau und technische Validierung von LAB-00

  

| Aktenmerkmal | Eintrag |

|---|---|

| **Aktenzeichen** | FALLAKTE 00-001 |

| **Falltyp** | Purple Team / Lab Foundation |

| **Projekt** | Purple Team Home Lab |

| **Umgebung** | LAB-00 / Domäne `purpleteamlab.test` |

| **Dokumentationsstand** | 04.11.2026 |

| **Status** | Aufbau und Teilvalidierung dokumentiert; vollständige Monitoring-Kette noch nicht nachgewiesen |

| **Untersuchungsgegenstand** | Aufbau der virtualisierten Windows-Active-Directory-Umgebung und Einrichtung erster Telemetriekomponenten |

  

---

  

## 1. Executive Summary

  

Diese Fallakte dokumentiert den Aufbau von LAB-00 als virtualisierte Laborumgebung für kontrollierte Angriffssimulationen sowie deren technische und sicherheitsbezogene Untersuchung.

  

Im dokumentierten Stand besteht die Umgebung aus einem Windows-Active-Directory-Verbund mit DC-01 als Domain Controller sowie den Clients Alice-PC und Bob-PC. Auf Alice-PC wurden der Wazuh-Agent und Sysmon installiert. Die Domänencontroller-Erkennung war nach dem Einschalten von DC-01 erfolgreich.

  

**Ergebnis:** Die grundlegende Windows-Laborstruktur ist eingerichtet. Auf Alice-PC sind lokale Telemetriekomponenten installiert und der Wazuh-Agent-Dienst wurde erfolgreich gestartet. Eine vollständig validierte Überwachungskette - von der lokalen Ereigniserzeugung bis zur zentralen Detection - ist mit den vorliegenden Nachweisen noch nicht belegt.

  

---

  

## 2. Umgebung & technische Baseline

  

### 2.1 Beteiligte Systeme

  

| System | Rolle | Dokumentierter Stand |

|---|---|---|

| **DC-01** | Windows Server / Domain Controller | Virtuelles System eingerichtet; DC-Lokalisierung nach dem Einschalten erfolgreich |

| **Alice-PC** | Windows-Client | Windows 10 Pro for Workstations, Build `19045`; Domänenmitglied; Sysmon und Wazuh-Agent installiert |

| **Bob-PC** | Windows-Client | Virtuelles System eingerichtet; weitere technische Validierung in dieser Fallakte nicht dokumentiert |

| **Wazuh-Manager** | Zentrale Überwachung | Manager-Adresse `192.168.42.20` bei der Agent-Installation auf Alice-PC konfiguriert |

  

### 2.2 Validierte Angaben zu Alice-PC und Active Directory

  

| Merkmal | Beobachtung |

|---|---|

| Computername | `ALICE-PC` |

| Betriebssystem | Windows 10 Pro for Workstations |

| Build | `19045` |

| Benutzerkontext | `alice-pc\alice` |

| Domäne | `purpleteamlab.test` |

| `PartOfDomain` | `True` |

| Primärer DNS-Suffix | `purpleteamlab.test` |

| IPv4-Adresse | `192.168.42.31` |

| Subnetzmaske | `255.255.255.0` |

| DNS-Server | `192.168.42.40` |

| Standardgateway | In der dokumentierten Ausgabe nicht konfiguriert |

| Gruppenrichtlinie | `Default Domain Policy` wurde als angewendet angezeigt; Quelle `DC01.purpleteamlab.test` |

  

### 2.3 Überwachungskette

  

Die technische Überwachung ist in getrennten Prüfschritten zu betrachten:

  

`Windows / Sysmon` -> `lokales Eventlog` -> `Wazuh-Agent` -> `Wazuh-Manager` -> `Decoder / Detection-Regel` -> `Alert`

  

Die Installation einer Komponente oder der erfolgreiche Start eines Dienstes belegt für sich allein nicht, dass die gesamte Kette funktioniert.

  

---

  

## 3. Durchgeführte Umsetzung & technische Prüfung

  

### LAB-001 - Prüfung der Domänenanbindung von Alice-PC

  

* **Dokumentierter Prüfungstag:** 04.11.2026

* **Prüfungen:** Hostname, Betriebssystem, Benutzerkontext, IP- und DNS-Konfiguration, Domänenstatus, DC-Lokalisierung und Gruppenrichtlinien.

* **Beobachtung:** `PartOfDomain = True`; Domäne `purpleteamlab.test`; DNS-Server `192.168.42.40`.

  

Die erste Ausführung von `nltest /dsgetdc:purpleteamlab.test` schlug mit `1355 - ERROR_NO_SUCH_DOMAIN` fehl. Zum Prüfzeitpunkt war die virtuelle Maschine DC-01 ausgeschaltet.

  

Nach dem Einschalten von DC-01 wurde die Abfrage wiederholt. Alice-PC lokalisierte `DC01.purpleteamlab.test` unter `192.168.42.40`; der Befehl wurde erfolgreich abgeschlossen.

  

**Technische Bewertung:** Der erste Fehler ist durch den Betriebszustand der virtuellen Maschine erklärbar. Die erfolgreiche Wiederholungsprüfung bestätigt die DC-Lokalisierung bei eingeschaltetem DC-01. Ein dauerhafter Fehler der Domänenkonfiguration ist damit nicht belegt.

  

### LAB-002 - Installation des Wazuh-Agenten auf Alice-PC

  

* **Agent-Version:** `4.14.7-1`

* **Konfigurierter Manager:** `192.168.42.20`

* **Agentenname:** `Alice-PC`

  

Download:

  

```powershell

Invoke-WebRequest -Uri https://packages.wazuh.com/4.x/windows/wazuh-agent-4.14.7-1.msi -OutFile $env:tmp\wazuh-agent

```

  

Installation:

  

```powershell

msiexec.exe /i $env:tmp\wazuh-agent /q WAZUH_MANAGER='192.168.42.20' WAZUH_AGENT_NAME='Alice-PC'

```

  

Dienststart:

  

```powershell

NET START Wazuh

```

  

Die dokumentierte Ausgabe bestätigte, dass der Wazuh-Dienst erfolgreich gestartet wurde.

  

**Technische Bewertung:** Die lokale Installation, die angegebenen Installationsparameter und der erfolgreiche Dienststart sind dokumentiert. Eine erfolgreiche Registrierung beim Manager und die Übertragung konkreter Ereignisse sind dadurch noch nicht nachgewiesen.

  

### LAB-003 - Installation von Sysmon auf Alice-PC

  

Für Sysmon wurde das Verzeichnis `C:\Sysmon` angelegt. Das Sysinternals-Paket wurde heruntergeladen und entpackt. Als Konfigurationsgrundlage wurde `sysmonconfig-15.21.xml` von Sysmon Modular verwendet und unter `C:\Sysmon\sysmonconfig.xml` abgelegt.

  

```powershell

$dir = "C:\Sysmon"

New-Item -ItemType Directory -Path $dir -Force

  

Invoke-WebRequest -Uri "https://download.sysinternals.com/files/Sysmon.zip" -OutFile "$dir\Sysmon.zip"

  

Expand-Archive "$dir\Sysmon.zip" -DestinationPath $dir -Force

```

  

Konfigurationsdatei:

  

```text

https://github.com/olafhartong/sysmon-modular/releases/download/configs-a45dedb13a43/sysmonconfig-15.21.xml

```

  

Installationsaufruf:

  

```powershell

Set-Location C:\Sysmon

.\Sysmon64.exe -accepteula -i .\sysmonconfig.xml

```

  

**Technische Bewertung:** Die Sysmon-Installation und die verwendete Konfigurationsgrundlage sind dokumentiert. Die konkrete Version der installierten Sysmon-Binärdatei sowie die lokale Ereigniserzeugung und deren Weiterleitung an Wazuh sind mit den vorliegenden Angaben nicht abschließend bestätigt.

  

### Ergebnisübersicht

  

| Komponente / Prüfung | Ergebnis |

|---|---|

| Windows-Active-Directory-Umgebung | DC-01 und zwei Windows-Clients eingerichtet |

| Alice-PC - Domänenzugehörigkeit | `PartOfDomain = True` |

| DC-Lokalisierung bei ausgeschaltetem DC-01 | Fehler `1355` |

| DC-Lokalisierung bei eingeschaltetem DC-01 | Erfolgreich |

| Gruppenrichtlinie | `Default Domain Policy` angezeigt |

| Wazuh-Agent auf Alice-PC | Version `4.14.7-1` installiert |

| Wazuh-Dienst | Erfolgreich gestartet |

| Wazuh-Manager-Adresse | `192.168.42.20` bei Installation konfiguriert |

| Sysmon auf Alice-PC | Installation dokumentiert |

| Sysmon-Konfigurationsgrundlage | Sysmon Modular `15.21` |

  

---

  

## 4. Findings & technische Bewertung

  

### F-001 DC-Lokalisierung bei ausgeschalteter virtueller Maschine

  

* **Beobachtung:** `nltest /dsgetdc:purpleteamlab.test` lieferte zunächst Fehler `1355`.

* **Ursache:** DC-01 war zum Prüfzeitpunkt ausgeschaltet.

* **Gegenprüfung:** Nach dem Einschalten von DC-01 wurde der Domain Controller unter `192.168.42.40` erfolgreich lokalisiert.

* **Bewertung:** Kein bestätigtes dauerhaftes Finding zur Domänenkonfiguration. Der Fehler war durch den Betriebszustand der VM erklärbar.

  

### F-002 Wazuh-Agent lokal installiert, zentrale Kommunikation noch nicht belegt

  

* **Beobachtung:** Der Wazuh-Agent `4.14.7-1` wurde auf Alice-PC installiert; der Dienststart war erfolgreich.

* **Bewertung:** Der lokale Installations- und Dienstzustand ist dokumentiert. Registrierung, Ereignisübertragung und zentrale Verarbeitung müssen separat nachgewiesen werden.

  

### F-003 Sysmon installiert, Telemetrie-erzeugung noch nicht validiert

  

* **Beobachtung:** Sysmon wurde auf Alice-PC mit der Konfigurationsgrundlage Sysmon Modular `15.21` installiert.

* **Bewertung:** Die Installation ist dokumentiert. Ob die erwarteten Ereignisse lokal entstehen und zentral in Wazuh verfügbar sind, ist mit den vorliegenden Nachweisen noch offen.

  

---

  

## 5. Offene Validierung & Bedeutung für SOC-Untersuchungen

  

Für eine belastbare technische Baseline sind die folgenden Funktionsbereiche getrennt zu prüfen:

  

| Funktionsbereich | Erforderlicher Nachweis | Stand dieser Fallakte |

|---|---|---|

| Netzwerk | Tatsächliche IP-Konfiguration und Erreichbarkeit | Teilweise dokumentiert für Alice-PC |

| DNS | Namensauflösung und benötigte DNS-Einträge | DNS-Server-Zuordnung dokumentiert; vollständige Prüfung offen |

| Active Directory | Erfolgreiche DC-Lokalisierung und Domänenkommunikation | DC-Lokalisierung erfolgreich wiederholt |

| Sysmon | Dienstzustand und lokale Ereigniserzeugung | Installation dokumentiert; Ereigniserzeugung nicht nachgewiesen |

| Wazuh-Agent | Dienstzustand und Verbindung zum Manager | Dienststart dokumentiert; zentrale Verbindung nicht durch diesen Nachweis bestätigt |

| Wazuh-Auswertung | Empfang und Verfügbarkeit übertragener Ereignisse | Noch nicht durch diese Fallakte nachgewiesen |

| Detection | Nachvollziehbare Regelbedingung und reproduzierbares Auslöseverhalten | Noch nicht untersucht |

  

LAB-00 bildet die technische Grundlage für spätere SOC-Untersuchungen. Der analytische Mehrwert entsteht durch die nachvollziehbare Verbindung von kontrolliert erzeugter Aktivität, lokaler und zentraler Telemetrie, Detection-Auswertung und technischer Bewertung.

  

Konkrete Angriffssimulationen und deren Detection-Ergebnisse werden in eigenen Untersuchungsfällen dokumentiert. Diese Fallakte bleibt auf Aufbau, Einrichtung und den belegten Validierungsstand der Laborumgebung begrenzt.

  

---

  

## 6. Evidenzregister

  

| ID | Beleg / Artefakt | Quelle | Dokumentierte Aussage |

|---|---|---|---|

| **E-001** | System- und Netzwerkausgaben | Alice-PC, PowerShell | Hostname, Betriebssystem sowie IP- und DNS-Konfiguration |

| **E-002** | Domänenstatus | Alice-PC, PowerShell/CIM | `PartOfDomain = True`, Domänenname |

| **E-003** | Erste DC-Lokalisierung | Alice-PC, `nltest` | Fehler `1355` bei ausgeschaltetem DC-01 |

| **E-004** | Gruppenrichtlinienausgabe | Alice-PC, `gpresult /r` | Computer-GPO von `DC01.purpleteamlab.test`; `Default Domain Policy` angezeigt |

| **E-005** | Dienstabfrage vor Installation | Alice-PC, PowerShell | Keine passenden Sysmon-/Wazuh-Dienste ausgegeben |

| **E-006** | Erfolgreiche DC-Lokalisierung | Alice-PC, `nltest` | DC-01 bei eingeschalteter VM erfolgreich gefunden |

| **E-007** | Wazuh-Installation und Dienststart | Alice-PC, PowerShell | Agent installiert; Dienststart erfolgreich |

| **E-008** | Sysmon-Installation | Alice-PC, PowerShell | Sysmon-Paket, Konfigurationsdatei und Installationsaufruf dokumentiert |

  

**Hinweis zur Belegqualität:** Die Ausgaben und Installationsschritte sind in der bisherigen Projektdokumentation beschrieben. Separate Original-Screenshots oder exportierte Rohdateien sind damit nicht automatisch nachgewiesen. Für eine spätere technische Referenz und Veröffentlichung sollten die Originalbelege unter den jeweiligen Evidenz-IDs archiviert werden.