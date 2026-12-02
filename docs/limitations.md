# Room 00 · Grenzen und offene Punkte

## Stand der Repository-Nachweise

Die technischen Labordaten in den Dokumenten und Portfolio-Inhalten sind zum Teil Zielwerte oder frühere Beobachtungen. Im aktuellen Repository liegt unter `evidence/` noch kein technischer Nachweis. Daher werden die folgenden Punkte nicht als aktuell verifiziert behandelt:

| Punkt | Stand | Erforderliche Prüfung |
|---|---|---|
| RedTeamLab / VMnet4 | Referenzwert, aktueller Adapterzustand unbelegt | VMware-Adapter und Gast-IP erfassen |
| WAZUH-01 und Dienste | frühere/dokumentierte Werte, aktueller Status unbelegt | VM und Dienste vor Ort prüfen |
| DC-01 Agent | frühere/dokumentierte Werte, aktueller Status unbelegt | Dienst und Dashboardstatus belegen |
| ALICE-01 IP und Agent | offen | reale IP ermitteln, Agent separat verifizieren |
| Bob-PC | außerhalb des dokumentierten Room-00-Minimums | nur in eigenem Endpoint-Scope behandeln |
| Server1 und DNS-Rollen | offen | aktuelle Rollenverteilung prüfen |
| Kali-Agent / Sensorik | nicht Teil des Room-00-Minimums | separater Discovery-Scope |
| VMnet0 / Bridged Dual-Host-Pfad | Architekturfrage offen | separat validieren |
| PentestNet / HiddenNet | historische oder geplante Segmente | nicht als aktiv annehmen |
| RADIUS / WLAN | nicht für Room 00 freigegeben | separate Planung und Freigabe |

## Beobachtungsgrenzen

Ein Agentenstatus belegt für sich allein keine vollständige Netzwerk- oder Domain-Telemetrie. Aussagen über nicht eingeschlossene VMs, historische Netze oder geplante WLAN-/RADIUS-Segmente benötigen eigene Messungen und Evidenz. Ergebnisse und offene Punkte nach einem Durchlauf mit IDs in `templates/evidence-index.md` und der Fallakte verknüpfen.
