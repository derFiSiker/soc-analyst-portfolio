# Room 00 · Runbook

Diese Datei ist eine Ablaufvorlage, kein Ausführungsprotokoll. Für einen konkreten Durchlauf die tatsächlichen Zeitpunkte, Befehle, Ergebnisse und Evidenz-IDs in [`templates/timeline.md`](../templates/timeline.md), [`templates/CASE.md`](../templates/CASE.md) und [`templates/evidence-index.md`](../templates/evidence-index.md) eintragen. Keine der folgenden Schritte gilt durch ihre Aufnahme hier als ausgeführt.

## Vor dem Start

- Scope und Abbruchbedingungen in `templates/scope.md` festhalten.
- Systeme, Adapter, VMnet und Snapshots prüfen; ungeprüfte Werte als offen markieren.
- Nur eigene Laborsysteme verwenden. Keine Zugangsdaten oder privaten Hostdetails in öffentliche Nachweise aufnehmen.
- Ausführungszeit mit Zeitzone dokumentieren.

## Ablauf

1. **Netzwerk und Scope:** VMnet4/RedTeamLab und Adapter der beteiligten VMs prüfen. NAT oder Bridged nur verwenden, wenn es für den konkreten Schritt vorgesehen und dokumentiert ist.
2. **SIEM:** WAZUH-01-Adresse und relevante Dienste vor Ort prüfen. Ergebnisse samt Befehl und Zeit in der Timeline erfassen.
3. **Agents:** IP, Erreichbarkeit und Agentenstatus für jeden eingeschlossenen Host einzeln verifizieren. Für ALICE-01 zuerst die reale IP ermitteln; den Baseline-Wert nicht ungeprüft übernehmen.
4. **Baseline-Telemetrie:** harmlose, autorisierte Aktivitäten ausführen und Ereigniszeit, Host, Abfrage und Ergebnis festhalten.
5. **Evidenz:** bereinigte Nachweise mit stabilen IDs in `evidence/` ablegen und in `templates/evidence-index.md` eintragen.
6. **Abschluss:** offene Punkte in [`limitations.md`](limitations.md) aktualisieren. Erst nach Prüfung des Release Gates einen Abschlussstatus oder Snapshot behaupten.

## Nachweisformat

Für jeden wesentlichen Schritt mindestens festhalten:

- Schritt-ID und tatsächlicher Zeitstempel inklusive Zeitzone
- ausführendes System und tatsächlich ausgeführte Handlung
- Ergebnis und Abweichung vom Plan
- Evidenz-ID oder ausdrücklicher Hinweis, dass kein Nachweis vorliegt

Keine Befehle, Statuswerte oder Ergebnisse nachträglich als beobachtet darstellen, wenn sie nur geplant oder aus älteren Notizen übernommen wurden.
