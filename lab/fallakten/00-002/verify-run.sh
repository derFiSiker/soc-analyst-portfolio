#!/usr/bin/env bash
# Verifies a captured PL-001 run against Wazuh alerts and appends the result
# to the append-only loop log.
#
# The Wazuh manager API (55000) does not expose alerts; this uses the indexer
# through the dashboard proxy (or directly if WAZUH_INDEXER_URL is set).
# Credentials: lab/.wazuh-api.env (gitignored), see lab/.wazuh-api.env.example.
#
# Usage:
#   ./verify-run.sh              # newest run under runs/
#   ./verify-run.sh <RUN_ID>
#
# Exit: 0 all loops match expectation, 3 mismatch, 2 setup/query error.
set -uo pipefail

CASE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$CASE_DIR/../../.." && pwd)"
source "$CASE_DIR/lib/common.sh"

ENV_FILE="$REPO_ROOT/lab/.wazuh-api.env"
if [ -f "$ENV_FILE" ]; then
  set -a
  # shellcheck disable=SC1090
  source "$ENV_FILE"
  set +a
fi

RUN_ID="${1:-}"
if [ -z "$RUN_ID" ]; then
  RUN_ID="$(find "$CASE_DIR/runs" -mindepth 1 -maxdepth 1 -type d -printf '%f\n' 2>/dev/null | sort | tail -1)"
fi
[ -n "$RUN_ID" ] || { echo "Kein Run gefunden. Zuerst ./run-all.sh ausführen." >&2; exit 2; }
RUN_DIR="$CASE_DIR/runs/$RUN_ID"
[ -d "$RUN_DIR" ] || { echo "Run-Verzeichnis fehlt: $RUN_DIR" >&2; exit 2; }

for bin in jq python3; do
  command -v "$bin" >/dev/null 2>&1 || { echo "$bin fehlt." >&2; exit 2; }
done

# Target hosts are selected by stable agent name, not by numeric ID: agent IDs
# change when an endpoint re-enrols. Kali (attacker) and the Wazuh manager are
# excluded from the endpoint context.
TARGET_AGENT_NAMES="${TARGET_AGENT_NAMES:-Alice-PC,BOB-PC,DC01}"
TARGET_AGENT_IDS="${TARGET_AGENT_IDS:-}"
SENSOR_AGENT_NAMES="${SENSOR_AGENT_NAMES:-ubuntu-wazuh}"
SENSOR_LOCATION="${SENSOR_LOCATION:-/var/log/suricata/eve.json}"

if [ -n "$TARGET_AGENT_IDS" ]; then
  agent_filter=(--agent-id "$TARGET_AGENT_IDS")
  agent_label="IDs $TARGET_AGENT_IDS"
else
  agent_filter=(--agent-name "$TARGET_AGENT_NAMES")
  agent_label="Namen $TARGET_AGENT_NAMES"
fi

log "Verifikation Run $RUN_ID · Ziel-Agents $agent_label · Sensor $SENSOR_AGENT_NAMES"

checked=0
mismatches=0

for loop_dir in "$RUN_DIR"/PL-001-L*; do
  [ -d "$loop_dir" ] || continue
  result_file="$loop_dir/result.json"
  [ -f "$result_file" ] || continue

  loop_id="$(jq -r '.loop' "$result_file")"
  start="$(jq -r '.start_utc' "$result_file")"
  end="$(jq -r '.query_end_utc // .end_utc' "$result_file")"
  rule_id="$(jq -r '.rule_id // ""' "$result_file")"
  expect="$(jq -r '.expect' "$result_file")"

  log "$loop_id · Fenster $start – $end · Regel ${rule_id:-<keine>}"

  # Rule-specific detection query (only when the loop maps to a rule ID).
  if [ -n "$rule_id" ]; then
    if ! python3 "$REPO_ROOT/lab/tools/wazuh_alerts.py" \
      --start "$start" --end "$end" "${agent_filter[@]}" \
      --rule-id "$rule_id" --out "$loop_dir/verify.json" >/dev/null; then
      log "$loop_id · Regel-Abfrage fehlgeschlagen"
      exit 2
    fi
  else
    rm -f "$loop_dir/verify.json"
  fi

  # Context query without a rule filter: shows any endpoint alert in the
  # window, so a miss is not just an artefact of a wrong rule ID. The sensor
  # query captures Suricata alerts from the Wazuh host (default rules such as
  # 86601 or later PL-001 SIDs). Context and sensor alerts are informational
  # and never decide the verdict for a rule-less loop.
  if ! python3 "$REPO_ROOT/lab/tools/wazuh_alerts.py" \
    --start "$start" --end "$end" "${agent_filter[@]}" \
    --out "$loop_dir/verify-context.json" >/dev/null; then
    log "$loop_id · Kontext-Abfrage fehlgeschlagen"
    exit 2
  fi
  if ! python3 "$REPO_ROOT/lab/tools/wazuh_alerts.py" \
    --start "$start" --end "$end" --agent-name "$SENSOR_AGENT_NAMES" \
    --location "$SENSOR_LOCATION" --out "$loop_dir/verify-sensor.json" >/dev/null; then
    log "$loop_id · Sensor-Abfrage fehlgeschlagen"
    exit 2
  fi

  context_total="$(jq -r '.total' "$loop_dir/verify-context.json")"
  sensor_total="$(jq -r '.total' "$loop_dir/verify-sensor.json")"
  backend="$(jq -r '.backend' "$loop_dir/verify-context.json")"
  if [ -n "$rule_id" ]; then
    total="$(jq -r '.total' "$loop_dir/verify.json")"
    if [ "$total" -gt 0 ]; then result="hit"; else result="miss"; fi
  else
    # No rule ID mapped yet: the baseline records "no automated detection"
    # and keeps context/sensor alerts separate from the verdict.
    total=0
    result="miss"
  fi
  matched=false
  [ "$result" = "$expect" ] && matched=true

  checked=$((checked + 1))
  [ "$matched" = "true" ] || mismatches=$((mismatches + 1))

  jq -n \
    --arg loop "$loop_id" \
    --arg run_id "$RUN_ID" \
    --arg start_utc "$start" \
    --arg end_utc "$end" \
    --arg rule_id "$rule_id" \
    --arg expect "$expect" \
    --arg result "$result" \
    --argjson total "$total" \
    --argjson context_total "$context_total" \
    --argjson sensor_total "$sensor_total" \
    --arg backend "$backend" \
    --argjson matched "$matched" \
    '{
      loop: $loop, run_id: $run_id, start_utc: $start_utc, end_utc: $end_utc,
      rule_id: $rule_id, expect: $expect, result: $result, total: $total,
      context_total: $context_total, sensor_total: $sensor_total,
      backend: $backend, matched: $matched
    }' >"$loop_dir/verify-summary.json"

  {
    echo ""
    echo "### $loop_id · Verifikation · $(date -u +%Y-%m-%dT%H:%M:%SZ)"
    echo "- Run-ID: \`$RUN_ID\`"
    echo "- Zeitfenster UTC: \`$start\` – \`$end\`"
    echo "- Prüfung: \`api\` ($backend) · Ergebnis: **\`$result\`** (erwartet \`$expect\`, Regel-Treffer $total, Ziel-Kontext $context_total, Sensor-Kontext $sensor_total)"
    [ -n "$rule_id" ] && echo "- Regel-ID: \`$rule_id\`"
    [ -n "$rule_id" ] && echo "- Rohdaten: \`lab/fallakten/00-002/runs/$RUN_ID/$loop_id/verify.json\`"
    echo "- Kontext: \`lab/fallakten/00-002/runs/$RUN_ID/$loop_id/verify-context.json\`, Sensor: \`.../verify-sensor.json\`"
  } >>"$CASE_DIR/loop-log.md"

  log "$loop_id · Ergebnis $result (erwartet $expect, Treffer $total, Endpoint-Kontext $context_total, Sensor-Kontext $sensor_total) · matched=$matched"
done

[ "$checked" -gt 0 ] || { echo "Keine Loop-Ergebnisse in $RUN_DIR gefunden." >&2; exit 2; }

log "Fertig: $checked Loop(s) geprüft, $mismatches Abweichung(en)."
[ "$mismatches" -eq 0 ] || exit 3
