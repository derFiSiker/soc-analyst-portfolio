# PL-001 L2 — Windows-Firewall-Droplogging auf DC-01 aktivieren
# Auf DC-01 als Administrator ausführen.
# Status: DRAFT — im Loop PL-001-L2 verifizieren.
#
# Ziel: Verworfene Inbound-Verbindungen (z. B. SYN-Scan auf nicht offene Ports)
# landen in pfirewall.log und können vom Wazuh-Agent gelesen werden.

$logDir = "$env:SystemRoot\System32\LogFiles\Firewall"
New-Item -ItemType Directory -Force -Path $logDir | Out-Null

netsh advfirewall set allprofiles logging droppedconnections enable
netsh advfirewall set allprofiles logging allowedconnections disable
netsh advfirewall set allprofiles logging maxfilesize 16384

# Kontrolle: Log-Kopf anzeigen (Datei entsteht erst bei erstem Ereignis)
Get-Content "$logDir\pfirewall.log" -TotalCount 10 -ErrorAction SilentlyContinue

# --- Rückbau ---------------------------------------------------------------
# netsh advfirewall set allprofiles logging droppedconnections disable
