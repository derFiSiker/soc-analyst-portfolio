#!/usr/bin/env bash
# ND-003 Service Discovery — entspricht Fallakte 00-002, Abschnitt 3.3.
# Aktives Service-Probing: löst auf DC-01 Sysmon EID 3 + Wazuh 92110 aus.
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/../lib/common.sh"

require_bin nmap
mkdir -p "$RUN_DIR"

log "ND-003 Service Discovery (Clients: 135/tcp)"
run_cmd sudo nmap -sV -n --reason -p 135 -oA "$RUN_DIR/ND-003_Service_Discovery_Clients" "$BOB_IP" "$ALICE_IP"

log "ND-003 Service Discovery (DC-01: AD-Ports inkl. 5985/tcp)"
run_cmd sudo nmap -sV -n --reason \
  -p 53,88,135,139,389,445,464,593,636,3268,3269,5985 \
  -oA "$RUN_DIR/ND-003_Service_Discovery_DC01" "$DC_IP"
