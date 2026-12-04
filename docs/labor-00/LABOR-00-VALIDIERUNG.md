# Labor 00 – Validierungsprotokoll

Dieses Protokoll ist das Release Gate für die Golden Baseline. „Bestätigt“ bezeichnet hier ausschließlich die im Projektkontext ausdrücklich belegten Punkte; es bedeutet nicht, dass die Prüfung in diesem Dokument erneut ausgeführt wurde.

`Teilnachweis` kennzeichnet Evidenz, die nur den ausdrücklich beschriebenen Teil belegt. Offene Abschlusskriterien werden dadurch nicht freigegeben.

| Prüf-ID | Prüfgegenstand | Prüfmethode | Erwartetes Ergebnis | Tatsächliches Ergebnis | Status | Nachweis |
|---|---|---|---|---|---|---|
| VAL-L00-001 | AD-Domäne eingerichtet | Projektbestätigung; später auf DC01 mit `Get-ADDomain` verifizieren | `purpleteamlab.test`, NetBIOS `PURPLETEAMLAB` | Domäne und NetBIOS als eingerichtet bestätigt | Bestätigt | Projektkontext; kein Screenshot/Artefakt im Repository |
| VAL-L00-002 | DNS-Auflösung von ALICE-PC | dokumentierte erfolgreiche Prüfung; später Ausgabe mit Abfrage und DNS-Server sichern | AD-Domänenname wird aufgelöst | Erfolgreich geprüft laut Projektbestätigung; Abfrageausgabe fehlt | Bestätigt | Projektkontext; kein Screenshot/Artefakt im Repository |
| VAL-L00-003 | ALICE-PC Domänenmitgliedschaft | `Get-CimInstance Win32_ComputerSystem` | `PartOfDomain=True`, `Domain=purpleteamlab.test` | Werte als bestätigt angegeben | Bestätigt | Projektkontext; maschinenlesbarer Nachweis fehlt |
| VAL-L00-004 | BOB-PC Domänenmitgliedschaft | `Get-CimInstance Win32_ComputerSystem` | `PartOfDomain=True`, `Domain=purpleteamlab.test` | Werte als bestätigt angegeben | Bestätigt | Projektkontext; maschinenlesbarer Nachweis fehlt |
| VAL-L00-005 | VMware-Adapter und Linux01-VM-Notiz | Screenshots der VMware-Geräteansichten vom 04.12.2026 prüfen | Sichtbare VM-Adapter bzw. VM-Beschreibung sind erfasst | Wazuh, Kali und FreeRADIUS zeigen Custom VMnet0 und VMnet8; Linux01 zeigt VM-Metadaten mit einer Dienst-/Portnotiz. Das belegt keine aktiven Dienste oder Verbindungen. | Teilnachweis | Webgalerie `EV-L00-P01`–`EV-L00-P04`; Originale in `evidence/labor-00/screenshots/` |
| VAL-L00-006 | Physische/virtuelle Isolation und Netzgrenzen | Adapter, Routing, Gateway, Firewall/ACL und Erreichbarkeit im freigegebenen Scope prüfen | Reichweite und Grenzen sind nachvollziehbar und unbeabsichtigte externe Pfade ausgeschlossen | Die aktuellen Adapter-Screenshots belegen Konfiguration, aber weder Verbindung noch Isolation. | Offen | `EV-L00-P01`–`EV-L00-P03`; aktuelle Netzprüfung fehlt |
| VAL-L00-007 | Wazuh-Agenten auf ALICE-PC und BOB-PC | Dienst-/Agentstatus und Wazuh-Agentenansicht prüfen | Beide erwarteten Agents aktiv und registriert | Nicht als eingerichtet bestätigt | Offen | Noch kein Nachweis |
| VAL-L00-008 | Sysmon Installation und Konfiguration | Dienst, Konfiguration und relevante Event-IDs prüfen | Erwartete Sysmon-Ereignisse entstehen | Noch nicht geprüft | Offen | Noch kein Nachweis |
| VAL-L00-009 | Windows-Telemetrie erreicht Wazuh | Testereignis vom Endpunkt bis zum Rohereignis in Wazuh verfolgen | Quelle, Zeit und Event-Felder sind nachvollziehbar | Noch nicht geprüft | Offen | Noch kein Nachweis |
| VAL-L00-010 | Wazuh-Regel/Alert-Auswertung | aktive Regeldefinition und kontrolliertes Testereignis korrelieren | Detection-Ergebnis und Analystenbewertung sind getrennt dokumentiert | Noch nicht geprüft | Offen | Noch kein Nachweis |
| VAL-L00-011 | Linux01/weitere Systeme und Dienste | Inventar, Adressen, Listener und Dienste am Istsystem prüfen | Dokumentation entspricht dem aktuellen Zustand | Noch nicht geprüft | Offen | Noch kein Nachweis |
| VAL-L00-012 | Golden-Baseline-Freigabe | alle erforderlichen Prüfungen und Evidenzen reviewen | keine kritischen Prüfungen offen; Snapshot/Stand eindeutig bezeichnet | Freigabe ausstehend | Offen | Dieses Protokoll |
| VAL-L00-013 | DC01 / Windows Server 2019 / AD DS | Screenshot der Active-Directory-Umgebung auf DC01 sichern und prüfen | DC01 und die eingerichtete Domänenumgebung sind im Kontext erkennbar | Screenshot ausstehend | Offen | Webgalerie-Platzhalter `EV-L00-P06` |
| VAL-L00-014 | ALICE-PC / Windows 10 Domänenmitgliedschaft | Screenshot auf ALICE-PC sichern und prüfen | Computername und Domänenmitgliedschaft sind erkennbar | Screenshot ausstehend; bisherige Projektbestätigung ist kein Screenshot-Nachweis | Offen | Webgalerie-Platzhalter `EV-L00-P07` |
| VAL-L00-015 | BOB-PC / Windows 10 Domänenmitgliedschaft | Screenshot auf BOB-PC sichern und prüfen | Computername und Domänenmitgliedschaft sind erkennbar | Screenshot ausstehend; bisherige Projektbestätigung ist kein Screenshot-Nachweis | Offen | Webgalerie-Platzhalter `EV-L00-P08` |
| VAL-L00-016 | Wazuh-Telemetrie von ALICE-PC und BOB-PC | Je Endpoint ein tatsächlich eingegangenes Ereignis mit Quelle im Wazuh-Kontext dokumentieren | Ereignisquelle und eingegangene Telemetrie sind nachvollziehbar | Beide Screenshots ausstehend; Agentenstatus allein genügt nicht als Nachweis der Event-Übertragung | Offen | Webgalerie-Platzhalter `EV-L00-P09` und `EV-L00-P10` |
| VAL-L00-017 | Prüfprotokoll vervollständigen und Labor-00-Abschluss festhalten | Tatsächliche Prüfmethode, Zeitpunkt, Ergebnis, Evidenz und offene Punkte konsolidieren | Alle erforderlichen Prüfungen sind bewertet und der Abschlussstatus ist reviewbar | Protokoll liegt als Arbeitsstand vor; Abschlussdokumentation und Freigabe stehen aus | Offen | Webgalerie-Platzhalter `EV-L00-R01`; dieses Protokoll |

## Erfassung zusätzlicher Prüfergebnisse

Für jede neue Prüfung tatsächliche Methode, Zeitpunkt inklusive Zeitzone, ausführendes System, Ergebnis und Evidenz-ID ergänzen. Geplante oder rekonstruierte Ergebnisse nicht als tatsächlich ausgeführt eintragen. Prüfschritte mit fehlendem Beleg bleiben offen.

## Release Gate

Die Freigabe bleibt ausstehend, bis die fehlenden DC01-/Client- und Wazuh-Telemetrie-Screenshots ergänzt, die Prüfungen im Protokoll mit tatsächlicher Methode und Ergebnis dokumentiert und die offenen technischen Kriterien aus den Zeilen VAL-L00-006 bis VAL-L00-011 bewertet sind. Dazu gehören Netzgrenzen/Isolation, Agenten- und Sysmon-Erfassung, Datenübertragung, Alert-Auswertung sowie Linux01-Dienste. Danach Abschlussstatus und Snapshot-Kennung mit Datum dokumentieren. Die Platzhalter in der Website schließen diese Prüfungen nicht selbst.
