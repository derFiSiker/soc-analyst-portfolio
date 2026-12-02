# Golden-Baseline-Abgleich für Room 00

## Zweck und Quellen

Diese Datei hält Referenzwerte und offene Prüfungen auseinander. Die Golden Baseline liegt in [`reference/Purple_Team_HomeLab_Golden_Baseline_v2.md`](../reference/Purple_Team_HomeLab_Golden_Baseline_v2.md). Die Portfolio-Inhalte beschreiben Room 00 zusätzlich in `source/client/src/content/portfolioContent.ts` und `source/client/src/pages/CaseStudyPage.tsx`.

Die Werte unten sind dokumentierte Referenz- beziehungsweise Zielwerte. Sie sind durch den aktuellen Repository-Inhalt allein nicht als Zustand des Labors bestätigt: `evidence/` enthält derzeit keine technischen Nachweisdateien.

## Dokumentierte Room-00-Werte

| Thema | Dokumentierter Wert | Aktueller Nachweisstand |
|---|---|---|
| RedTeamLab | `192.168.42.0/24`, VMnet4 / Host-only | Referenzwert; aktuelle Adapterprüfung fehlt |
| WAZUH-01 | `192.168.42.20/24` | Referenzwert; aktueller VM- und Dienststatus nicht belegt |
| DC-01 | `192.168.42.40/24` | Referenzwert; aktueller VM- und Agentenstatus nicht belegt |
| ALICE-01 | IP vor Verwendung auslesen | offen; weder IP noch Agentenstatus belegt |
| NAT | nur für dokumentierte Wartung temporär verbinden | Sollvorgabe; aktueller Adapterzustand nicht belegt |
| Snapshots | Namen in den Labornotizen aufgeführt | aktuelle Existenz/Zeitpunkte nicht belegt |

## Abweichungen und offene Prüfungen

| Thema | Dokumentierte Einordnung | Nächster Nachweis |
|---|---|---|
| Bob-PC (`192.168.42.30`) | nicht Teil des Room-00-Minimums | nur für einen späteren Endpoint-Room prüfen |
| Kali (`192.168.42.100`) | spätere Discovery-/Detection-Nutzung | eigener Scope und Snapshot |
| Server1 (`192.168.42.213`) | Rolle und DNS-Verteilung offen | aktuelle Konfiguration separat prüfen |
| VMnet0 / Bridged | möglicher späterer Dual-Host-Pfad | Architekturprüfung; nicht mit VMnet4 vermischen |
| PentestNet / HiddenNet | historische oder geplante Segmente | nicht als aktiv annehmen |
| RADIUS / WLAN | nicht für Room 00 freigegeben | separate Planung erforderlich |
| Sysmon-Abdeckung | nicht aus den vorhandenen Dateien ersichtlich | Installation und Konfiguration je Host belegen |

## Freigaberegel

Room 00 darf als abgeschlossen oder aktuell validiert bezeichnet werden, wenn die zugehörigen Schritte tatsächlich ausgeführt und die Nachweise bereinigt in `evidence/` abgelegt sowie in `templates/evidence-index.md` referenziert wurden. Bis dahin bleiben die Angaben Referenzwerte, Plan oder offene Punkte.

Vor einer Veröffentlichung persönliche Daten, interne Hostpfade, Zugangsdaten, Schlüssel, MAC-Adressen und nicht bestätigte Aussagen entfernen oder anonymisieren.
