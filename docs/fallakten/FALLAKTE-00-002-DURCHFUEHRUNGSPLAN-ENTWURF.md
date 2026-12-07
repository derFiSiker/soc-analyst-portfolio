# Fallakte 00-002: Network Discovery Monitoring

> **Status:** Planentwurf – nicht freigegeben, keine Durchführung erfolgt  
> **Übergeordnetes Labor:** LAB-00: Active Directory & Security Operations  
> **Planversion:** 0.1  
> **Zweck:** Kontrollierte Untersuchung von Host Discovery, Port Scanning, Service Enumeration sowie der tatsächlich verfügbaren Netzwerk- und Wazuh-Telemetrie.

Dieser Entwurf plant die spätere Durchführung. Er ist keine Freigabe für Scans, Änderungen an Systemen oder Wazuh-Regeln. Alle Schritte mit Netzwerkverkehr beginnen erst nach ausdrücklicher Freigabe des konkreten Scopes und der jeweiligen Durchführung.

## 1. Untersuchungsziel und Hypothese

Es soll innerhalb eines vorher bestätigten und ausdrücklich freigegebenen LAB-00-Scopes untersucht werden, welche Discovery-Aktivitäten Kali erzeugt, welche davon am tatsächlich verfügbaren Capture-Punkt sichtbar sind und ob begleitende System- oder Sicherheitsereignisse lokal beziehungsweise zentral in Wazuh ankommen.

**Arbeitshypothese:** Ein kontrollierter Scan eines freigegebenen Laborziels erzeugt im sendenden Kali-System Netzwerkverkehr. Ob dieser Verkehr an einem bestimmten Wireshark-Capture-Punkt sichtbar ist, hängt vom realen Netzwerkpfad und der Capture-Position ab. Zentrale Wazuh-Ereignisse oder eine Detection werden nur dann als vorhanden gewertet, wenn Rohereignis, Quelle, Zeitbezug und aktive Regel beziehungsweise Alert tatsächlich nachgewiesen sind.

Ein negatives oder nicht auswertbares Ergebnis ist zulässig. Keine Erkennung wird aus einer theoretisch möglichen Regel abgeleitet.

## 2. Quellenlage und Voraussetzungen

### 2.1 Bereits dokumentiert oder belegt

- Die Portfolio-Karte nennt Kali Linux, Wazuh, Wireshark und Network Monitoring. Ihr Originaltitel, ihre Beschreibung, Tags, Status und Zeitraum sind in der Portfolio-Datenquelle vorhanden.
- Die LAB-00-Baseline dokumentiert `192.168.42.0/24` als Netz und nennt DC01 (`192.168.42.40`), ALICE-PC (`192.168.42.31`), BOB-PC (`192.168.42.30`), Wazuh (`192.168.42.20`), Kali (`192.168.42.100`), Linux01 (`192.168.42.213`) und FreeRADIUS (`192.168.42.131`). Diese Angaben sind Inventarwerte, keine Bestätigung der aktuellen Erreichbarkeit oder Freigabe als Scan-Ziele.
- Die Fallakte darf ausschließlich die dokumentierten Adapterbezeichnungen `Custom (VMnet8)` und `Custom (VMnet0)` verwenden. `EV-L00-P02` ist ein Probe-Screenshot, kein Konfigurationsnachweis; seine Einstellungen werden nicht als Topologiegrundlage genutzt.
- `EV-L00-P01` zeigt in der Wazuh-Geräteübersicht die Bezeichnungen `Custom (VMnet0)` und `Custom (VMnet8)`. Der Screenshot belegt keine aktive Verbindung oder Erreichbarkeit.
- Eine ältere historische Arbeitsquelle enthält fehlerhafte Zuordnungen/Funktionsaussagen und ist kein gültiger Nachweis der aktuellen Topologie. VM-Zuordnung, Pfade, Segmentierung und externe Reichweite sind ungeprüft.
- Auf DC-01, ALICE-PC und BOB-PC sind Wazuh-Agent und Sysmon laut LAB-00-Fallakte installiert, konfiguriert und lokal getestet. Zentrale Agentenregistrierung, laufende Verbindung, Ereignisübertragung und Alert-Auswertung sind nicht nachgewiesen.
- Das Netzwerkdiagramm ist ein älterer Entwurf und kein vollständiger Ist-Netzplan. Es fehlen insbesondere Linux01 und FreeRADIUS.

### 2.2 Noch ungeprüft / nicht belegt

- Laufzustand, aktuelle IP-Adressen, NIC-Namen, Routen, DNS, VMware-Adapterzuordnung und tatsächlicher Netzpfad jeder VM.
- Ob tatsächliche Netzpfade externe beziehungsweise nicht zum Labor gehörende Systeme erreichen; eine Isolation ist nicht belegt.
- Ob Kali derzeit Nmap und Wireshark enthält, deren Versionen, Capture-Berechtigungen und verfügbaren Interfaces.
- Ob Wireshark bereits für eine Aufzeichnung im LAB-00 eingesetzt wurde. In den eingesehenen Akten gibt es keine Fallakten-PCAP oder Capture-Auswertung.
- Aktuelle Wazuh-Version, Agentenstatus, registrierte Endpoints, aktive Datenquellen/Channels, tatsächlich zentral eingehende Ereignisse, aktive Regeldefinitionen und deren Versionen.
- Ob Sysmon Netzwerkverbindungsereignisse erfasst und ob diese Ereignisse in Wazuh zentral ankommen.
- Laufzustand und tatsächliche Dienste der Linux01- und FreeRADIUS-Systeme; dokumentierte Dienstlisten gelten nicht als Laufzeitnachweis.
- Zielsysteme und Ports, die für diese Untersuchung freigegeben werden. Es gibt noch keine fallbezogene Allowlist.

**Startbedingung:** Kein Scan, solange Scope, Netzpfad und die Ausschließbarkeit externer Ziele nicht nachvollziehbar bestätigt sind. Die dokumentierte Netzmaske `/24` ist keine Scan-Freigabe.

## 3. Geplanter Scope

Vor der Freigabe wird eine Tabelle mit **einzeln benannten Zielsystemen und IP-Adressen** ausgefüllt. Jeder Eintrag wird auf aktuelle Zuordnung und Eigentümerschaft geprüft und ausdrücklich freigegeben. Ohne diese Einträge bleibt der Scope leer.

| Rolle | Dokumentierter Kandidat | Status für Fallakte 00-002 |
|---|---|---|
| Testsystem | Kali / `192.168.42.100` | Kandidat laut Baseline; aktuelle Adresse, Adapter und Netzpfad prüfen; kein Scan-Ziel |
| Windows-Ziel | DC01 / `192.168.42.40` | Kandidat; aktuelle Betriebsbereitschaft und ausdrückliche Freigabe erforderlich |
| Windows-Ziel | ALICE-PC / `192.168.42.31` | Kandidat; aktuelle Betriebsbereitschaft und ausdrückliche Freigabe erforderlich |
| Windows-Ziel | BOB-PC / `192.168.42.30` | Kandidat; aktuelle Betriebsbereitschaft und ausdrückliche Freigabe erforderlich |
| Linux-Ziel | Linux01 / `192.168.42.213` | Kandidat; Adresse, Dienste und Freigabe ungeprüft |
| RADIUS-Ziel | FreeRADIUS / `192.168.42.131` | Kandidat; Netzpfad, Dienste und Freigabe ungeprüft |
| Monitoring | Wazuh / `192.168.42.20` | Monitoring-Kandidat; aktuelle Adresse/Verbindung prüfen. Nicht ohne separate Freigabe als Scan-Ziel verwenden. |
| Weitere Systeme | Metasploitable-VMs | Adressen und Netzzuordnung nicht dokumentiert; bis zur Prüfung ausgeschlossen |
| Externe oder fremde Systeme | keine | Ausdrücklich ausgeschlossen |

Vor jedem Scan werden konkrete Host-IP(s), zulässige Ports, Zeitfenster, Quellinterface, Abbruchkontakt und erwartete Belastung schriftlich in der Freigabe notiert. Keine Netzbereichs- oder Broadcast-Scans. Keine OS-Fingerprinting-, Vulnerability-, Brute-Force- oder intrusive NSE-Skripte. Keine Änderungen an Diensten, Firewalls, VMware- oder Wazuh-Konfigurationen im Rahmen dieses Plans.

## 4. Beobachtbarkeit und Detection – Bewertungsmodell

| Ebene | Was sie belegen kann | Was sie nicht allein belegt | Status vor Durchführung |
|---|---|---|---|
| Kali-Schnittstelle / Wireshark am Kali-System | Vom Kali-System gesendete und dort empfangene Frames/Pakete am ausgewählten Interface, soweit Capture-Berechtigung und Interface korrekt sind | Sichtbarkeit des gesamten LAN-Verkehrs, Erreichbarkeit des Ziels oder Isolation des Netzes | Capture-Punkt, Interfaces und Rechte ungeprüft |
| Separater Capture-Punkt / Switch-Mirror | Verkehr, der diesen Punkt tatsächlich passiert und dort gespiegelt/aufgezeichnet wird | Vollständige Sicht ohne verifizierte Port-/VLAN-Konfiguration | Eine Mirror-Konfiguration ist nicht dokumentiert; nicht voraussetzen oder eigenständig einrichten |
| Lokale Windows-Ereignisse / Sysmon | Nur Ereignisse, die lokal erzeugt und im passenden Kanal/Log vorhanden sind | Zentrale Übertragung an Wazuh oder eine Detection | Sysmon lokal installiert/getestet; konkrete Network-Event-Abdeckung ungeprüft |
| Wazuh-Agent und Manager | Tatsächlich empfangene und zuordenbare Ereignisse samt Quelle, Zeit und Feldern | Paketmitschnitt oder Erkennung, wenn kein passendes Ereignis/keine aktive Regel belegt ist | Zentrale Registrierung, Datenfluss und Regelbestand ungeprüft |
| Mögliche Regeln | Nach Prüfung der Datenquelle kann eine Hypothese für Scan-Muster (z. B. viele Ziele/Ports in engem Zeitfenster) formuliert werden | Erfolg einer Detection aufgrund bloßer Regelidee oder erwarteter Funktion | Keine aktive, fallbezogene Regel belegt; Regeländerung nicht freigegeben |

Eine Wazuh-Auswertung unterscheidet in der späteren Fallakte mindestens: (1) lokal erzeugte Daten, (2) durch Agent bestätigte und übertragene Daten, (3) im Manager als Rohereignis verfügbare Daten, (4) ausgelöste Regel/Alert mit ID und Regeldefinition. Fehlt ein Glied, wird die Kette als offen beziehungsweise nicht auswertbar festgehalten.

## 5. Durchführungsphasen

Alle folgenden Schritte sind **geplant**. Die konkreten Zeitpunkte, Ziele, Ports und tatsächlichen Ergebnisse werden erst nach Freigabe und Durchführung eingetragen.

### Phase 1 – Bestandsaufnahme und Voraussetzungen

- **Ziel:** Aktuelle Systeme, Pfade, Scope-Grenzen, Uhren und Monitoring-Ausgangslage ohne Scan bestimmen.
- **Systeme/Werkzeuge:** VMware Workstation und VM-Einstellungen; Kali, Wazuh, Windows-Systeme; vorhandene LAB-00-Evidenz. Nur lesende Status-/Konfigurationsprüfung.
- **Arbeitsschritte:** Betriebszustand und Systemzuordnung notieren; auf Kali tatsächliche IP, Interfaces und Routen lesend erfassen; Wazuh und jedes vorgesehene Ziel ebenso zuordnen; die historischen Netzwerkangaben gegen die tatsächlich bestätigten Adapterbezeichnungen abgrenzen; prüfen, ob der reale Weg außerhalb der ausdrücklich autorisierten Lab-Systeme reichen kann; Zeitzonen/NTP-Zeitbezug notieren; Tool-/Versionen feststellen, ohne etwas zu installieren.
- **Erwartete Beobachtungen:** Aktuelle Topologie und Capture-Punkte können von der alten Dokumentation abweichen. Fehlende Route, ausgeschaltetes Ziel oder unklare Netzgrenze bleibt ein Stop-Grund.
- **Nachweise:** Geprüfte Adapter-/Netzansichten; bereinigte, lesende Statusausgaben; Scope-/Topologieblatt; Zeit- und Tool-Versionen; Abweichungsliste.
- **Erfolgskriterien:** Alle später benötigten Systeme eindeutig identifiziert; Ziel- und Monitoring-Pfade nachvollziehbar; kein unkontrollierter externer Pfad im geplanten Ablauf; Zeitkorrelation möglich.
- **Einschränkungen:** Ein Screenshot oder VMware-Einstellungsdialog beweist keine aktive Verbindung, Isolation oder aktuelle IP. Erreichbarkeit wird nicht durch Probe-Scans dieser Phase hergestellt.

### Phase 2 – Untersuchungsumfang und erlaubte Ziele

- **Ziel:** Eine kleine, explizite und autorisierte Ziel-Allowlist sowie Ports und Abbruchkriterien festlegen.
- **Systeme/Werkzeuge:** Ergebnis aus Phase 1; schriftliche Freigabe des Lab-Verantwortlichen; Scope-Tabelle aus Abschnitt 3.
- **Arbeitsschritte:** Kandidaten anhand aktueller IP/Hostname und Eigentümerschaft bestätigen; einzeln ein- oder ausschließen; nur für bestätigte Services erforderliche Ports auswählen; Aktivitätsfenster, maximal einen Zielhost pro Schritt, Pausen, Abbruchkontakt und zulässige Scan-Rate festlegen; Fremd-/Internet-/Heimnetz-Ziele explizit ausschließen; die genaue Scope-Liste vor dem ersten Paket freigeben.
- **Erwartete Beobachtungen:** Kandidaten können wegen ungeprüfter IPs, Dienste oder Pfade ausgeschlossen werden. Es kann einen kleineren Scope als die dokumentierten LAB-Systeme geben.
- **Nachweise:** Datierte Freigabe, finale Host-/Port-Allowlist, Zeitfenster und Abbruchkriterien.
- **Erfolgskriterien:** Jedes Ziel einzeln benannt und autorisiert; kein CIDR als implizites Ziel; alle geplanten Aktivitäten und Ports explizit umfasst.
- **Einschränkungen:** Ohne vollständige Freigabe wird Phase 3/4 nicht für aktive Messungen geöffnet. Ein Eintrag im alten Inventar ist keine Einwilligung.

### Phase 3 – Monitoring und Aufzeichnung vorbereiten

- **Ziel:** Sicherstellen, dass die vorgesehenen Sensoren vor dem Test tatsächlich bereit sind und Ausgangsdaten sichern.
- **Systeme/Werkzeuge:** Kali/Wireshark, optional vorhandener und freigegebener Netzwerk-Capture-Punkt, Wazuh-Konsole/API sofern vorhanden, Windows Event Viewer/Sysmon.
- **Arbeitsschritte:** Capture-Interface anhand Phase 1 festlegen; Wireshark-Version, Capture-Rechte, Interface und Speicherort prüfen; zunächst kurze unkritische Capture-Prüfung ohne Discovery-Scan durchführen; Erfassungs-/Systemzeit notieren; vorhandenen Wazuh-Agentstatus und letzte Ereigniszeiten ablesen; auf Endpoints lokale passende Logs und auf Wazuh zentral eingehende Rohereignisse gegenprüfen; aktive Regel-/Decoder-Informationen nur lesend sichern; Baseline vor dem Test exportieren/screenshotten.
- **Erwartete Beobachtungen:** Kali-Capture kann eigenen Verkehr zeigen, aber nicht automatisch Verkehr zwischen anderen Hosts. Wazuh kann keine passende Eventquelle oder keine aktuellen Events haben.
- **Nachweise:** Interface-/Capture-Einstellungen, kurze Vorab-Aufzeichnung oder deren dokumentierter Ausfall, Wazuh-Agent-/Rohereignis-Ausgangslage, aktive Regeln und Zeitbasis.
- **Erfolgskriterien:** Sensor- und Zeitstatus sind bekannt; der vorgesehene Capture-Punkt ist für genau die erwartete Aussage geeignet; Wazuh-Ausgangslage ist dokumentiert.
- **Einschränkungen:** Keine Konfiguration einschalten/ändern, Agent registrieren oder Regel hinzufügen ohne separate ausdrückliche Freigabe. Kann Wireshark nicht sinnvoll aufnehmen, wird der Scan vertagt oder die Beobachtungsfrage entsprechend begrenzt.

### Phase 4 – Kontrollierte Discovery-Aktivitäten

- **Ziel:** Im freigegebenen Scope Host Discovery, anschließend einen begrenzten TCP-Port-Scan und Service Enumeration durchführen.
- **Systeme/Werkzeuge:** Kali; Nmap nur, falls vorhanden und Version dokumentiert; zuvor gestartete Capture-Komponente. Zielhost und Ports ausschließlich aus Phase 2.
- **Arbeitsschritte:** In Einzelaktionen und mit Zeitstempel vorgehen: (a) ein freigegebener Zielhost mit Host Discovery, z. B. `nmap -sn -oA <Fallakten-Ausgabe> <freigegebene-Einzel-IP>`; (b) nach gesonderter Freigabe TCP Connect Scan auf explizit gelisteten Ports, z. B. `nmap -sT -T2 --reason -p <freigegebene-Ports> -oA <Fallakten-Ausgabe> <freigegebene-Einzel-IP>`; (c) nur auf dabei bestätigten, freigegebenen offenen Ports zurückhaltende Versionserkennung, z. B. `nmap -sT -sV --version-light -T2 -p <freigegebene-offene-Ports> -oA <Fallakten-Ausgabe> <freigegebene-Einzel-IP>`. Die Beispiele sind Vorlagen, keine ausführbaren Befehle mit festgelegten Zielen. Nach jedem Einzelschritt kurz pausieren und Sensoren prüfen.
- **Erwartete Beobachtungen:** Je nach Zielzustand, Firewall und Methode können Antworten, Timeouts oder keine Antworten entstehen. Versionserkennung kann zusätzliche Service-Probes senden. Ergebnisse sind Scannerbeobachtungen, keine vollständige Asset-/Dienstinventur.
- **Nachweise:** Exakter Befehl, Tool-Version, Kali-Interface/IP, Ziel-IP, Start-/Endzeit inkl. Zeitzone, Nmap-Ausgaben und zugehörige Capture-Referenz.
- **Erfolgskriterien:** Nur freigegebene Ziele/Ports angesprochen; Scan-Ausgaben sind reproduzierbar und zeitlich mit Capture korrelierbar; kein unerwarteter Traffic oder Systemeffekt.
- **Einschränkungen:** Kein `-A`, kein `-p-`, keine Skript-/Vulnerability-Scans, keine Stealth-Techniken, keine Parallelisierung, keine Bereichsscans. Bei unerwartetem Ziel, externer Route, Dienstbeeinträchtigung oder Scope-Abweichung sofort stoppen.

### Phase 5 – Netzwerkverkehr mit Wireshark untersuchen

- **Ziel:** Die tatsächlich erfassten Pakete den einzelnen Discovery-Schritten zuordnen und Beobachtungsgrenzen benennen.
- **Systeme/Werkzeuge:** Wireshark auf verifiziertem Capture-Punkt; Nmap-Ausgaben und Schritt-Zeitlinie aus Phase 4.
- **Arbeitsschritte:** Capture vor dem ersten Test starten und Interface/Zeitzone notieren; pro Schritt Capture-Zeitfenster und Kali-Zielverkehr abgrenzen; Protokoll, Quell-/Ziel-IP, Zielports, Flags/Antworttypen und Timing untersuchen; Displayfilter erst nach der Aufnahme anwenden; für eine spätere Freigabe nur minimal notwendige, bereinigte Ausschnitte exportieren.
- **Erwartete Beobachtungen:** ICMP/TCP-Probes und Antworten sind nur sichtbar, wenn sie den Capture-Punkt passieren. Ein Kali-eigener Mitschnitt zeigt keinen vollständigen fremden LAN-Verkehr. Fehlende Pakete können an Capture-Position, Interface, Offloading, Firewall oder fehlender Antwort liegen.
- **Nachweise:** Capture-Metadaten, Filter/Ansicht, ausgewählte Paketnummern mit Zeitstempeln, Screenshot mit Kontext sowie intern verwahrte Originalaufzeichnung.
- **Erfolgskriterien:** Aussagen sind auf beobachtete Frames/Pakete und Capture-Punkt begrenzt; Zeitbezug zu Schritt und Nmap-Ausgabe ist dokumentiert.
- **Einschränkungen:** PCAPs können interne Adressen und weitere sensible Metadaten enthalten. Keine Roh-PCAP ins Repository oder in die öffentliche Website übernehmen; intern kontrolliert aufbewahren und nur ausdrücklich freigegebene, bereinigte Auszüge veröffentlichen.

### Phase 6 – Lokale und zentrale Wazuh-Telemetrie sowie Detection prüfen

- **Ziel:** Getrennt feststellen, ob der Scan lokale Endpoint-Ereignisse erzeugt, diese an Wazuh übertragen werden und eine vorhandene Regel/Alert tatsächlich auslöst.
- **Systeme/Werkzeuge:** Wazuh-Manager-Oberfläche/API und Agentstatus; jeweilige Windows Event Logs/Sysmon; Zeitpunkt und Ziele aus Phase 4.
- **Arbeitsschritte:** Vorher-/Nachher-Zeitfenster passend zur gemessenen Uhrabweichung wählen; lokale Logs auf betroffenen Windows-Systemen nur lesend nach tatsächlich erzeugten, zum Zeitfenster passenden Netzwerk-/Prozessereignissen prüfen; dabei prüfen, ob relevante Sysmon-Events lokal vorhanden sind; anschließend Wazuh-Rohereignisse nach Endpoint und Ereigniszeit suchen; Quelle/Agent, Kanal, Event-ID, Felder, Manager-Eingangszeit, Decoder, Regel-ID und Alert-Status sichern; vorhandene Regeldefinition und deren Aktivität gegenprüfen.
- **Erwartete Beobachtungen:** Ein Scan kann im Kali-PCAP sichtbar sein, ohne ein Windows-Ereignis zu erzeugen. Ein lokales Sysmon-Ereignis kann existieren, ohne zentral anzukommen. Zentral verfügbare Events können vorhanden sein, ohne passende Scan-Detection. Kein Treffer bleibt „nicht beobachtet“ oder „nicht auswertbar“, abhängig von nachgewiesener Sensorabdeckung.
- **Nachweise:** Lokaler Event-Ausschnitt; Agentstatus; Wazuh-Rohereignis/Alert mit IDs, Zeit und Quelle; aktive Regeldefinition; Suchzeitraum und Abfrage; dokumentierte Sensorlücken.
- **Erfolgskriterien:** Jede Stufe der Telemetriekette wird einzeln belegt. Detection-Erfolg gilt nur mit tatsächlichem Alert/Regel-ID und passender Ereigniskette. Ohne Datenquelle oder Regel bleibt Detection offen.
- **Einschränkungen:** Im Iststand ist zentrale Windows-Telemetrie nicht bestätigt. Keine Agent-/Sysmon-Konfiguration oder Wazuh-Regel ändern. Eine neue Regel oder zusätzliche Netzwerk-Sensorik wäre eine eigene, später freizugebende Änderung und nicht Bestandteil dieses Plans.

### Phase 7 – Beobachtungen auswerten

- **Ziel:** Scan-Ausgabe, Paketbeobachtung und lokale/zentral verfügbare Events zeitlich und sachlich vergleichen.
- **Systeme/Werkzeuge:** Gesicherte Ausgaben aus Phasen 4–6; Auswertungstabelle und Zeitlinie.
- **Arbeitsschritte:** Zeitachsen normalisieren und Zeitzonen dokumentieren; pro Aktivität Ziel, Ports, Antwort, Capture-Sichtbarkeit, lokale Events, zentrale Events und Alertstatus gegenüberstellen; Unterschiede zwischen „nicht aufgetreten“, „nicht erfasst“, „nicht übertragen“ und „nicht regelbasiert erkannt“ trennen; alternative Erklärungen wie ausgeschaltetes Ziel, Filterung oder Capture-Grenze festhalten; Befunde und Empfehlungen als solche kennzeichnen.
- **Erwartete Beobachtungen:** Teilweise Sichtbarkeit oder Lücken zwischen Netz- und Endpoint-Sensorik sind möglich und angesichts der ungeprüften zentralen Telemetrie kein überraschender Beweis einer Fehlfunktion oder eines Angriffs.
- **Nachweise:** Zeitlinie, Korrelationsmatrix, Abfrage-/Filterdefinitionen und begründete Einschränkungen.
- **Erfolgskriterien:** Jede Schlussfolgerung lässt sich auf eine Evidenz-ID zurückführen; Beobachtung und Interpretation sind getrennt; Detection-Status ist „ausgelöst“, „nicht ausgelöst“ oder „nicht auswertbar“ und jeweils begründet.
- **Einschränkungen:** Ohne verlässliche Uhr-/Event-Zuordnung keine harte Korrelation behaupten. Fehlende Daten nicht als Beweis für fehlenden Netzwerkverkehr werten.

### Phase 8 – Dokumentation und Findings

- **Ziel:** Eine nachvollziehbare, prüfbare Fallakte mit reproduzierbaren Schritten, Belegen und offenen Punkten erstellen.
- **Systeme/Werkzeuge:** Fallaktenvorlage, Evidence-Register, freigegebene bereinigte Screenshots/Ausschnitte; interne Ablage für Rohdaten.
- **Arbeitsschritte:** Tatsächlich ausgeführte Befehle und Zeitpunkte eintragen; Abweichungen/Abbrüche protokollieren; Findings mit Evidenz und Einschränkung formulieren; Detection-Ergebnis getrennt vom Analystenurteil bewerten; Roh-PCAP und vollständige Rohlogs intern halten; nur nach gesonderter Prüfung eine bereinigte Veröffentlichungskopie erstellen.
- **Erwartete Beobachtungen:** Es kann kein bestätigtes Detection-Finding geben, obwohl die Netzwerkaktivität in Wireshark sichtbar war; fehlende Wazuh-Telemetrie wird als Datenlücke und nicht als Detection-Erfolg formuliert.
- **Nachweise:** Finale Ablauf-/Zeitlinie, Evidence-Register, Findings-Tabelle, Freigabe-/Abbruchnotiz und Veröffentlichungsprüfung.
- **Erfolgskriterien:** Status, Umfang, Werkzeuge, Methoden, Rohbeobachtungen, Grenzen und offene Punkte sind prüfbar; geplante und ausgeführte Schritte sind eindeutig getrennt.
- **Einschränkungen:** Bis zur technischen Ausführung bleiben alle erwarteten Ergebnisse hypothetisch. Öffentliche Fallakte erst nach Ergebnisprüfung und Freigabe aktualisieren.

## 6. Nachweiskonzept

Vorgeschlagene IDs für diese Fallakte: `EV-L00-002-001` fortlaufend. Die IDs sind erst bei tatsächlicher Erstellung zu vergeben; keine Evidenz wird vorab als vorhanden markiert. Bestehende LAB-00-IDs `EV-L00-P01` bis `EV-L00-P05` bleiben unverändert und werden nur als Baseline-Referenzen zitiert.

| Vorgeschlagene ID | Geplanter Beleg | Aussage / Grenze |
|---|---|---|
| EV-L00-002-001 | Scope-Freigabe und finale Allowlist | Autorisierung, einzelne Ziele/Ports, Zeitfenster; keine technische Beobachtung |
| EV-L00-002-002 | Aktuelle Kali- und VMware-Netzwerkübersicht | Adapter, IP, Route und Interface; keine Isolation ohne gesonderte Prüfung |
| EV-L00-002-003 | Aktuelle Ziel-/Wazuh-Zuordnung und Zeitbasis | Hostname/IP, Laufzustand, Zeitabweichung |
| EV-L00-002-004 | Tool-/Versions- und Capture-Bereitschaft | Tatsächlich vorhandene Nmap-/Wireshark-Version und Interface |
| EV-L00-002-005 | Wazuh-Agent- und Ereignis-Ausgangslage | Zentrale Verfügbarkeit vor dem Scan; Agentstatus allein genügt nicht |
| EV-L00-002-006 | Host-Discovery-Befehl und Ergebnis | Exakter Einzelzielschritt und Scannerbeobachtung |
| EV-L00-002-007 | Begrenzter Portscan und Ergebnis | Explizite Ports, Zeit und Rückmeldungen |
| EV-L00-002-008 | Service-Enumeration und Ergebnis | Nur freigegebene bestätigte offene Ports; Service-Probes festhalten |
| EV-L00-002-009 | Wireshark-Capture-Metadaten und bereinigter Ausschnitt | Capture-Punkt und sichtbare Pakete; internes Original nicht veröffentlichen |
| EV-L00-002-010 | Lokale Eventprüfung | Tatsächlich vorhandene Eventquelle/Events oder dokumentierter Negativbefund |
| EV-L00-002-011 | Wazuh-Rohereignis/Alert/Regeldefinition | Zentrale Sicht und Detection; keine Aussage ohne konkrete IDs und Zeitbezug |
| EV-L00-002-012 | Korrelationsmatrix, Zeitlinie und Abschlussbewertung | Analystenbewertung mit Quellenverweisen und Einschränkungen |

Zeitangaben enthalten Originalzeitzone/Offset; für Korrelation zusätzlich UTC. Screenshots zeigen Anwendung, Host/Quelle und relevanten Zeitraum. Vollständige PCAPs, Rohlogs, EVTX, Zugangsdaten, MAC-Adressen und private Hostpfade werden nicht ins Repository übernommen. Rohdateien bleiben in einer kontrollierten internen Ablage; Prüfsummen können dort ergänzend erfasst werden.

## 7. Abbruch- und Sicherheitskriterien

Sofort stoppen und keine weiteren Pakete senden, wenn ein Ziel nicht eindeutig in der freigegebenen Allowlist steht, die Netzreichweite externe/fremde Systeme einschließen könnte, die IP-Zuordnung unklar wird, ein System merklich beeinträchtigt wird, die Capture-Komponente ausfällt oder Scope/Zeitraum überschritten wird. Zustand und letzter Schritt werden dokumentiert; keine spontane Konfigurationsänderung zur Fehlerbehebung.

## 8. Freigabepunkte vor Durchführung

Vor Phase 4 müssen mindestens vorliegen:

1. Verifizierte aktuelle Topologie; ausschließlich `Custom (VMnet8)` und `Custom (VMnet0)` als Adapterbezeichnungen verwenden. Keine Zuordnung einzelner VMs ohne eigenen Beleg.
2. Dokumentierte Netzgrenze und bestätigter Ausschluss nicht autorisierter Ziele.
3. Explizite Host-/Port-Allowlist und Testfenster mit Freigabe.
4. Bestätigter Capture-Punkt, Wireshark-Bereitschaft und Zeitbasis.
5. Dokumentierter Wazuh-Ausgangszustand; festgelegte Methode zur lesenden Prüfung lokaler und zentraler Events.
6. Bestätigung, dass keine Konfigurationsänderung, Installation, Regeländerung oder Dienständerung Teil der freigegebenen Schritte ist.

Bis diese Punkte erfüllt und der konkrete Durchführungsabschnitt ausdrücklich freigegeben ist, bleibt Fallakte 00-002 im Planstatus. Bei Erstellung dieses Dokuments wurden keine Live-Systeme geprüft, gescannt oder verändert.

## Quellen

- [Fallakte LAB-00](FALLAKTE%20LAB-00.md)
- [LAB-00 Golden Baseline](../labor-00/LABOR-00-GOLDEN-BASELINE.md)
- [LAB-00 Validierungsprotokoll](../labor-00/LABOR-00-VALIDIERUNG.md)
- [Network Discovery Monitoring – vorhandener Case-Study-Starter](../../source/case-study-starters/network-discovery-monitoring/README.md)
- [Evidence-Metadaten der Portfolio-Seite](../../source/client/src/content/evidence.ts)
- [Evidence-Richtlinien](../../evidence/README.md)
