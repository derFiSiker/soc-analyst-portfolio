# DC-01 und Alice-PC: Sysmon-Telemetrie wiederherstellen

Status: **OFFEN — zentraler Telemetrie-Nachweis für L3.** Im 2. Lauf am
21.12.2026 lagen im Wazuh-Archiv nur von Bob-PC Sysmon-Events vor (`E-021`:
Bob-PC `847` Events im Kanal `Microsoft-Windows-Sysmon/Operational`; DC-01 und
Alice-PC kein Sysmon-Kanal). Deshalb konnte die erwartete Regel `92110` auf
DC-01 nicht auslösen. Sysmon wurde danach auf DC-01 und Alice-PC
nachinstalliert; die zentrale Ankunft im Wazuh-Archiv und der L3-Re-Run stehen
noch aus. Die Fallakte dokumentiert den 2. Lauf als Umgebungs-Gap, nicht als
Detection-Erfolg.

## Ziel

Auf DC-01 (`192.168.42.40`, Agent `011`) — und analog Alice-PC
(`192.168.42.31`, Agent `009`) — müssen lokale Sysmon-Events entstehen und
über den Wazuh-Agent im Manager/Archiv ankommen. Erst danach ist ein erneuter
`PL-001-L3`-Lauf mit Erwartung `92110 = hit` aussagekräftig.

## 1. Auf dem Zielsystem prüfen (PowerShell als Admin)

```powershell
# Ist Sysmon installiert und läuft der Dienst?
Get-Service -Name Sysmon,Sysmon64 -ErrorAction SilentlyContinue |
  Select-Object Name, Status, StartType

# Liefert der lokale Sysmon-Kanal Ereignisse?
Get-WinEvent -LogName 'Microsoft-Windows-Sysmon/Operational' -MaxEvents 5 |
  Select-Object TimeCreated, Id, ProviderName

# Verwendete Sysmon-Konfiguration (erwartet laut 00-001: C:\Sysmon\sysmonconfig.xml)
Test-Path 'C:\Sysmon\sysmonconfig.xml'
```

- Kein Dienst / kein Kanal: Sysmon ist auf diesem System nicht wirksam
  installiert. Installation gemäß Fallakte 00-001 (Sysmon aus Sysinternals,
  modulare Konfiguration von Olaf Hartong nach `C:\Sysmon\sysmonconfig.xml`)
  nachziehen.
- Dienst vorhanden, aber keine Events: Dienststatus, Starttyp und
  Sysmon-Konfiguration prüfen.

Beispielinstallation (nur wenn Sysmon fehlt; an LAB-00-Konvention anpassen):

```powershell
$dir = 'C:\Sysmon'
New-Item -ItemType Directory -Path $dir -Force | Out-Null
Invoke-WebRequest -Uri 'https://download.sysinternals.com/files/Sysmon.zip' -OutFile "$dir\Sysmon.zip"
Expand-Archive "$dir\Sysmon.zip" -DestinationPath $dir -Force
& "$dir\Sysmon64.exe" -accepteula -i "$dir\sysmonconfig.xml"
Get-Service Sysmon64
```

## 2. Wazuh-Agent prüfen

Auf DC-01 und Alice-PC in
`C:\Program Files (x86)\ossec-agent\ossec.conf` innerhalb `<ossec_config>`
sicherstellen, dass der Sysmon-Kanal als `eventchannel` erfasst wird (mit
Bob-PC vergleichen, wo es im 2. Lauf funktionierte):

```xml
<localfile>
  <location>Microsoft-Windows-Sysmon/Operational</location>
  <log_format>eventchannel</log_format>
</localfile>
```

Danach den Agent neu starten und die Verbindung prüfen:

```powershell
Restart-Service WazuhSvc
Get-Service WazuhSvc
Select-String -Path 'C:\Program Files (x86)\ossec-agent\ossec.log' -Pattern 'Sysmon|ERROR' | Select-Object -Last 20
```

## 3. Zentrale Ankunft in Wazuh nachweisen

Im Dashboard/Archiv (`wazuh-archives-*`) für DC-01 und Alice-PC prüfen, dass
Events mit Kanal `Microsoft-Windows-Sysmon/Operational` ankommen, z. B.:

```bash
# Zugänge aus lab/.wazuh-api.env laden (nicht in den Chat posten)
set -a; source lab/.wazuh-api.env; set +a

# lokale API-Abfrage über lab/tools/wazuh_alerts.py
python3 lab/tools/wazuh_alerts.py \
  --index 'wazuh-archives-*' \
  --agent-name 'DC01,Alice-PC' \
  --start '2026-12-21T00:00:00Z' --end '2026-12-21T23:59:59Z' \
  --size 20
```

Akzeptanz für den nächsten Loop:

- DC-01 und Alice-PC liefern Sysmon-Events in `wazuh-archives-*`.
- Der Kanal `Microsoft-Windows-Sysmon/Operational` ist bei beiden präsent.
- Ein nicht-scan-bezogenes lokales Testereignis (z. B. `ping`/`Test-NetConnection`
  auf Port `5985`) erscheint als Sysmon-`EID 3` in Wazuh.
- Tagesabdeckung als neue Evidenz (E-026 fortlaufend) kuratieren und in der
  Fallakte nachtragen.

## 4. Danach

1. `./run-all.sh` mit neuem `RUN_ID` erneut ausführen.
2. `./verify-run.sh` prüfen: L3 muss `matched=true` liefern und
   `verify-summary.json` Exit 0; die Default-Suricata-Alerts `86601` bleiben
   Kontext, keine Custom-Regel-Treffer.
3. Erst dann `92110`-False-Positive-Tuning (`100120`/`100121`) und
   Negativtest im Loop-Log belegen.
