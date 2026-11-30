# SOC-Playbook / SOP – SOP-XXX

## Metadaten
- Use-Case:
- Detection/Regel:
- Datenquelle/Assets:
- Version/Status:
- Zielgruppe:

## 1. Zweck und Trigger
Was startet die Bearbeitung? Was sagt der Trigger aus – und was nicht?

## 2. Triage und Verifizierung
1. Alert und Rohereignis sichern.
2. Asset, Quelle, Ziel und Zeitfenster prüfen.
3. Regeldefinition und tatsächlich erfüllte Bedingung nachvollziehen.
4. Quellkontext und Autorisierung prüfen.
5. Benachbarte Ereignisse und Folgeaktivitäten untersuchen.
6. Datenlücken und alternative Erklärungen erfassen.

## 3. Entscheidung
| Bewertung | Kriterien | Aktion |
|---|---|---|
| Autorisierte Aktivität / Benign Positive | | begründet dokumentieren und schließen |
| False Positive | | Regel-/Datenproblem dokumentieren, Tuning prüfen |
| Verdächtig / unklar | | Kontext sammeln, beobachten oder eskalieren |
| Bestätigter Sicherheitsvorfall | | Incident-Prozess / freigegebenes Containment |

Nicht allein aufgrund einer unbekannten Quell-IP oder eines generischen Alerts klassifizieren.

## 4. Containment / Reaktion
- Voraussetzungen und Freigabe:
- Maßnahme:
- mögliche Nebenwirkungen:
- Rücknahme/Wiederherstellung:
- Nachweis:

Automatisierte Reaktion erst nach Prüfung der Detection-Spezifität, Fehlblockierungsrisiken und Rücknahme.

## 5. Eskalation
- Kriterien:
- benötigte Zusatzinformationen:
- Übergabe an:

## 6. Abschluss
- Analystenbewertung:
- Begründung:
- Evidenzen:
- Lessons Learned:
- Fallstatus:
