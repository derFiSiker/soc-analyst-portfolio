#!/usr/bin/env bash
# ND-003 False-Positive-Test — ein einzelner, nicht-scan-bezogener
# WinRM-Client-Request an DC-01:5985 (kein Nmap, keine Enumeration).
# Erwartung: Regel 92110 feuert identisch wie beim Scan. Das belegt die
# fehlende Trennschärfe der Regel (F-003) und begründet das Tuning.
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/../lib/common.sh"

require_bin curl
mkdir -p "$RUN_DIR"

log "ND-003 FP-Test (einzelner WinRM-Client-Request an $DC_IP:5985/wsman)"
code="$(curl -s -m 5 -o /dev/null -w '%{http_code}' "http://$DC_IP:5985/wsman" || true)"
log "  HTTP-Status: ${code:-<keine Antwort>} (405 = WinRM-Endpoint erreichbar)"
log "FP-Test abgeschlossen"
