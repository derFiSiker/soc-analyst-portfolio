#!/usr/bin/env bash
# Runs the four baseline steps ND-001..ND-004 in one shared run directory.
#
# The attacks are executed with `--verify skip`; verification happens afterwards
# against Wazuh (see verify-run.sh) so the attack windows stay untouched.
#
# Usage:
#   ./run-all.sh                 # new RUN_ID from the current UTC time
#   RUN_ID=20261221T120000Z ./run-all.sh
#
# Requires sudo for nmap -sn/-sS. The script asks for the password once, before
# the loop runner redirects the attack output.
set -uo pipefail

CASE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source "$CASE_DIR/lib/common.sh"

RUN_ID="${RUN_ID:-$(date -u +%Y%m%dT%H%M%SZ)}"
export RUN_ID

log "PL-001 Baseline-Lauf 00-002 · RUN_ID=$RUN_ID"

if [ "${DRY_RUN:-0}" != "1" ]; then
  if ! sudo -v; then
    echo "sudo ist erforderlich (nmap -sn/-sS). Abbruch." >&2
    exit 2
  fi
fi

run_step() {
  local loop="$1" attack="$2" rule="$3" expect="$4" note="$5"
  local -a args=(
    --loop "$loop"
    --attack "$attack"
    --verify skip
    --expect "$expect"
    --note "$note"
  )
  [ -n "$rule" ] && args+=(--rule-id "$rule")
  log "Start $loop · $attack"
  "$CASE_DIR/run-loop.sh" "${args[@]}"
  local rc=$?
  log "Ende $loop · Exit $rc"
  return 0
}

run_step L1 attack/nd-001-host-discovery.sh "" miss "2. Lauf Baseline: ARP-Sweep"
run_step L2 attack/nd-002-port-discovery.sh "100111" miss "2. Lauf Baseline: SYN-Scan"
# L3 erwartet weiterhin 92110 (hit). Solange DC-01 keine Sysmon-Events an Wazuh
# liefert, ist miss + Exit 3 der dokumentierte Umgebungs-Gap (kein stiller Pass).
run_step L3 attack/nd-003-service-discovery.sh "92110" hit "2. Lauf Baseline: Service-Probe (92110 erwartet)"
run_step L4 attack/nd-004-dns-discovery.sh "" miss "2. Lauf Baseline: DNS/AD-Enumeration"

echo
log "Fertig. Rohdaten: lab/fallakten/00-002/runs/$RUN_ID/"
for f in "$CASE_DIR/runs/$RUN_ID"/PL-001-L*/result.json; do
  [ -f "$f" ] || continue
  jq -r '"  \(.loop): \(.result) (erwartet \(.expect)) · \(.start_utc) – \(.end_utc)"' "$f"
done
