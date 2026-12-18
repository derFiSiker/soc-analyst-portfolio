#!/usr/bin/env bash
# ND-004 DNS- & AD-Discovery — entspricht Fallakte 00-002, Abschnitt 3.4.
# Unprivilegierte dig-Abfragen (UDP/53) gegen DC-01.
set -euo pipefail
source "$(dirname "${BASH_SOURCE[0]}")/../lib/common.sh"

require_bin dig
mkdir -p "$RUN_DIR"

OUT="$RUN_DIR/ND-004_DNS_Discovery.txt"
: >"$OUT"

{
  log "ND-004 SOA $LAB_DOMAIN"
  run_cmd dig @"$DC_IP" "$LAB_DOMAIN" SOA +time=2 +tries=1

  log "ND-004 LDAP-SRV"
  run_cmd dig @"$DC_IP" "_ldap._tcp.dc._msdcs.$LAB_DOMAIN" SRV +time=2 +tries=1

  log "ND-004 Kerberos-SRV"
  run_cmd dig @"$DC_IP" "_kerberos._tcp.$LAB_DOMAIN" SRV +time=2 +tries=1
} >>"$OUT" 2>&1

log "ND-004 Ausgabe: $OUT"
