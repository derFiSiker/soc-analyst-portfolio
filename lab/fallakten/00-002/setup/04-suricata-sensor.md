# PL-001 — Suricata-Sensor betreiben (Voraussetzung L1/L2/L3/L4)

Status: **Variante A ist im 2. Messlauf am 21.12.2026 belegt.** Der Sensor lief
auf dem Wazuh-Host `ubuntu-wazuh` (`192.168.42.20`, Agent `000`) und schrieb
nach `/var/log/suricata/eve.json`. Die Wazuh-Default-Regel `86601` erfasste
5 Alerts zu den L3-Service-Probes (4× Nmap-User-Agent auf `5985/tcp`, 1×
Applayer-Mismatch auf `135/tcp`; Evidenz E-025). Die PL-001-Custom-Regeln
(`1000001`–`1000004` in `detection/suricata/pl-001-recon.rules`) sind noch
`DRAFT` und wurden im 2. Lauf nicht als Treffer beobachtet.

## Ziel

Ein Suricata-Sensor im Segment `192.168.42.0/24` sieht den Traffic zwischen
Kali (`192.168.42.100`) und den Zielen und schreibt Alerts nach `eve.json`.
Die Wazuh-Integration auf `ubuntu-wazuh` macht diese Alerts über die
Default-Regel `86601` im Indexer (`wazuh-alerts-*`) sichtbar.

## Varianten

| Variante | Aufwand | Sicht |
|---|---|---|
| **A: Suricata auf dem Wazuh-Host (`192.168.42.20`)** | gering | im 2. Lauf belegt: VM-NIC sah die Frames des VMnet und lieferte L3-Alerts |
| **B: Eigene Debian/Ubuntu-VM als Sensor** | mittel | wie A, sauberer getrennt, weiterhin empfehlenswert für einen getrennten Portfolionachweis |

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
7. Verifikation: `bash attack/nd-003-service-discovery.sh` ausführen und im
   Wazuh-Index bzw. in `eve.json` prüfen, welche Alerts entstehen. Im 2. Lauf
   wurden 5 Alerts der Default-Regel `86601` beobachtet; die Custom-SIDs
   `1000002`–`1000004` blieben `DRAFT` und ohne Treffer.

## Wazuh-Anbindung

- Auf `ubuntu-wazuh` liest der Wazuh-Agent `/var/log/suricata/eve.json` als
  Logquelle.
- Wazuh-Default-Regel `86601` (`Suricata: Alert`) wird mit `rule_id` und
  `signature`/`signature_id` im Alert sichtbar; im 2. Lauf mit ca. 2 s
  Indexierungsverzögerung.
- Bei überlappenden 15-s-Abfragefenstern des Loops erscheinen L3-Sensor-Alerts
  auch in den Fenstern von L2 und L4. Sie sind inhaltlich L3 zuzuordnen und
  dürfen nicht als L2-/L4-Treffer gewertet werden.

## Alternative ohne Promiscuous (Fallback)

Wenn der Sensor keinen fremden Traffic sieht:

- **L2** über `pfirewall.log` (Setup 01 + Wazuh-Regeln `100110`/`100111`) abdecken.
- **L1/L4** bleiben ohne Sensor offen und werden in der Fallakte als offen
  dokumentiert — kein erfundener Nachweis.

## Stand der Punkte

- [x] Sensor auf `ubuntu-wazuh` (`192.168.42.20`) im 2. Lauf aktiv; L3-Alerts in `eve.json` und im Wazuh-Index belegt (E-025)
- [x] Default-Regel `86601` mit 5 L3-Alerts nachgewiesen
- [ ] `suricata -T` mit `pl-001-recon.rules` und Custom-SIDs `1000002`–`1000004` belegen
- [ ] Negativtest der Custom-Regeln im Loop-Log dokumentieren
