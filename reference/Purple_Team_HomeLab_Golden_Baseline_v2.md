# Purple Team Home Lab – Golden Baseline

> **Dokumentationsstand:** 01.12.2026  
> **Status:** Konsolidierter technischer Stand der baseline

## Dokumentationszweck

Diese Dokumentation beschreibt den aktuell bestätigten Aufbau des persönlichen Purple-Team-Home-Labs. Sie dient als:

1. technische Referenz für den späteren Wiederaufbau,
2. reproduzierbare Dokumentation für technisch versierte Dritte,
3. Grundlage für spätere öffentliche Darstellungen auf Website, GitHub und LinkedIn.

Die Dokumentation beschreibt nicht nur, **was** installiert wurde, sondern stellt – soweit die vorhandenen Informationen dies zulassen – den Zusammenhang zwischen **Technik → Angriff → Telemetrie → Detection → Analyse → Bewertung → Erkenntnis** her.

---

00 · Purple Team Lab  Baseline
Dokumentationszweck
Diese Dokumentation beschreibt den aktuell bestätigten Aufbau meines persönlichen PurpleTeam Homelab.
Sie dient als:

Technische Referenz für den späteren Wiederaufbau,
Grundlage für spätere öffentliche Darstellungen auf Website, GitHub und LinkedIn.
Die Dokumentation beschreibt nicht nur, was installiert wurde, sondern stellt – soweit die vorhandenen Informationen dies zulassen – den Zusammenhang zwischen Technik → Angriff → Telemetrie → Detection → Analyse → Bewertung → Erkenntnis her.

weiter geht es mit 01 · Zielbild und Architektur

01 · Zielbild und Architektur
Das Labor ist eine isolierte Umgebung für PurpleTeam Szenarien. Inspiriert vom Konzept, in einer Isolierten Umgebung nicht nur die Angriffe zu Simulieren sondern auch die Angriffswege zu erfassen und nach zu vollziehen, verbindet das Sicherheitslabor eine Active-Directory Zielumgebung, eine Kali-Angriffsplattform, Ein zentrales SIEM mit Wazuh und einem Multifunktionsserver für Linux Telemetriedaten.
In einem separaten Schritt wird als erste Erweiterung die WLAN-/RADIUS-Umgebung neu aufgebaut mit 2 Netzwerkgeräten 1 Router und 1 AP 1 Zusätzliche VM ein FreeRADIUS Server.

Komponente	            Adresse	      Aktueller Stand
PurpleTeam Subnetz	192.168.42.0/24	geprüft
DC01	                  192.168.42.40	gepruft
Alice-PC	            192.168.42.31	geprüft
Bob-PC	            192.168.42.30	geprüft
Wazuh	                  192.168.42.20	geprüft
Kali	                  192.168.42.100	geprüft
Linux01	            192.168.42.213	geprüft
FreeRADIUS	            192.168.42.131    eingerichtet

weiter geht es mit 02 · VMware Netzwerk und physische Verbindung

02 · VMware Netzwerk und physische Verbindung
2.1 Aktuell bestätigte Konfiguration:
Die Verbindung zwischen der Kali-VM auf dem Laptop und der Active-Directory Umgebung auf dem Desktop erfolgt physisch über die Netzwerk Adatper von Laptop und Desktop und einem TP-Link TL-SG-108 Unmanaged Switch via Ethernet Kabel SFTP Cat6 verbunden.
Der Hypervisor VMWare verfügt über eine Virtuellen Netzwerk Editor dort wurde ein Virtuelles Custom Netzwerk VMnet0 im Bridged-Modus eingerichtet und an die physischen Netzwerk Adapter von Laptop und Desktop gebunden. Damit ergibt sich für den zentralen und isolierten Kommunikationspfad:

Laptop
└── Hypervisor
└── VMware Workstation Pro
└── Kali Linux
└── VMnet0 (Bridged)
└── Wazuh-Server
└── VMnet0 (Bridged)
│
│ physisches LAN / Switch
│
Desktop
└── Hypervisor
└── VMware Workstation Pro
├── DC01
└── VMnet0 (Bridged)
├── Alice-PC
└── VMnet0 (Bridged)
|── Bob-PC
└── VMnet0 (Bridged)

Optional wird VMnet8 NAT als zweiter Netzwerkadapter eingerichtet aber der Status ist standardmäßig not connected, und ausschließlich für Updates oder dem installieren des Wazuh Agenten.

weiter geht es mit 03 · Einrichten des Domain Controller und dem Active Directory

03 · Einrichten des Domain Controller und dem Active Directory
3.1 Statische IP
PowerShell 

PS C:\Users\Administrator> netsh interface ipv4 set address name="Ethernet" static 192.168.42.40 255.255.255.0
Konfiguriert den Ethernet Adapter mit einer statischen IP-Adresse und der Subnetzmaske

3.2 Hostname
PowerShell

PS C:\Users\Administrator> Rename-Computer -NewName "DC01" -Restart
after reboot

3.3 ADDS
PowerShell

PS C:\Users\Administrator> Install-WindowsFeature -name AD-Domain-Services -IncludeManagementTools
Installiert die Active-Directory-Domänendienste einschließlich der Verwaltungskomponenten.

3.4 Active Directory Forest und Domäne
PowerShell

PS C:\Users\Administrator> Install-ADDSForest -DomainName purpleteamlab.local -skipprechecks
Es erscheint eine Abfrage zur Erstellung eines Safe Mode Administrator Passwort nachdem neustart

3.5 Domänen User und Administrator accounts
PowerShell

PS C:\Users\Administrator> net user gambit Password1 /add /domain

PS C:\Users\Administrator> net user rogue Password1 /add /domain

PS C:\Users\Administrator> net user wolverine Password123 /add /domain

PS C:\Users\Administrator> net user sqladmin Password45 /add /domain
3.6 Domänen User 'wolverine' mit Erhöhte Privilegien
PowerShell

PS C:\Users\Administrator> net localgroup "Administrators" wolverine /add

PS C:\Users\Administrator> net group "Domain Admins" wolverine /add /domain

PS C:\Users\Administrator> net group "Enterprise Admins" wolverine /add /domain

PS C:\Users\Administrator> net group "Group Policy Creator Owners" wolverine /add /domain

PS C:\Users\Administrator> net group "Schema Admins" wolverine /add /domain
3.7 Domänen User 'sqladmin' mit Erhöhte Privilegien
PowerShell

PS C:\Users\Administrator> net localgroup "Administrators" sqladmin /add

PS C:\Users\Administrator> net group "Domain Admins" sqladmin /add /domain

PS C:\Users\Administrator> net group "Enterprise Admins" sqladmin /add /domain

PS C:\Users\Administrator> net group "Group Policy Creator Owners" sqladmin /add /domain

PS C:\Users\Administrator> net group "Schema Admins" sqladmin /add /domain
3.8 New GPO
PowerShell

PS C:\Users\Administrator> New-GPO -Name DisableAVGPO -Comment "This GPO disables AV on the entire domain"
3.9 Disabling Antimalware and real-time protection
PowerShell
PS C:\Users\Administrator> Set-GPRegistryValue -Name 'DisableAVGPO' -Key "HKLM\Software\Policies\Microsoft\Windows Defender" -ValueName "ServiceKeepAlive" -Type DWORD -Value 0

PS C:\Users\Administrator> Set-GPRegistryValue -Name 'DisableAVGPO' -Key "HKLM\Software\Policies\Microsoft\Windows Defender\Real
-Time Protection" -ValueName "DisableRealtimeMonitoring" -Type DWORD -Value 1
3.10 Disabling Windows Defender Antivirus, Firewalls
PowerShell

PS C:\Users\Administrator> Set-GPRegistryValue -Name DisableAVGPO -Key"HKLM\Software\Policies\Microsoft\Windows Defender" -ValueName "DisableAntiSpyware" -Type DWORD -Value 1

PS C:\Users\Administrator> Set-GPRegistryValue -Name DisableAVGPO -Key"HKLM\Software\Policies\Microsoft\WindowsFirewall\StandardProfile" -ValueName "EnableFirewall" -Type DWORD -Value 0

PS C:\Users\Administrator> Set-GPRegistryValue -Name DisableAVGPO -Key"HKLM\Software\Policies\Microsoft\WindowsFirewall\DomainProfile" -ValueName "EnableFirewall" -Type DWORD -Value 0

PS C:\Users\Administrator> Set-GPRegistryValue -Name DisableAVGPO -Key"HKLM\Software\Policies\Microsoft\WindowsFirewall\PublicProfile" -ValueName "EnableFirewall" -Type DWORD -Value 0
weiter geht es mit 04 · Einrichten der Windows Clients


04 · Einrichten der Windows Clients
4.1 Alice-PC
IP: 192.168.42.31
Rolle: Windows Client / Domänenmitglied

4.2 Bob-PC
IP: 192.168.42.30
Rolle: Windows Client / Domänenmitglied

4.3 Domänenbeitritt
PowerShell

Add-Computer -DomainName "purpleteamlab.local" -Credential (Get-Credential) -Restart
Fügt den jeweiligen Client der aktuellen Domäne hinzu. Die Zugangsdaten werden interaktiv eingegeben.

4.4 Validierung
PowerShell

(Get-CimInstance -ClassName Win32_ComputerSystem).Domain 
nltest /dsgetdc:purpleteamlab.local 
nslookup dc01.purpleteamlab.local 
gpresult /r
Prüft Domänenzugehörigkeit, DC-Ermittlung, DNS-Auflösung und angewendete Gruppenrichtlinien.

weiter geht es mit05 · Einrichten des Debian Multifunktionsserver

05 · Einrichten des Debian Multifunktionsserver
5.1 System
Hostname: Linux01
IP: 192.168.42.213
Betriebssystem: Debian 13
Rolle: Multifunktionsserver / mehrere bewusst exponierte Dienste

Der Server erweitert die Angriffsfläche des Labs und erzeugt gleichzeitig zusätzliche Linux-Telemetrie. Die bereitgestellten Dienste werden deshalb als Teil der Baseline dokumentiert.

5.2 Dienste
Dienst	Port	Zweck
OpenSSH	22/tcp	Remote Administration
BIND9	53/tcp + udp	DNS Forward/Reverse
Postfix	25/tcp	Mail
ProFTPD	21/tcp	FTP
Apache 2.4	80/tcp	Web
ntpsec	123/udp	Zeitdienst
Samba	445/tcp	SMB / Shared File Storage
SNMPd	161/udp	Monitoring
5.3 OpenSSH
Bash

sudo apt install openssh-server -y sudo systemctl status ssh

Installiert den SSH-Server und überprüft anschließend seinen Dienststatus.

5.4 BIND9
Bash

sudo apt install bind9 bind9utils -y
Installiert den DNS-Server und die zugehörigen Werkzeuge.

Die aktuelle Konfiguration enthält eine Forward-Zone purpleteamlab.local und eine Reverse-Zone für 192.168.42.0/24.

Bash

sudo named-checkconf 
sudo named-checkzone purpleteamlab.local /etc/bind/db.purpleteamlab.local 
sudo named-checkzone 42.168.192.in-addr.arpa /etc/bind/db.192.168.42 
sudo systemctl restart named
Prüft Syntax und Zonendateien und startet BIND9 nach erfolgreicher Prüfung neu.

Bash

nslookup server1.purpleteamlab.local 192.168.42.213
nslookup 192.168.42.213 192.168.42.213
Prüft Forward- und Reverse-Auflösung des Servers.

Architekturhinweis: Die aktuelle Server-Dokumentation beschreibt Linux01 als BIND9-Server für purpleteamlab.local, während DC01 ebenfalls die DNS-Rolle besitzt. Die genaue Rollenverteilung bzw. Weiterleitung wird vor der endgültigen Freigabe als Konsistenzpunkt geprüft.

5.5 Postfix
Bash

sudo apt install postfix -y postconf mailname 
sudo systemctl status postfix
lliert den Maildienst, prüft den konfigurierten Mailnamen und kontrolliert den Dienststatus.

5.6 ProFTPD
Bash

sudo apt install proftpd -y
Installiert den FTP-Server. Der Dienst wird im Labor als kontrollierte zusätzliche Angriffsfläche verwendet.

Konfiguration:

Plain Text

ServerName server1.redteamlab.local DefaultRoot ~
Setzt den Servernamen und begrenzt Benutzer auf ihr Home-Verzeichnis.

5.7 Apache
Bash

sudo apt install apache2 -y
Installiert den Webserver für lokale Webtests.

Bei Verwendung des dokumentierten Virtual Hosts:

Bash

sudo a2dissite 000-default.conf 
sudo a2ensite server1.conf 
sudo apache2ctl configtest 
sudo systemctl restart apache2
Aktiviert den Server1-Virtual-Host, prüft die Apache-Konfiguration und lädt Apache neu.

5.8 ntpsec
Bash

sudo apt remove openntpd -y 
sudo apt install ntpsec -y 
sudo systemctl status ntpsec ntpq -p
Stellt den Zeitdienst auf ntpsec um und prüft Dienst sowie bekannte Zeitquellen.

5.9 Samba / Shared File Storage
Bash

sudo apt install samba smbclient -y
Installiert Samba und die Client-Werkzeuge für SMB-Tests.

Bash

sudo mkdir -p /projekte 
sudo groupadd projekte 
sudo chown root:projekte /projekte 
sudo chmod 775 /projekte
Erstellt die gemeinsame Projektfreigabe und ordnet sie einer eigenen Unix-Gruppe zu.

Konfigurationsprinzip:

Plain Text

[global] workgroup = REDTEAMLAB server string = Samba %v unix password sync = yes passwd program = /usr/bin/passwd %u security = user map to guest = Bad User [PROJEKTE] path = /projekte read only = no valid users = @projekte create mask = 0664 directory mask = 0775
Die Freigabe PROJEKTE stellt den Shared-File-Bereich bereit. Der Zugriff wird über die Gruppe projekte gesteuert.

Bash

sudo smbpasswd -a <USERNAME> 
sudo testparm -s 
sudo systemctl restart smbd 
sudo systemctl status smbd
Richtet einen Samba-Zugang für den jeweiligen Testbenutzer ein, prüft die Konfiguration und kontrolliert anschließend den SMB-Dienst.

5.10 SNMPd
Plain Text

agentAddress udp:161 rocommunity <RO-COMMUNITY> 192.168.42.0/24 rwcommunity <RW-COMMUNITY> 192.168.42.0/24

Erklärung: Stellt SNMP für Monitoringtests bereit. Der RW-Zugang ist eine bewusst vorhandene Labor-Angriffsfläche und ausdrücklich keine Produktions-Empfehlung.
Die dokumentierte SNMP-Konfiguration umfasst einen Read-only-Community-Zugang für das Lab-Netz und zusätzlich einen Read-write-Zugang.

Bash

sudo systemctl restart snmpd ss -ulnp | grep 161
Lädt die Konfiguration neu und prüft, ob SNMP auf UDP/161 lauscht.

weiter geht es mit06 · Kali Linux Attack Platform


06 · Kali Linux Attack Platform
6.1 System
Hostname: Kali
IP: 192.168.42.100
Betriebssystem: Kali-2026.1
Rolle: Security Testing / Angriffsplattform

Kali dient als zentrale Plattform für Reconnaissance, Security Testing und spätere kontrollierte Angriffsszenarien.

weiter geht es mit 07 · Wazuh, Sysmon und Telemetrie


07 · Wazuh, Sysmon und Telemetrie
7.1 Wazuh
IP: 192.168.42.20
Rolle: zentrale Monitoring-/SIEM-Plattform

7.2 Sysmon
Sysmon wird auf den Windows-Systemen eingesetzt, um zusätzliche Prozess-, Netzwerk- und Systemtelemetrie bereitzustellen. Die Daten bilden zusammen mit Windows Event Logs eine Grundlage für spätere Detection Use Cases.

7.3 Wazuh Agents
Dokumentiert werden ausschließlich tatsächlich eingerichtete Agents.

Windows-Prüfung:

PowerShell

Get-Service WazuhSvc
Prüft, ob der Wazuh-Agent-Dienst auf einem Windows-System vorhanden ist und welchen Zustand er besitzt.

Linux-Prüfung, sofern ein Agent tatsächlich installiert ist:

Bash

systemctl status wazuh-agent
Prüft den Dienststatus des Linux-Wazuh-Agents.

7.4 Funktionstest
Vor dem Snapshot wird ein harmloses Testereignis erzeugt, beispielsweise über eine konfigurierte FIM-Änderung oder einen definierten Login-/Logout-Test.

Prüfkette:
Endpunkt
↓
Sysmon / Windows Event Log bzw. Linux-Log
↓
Wazuh Agent
↓
Wazuh Manager
↓
Indexer
↓
Dashboard

Damit wird die gesamte Telemetrie-Kette geprüft und nicht lediglich die Installation eines Dienstes.

weiter geht es mit 08 · Telemetrie- und Detection-Baseline

08 · Telemetrie- und Detection-Baseline

Die Golden Baseline bildet den Referenzzustand für spätere Purple-Team-Fälle.

Quelle	            Beispiel	                  Zweck
Windows Event Logs	Anmeldung / Systemereignisse	Grundlegende Windows-Telemetrie
Sysmon	            Prozess-/Netzwerkereignisse	Verhaltensanalyse
Wazuh Agent	            Agent Events	            zentrale Sammlung
Linux01	            Dienst-/Systemlogs	      Linux-Telemetrie
Nmap	                  offene Dienste	            Exposure-Baseline

Der spätere Use Case soll nicht bei einem Alert beginnen und dort enden. 
Ziel ist eine nachvollziehbare Kette von Angriff über Telemetrie und Detection bis zur Analyse und Bewertung.

weiter geht es mit 09 · WLAN - LANCOM - RADIUS

09 · WLAN - LANCOM - RADIUS
Geplanter Aufbau
•LANCOM Router 730-4G+
•LANCOM LW500 Access Point
•eigene RADIUS-VM
•RADIUS-Authentifizierung
•Einbindung des LANCOM Routers
•Einbindung des LANCOM AP
•Enterprise-WLAN / 802.1X, soweit für den tatsächlichen Aufbau vorgesehen
•Authentifizierungstests
•Fehlerszenarien
•Telemetrie und Monitoring

weiter geht es mit 10 · Vollständiges Baseline-Prüfprotokoll

# 10 · Vollständiges Golden-Baseline-Prüfprotokoll

> **Das Prüfprotokoll steht bewusst am Ende.** Es prüft den zuvor dokumentierten Gesamtzustand und dient als Release Gate für den Snapshot.

## 10.1 VMware

- [ ] Alle VMs vorhanden und erwartungsgemäß benannt
- [ ] VMnet-Zuordnung geprüft
- [ ] VMnet0 = Bridged für den bestätigten Kommunikationspfad
- [ ] Keine unbeabsichtigten zusätzlichen Adapter
- [ ] MAC-Adressen dokumentiert
- [ ] Snapshot-/Rollback-Zustand geprüft

## 10.2 VM-Status

- [ ] DC01 läuft
- [ ] Alice-PC läuft
- [ ] Bob-PC läuft
- [ ] Server1 läuft
- [ ] Wazuh läuft
- [ ] Kali läuft

## 10.3 Netzwerk

### Windows

```powershell
ipconfig /all
Get-NetIPConfiguration
```

**Erklärung:** Prüft IP-Adresse, Subnetz, DNS, Gateway und aktive Schnittstellen.

### Linux

```bash
ip addr
ip route
resolvectl status
hostnamectl
```

**Erklärung:** Prüft Adressen, Routing, DNS-Auflösung und Systemidentität.

### Erwartete Kernadressen

- [ ] DC01 `192.168.42.40`
- [ ] Wazuh `192.168.42.20`
- [ ] Bob-PC `192.168.42.30`
- [ ] Alice-PC `192.168.42.31`
- [ ] Kali `192.168.42.100`
- [ ] Server1 `192.168.42.213`

## 10.4 Connectivity

Von Kali aus:

```bash
ping 192.168.42.40
ping 192.168.42.213
ping 192.168.42.20
ping 192.168.42.30
ping 192.168.42.31
```

**Erklärung:** Prüft die grundlegende Erreichbarkeit. Falls ICMP bewusst blockiert wird, muss stattdessen die Erreichbarkeit eines tatsächlich angebotenen Dienstes geprüft werden.

## 10.5 DNS

```text
nslookup dc01.redteamlab.local
nslookup server1.redteamlab.local
```

**Erklärung:** Prüft die Forward-Auflösung wichtiger Lab-Systeme.

```bash
dig -x 192.168.42.40
dig -x 192.168.42.213
```

**Erklärung:** Prüft die Reverse-DNS-Auflösung.

## 10.6 Active Directory

```powershell
Get-ADDomain
Get-ADForest
Get-DnsServerZone
dcdiag
Get-SmbShare
```

**Erklärung:** Prüft AD-Domäne, Forest, DNS, Domain-Controller-Funktion und relevante Freigaben.

## 10.7 Clients

```powershell
(Get-CimInstance Win32_ComputerSystem).Domain
nltest /dsgetdc:redteamlab.local
nslookup dc01.redteamlab.local
gpresult /r
```

**Erklärung:** Prüft Domänenmitgliedschaft, DC-Ermittlung, DNS und Gruppenrichtlinien.

## 10.8 Server1

```bash
systemctl --type=service --state=running
```

**Erklärung:** Zeigt aktuell laufende Dienste und dient als erster Abgleich mit der erwarteten Serverrolle.

```bash
sudo systemctl status ssh bind9 postfix proftpd apache2 ntpsec smbd nmbd snmpd
```

**Erklärung:** Prüft die für Server1 dokumentierten Dienste gezielt.

```bash
ss -tulpen
```

**Erklärung:** Zeigt offene TCP-/UDP-Listener. Die tatsächliche Ausgabe wird gegen die dokumentierte Exposure-Baseline abgeglichen.

## 10.9 Diensttests

### HTTP

```bash
curl -I http://192.168.42.213
```

**Erklärung:** Prüft, ob der Apache-Webserver erreichbar ist.

### SMB

```bash
smbclient -L 192.168.42.213 -U <USERNAME>
```

**Erklärung:** Prüft die Erreichbarkeit und Sichtbarkeit der Samba-Freigaben mit einem Testkonto.

### SSH

```bash
ssh <TEST-USER>@192.168.42.213
```

**Erklärung:** Prüft die Remote-Anmeldung am Server1 mit einem dafür vorgesehenen Testkonto.

### FTP

```bash
ftp 192.168.42.213
```

**Erklärung:** Prüft die Erreichbarkeit des FTP-Dienstes.

## 10.10 Wazuh

```bash
systemctl status wazuh-manager
systemctl status wazuh-indexer
systemctl status wazuh-dashboard
```

**Erklärung:** Prüft die zentralen Wazuh-Komponenten, sofern sie in der aktuellen Installation vorhanden sind.

Im Dashboard werden mindestens kontrolliert:

- [ ] Agent-Anzahl
- [ ] Agent-Status
- [ ] letzter Keepalive
- [ ] Events
- [ ] Alerts
- [ ] Inventory
- [ ] FIM
- [ ] Rules / Decoders, soweit verwendet

## 10.11 Zeit / Synchronisation

Linux:

```bash
timedatectl
```

**Erklärung:** Prüft Zeitzone, Systemzeit und Synchronisationsstatus.

Windows:

```powershell
w32tm /query /status
```

**Erklärung:** Prüft Zeitquelle und Synchronisationszustand des Windows-Systems.

## 10.12 Netzwerk-Exposure-Baseline

```bash
nmap -sV 192.168.42.0/24 -oN baseline-nmap.txt
```

**Erklärung:** Erstellt einen reproduzierbaren Ausgangsstand der im RedTeamLab-Netz erkannten Hosts und Dienste. Unerwartete Ports werden vor dem Snapshot untersucht und dokumentiert.

## 10.13 Release Gate

| Bereich | Status |
|---|---|
| VMware / Netzwerk | PASS / FAIL |
| VM-Status | PASS / FAIL |
| Active Directory | PASS / FAIL |
| Windows Clients | PASS / FAIL |
| Server1 / Dienste | PASS / FAIL |
| Kali | PASS / FAIL |
| Wazuh / Telemetrie | PASS / FAIL |
| DNS / Zeit | PASS / FAIL |
| Nmap-Baseline | PASS / FAIL |

### Snapshot-Freigabe

**Nur bei vollständig bestandenem Release Gate:**

```text
BASELINE_2026-09-XX
```

Der Snapshot stellt anschließend einen **verifizierten Referenzzustand** dar.

Der spätere Purple-Team-Workflow lautet:

```text
Golden Baseline
      ↓
Snapshot
      ↓
Angriffsszenario
      ↓
Telemetrie
      ↓
Detection
      ↓
Analyse
      ↓
Bewertung / Eskalation
      ↓
Lessons Learned
      ↓
Verbesserung
      ↓
Rollback / nächster Use Case
```

---
# Anhang A · Offene Punkte vor endgültiger Baseline-Freigabe

1. tatsächliche aktuelle VMware-Adapter/MACs je VM dokumentieren,
2. genaue aktuelle AD-Benutzer-/Gruppen-/OU-Struktur gegen die reale Umgebung prüfen,
3. DNS-Rollenverteilung zwischen DC01 und Server1 verifizieren,
4. tatsächliche Wazuh-Agent-Abdeckung prüfen,
5. konkrete WebSploit-Installationsdetails nur ergänzen, wenn sie noch belegbar sind,
6. WLAN-/LANCOM-/RADIUS-Umgebung neu aufbauen,
7. WLAN-/RADIUS-Prüfung anschließend in das Prüfprotokoll integrieren,
8. finalen Baseline-Snapshot erst nach bestandenem Gesamtprüfprotokoll erstellen.
