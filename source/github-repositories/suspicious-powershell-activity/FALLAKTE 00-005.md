# FALLAKTE 00-005 Suspicious PowerShell Activity

> Status: geplant
> Use-Case-ID: `CASE-00-005`
> Verantwortlich: Marco Lütkemüller
> Letzte Aktualisierung: 15.12.2026
> Zeitangaben: CET/CEST sowie UTC verwenden.

## 1. Fallinformationen und Status
- Status: geplant; Durchführung und Ergebnisse stehen noch aus.
- Durchführungszeitraum: Januar 2027 geplant.
- Autorisierung: kontrollierte, isolierte LAB-00-Umgebung.
- Verwandte Evidenz-IDs: noch nicht vergeben.

## 2. Executive Summary
Diese Fallakte soll verdächtige PowerShell-Ausführung nicht isoliert, sondern mit Prozesskette, Benutzerkontext, Argumenten und Endpoint-Telemetrie bewerten.

## 3. Untersuchungsziel und Hypothese
- Fragestellung: Welche Kombinationen aus Prozesskette, Argumenten und Modulnutzung sind als verdächtig einzuordnen.
- Hypothese: Encoded Commands, ungewöhnliche Parent-Child-Beziehungen und nichtlegitime Module erzeugen in korrelierter Betrachtung besser begründbare Alerts.
- Erfolgskriterium: reproduzierbarer kontrollierter Test, dokumentierte Baseline und getrennte Sichtbarkeit von Telemetrie und Alert.

## 4. Scope und betroffene Systeme
| Rolle | Host/IP | Einschluss/Ausschluss | Bestätigungsstand |
|---|---|---|---|
| Windows-Endpoint | noch festzulegen | nur Labor-Endpoint | offen |
| Wazuh-Agent | lokaler Endpoint-Agent | Telemetrie und Archiv prüfen | offen |
| Kali/Angriffsquelle | 192.168.42.100 | nur wenn für den Test benötigt | dokumentiert |

## 5. Ausgangslage und technische Baseline
Bekannte administrative Skripte, legitime Parent-Prozesse, Konten und Wartungsfenster müssen vor dem Test erfasst werden.

## 6. Angriffssimulation und tatsächlicher Ablauf
Noch keine Tests durchgeführt. Keine vermeintlich verdächtigen Befehle als belegt veröffentlichen.

| Schritt-ID | Status | Zeit inkl. Zone | System | Handlung/Befehl | Ergebnis | Evidenz-ID |
|---|---|---|---|---|---|---|
| PS-001 | geplant | offen | Labor-Endpoint | Baseline erfassen | offen | offen |
| PS-002 | geplant | offen | Labor-Endpoint | kontrollierte PowerShell-Aktivität ausführen | offen | offen |
| PS-003 | geplant | offen | Wazuh | Logging und Alerting prüfen | offen | offen |

## 7. Zeitlinie
Noch nicht erstellt.

## 8. Technische Telemetrie
Geplant sind PowerShell Operational Logs, Script-/Module-Logs, Prozessstart-Ereignisse, Sysmon, Windows Event Logs und Wazuh-Agentenübertragung.

## 9. Detection und Alert
- Detection-Ergebnis: offen
- Rule-/Alert-ID: offen
- Belegte Rohereignisse: keine

## 10. Analystenbearbeitung und Triage
Zu bewerten sind Benutzer, Host, Parent-Prozess, Befehlsinhalt, Signatur-/Policy-Kontext und mögliche legitime Administration.

## 11. Korrelation und Untersuchung
Separate Telemetriesignale werden erst nach Durchführung in eine gemeinsame Timeline eingeordnet.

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
- Empfohlen: Loggingumfang und Audit-/Script-Block-Logging auf Basis des tatsächlichen Tests bewerten.

## 15. Lessons Learned
Noch keine.

## 16. Abschlussbewertung
Offen.

## Veröffentlichungsprüfung
Keine Befehlsparameter, Konten, Tokens, Hostnamen oder privaten Adressen ohne Bereinigung veröffentlichen.
