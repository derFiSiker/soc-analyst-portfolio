#!/usr/bin/env bash
# ND-003 Negativtest — nicht-WinRM-Verbindungen zu DC-01.
# Erwartung: Sysmon EID 3 entsteht, aber Regel 92110 bleibt aus
# (Portspezifität: 445/tcp und 389/tcp statt 5985/tcp).
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/../lib/common.sh"

require_bin nc
mkdir -p "$RUN_DIR"

log "ND-003 Negativtest (Nicht-WinRM-Ports 445/tcp, 389/tcp auf $DC_IP)"
for port in 445 389; do
  if nc -z -w 3 "$DC_IP" "$port"; then
    log "  $DC_IP:$port/tcp verbunden (kein WinRM)"
  else
    log "  $DC_IP:$port/tcp nicht erreichbar"
  fi
done
log "Negativtest abgeschlossen"
