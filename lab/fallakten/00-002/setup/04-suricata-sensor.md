# PL-001 — Suricata-Sensor aufbauen (Voraussetzung L1/L2/L3/L4)

Status: **Runbook, noch nicht durchgeführt.** Ein Sensor existiert in LAB-00
bisher nicht.

## Ziel

Ein Suricata-Sensor im Segment `192.168.42.0/24` sieht den Traffic zwischen
Kali (`192.168.42.100`) und den Zielen und schreibt Alerts nach `eve.json`.

## Varianten

| Variante | Aufwand | Sicht |
|---|---|---|
| **A: Suricata auf dem Wazuh-Host (`192.168.42.20`)** | gering | nur, wenn die VM-NIC im Promiscuous-Modus alle Frames des VMnet sieht |
| **B: Eigene Debian/Ubuntu-VM als Sensor** | mittel | wie A, sauberer getrennt, empfohlen für Portfolionachweis |

## Schritte (Variante B)

1. VM im selben VMnet wie Kali/DC anlegen (z. B. `192.168.42.50`), statische IP.
2. Suricata installieren:
   ```bash
   sudo apt update && sudo apt install -y suricata
   ```
3. Interface in `/etc/suricata/suricata.yaml` setzen (`af-packet` → `interface: ens33`), `HOME_NET: "[192.168.42.0/24]"`.
4. Regeln einbinden:
   ```yaml
   rule-files:
     - suricata.rules
     - /etc/suricata/rules/pl-001-recon.rules
   ```
   `detection/suricata/pl-001-recon.rules` dorthin kopieren.
5. Promiscuous-Modus in VMware Workstation prüfen (VM-Einstellungen → Netzwerkadapter; ggf. Host-Only/Bridged-Promiscuous erlauben). Test:
   ```bash
   sudo tcpdump -ni ens33 -c 5 'host 192.168.42.100'
   ```
   Parallel auf Kali einen Ping/Scan gegen ein Ziel starten. Sieht der Sensor
   nichts, ist der Promiscuous-Modus nicht aktiv.
6. Suricata starten und Alert-Datei beobachten:
   ```bash
   sudo suricata -T -c /etc/suricata/suricata.yaml -v   # Konfigtest
   sudo systemctl enable --now suricata
   sudo tail -f /var/log/suricata/eve.json | jq 'select(.event_type=="alert")'
   ```
7. Verifikation: `bash attack/nd-002-port-discovery.sh` ausführen und prüfen,
   ob `sid 1000002` in `eve.json` erscheint.

## Alternative ohne Promiscuous (Fallback)

Wenn der Sensor keinen fremden Traffic sieht:

- **L2** über `pfirewall.log` (Setup 01 + Wazuh-Regeln `100110`/`100111`) abdecken.
- **L1/L4** bleiben ohne Sensor offen und werden in der Fallakte als offen
  dokumentiert — kein erfundener Nachweis.

## Offene Punkte

- [ ] Sensor-VM anlegen und IP vergeben
- [ ] Promiscuous-Sicht mit `tcpdump` belegen (Evidenz)
- [ ] `suricata -T` mit `pl-001-recon.rules` erfolgreich
- [ ] Alert aus L2 in `eve.json` nachweisen
