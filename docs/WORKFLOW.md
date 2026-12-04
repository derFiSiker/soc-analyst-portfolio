# SOC-Use-Case-Workflow v1.0

## 1. Dokumentenmodell
| Artefakt | Zweck |
|---|---|
| Use-Case-Spezifikation | Fragestellung, Scope, Hypothese, erwartete Telemetrie |
| Fallakte (`templates/FALLAKTE-TEMPLATE.md`) | Zentrale laufende Dokumentation des gesamten Falls |
| Evidenzregister | Eindeutige Zuordnung aller Belege |
| Testbericht | Was wurde tatsächlich durchgeführt und nachgewiesen? |
| SOC-Playbook | Wie wird ein Alert geprüft, bewertet und bearbeitet? |
| Öffentliche Laborseite | Freigegebene, ausführliche öffentliche Darstellung der Fallakte |
| LinkedIn | Kurzer Einblick und Link zur Laborseite |

Die Fallakte ist die interne Quelle der Wahrheit. Inhalte werden nicht unabhängig und widersprüchlich mehrfach gepflegt.

## 2. Phase A – Planung
Eine konkrete Untersuchungsfrage formulieren. Festhalten:
- Use-Case-ID und Titel
- Ziel und Sicherheitsrelevanz
- Quelle, Ziel und erlaubter Umfang
- geplante Simulation
- erwartete Telemetrie und Datenquellen
- Detection-Hypothese
- Erfolgskriterien und Kriterien für ein negatives Ergebnis
- Sicherheits- und Abbruchbedingungen

**Gate A:** Fragestellung, Scope und Testbedingungen sind klar. Unbekannte Werte bleiben offen.

## 3. Phase B – Baseline und Vorbereitung
Nur fallrelevante Teile der bestätigten Lab-Baseline prüfen. Dokumentieren:
- Datum/Uhrzeit und Zeitzone
- Quelle und Ziel (Hostname/IP)
- relevante Dienste und ihr Zustand
- Agenten und Datenquellen
- relevante Tool-Versionen
- aktive Detection-/Regelversion und tatsächliche Bedingung
- Suchzeitraum/Index, soweit relevant
- Änderungen oder Abweichungen zur Baseline

**Gate B:** Ausgangszustand ist ausreichend bekannt, um Beobachtungen zuzuordnen.

## 4. Phase C – Durchführung
Jeder wesentliche Schritt erhält eine stabile ID (`S01`, `S02` …). Direkt nach jedem Schritt notieren:
1. tatsächlichen Zeitstempel inklusive Zeitzone,
2. ausführendes System,
3. tatsächlich ausgeführten Befehl / Handlung,
4. Ergebnis,
5. Evidenz-ID(s),
6. Abweichung vom Plan.

Befehle nicht aus dem Gedächtnis rekonstruieren. Rekonstruierte Angaben ausdrücklich kennzeichnen.

**Gate C:** Ablauf und Reihenfolge sind nachvollziehbar.

## 5. Phase D – Evidenz
Evidenzen beim Entstehen sichern. Mögliche Arten: Original-Screenshot, Rohlog, JSON/XML-Event, Terminalausgabe, Konfigurationsauszug, PCAP oder reproduzierbare Abfrage.

Jeder Beleg erhält eine eindeutige ID (`E-001`). Diese ID steht im Evidenzregister und in der Fallakte am zugehörigen Schritt.

### Screenshots
- relevanten Zustand unmittelbar erfassen,
- Original unverändert speichern,
- ID vergeben und Registereintrag anlegen,
- Quelle, Zeit und sichtbaren Inhalt beschreiben,
- aus Fallakte und öffentlicher Laborseite auf die ID verweisen,
- Bildunterschrift mit ID, Quelle und Zeit angeben.

Bearbeitete/annotierte Bilder sind Kopien mit Suffix `_annotated` oder `_cropped`; das Original bleibt erhalten. Ein Screenshot ohne Kontext ist kein ausreichender technischer Nachweis.

### Zeitstempel
Ereigniszeit, Aufnahmezeit und Exportzeit unterscheiden. Originalzeit und Zeitzone/Offset beibehalten. Bei unterschiedlichen Zeitzonen zusätzlich eine UTC-Zeit für die gemeinsame Zeitleiste angeben. Umrechnung kenntlich machen.

### Integrität und Datenschutz
Originale nicht überschreiben. Bei wichtigen Rohdaten optional SHA-256 erfassen. Zugangsdaten, Tokens und private Schlüssel nicht aufnehmen. Vor Veröffentlichung Screenshots auf Geheimnisse und unnötige interne Informationen prüfen.

**Gate D:** Jede wichtige Beobachtung hat einen Beleg oder ist ausdrücklich als nicht belegt/offen markiert.

## 6. Phase E – Telemetrie und Detection
Die Verarbeitungskette getrennt untersuchen:
1. Ereignis auf dem Quellsystem entstanden?
2. In lokaler Logquelle vorhanden?
3. Vom Agenten/Collector aufgenommen?
4. An Manager übertragen?
5. Rohereignis/Archiv verfügbar (falls relevant)?
6. Alert erzeugt?
7. Welche konkrete Regelbedingung löste aus?
8. Sind die relevanten Felder vorhanden?
9. Stimmen Quelle, Ziel und Zeitbezug?

Rohlog, archiviertes Ereignis und Alert sind unterschiedliche Belegarten. Ein Alert beweist zunächst eine Regelauslösung, nicht automatisch die spezifische Erkennung einer Angriffstechnik. Die aktive Regeldefinition prüfen, nicht nur Beschreibung oder Dashboard-Label.

## 7. Phase F – Analystenbearbeitung
1. Alert und Kontext sichern.
2. Asset, Quelle, Ziel und Zeitfenster verifizieren.
3. Regeldefinition und erfüllte Bedingung prüfen.
4. Rohereignis und zusätzliche Telemetrie korrelieren.
5. Autorisierung / geplante Lab-Aktivität prüfen.
6. Folgeaktivitäten untersuchen.
7. Hypothese und alternative Erklärungen bewerten.
8. Einstufung, Begründung und Maßnahme dokumentieren.
9. Fall nachvollziehbar abschließen oder eskalieren.

Drei Bewertungen getrennt halten:
- **Detection-Ergebnis:** ausgelöst / nicht ausgelöst / nicht auswertbar.
- **Analystenbewertung:** autorisiert, benign, verdächtig, unklar oder bestätigt schädlich – begründet.
- **Use-Case-Ergebnis:** Hypothese bestätigt, teilweise bestätigt, widerlegt oder offen.

Ein erkannter Lab-Test ist nicht automatisch ein Incident. Containment nicht allein aus einer generischen Regel ableiten; Kontext, Auswirkungen und Evidenz berücksichtigen.

## 8. Phase G – Findings und Abschluss
Jedes Finding erhält ID, Titel, Beobachtung, Beleg(e), Interpretation, Relevanz/Auswirkung, Einschränkung, Empfehlung und Status.

Abschlussfragen:
- Was wurde wirklich ausgeführt?
- Welche Hypothese wurde bestätigt/widerlegt?
- Was hat die Detection genau erkannt?
- Welche Daten fehlten?
- Welche False Positives oder Grenzen gab es?
- Ist der Test reproduzierbar?
- Welche Verbesserung folgt daraus?

**Gate G:** Schlussfolgerungen sind belegt oder als Bewertung gekennzeichnet. Offene Punkte bleiben sichtbar.

## 9. Phase H – Veröffentlichungen
### Öffentliche Laborseite
Executive Summary; Untersuchungsziel; Laborkontext; Baseline; Simulation; Telemetrie und Detection; Triage und Analyse; Findings und Grenzen; Lessons Learned; Gegenmaßnahmen; Abschluss; Evidenzverzeichnis.

Jede Abbildung hat Evidenz-ID, Bildunterschrift und Textbezug.

### LinkedIn
Fragestellung; kurze Beschreibung der tatsächlich durchgeführten Simulation; wichtigste belegte Beobachtung; eine Erkenntnis; Link zur Laborseite. LinkedIn ist Teaser, kein Ersatzbericht.

## 10. Qualitätskontrolle
**Technik:** Hostnamen, IPs, Rollen, Befehle, Regel-IDs und Regelbedingungen korrekt? Geplant/ausgeführt/nachgewiesen getrennt?

**Evidenz:** ID vorhanden? Original erhalten? Ereignis-/Aufnahme-/Exportzeit unterschieden? Zeitzone angegeben? SIEM-Zeitraum/Filter dokumentiert?

**Analystenqualität:** Was sagt der Alert und was nicht? Autorisierung und Alternativerklärungen geprüft? Einstufung begründet? Datenlücken sichtbar? Maßnahmen verhältnismäßig?

**Veröffentlichung:** Keine Geheimnisse; lesbare Abbildungen; keine stärkeren Aussagen als Belege; Fallakte und Laborseite konsistent; Build und Links geprüft.

## 11. Wiederholte Durchläufe
Bei einer erneuten Durchführung frühere Dokumente als Vorwissen kennzeichnen, nicht als Belege des neuen Durchlaufs. Neue Schritte und Belege erhalten neue IDs. Alte und neue Evidenzen nicht vermischen. Hostnamen, IP-Adressen und Rollen nur dann als aktuell bestätigt übernehmen, wenn sie im jeweiligen Scope erneut geprüft wurden.

## 12. Pflege
Workflow nur erweitern, wenn die Praxiserprobung einen konkreten Bedarf zeigt. Keine zusätzlichen Formulare ohne Nutzen. Nicht relevante Felder dürfen als `Nicht anwendbar`, unbekannte als `Offen` markiert werden.
