#!/usr/bin/env bash
# ND-001 Host Discovery — entspricht Fallakte 00-002, Abschnitt 3.1.
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/../lib/common.sh"

require_bin nmap
mkdir -p "$RUN_DIR"

log "ND-001 Host Discovery gegen $LAB_SUBNET"
run_cmd sudo nmap -sn -n -oA "$RUN_DIR/ND-001_Host_Discovery" "$LAB_SUBNET"
