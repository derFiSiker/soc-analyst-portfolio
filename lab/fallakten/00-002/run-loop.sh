#!/usr/bin/env bash
# PL-001 Loop-Runner: Attacke ausführen, Detection prüfen, Ergebnis protokollieren.
#
# Ablauf: Attacke → Zeitfenster → Verifikation (manuell/API) → loop-log.md + result.json
# Exit-Codes: 0 = Erwartung erfüllt, 3 = Erwartung verletzt (Beweis fehlt),
#             4 = nicht auswertbar (inconclusive), 2 = Aufruffehler.
set -euo pipefail

CASE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
source "$CASE_DIR/lib/common.sh"

LOOP=""
ATTACK=""
VERIFY="${VERIFY:-manual}"
RULE_ID=""
EXPECT="hit"
WAIT_SECONDS="${WAIT_SECONDS:-15}"
NOTE=""

usage() {
  cat <<'EOF'
Usage: run-loop.sh --loop L1|L2|L3|L4 --attack <skript> [Optionen]

  --loop    Loop-ID (wird als PL-001-<loop> protokolliert)
  --attack  Attack-Skript, z.B. attack/nd-002-port-discovery.sh
  --verify  manual | api | skip      Verifikation (Standard: manual)
  --rule-id erwartete Wazuh-Regel-ID / Suricata-SID (für API-Abfrage)
  --expect  hit | miss               erwartetes Ergebnis (Standard: hit; miss = Negativtest)
  --wait    Sekunden bis zum Index-Refresh (Standard: 15)
  --note    Notiz für das Loop-Log
EOF
}

while [ $# -gt 0 ]; do
  case "$1" in
    --loop) LOOP="${2:?}"; shift 2 ;;
    --attack) ATTACK="${2:?}"; shift 2 ;;
    --verify) VERIFY="${2:?}"; shift 2 ;;
    --rule-id) RULE_ID="${2:-}"; shift 2 ;;
    --expect) EXPECT="${2:?}"; shift 2 ;;
    --wait) WAIT_SECONDS="${2:?}"; shift 2 ;;
    --note) NOTE="${2:-}"; shift 2 ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unbekannte Option: $1" >&2; usage >&2; exit 2 ;;
  esac
done

[ -n "$LOOP" ] || { usage >&2; exit 2; }
[ -n "$ATTACK" ] || { usage >&2; exit 2; }

if [ -f "$ATTACK" ]; then
  ATTACK_PATH="$ATTACK"
else
  ATTACK_PATH="$CASE_DIR/$ATTACK"
fi
[ -f "$ATTACK_PATH" ] || { echo "Attack-Skript nicht gefunden: $ATTACK" >&2; exit 2; }

RUN_ID="${RUN_ID:-$(date -u +%Y%m%dT%H%M%SZ)}"
RUN_DIR="$CASE_DIR/runs/$RUN_ID"
LOOP_ID="PL-001-$LOOP"
LOOP_DIR="$RUN_DIR/$LOOP_ID"
export RUN_DIR LOOP_DIR
mkdir -p "$LOOP_DIR"

START_UTC="$(date -u +%Y-%m-%dT%H:%M:%SZ)"
START_EPOCH="$(date +%s)"

log "PL-001-$LOOP · Run $RUN_ID · Attacke $(basename "$ATTACK_PATH")"
set +e
bash "$ATTACK_PATH" >"$LOOP_DIR/attack-output.txt" 2>&1
ATTACK_RC=$?
set -e
cat "$LOOP_DIR/attack-output.txt" >&2

END_EPOCH="$(date +%s)"
END_UTC="$(date -u +%Y-%m-%dT%H:%M:%SZ)"
DURATION=$((END_EPOCH - START_EPOCH))
QUERY_END_UTC="$(date -u -d "@$((END_EPOCH + WAIT_SECONDS))" +%Y-%m-%dT%H:%M:%SZ)"

RESULT="inconclusive"
HITS=""
MANUAL_DETAIL=""

verify_api() {
  if [ -z "${WAZUH_INDEXER_USER:-}" ] || [ -z "${WAZUH_INDEXER_PASS:-}" ]; then
    echo "API-Modus: WAZUH_INDEXER_USER und WAZUH_INDEXER_PASS müssen gesetzt sein." >&2
    return 2
  fi
  command -v curl >/dev/null 2>&1 || { echo "curl fehlt." >&2; return 2; }
  command -v jq >/dev/null 2>&1 || { echo "jq fehlt." >&2; return 2; }

  local query_file="$LOOP_DIR/query.json"
  jq -n --arg start "$START_UTC" --arg end "$QUERY_END_UTC" --arg rule "$RULE_ID" '
    {
      size: 5,
      sort: [{"@timestamp": "asc"}],
      query: {
        bool: {
          filter: (
            [{range: {"@timestamp": {gte: $start, lte: $end}}}]
            + (if $rule != "" then [{term: {"rule.id": $rule}}] else [] end)
          )
        }
      }
    }' >"$query_file"

  local curl_args=(-g -sS --max-time 20 -u "$WAZUH_INDEXER_USER:$WAZUH_INDEXER_PASS"
    -H 'Content-Type: application/json' -d @"$query_file")
  if [ "${WAZUH_INDEXER_INSECURE:-1}" = "1" ]; then
    curl_args+=(-k)
  fi

  local response
  response="$(curl "${curl_args[@]}" "$WAZUH_INDEXER_URL/wazuh-alerts-*/_search" || true)"
  printf '%s\n' "$response" >"$LOOP_DIR/verify-response.json"

  local hits
  hits="$(printf '%s' "$response" | jq -r '(.hits.total.value // .hits.total) // empty' 2>/dev/null || true)"
  if [ -z "$hits" ]; then
    echo "API-Abfrage nicht auswertbar. Antwort (Anfang):" >&2
    printf '%.300s\n' "$response" >&2
    return 2
  fi
  HITS="$hits"
  if [ "$hits" -gt 0 ]; then
    RESULT="hit"
    printf '%s' "$response" | jq -r '.hits.hits[]?._source | "  \(.["@timestamp"]) rule=\(.rule.id // "-") agent=\(.agent.id // "-")"' >&2 || true
  else
    RESULT="miss"
  fi
  return 0
}

if [ "$ATTACK_RC" -ne 0 ]; then
  log "Warnung: Attack-Skript endete mit Exit $ATTACK_RC"
fi

case "$VERIFY" in
  skip)
    RESULT="skipped"
    ;;
  api)
    verify_api || RESULT="inconclusive"
    ;;
  manual|*)
    echo
    echo "── Manuelle Verifikation ─────────────────────────────────────────"
    echo "Zeitfenster UTC : $START_UTC  →  $QUERY_END_UTC"
    echo "Dashboard-Filter: ${RULE_ID:-<erwartete Regel/SID>}"
    echo "Erwartung       : $EXPECT"
    if [ -t 0 ]; then
      read -r -p "Ergebnis [hit/miss/inconclusive]: " MANUAL_INPUT || true
      case "${MANUAL_INPUT:-}" in
        hit|HIT) RESULT="hit" ;;
        miss|MISS) RESULT="miss" ;;
        *) RESULT="inconclusive" ;;
      esac
    else
      echo "Kein TTY — Ergebnis bleibt inconclusive." >&2
    fi
    ;;
esac

jq -n \
  --arg loop "PL-001-$LOOP" \
  --arg run_id "$RUN_ID" \
  --arg attack "$(basename "$ATTACK_PATH")" \
  --argjson attack_rc "$ATTACK_RC" \
  --arg start_utc "$START_UTC" \
  --arg end_utc "$END_UTC" \
  --arg query_end_utc "$QUERY_END_UTC" \
  --argjson duration_s "$DURATION" \
  --arg verify "$VERIFY" \
  --arg rule_id "$RULE_ID" \
  --arg expect "$EXPECT" \
  --arg result "$RESULT" \
  --arg hits "$HITS" \
  --arg note "$NOTE" \
  '{
    loop: $loop, run_id: $run_id, attack: $attack, attack_rc: $attack_rc,
    start_utc: $start_utc, end_utc: $end_utc, query_end_utc: $query_end_utc,
    duration_s: $duration_s,
    verify: $verify, rule_id: $rule_id, expect: $expect, result: $result,
    hits: (if $hits == "" then null else ($hits | tonumber) end),
    note: $note
  }' >"$LOOP_DIR/result.json"

{
  echo ""
  echo "### $LOOP_ID · $START_UTC"
  echo "- Run-ID: \`$RUN_ID\`"
  echo "- Attacke: \`$(basename "$ATTACK_PATH")\` (Exit $ATTACK_RC, ${DURATION}s)"
  echo "- Zeitfenster UTC: \`$START_UTC\` – \`$QUERY_END_UTC\`"
  echo "- Erwartung: \`$EXPECT\` · Ergebnis: **\`$RESULT\`** · Prüfung: \`$VERIFY\`"
  [ -n "$RULE_ID" ] && echo "- Regel-ID: \`$RULE_ID\`"
  [ -n "$NOTE" ] && echo "- Notiz: $NOTE"
  echo "- Rohdaten: \`lab/fallakten/00-002/runs/$RUN_ID/$LOOP_ID/\`"
} >>"$CASE_DIR/loop-log.md"

log "Ergebnis: $RESULT (erwartet: $EXPECT) — protokolliert in loop-log.md"

if [ "$RESULT" = "$EXPECT" ]; then
  exit 0
elif [ "$RESULT" = "inconclusive" ] || [ "$RESULT" = "skipped" ]; then
  exit 4
else
  exit 3
fi
