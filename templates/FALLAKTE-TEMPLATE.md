---
# Front-Matter: wird von der Website gelesen (source/scripts/case-files.mjs).
# Ein neuer Fall = diese Datei als docs/fallakten/Fallakte NN-NNN.md anlegen.
id: fall-id-klein          # Slug der Route /case-studies/<id>/ (klein, Bindestriche)
number: "00-00X"           # muss zum Dateinamen passen
title: "Kurzer Seitentitel"
status: "Geplant"          # Anzeige auf der Karte
statusKey: geplant         # geplant | in-arbeit | abgeschlossen
date: "TT.MM.JJJJ"
tags: [Tag1, Tag2]
attack: [T1046]            # MITRE-ATT&CK-IDs für ATTACK_MAPPING.md
variant: network           # foundation | network (CSS-Variante)
stamp: "LABEL / LABEL"     # Stempel auf der Hero-Karte
repo: ""                   # optional: GitHub-Repo-Slug für den Repository-Link
description: "Ein Satz für Meta-Beschreibung und Fallback-Karte."
summary: "Kurzfassung für die Startseiten-Karte (DE)."
summaryEn: "Card summary for the homepage (EN)."
---

# Fallakte – Labor XX: Titel

> Status: geplant / in Durchführung / abgeschlossen
> Use-Case-ID: `CASE-XX`
> Verantwortlich: Marco Lütkemüller
> Letzte Aktualisierung: `YYYY-MM-DD`
> Zeitangaben: lokale Zeitzone sowie UTC angeben.

## Veröffentlichungsstatus

- [ ] Nur kontrollierte Laboraktivitäten dokumentiert
- [ ] Keine Zugangsdaten, privaten IPs oder personenbezogenen Daten veröffentlicht
- [ ] Original-Evidenz intern aufbewahrt
- [ ] Screenshots und Exporte geprüft und bereinigt
- [ ] Tatsächliche Durchführung von geplantem Ablauf getrennt

## 1. Fallinformationen und Status
- Status und tatsächlicher Bearbeitungsstand:
- Durchführungszeitraum:
- Autorisierung / Scope-Freigabe:
- Verwandte Evidenz-IDs:

## 2. Executive Summary
Nur belegte Ergebnisse zusammenfassen. Planung, tatsächliche Durchführung und Bewertung getrennt benennen.

## 3. Untersuchungsziel und Hypothese
- Fragestellung:
- Hypothese:
- Erfolgskriterien und Kriterien für ein negatives Ergebnis:

## 4. Scope und betroffene Systeme
| Rolle | Host/IP | Einschluss/Ausschluss | Bestätigungsstand |
|---|---|---|---|

## 5. Ausgangslage und technische Baseline
Verweis auf Labor-Baseline; fallbezogene Abweichungen, Agenten, Datenquellen, aktive Regelversion und Zeitfenster festhalten.

## 6. Angriffssimulation und tatsächlicher Ablauf
Geplanten Ablauf separat von tatsächlich ausgeführten Schritten führen.

| Schritt-ID | Status (geplant/ausgeführt) | Zeit inkl. Zone | System | Handlung/Befehl | Ergebnis | Evidenz-ID |
|---|---|---|---|---|---|---|

## 7. Zeitlinie
Ereigniszeit, Erfassungszeit und Exportzeit unterscheiden. UTC-Umrechnung kennzeichnen.

## 8. Technische Telemetrie
Quelle, Rohereignis, Agent/Collector, Übertragung, Felder, Zeitfenster und Lücken dokumentieren. Rohdaten von Interpretation trennen.

## 9. Detection und Alert
- Detection-Ergebnis: ausgelöst / nicht ausgelöst / nicht auswertbar
- Alert-ID, Regel-ID und aktive Regelbedingung:
- Belegte Rohereignisse:

## 10. Analystenbearbeitung und Triage
Autorisierung, Asset, Zeit, Kontext, Folgeaktivität, Einstufung und Begründung.

## 11. Korrelation und Untersuchung
Quellen, Abfragen, Zeitfenster und alternative Erklärungen aufführen.

## 12. Findings und Bewertung
| Finding-ID | Beobachtung | Beleg | Interpretation / Einschränkung | Bewertung |
|---|---|---|---|---|

## 13. Evidenzverzeichnis
| Evidenz-ID | Beleg / Artefakt | Quelle | Aussage |
|---|---|---|---|

Zeitpunkt, Pfad und Freigabestatus je Beleg werden zusätzlich in `docs/fallakten/evidence/` geführt, nicht in dieser Tabelle.

## 14. Gegenmaßnahmen
- Umgesetzt (mit Nachweis):
- Empfohlen (noch nicht umgesetzt):

## 15. Lessons Learned

## 16. Abschlussbewertung
Detection-Ergebnis, Analystenbewertung und Use-Case-Ergebnis (bestätigt/teilweise bestätigt/widerlegt/offen) getrennt festhalten. Reproduzierbarkeit und offene Datenlücken nennen.

## Veröffentlichungsprüfung
Vor öffentlicher Nutzung Screenshots und Artefakte bewusst freigeben. Geheimnisse, personenbezogene Daten, interne Adressen und sensible Konfigurationen prüfen und bei Bedarf bereinigte Kopien erstellen. Originale unverändert und intern aufbewahren.
