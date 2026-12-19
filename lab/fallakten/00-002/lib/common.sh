#!/usr/bin/env bash
# Gemeinsame Konfiguration und Hilfsfunktionen für PL-001 (Fallakte 00-002).
# Alle Werte lassen sich per Umgebungsvariable überschreiben.

CASE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

LAB_SUBNET="${LAB_SUBNET:-192.168.42.0/24}"
LAB_DOMAIN="${LAB_DOMAIN:-purpleteamlab.test}"
KALI_IP="${KALI_IP:-192.168.42.100}"
DC_IP="${DC_IP:-192.168.42.40}"
ALICE_IP="${ALICE_IP:-192.168.42.31}"
BOB_IP="${BOB_IP:-192.168.42.30}"

# Wazuh-Indexer (OpenSearch) für --verify api. Zugangsdaten nur per Umgebung.
WAZUH_INDEXER_URL="${WAZUH_INDEXER_URL:-https://192.168.42.20:9200}"
WAZUH_INDEXER_INSECURE="${WAZUH_INDEXER_INSECURE:-1}"

# Rohdaten landen unter lab/fallakten/00-002/runs/<RUN_ID>/ (gitignored).
RUN_DIR="${RUN_DIR:-$CASE_DIR/runs/manual-$(date -u +%Y%m%dT%H%M%SZ)}"
DRY_RUN="${DRY_RUN:-0}"

log() { printf '[%s] %s\n' "$(date -u +%H:%M:%SZ)" "$*" >&2; }

require_bin() {
  command -v "$1" >/dev/null 2>&1 || { echo "Fehlendes Werkzeug: $1" >&2; exit 127; }
}

# Führt einen Befehl aus oder gibt ihn im Dry-Run nur aus.
run_cmd() {
  if [ "$DRY_RUN" = "1" ]; then
    printf '[dry-run] %s\n' "$*"
  else
    "$@"
  fi
}
