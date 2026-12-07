## Aufbau und Grundkonfiguration der Active-Directory-Laborumgebung

|Aktenmerkmal|Eintrag|
|---|---|
|Aktenzeichen|Fallakte 00-001|
|Falltyp|Technische Projekt- und Untersuchungsakte|
|Projekt|Purple Team Home Lab|
|Dokumentationsstand|06.12.2026|
|Bearbeitungsgrundlage|SOC-Use-Case-Workflow v1.0|
|Fallgegenstand|Aufbau und Entwicklung der Laborumgebung LAB-00|
|Dokumentstatus|Arbeits- und Referenzdokumentation; Golden Baseline noch nicht freigegeben|


## 1. Executive Summary

Diese Fallakte dokumentiert den Aufbau und die technische Entwicklung von LAB-00, einer selbst betriebenen Security-Laborumgebung für praktische Untersuchungen. Die Netzwerkisolation ist noch nicht nachgewiesen.

Ziel ist eine Umgebung, in der technische Aktivitäten nachvollziehbar simuliert, Telemetriedaten untersucht und Erkenntnisse für Detection und Security Operations abgeleitet werden können.

Das Labor dient zugleich als praktische Nachweisgrundlage für den Aufbau, die Administration und die sicherheitstechnische Untersuchung einer real betriebenen IT-Umgebung.

Die Fallakte hält Ausgangslage, Ziel, technische Umsetzung, Beobachtungen, Nachweise und Bewertung fest.

Aktueller Stand: Die Windows-Active-Directory-Umgebung wurde im November 2026 neu aufgebaut. Sie umfasst DC-01, Alice-PC und Bob-PC. Wazuh-Agent und Sysmon wurden auf allen drei Systemen installiert, konfiguriert und lokal getestet. Für Sysmon kommt die modulare Konfiguration von Olaf Hartong zum Einsatz. Zentrale Ereignisübertragung, vollständige Telemetriekette, Detection-Ergebnisse und Netzwerkisolation bleiben offen, sofern dafür keine gesonderten Nachweise vorliegen.


## 2. Untersuchungsgegenstand

### 2.1 Anlass

Das Purple Team Home Lab wird aufgebaut, um praktische Security-Erfahrung nicht nur theoretisch zu beschreiben, sondern anhand eigener technischer Arbeit nachvollziehbar zu belegen.

Die Dokumentation soll zeigen:

- welche Systeme und Dienste aufgebaut und betrieben werden,
    
- welche technischen Entscheidungen bei der Umsetzung getroffen wurden,
    
- wie Sicherheitsereignisse und Angriffsszenarien untersucht werden,
    
- welche Telemetrie auf den beteiligten Systemen entsteht,
    
- wie sicherheitsrelevante Aktivitäten erkannt und analysiert werden,
    
- wie Findings bewertet und Gegenmaßnahmen abgeleitet werden.
    

Der Schwerpunkt liegt auf der nachvollziehbaren Verbindung von technischer Umsetzung und analytischer Arbeit.

### 2.2 Untersuchungsfrage

Wie wurde LAB-00 aufgebaut und technisch entwickelt, welche Funktionen erfüllt die entstandene Umgebung und welche Voraussetzungen bietet sie für nachvollziehbare Security-Operations-Untersuchungen?

### 2.3 Untersuchungsziel

Die Fallakte dokumentiert den tatsächlichen Entwicklungsweg des Labors. Dazu gehören die technische Ausgangslage, die umgesetzten Komponenten, die Konfiguration, auftretende Probleme, vorgenommene Änderungen und die technische Überprüfung der resultierenden Umgebung.

Die Dokumentation bildet die Grundlage für die technische Golden Baseline und für darauf aufbauende Untersuchungsfälle.


## 3. Untersuchungsumfang

### Bestandteil dieser Fallakte

- Aufbau und Strukturierung der Laborumgebung
    
- Bereitstellung der virtuellen Systeme
    
- Aufbau der Windows-Active-Directory-Umgebung
    
- Installation und Konfiguration von Sysmon
    
- Installation und Konfiguration des Wazuh-Agenten
    
- technische Prüfung der beteiligten Systeme
    
- Dokumentation von Abweichungen und technischen Erkenntnissen
    
- Bewertung der Eignung als Grundlage für spätere Security-Use-Cases
    

### Abgrenzung

Diese Fallakte dokumentiert den Laboraufbau. Sie ist kein abgeschlossener Angriffsszenario-Bericht und ersetzt keine späteren Untersuchungsakten zu einzelnen Angriffstechniken.

Konkrete Angriffssimulationen, deren Detection-Ergebnisse und die dazugehörige Analystenbearbeitung werden in eigenständigen Fällen dokumentiert.


## 4. Technische Umgebung

### 4.1 Aufbauprinzip

LAB-00 basiert auf einer virtualisierten Laborumgebung. Die Windows-Systeme bilden eine Active-Directory-Umgebung mit einem Domain Controller und zwei Client-Systemen.

Auf DC-01, Alice-PC und Bob-PC wurden Wazuh-Agent und Sysmon installiert, konfiguriert und lokal getestet. Sysmon nutzt die modulare Konfiguration von Olaf Hartong. Die zentrale Ereignisübertragung an den Wazuh-Manager und deren Auswertung sind damit nicht automatisch belegt.

Die Überwachungskette wird in getrennten Schritten betrachtet:

1. lokale Ereigniserzeugung durch Windows und Sysmon,
    
2. Verfügbarkeit der Ereignisse in den lokalen Eventlogs,
    
3. Aufnahme der Ereignisse durch den Wazuh-Agenten,
    
4. Übertragung an den Wazuh-Manager,
    
5. zentrale Verfügbarkeit und Auswertung,
    
6. Detection anhand der tatsächlich aktiven Regeln.
    

Das Vorhandensein einer installierten Komponente allein gilt nicht als Nachweis einer vollständig funktionierenden Überwachungskette.

### 4.2 Systeme

|System|Funktion|Dokumentierter Stand|
|---|---|---|
|DC-01|Windows Server / Domain Controller|Im November 2026 neu aufgebaut; Wazuh-Agent und Sysmon lokal installiert, konfiguriert und getestet|
|Alice-PC|Windows-Client|Wazuh-Agent und Sysmon lokal installiert, konfiguriert und getestet|
|Bob-PC|Windows-Client|Wazuh-Agent und Sysmon lokal installiert, konfiguriert und getestet|
|Sysmon|Lokale Windows-Telemetrie|Auf allen drei Systemen installiert, konfiguriert und lokal getestet; modulare Konfiguration von Olaf Hartong|
|Wazuh-Agent|Erfassung und Übertragung der Sicherheitsdaten|Auf allen drei Systemen installiert, konfiguriert und lokal getestet; zentrale Verbindung und Übertragung offen|
|Wazuh-Manager|Zentrale Überwachung und Auswertung|Adresse `192.168.42.20` im historischen Alice-PC-Lauf konfiguriert; zentrale Verfügbarkeit aktueller Endpoint-Ereignisse nicht nachgewiesen|

### 4.3 Active Directory

Für den Client Alice-PC wurde die Domäne `purpleteamlab.test` geprüft.

|Merkmal|Beobachtung|
|---|---|
|Computername|ALICE-PC|
|Betriebssystem|Windows 10 Pro for Workstations|
|Build|19045|
|Benutzerkontext|`alice-pc\alice`|
|Domänenname|`purpleteamlab.test`|
|`PartOfDomain`|True|
|Primärer DNS-Suffix|`purpleteamlab.test`|
|DNS-Server|`192.168.42.40`|
|IPv4-Adresse|`192.168.42.31`|
|Subnetzmaske|`255.255.255.0`|
|Standardgateway|In der Ausgabe nicht konfiguriert|

Die Ausgabe von `gpresult /r` zeigte eine Computer-Gruppenrichtlinie, die zuletzt von `DC01.purpleteamlab.test` angewendet wurde. Als angewendete Richtlinie wurde die `Default Domain Policy` aufgeführt.

Bei der ersten Ausführung von `nltest /dsgetdc:purpleteamlab.test` war die virtuelle Maschine DC-01 ausgeschaltet. Der Fehler `1355 “ ERROR_NO_SUCH_DOMAIN` war damit auf die fehlende Verfügbarkeit des Domain Controllers zurückzuführen und stellte keinen nachgewiesenen Fehler der Domänenkonfiguration dar.

Nach dem Einschalten von DC-01 wurde die Prüfung wiederholt. Die DC-Lokalisierung war erfolgreich.

Ausgabe der erfolgreichen Prüfung:

```
DC: \\DC01.purpleteamlab.test\
Address: \\192.168.42.40
Dom Guid: 0bc87590-8aeb-4f06-b155-f63b7e3dca37
Dom Name: purpleteamlab.test
Forest Name: purpleteamlab.test
Dc Site Name: Default-First-Site-Name
Our Site Name: Default-First-Site-Name

Flags:
PDC GC DS LDAP KDC TIMESERV GTIMESERV WRITABLE
DNS_DC DNS_DOMAIN DNS_FOREST CLOSE_SITE FULL_SECRET
WS DS_8 DS_9 DS_10 KEYLIST

The command completed successfully
```

Technische Bewertung:

Die erneute Prüfung bestätigt, dass Alice-PC bei eingeschaltetem DC-01 den Domain Controller `DC01.purpleteamlab.test` unter `192.168.42.40` lokalisieren konnte.

Der zuvor beobachtete Fehler 1355 ist durch den ausgeschalteten Zustand der DC-VM erklärt. Er wird daher nicht als dauerhaftes Finding zur Domänenkonfiguration gewertet.


## 5. Technische Untersuchungen und Umsetzung

### 5.1 Prüfung des Clients Alice-PC

Am 04.11.2026 wurden auf Alice-PC grundlegende System- und Netzwerkinformationen erhoben. Dieser historische Prüflauf ist getrennt vom dokumentierten Stand des Neuaufbaus zu betrachten und belegt nicht automatisch den aktuellen Systemzustand.

Die Prüfung umfasste:

- Hostname und Betriebssystem
    
- angemeldeten Benutzerkontext
    
- IP-Konfiguration und DNS-Zuordnung
    
- Domänenzugehörigkeit
    
- Domänencontroller-Informationen
    
- angewendete Gruppenrichtlinien
    
- vorhandene Sysmon- und Wazuh-Dienste
    

Die erste Prüfung der DC-Lokalisierung fand bei ausgeschalteter DC-VM statt. Nach dem Einschalten von DC-01 wurde die Abfrage erfolgreich wiederholt.

### 5.2 Installation des Wazuh-Agenten

Die folgenden Installationsschritte stammen aus dem historischen Alice-PC-Prüflauf vom 04.11.2026.

Auf Alice-PC wurde der Windows-Agent in Version `4.14.7-1` heruntergeladen und installiert.

Verwendeter Download:

```
Invoke-WebRequest -Uri https://packages.wazuh.com/4.x/windows/wazuh-agent-4.14.7-1.msi -OutFile $env:tmp\wazuh-agent
```

Installation mit folgenden Parametern:

```
msiexec.exe /i $env:tmp\wazuh-agent /q WAZUH_MANAGER='192.168.42.20' WAZUH_AGENT_NAME='Alice-PC'
```

Anschließend wurde der Dienst gestartet:

```
NET START Wazuh
```

Ergebnis:

```
The Wazuh service is starting.
The Wazuh service was started successfully.
```

Technische Bewertung:

Der Wazuh-Agent wurde auf Alice-PC installiert. Die Manager-Adresse `192.168.42.20` und der Agentenname `Alice-PC` wurden bei der Installation angegeben. Der anschließende Start des Windows-Dienstes war erfolgreich.

Der erfolgreiche Dienststart ist ein Nachweis für den lokalen Dienstzustand. Die erfolgreiche Registrierung und Kommunikation mit dem Wazuh-Manager müssen davon getrennt betrachtet werden.

### 5.3 Installation von Sysmon

Auch diese Beschreibung gehört zum historischen Alice-PC-Prüflauf vom 04.11.2026.

Für Sysmon wurde auf Alice-PC das Verzeichnis `C:\Sysmon` angelegt.

Anschließend wurde das Sysinternals-Paket heruntergeladen und entpackt:

```
$dir = "C:\Sysmon"
New-Item -ItemType Directory -Path $dir -Force

Invoke-WebRequest -Uri "https://download.sysinternals.com/files/Sysmon.zip" -OutFile "$dir\Sysmon.zip"

Expand-Archive "$dir\Sysmon.zip" -DestinationPath $dir -Force
```

Als Sysmon-Konfiguration wurde die folgende Datei heruntergeladen:

```
sysmonconfig-15.21.xml
```

Quelle:

```
https://github.com/olafhartong/sysmon-modular/releases/download/configs-a45dedb13a43/sysmonconfig-15.21.xml
```

Speicherort auf Alice-PC:

```
C:\Sysmon\sysmonconfig.xml
```

Der Installationsaufruf lautete:

```
Set-Location C:\Sysmon
.\Sysmon64.exe -accepteula -i .\sysmonconfig.xml
```

Technische Bewertung:

Sysmon wurde auf Alice-PC installiert. Als Konfigurationsgrundlage wurde die Sysmon-Modular-Konfiguration `15.21` verwendet.

Die tatsächliche Version der heruntergeladenen Sysmon-Binärdatei sowie die erfolgreiche Erzeugung und Verarbeitung von Sysmon-Ereignissen sind eigenständige Prüfpunkte und werden nicht allein aus dem Installationsaufruf abgeleitet.

### 5.4 Ergebnisübersicht Alice-PC

Die folgenden Angaben beziehen sich auf die dokumentierten Prüfungen vom 04.11.2026. Sie ergänzen die historische Einzelprüfung und beschreiben nicht die Verteilung der Komponenten nach dem Neuaufbau.

|Komponente / Prüfung|Ergebnis|
|---|---|
|Windows-Client|Vorhanden|
|Active-Directory-Zugehörigkeit|`PartOfDomain = True`|
|DC-Lokalisierung bei ausgeschaltetem DC|Fehler 1355|
|DC-Lokalisierung bei eingeschaltetem DC|Erfolgreich|
|Computer-Gruppenrichtlinie|`Default Domain Policy` angezeigt|
|Wazuh-Agent 4.14.7-1|Installiert|
|Wazuh-Dienst|Erfolgreich gestartet|
|Wazuh-Manager-Adresse|`192.168.42.20` konfiguriert|
|Agentenname|`Alice-PC`|
|Sysmon|Installiert|
|Sysmon-Konfiguration|Olaf Hartong Sysmon Modular 15.21|

### 5.5 Neuaufbau im November 2026

Die Windows-Active-Directory-Umgebung wurde im November 2026 mit DC-01, Alice-PC und Bob-PC neu aufgebaut. Wazuh-Agent und Sysmon wurden auf allen drei Systemen installiert, konfiguriert und lokal getestet. Für Sysmon wird die modulare Konfiguration von Olaf Hartong verwendet.

Die lokalen Tests belegen keine vollständige Überwachungskette. Zentrale Agentenregistrierung und Ereignisübertragung, Verfügbarkeit der Ereignisse im Wazuh-Manager, Detection-Ergebnisse und Netzwerkisolation bleiben offen, sofern sie nicht mit gesonderten Nachweisen belegt werden.


## 6. Findings und technische Bewertung

### F-001: DC-Lokalisierung bei ausgeschalteter virtueller Maschine

Beobachtung

Die erste Ausführung von `nltest /dsgetdc:purpleteamlab.test` lieferte Fehler 1355.

Ursache

Die virtuelle Maschine DC-01 war zum Zeitpunkt der Prüfung ausgeschaltet.

Überprüfung

Nach dem Einschalten von DC-01 wurde die Abfrage erneut ausgeführt. Der Domain Controller `DC01.purpleteamlab.test` wurde unter `192.168.42.40` erfolgreich gefunden.

Bewertung

Kein dauerhaftes Finding zur Domänenkonfiguration. Der Fehler war durch den Betriebszustand der virtuellen Maschine erklärbar und konnte durch Wiederholung der Prüfung bei eingeschaltetem DC-01 aufgelöst werden.

### F-002: Lokale Installation und Start des Wazuh-Agenten

Beobachtung

Im historischen Prüflauf vom 04.11.2026 wurde der Wazuh-Agent `4.14.7-1` auf Alice-PC installiert. Der Dienststart über `NET START Wazuh` war erfolgreich. Der aktuelle Stand aller drei Systeme ist in Abschnitt 5.5 festgehalten.

Bewertung

Die lokale Installation und der Dienststart sind durch die dokumentierte Ausgabe belegt. Die zentrale Registrierung und die tatsächliche Übertragung von Ereignissen sind davon getrennt zu validieren.

### F-003: Sysmon-Installation auf Alice-PC

Beobachtung

Im historischen Alice-PC-Prüflauf wurde Sysmon mit `sysmonconfig-15.21.xml` installiert. Der aktuelle Stand aller drei Systeme ist in Abschnitt 5.5 festgehalten.

Bewertung

Die Installation ist Bestandteil des dokumentierten Aufbaus. Für die vollständige technische Validierung sind die lokale Ereigniserzeugung und die Weiterleitung des Sysmon-Kanals an Wazuh getrennt zu betrachten.


## 7. Evidenzregister

|Evidenz-ID|Beleg|Quelle|Aussage|
|---|---|---|---|
|E-001|System- und Netzwerkausgaben|Alice-PC, PowerShell|Hostname, Betriebssystem, IP- und DNS-Konfiguration|
|E-002|Domänenstatus|Alice-PC, PowerShell/CIM|`PartOfDomain = True`, Domänenname|
|E-003|Erste DC-Lokalisierung|Alice-PC, `nltest`|Fehler 1355 bei ausgeschaltetem DC-01|
|E-004|Gruppenrichtlinienausgabe|Alice-PC, `gpresult /r`|Computer-GPO von `DC01.purpleteamlab.test`|
|E-005|Dienstabfrage vor Installation|Alice-PC, PowerShell|Keine passenden Sysmon-/Wazuh-Dienste ausgegeben|
|E-006|Erfolgreiche DC-Lokalisierung|Alice-PC, `nltest`|DC-01 bei eingeschalteter VM erfolgreich gefunden|
|E-007|Wazuh-Installation und Dienststart|Alice-PC, PowerShell|Agent installiert, Dienst erfolgreich gestartet|
|E-008|Sysmon-Installation|Alice-PC, PowerShell|Sysmon-Paket, Konfigurationsdatei und Installationsaufruf|
|E-009|Neuaufbau und lokale Endpoint-Tests|Projektbestätigung, November 2026|Wazuh-Agent und Sysmon auf DC-01, Alice-PC und Bob-PC installiert, konfiguriert und lokal getestet; Sysmon-Konfiguration von Olaf Hartong|

Hinweis zur Belegqualität: Die Ausgaben und Installationsschritte sind in der Projektkonversation dokumentiert. Separate Original-Screenshots oder exportierte Rohdateien sind damit nicht automatisch nachgewiesen. Für die spätere technische Referenz und Veröffentlichung sind die Originalbelege mit den jeweiligen Evidenz-IDs zu archivieren.


## 8. Technische Bewertung des Laboraufbaus

Der bisher dokumentierte Aufbau zeigt die grundlegende Struktur einer virtualisierten Windows-Active-Directory-Umgebung mit einem Domain Controller und zwei Clients.

Im November 2026 wurden Wazuh-Agent und Sysmon auf DC-01, Alice-PC und Bob-PC installiert, konfiguriert und lokal getestet. Der dokumentierte Dienststart und die erfolgreiche DC-Lokalisierung vom 04.11.2026 gehören zu einem historischen Alice-PC-Prüflauf. Sie belegen weder zentrale Übertragung noch Detection oder Netzwerkisolation im neu aufgebauten Labor.

Die Ergebnisse verdeutlichen die Bedeutung einer getrennten technischen Validierung: Der Zustand einer virtuellen Maschine kann die Aussage einer Netzwerk- oder Domänenprüfung unmittelbar beeinflussen. Ein fehlgeschlagener Test muss deshalb immer im Zusammenhang mit dem tatsächlichen Betriebszustand der beteiligten Systeme bewertet werden.

Für eine belastbare Laborumgebung werden die einzelnen Funktionsketten getrennt geprüft:

|Funktionsbereich|Technischer Nachweis|
|---|---|
|Netzwerk|Tatsächliche IP-Konfiguration und Erreichbarkeit|
|DNS|Namensauflösung und benötigte DNS-Einträge|
|Active Directory|Erfolgreiche DC-Lokalisierung und Domänenkommunikation|
|Sysmon|Dienstzustand und lokale Ereigniserzeugung|
|Wazuh-Agent|Dienstzustand und erfolgreiche Verbindung zum Manager|
|Wazuh-Auswertung|Empfang und Verfügbarkeit der übertragenen Ereignisse|
|Detection|Nachvollziehbare Regelbedingung und reproduzierbares Auslöseverhalten|

Diese Prüfkette bildet die Grundlage für die technische Golden Baseline.


## 9. Bedeutung für spätere SOC-Untersuchungen

LAB-00 soll nicht nur Systeme für technische Experimente bereitstellen. Die Umgebung soll eine nachvollziehbare Untersuchung sicherheitsrelevanter Aktivitäten ermöglichen.

Die geplante Arbeitsweise folgt einer zusammenhängenden Untersuchungslogik:

    1. Technik: Welche Systeme, Dienste und Konfigurationen sind beteiligt?
    
    2. Angriff: Welche Aktivität wird im Labor simuliert?
    
    3. Telemetrie: Welche Ereignisse entstehen auf den beteiligten Systemen?
    
    4. Detection: Welche Daten werden übertragen und welche Regelbedingungen greifen?
    
    5. Analyse: Was zeigen Rohereignis, Alert und ergänzende Informationen?
    
    6. Bewertung: Wie ist die Aktivität einzuordnen und welche Alternativerklärungen bestehen?
    
    7. Erkenntnis: Welche technischen oder analytischen Grenzen wurden festgestellt?
    
    8. Gegenmaßnahmen: Welche Verbesserungen lassen sich daraus ableiten?
    

Jeder spätere Untersuchungsfall soll diese Zusammenhänge anhand konkreter Belege zeigen.


## 10. Abschlussbewertung

LAB-00 wird als technische Grundlage für die praktische Untersuchung von Angriffsszenarien und deren sicherheitstechnische Auswertung entwickelt.

Die vorliegende Fallakte dokumentiert den Neuaufbau im November 2026 und bewahrt die historischen Prüfergebnisse von Alice-PC vom 04.11.2026 als eigene Momentaufnahme.

Die erste Unstimmigkeit bei der DC-Lokalisierung konnte durch die Feststellung des ausgeschalteten Zustands von DC-01 erklärt und durch eine erfolgreiche Wiederholungsprüfung aufgelöst werden.

Wazuh-Agent und Sysmon sind auf DC-01, Alice-PC und Bob-PC installiert, konfiguriert und lokal getestet. Damit ist der lokale Stand der Komponenten bestätigt. Zentrale Ereignisübertragung, vollständige Telemetriekette, Detection-Ergebnisse und Netzwerkisolation bleiben bis zu gesonderten Nachweisen offen.

Die Fallakte bildet die projektbezogene Dokumentationsgrundlage für die technische Golden Baseline und die darauf aufbauenden Security-Operations-Untersuchungen.

Abschließende Einordnung:

Der Nutzen von LAB-00 liegt darin, technische Vorgänge kontrolliert zu erzeugen, ihre Spuren zu sichern und die Erkennung anhand dieser Spuren nachvollziehbar zu bewerten.


## 11. Dokumentationsgrundlage und Qualitätsprinzipien

Diese Fallakte orientiert sich am SOC-Use-Case-Workflow v1.0. Übernommen wurden insbesondere:

- zentrale Fallakte als zusammenhängende Dokumentationsquelle,
    
- Trennung von Ausgangslage, Durchführung und Evidenz,
    
- eindeutige Evidenz- und Finding-IDs,
    
- nachvollziehbare technische Bewertung,
    
- Trennung von Beobachtung und Interpretation,
    
- dokumentierte Grenzen der Aussagekraft,
    
- abschließende Bewertung und Lessons Learned.
    

Für LAB-00 wurde der Workflow auf einen technischen Aufbau- und Validierungsfall übertragen. Eine künstliche Angriffssimulation oder ein Detection-Ergebnis wird nicht behauptet.

Dokumentationsregel: Technische Aussagen werden nur dann als Tatsachen dargestellt, wenn sie durch eine konkrete Beobachtung oder einen nachvollziehbaren Beleg gestützt werden. Planungen, Erwartungen und technische Bewertungen werden davon getrennt gehalten.

