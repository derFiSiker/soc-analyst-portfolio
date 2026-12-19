#!/usr/bin/env bash
# ND-002 Port Discovery — entspricht Fallakte 00-002, Abschnitt 3.2.
# Halboffener SYN-Scan (erzeugt auf Windows-Zielen kein Sysmon-EID-3).
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/../lib/common.sh"

require_bin nmap
mkdir -p "$RUN_DIR"

log "ND-002 Port Discovery gegen $BOB_IP $ALICE_IP $DC_IP"
run_cmd sudo nmap -sS -n --reason -oA "$RUN_DIR/ND-002_Port_Discovery" "$BOB_IP" "$ALICE_IP" "$DC_IP"
