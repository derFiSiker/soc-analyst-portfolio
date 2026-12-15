# FALLAKTE 00-003 Active Directory Lateral Movement

> Status: geplant
> Use-Case-ID: `CASE-00-003`
> Verantwortlich: Marco Lütkemüller
> Letzte Aktualisierung: 15.12.2026
> Zeitangaben: CET/CEST sowie UTC verwenden.

## 1. Fallinformationen und Status
- Status: geplant; Durchführung und Ergebnisse stehen noch aus.
- Durchführungszeitraum: Dezember 2026 geplant.
- Autorisierung: kontrollierte, isolierte LAB-00-Umgebung.
- Verwandte Evidenz-IDs: noch nicht vergeben.

## 2. Executive Summary
Diese Fallakte soll laterale Bewegungen in der Active-Directory-Laborumgebung anhand von Prozess-, Anmelde- und Kerberos-Telemetrie untersuchen. Bis zur Durchführung werden keine bestätigten Findings, Alerts oder Erfolgsnachweise behauptet.

## 3. Untersuchungsziel und Hypothese
- Fragestellung: Welche Windows- und Wazuh-Ereignisse zeigen lateral verwendete Identitäten, ungewöhnliche Prozessstarts und Kerberos-Abfragen zusammenhängend.
- Hypothese: Eine Baseline plus korrelierte Event-ID-Sequenzen ermöglicht die Abgrenzung zwischen regulärem Administrationsverkehr und kontrolliertem Lateral-Movement-Verhalten.
- Erfolgskriterium: reproduzierbare Timeline, dokumentierte Sichtbarkeit je Datenquelle und getrennte Bewertung von Detection und Analystenentscheidung.
- Negativkriterium: keine relevanten Ereignisse, fehlende Telemetrie oder nicht unterscheidbare Baseline werden als Datenlücke ausgewiesen.

## 4. Scope und betroffene Systeme
| Rolle | Host/IP | Einschluss/Ausschluss | Bestätigungsstand |
|---|---|---|---|
| Domain Controller | DC-01 / 192.168.42.40 | geplante Authentifizierungs- und Kerberos-Telemetrie | in Fallakte 00-001/02 dokumentiert |
| Windows-Client | Alice-PC / 192.168.42.31 | geplante Prozess- und Logon-Telemetrie | Domänenmitglied bestätigt |
| Windows-Client | Bob-PC / 192.168.42.30 | geplante Prozess- und Logon-Telemetrie | Domänenmitglied bestätigt |
| Angriffsquelle | Kali Linux / 192.168.42.100 | ausschließlich kontrollierte Tests | dokumentiert |

## 5. Ausgangslage und technische Baseline
Die Labor-Baseline aus Fallakte 00-001 bleibt maßgeblich. Aktive Agenten, Regeln, Snapshots und der genaue Testzeitraum sind vor Durchführung erneut zu prüfen.

## 6. Angriffssimulation und tatsächlicher Ablauf
Noch keine Tests durchgeführt. Geplante Techniken sind Pass-the-Hash und Kerberoasting. Keine Befehle oder Parameter werden veröffentlicht, bevor sie durchgeführt und auf Geheimnisse, personenbezogene Daten und interne Adressen geprüft wurden.

| Schritt-ID | Status | Zeit inkl. Zone | System | Handlung/Befehl | Ergebnis | Evidenz-ID |
|---|---|---|---|---|---|---|
| LM-001 | geplant | offen | LAB-00 | Baseline und Autorisierung erfassen | offen | offen |
| LM-002 | geplant | offen | Endpoints | kontrollierten Lateral-Movement-Test ausführen | offen | offen |
| LM-003 | geplant | offen | Wazuh/DC-01 | relevante Events korrelieren | offen | offen |

## 7. Zeitlinie
Die Timeline wird erst nach Durchführung aus UTC- und CET/CEST-Zeitstempeln aufgebaut.

## 8. Technische Telemetrie
Geprüft werden Windows Security Logs, Sysmon, Wazuh-Agentenarchiv und zentraler Wazuh-Manager. Zu erwartende Event-ID-Familien sind 4624, 4688 und 4769.

## 9. Detection und Alert
- Detection-Ergebnis: offen
- Alert-ID und Regel-ID: offen
- Belegte Rohereignisse: noch keine

## 10. Analystenbearbeitung und Triage
Einstufung, Asset-Kontext, Zeitfenster, Folgeaktivität und alternative Erklärungen werden erst nach dem Test dokumentiert.

## 11. Korrelation und Untersuchung
Geplant ist eine gemeinsame Betrachtung von Quellhost, Zielhost, Benutzer-/Dienstkonto, Prozesskette und Kerberos-Ticketaktivität.

## 12. Findings und Bewertung
| Finding-ID | Beobachtung | Beleg | Interpretation / Einschränkung | Bewertung |
|---|---|---|---|---|
| offen | Test nicht durchgeführt | keine | keine bestätigten Ergebnisse | offen |

## 13. Evidenzverzeichnis
| Evidenz-ID | Typ | Titel | Quelle | Zeitpunkt inkl. Zone | Aussage | Pfad/URL | Freigabe |
|---|---|---|---|---|---|---|---|
| offen | offen | offen | offen | offen | offen | offen | offen |

## 14. Gegenmaßnahmen
- Umgesetzt: keine
- Empfohlen: Sichtbarkeit nach Durchführung bestimmen und Baselines für normale Administration dokumentieren.

## 15. Lessons Learned
Noch keine; Ergebnisse dürfen erst nach reproduzierbarer Durchführung ergänzt werden.

## 16. Abschlussbewertung
Offen. Detection-Ergebnis, Analystenbewertung und Use-Case-Ergebnis werden erst nach Durchführung festgelegt.

## Veröffentlichungsprüfung
Vor Veröffentlichung: Screenshots, Exportdateien, Konto-/IP-Daten und interne Adressen prüfen. Nur bereinigte Evidenz veröffentlichen.
