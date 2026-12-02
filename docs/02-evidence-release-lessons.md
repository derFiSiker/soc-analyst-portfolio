# Room 00 · Evidenz und Release Gate

## Aktueller Stand im Repository

Im Verzeichnis `evidence/` liegt derzeit nur `README.md`; technische Screenshots, Exporte und Netzwerkprüfungen sind nicht eingecheckt. Es gibt damit aktuell keine Evidenzdateien, anhand derer ein vollständiger Room-00-Abschluss geprüft werden kann. Die Vorlagen für Register und Timeline liegen unter `templates/`.

## Evidenzregeln

Jeder Nachweis soll eine konkrete Aussage stützen. Im Register `templates/evidence-index.md` die ID, Datei, Quelle, Zeit samt Zeitzone, Zweck und Einschränkungen eintragen. Originale unverändert halten; öffentliche Kopien vorab bereinigen. Zugangsdaten, Tokens, Cookies, Schlüssel, MAC-Adressen und private Hostpfade nicht veröffentlichen. Rohlogs und personenbezogene Daten gehören nicht in das öffentliche Repository.

## Release Gate

Status offen lassen, bis aktuelle Nachweise vorliegen. Eine ausgefüllte Checkliste ersetzt keine technische Evidenz.

| Bereich | Prüfschritt | Status |
|---|---|---|
| Scope | Nur freigegebene eigene VMs und Netze einbezogen | offen |
| Ausgangslage | Adapter, IPs, relevante Dienste und Zeitbezug dokumentiert | offen |
| WAZUH-01 | aktueller Dienst-/Dashboard-Zustand belegt | offen |
| Agents | Status je eingeschlossenem Host belegt | offen |
| NAT / Bridged | tatsächlicher Zustand während der Prüfung dokumentiert | offen |
| Telemetrie | harmlose Baseline-Aktivität und Ergebnis belegt | offen |
| Evidenz | bereinigt, referenziert und mit Zeit/Quelle versehen | offen |
| Grenzen | fehlende Systeme und offene Fragen dokumentiert | offen |

**Freigabe:** offen  
**Zeitpunkt und Prüfer:** nach Durchführung eintragen  
**Snapshot:** nur tatsächlichen Snapshot-Namen und Zeitpunkt angeben

## Lessons Learned

Nach einem Durchlauf die konkreten Beobachtungen und Verbesserungen in [`templates/WORKING-NOTES.md`](../templates/WORKING-NOTES.md) beziehungsweise der Fallakte festhalten. Keine vorformulierte Portfolio-Zusammenfassung als Ergebnis übernehmen, bevor sie durch aktuelle Evidenz gedeckt ist.
