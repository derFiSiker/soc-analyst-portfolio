# FALLAKTE 00-004 Brute Force Attack Detection

> Status: geplant
> Use-Case-ID: `CASE-00-004`
> Verantwortlich: Marco Lütkemüller
> Letzte Aktualisierung: 15.12.2026
> Zeitangaben: CET/CEST sowie UTC verwenden.

## 1. Fallinformationen und Status
- Status: geplant; Durchführung und Ergebnisse stehen noch aus.
- Durchführungszeitraum: Dezember 2026 geplant.
- Autorisierung: kontrollierte, isolierte LAB-00-Umgebung.
- Verwandte Evidenz-IDs: noch nicht vergeben.

## 2. Executive Summary
Diese Fallakte soll wiederholte fehlgeschlagene Anmeldungen gegen SSH, RDP und Web-Anwendungen in einer kontrollierten Umgebung untersuchen. Bis zur Durchführung werden weder erfolgreiche Erkennung noch konkrete Finding-Ergebnisse behauptet.

## 3. Untersuchungsziel und Hypothese
- Fragestellung: Welche Anzahl, Häufigkeit und Verteilung fehlgeschlagener Anmeldungen erzeugt verwertbare Alerts.
- Hypothese: Zeitfenster, Zielbeziehung und nachfolgende erfolgreiche Anmeldung verbessern die Abgrenzung zwischen Fehlalarmen und möglicher Brute-Force-Aktivität.
- Erfolgskriterium: reproduzierbare Testdaten, dokumentierte Alert-Ereignisse und klar begründete Triage-Entscheidung.
- Negativkriterium: fehlende Telemetrie oder nicht reproduzierbare Muster werden offen ausgewiesen.

## 4. Scope und betroffene Systeme
| Rolle | Host/IP | Einschluss/Ausschluss | Bestätigungsstand |
|---|---|---|---|
| SSH-Quelle/Ziel | im Labor festzulegen | nur kontrollierte Testkonten | offen |
| RDP-Ziel | Windows-Endpoint im Labor | keine produktiven Systeme | offen |
| Web-Anwendung | Lab-Anwendung | keine Internet-Exposition | offen |
| SIEM | Wazuh | Logaufnahme und Regelbewertung | Dokumentationsstand offen |

## 5. Ausgangslage und technische Baseline
Vor dem Test sind normale Fehlversuche, bekannte Wartungsprozesse, Service-Accounts und administrative Zugriffe als Baseline festzuhalten.

## 6. Angriffssimulation und tatsächlicher Ablauf
Noch keine Tests durchgeführt.

| Schritt-ID | Status | Zeit inkl. Zone | System | Handlung/Befehl | Ergebnis | Evidenz-ID |
|---|---|---|---|---|---|---|
| BF-001 | geplant | offen | Labor-Hosts | Bereinigte Konten und Zeitfenster festlegen | offen | offen |
| BF-002 | geplant | offen | SSH/RDP/Web | kontrollierte Fehlversuche ausführen | offen | offen |
| BF-003 | geplant | offen | Wazuh | Alerting und fehlende Telemetrie prüfen | offen | offen |

## 7. Zeitlinie
Noch nicht erstellt; Event-Zeit, Erfassungszeit und Exportzeit müssen später getrennt werden.

## 8. Technische Telemetrie
Geplant sind Authentifizierungslogs, Event-/Syslog-Quellen, zentrale SIEM-Auswertung und mögliche erfolgreiche Folgeanmeldung.

## 9. Detection und Alert
- Detection-Ergebnis: offen
- Alert-ID: offen
- Regel-ID: offen
- Belegte Rohereignisse: keine

## 10. Analystenbearbeitung und Triage
Für jeden Alert sind Autorisierung, Asset-Kontext, Benutzerkontext, Zeitfenster, Folgeaktivität und alternative Erklärung zu bewerten.

## 11. Korrelation und Untersuchung
Zu prüfen sind Quell-Ziel-Beziehung, Wiederholungshäufigkeit, Zeitabstand, Protokolltyp und mögliche erfolgreiche Anmeldung.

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
- Empfohlen: Sperr-, Alarm- und Account-Schutzmaßnahmen erst nach Laborergebnis bewerten.

## 15. Lessons Learned
Noch keine; nur belegte Laborergebnisse ergänzen.

## 16. Abschlussbewertung
Offen.

## Veröffentlichungsprüfung
Vor Veröffentlichung Konten, IP-Adressen, Produktivnamen, Secrets und personenbezogene Daten entfernen.
