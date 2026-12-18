# PL-001 L4 — DNS-Diagnoseprotokollierung auf DC-01 aktivieren
# Auf DC-01 als Administrator ausführen.
# Status: DRAFT — im Loop PL-001-L4 verifizieren (Logformat/Decoder abgleichen).
#
# Ziel: eingehende DNS-Abfragen (u. a. _ldap._tcp.dc._msdcs, _kerberos._tcp)
# werden in C:\Windows\System32\dns\dns.log protokolliert.

$logFile = "$env:SystemRoot\System32\dns\dns.log"

# Variante A: PowerShell-Cmdlet (Windows Server 2016+)
Set-DnsServerDiagnostics -EnableLogging $true -Queries $true -Answers $false `
  -LogFilePath $logFile -LogFileMaxSize 0xFFFFFFFF -EnableLogFileRollover $false

# Variante B (Fallback, falls Cmdlet nicht verfügbar):
# dnscmd /config /logLevel 0x00000001 /logFilePath $logFile

# Kontrolle
Get-ChildItem $env:SystemRoot\System32\dns\dns.log -ErrorAction SilentlyContinue

# --- Rückbau ---------------------------------------------------------------
# Set-DnsServerDiagnostics -EnableLogging $false -Queries $false
# dnscmd /config /logLevel 0x00000000
