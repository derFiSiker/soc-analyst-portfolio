#!/usr/bin/env python3
"""Validate Detection-as-Code artifacts before they reach the lab.

Checks:
  * Sigma YAML: required fields, UUID format, unique IDs, detection block.
  * Suricata rules: balanced parentheses, sid/rev/msg present, unique SIDs.
  * Wazuh XML: well-formed, unique rule IDs, decoders have names.

Exit code 0 = ok, 1 = validation errors.
"""
from __future__ import annotations

import re
import sys
import uuid
import xml.etree.ElementTree as ET
from pathlib import Path

try:
    import yaml
except ImportError:  # pragma: no cover
    sys.exit("PyYAML fehlt. Installation: pip install pyyaml")

ROOT = Path(__file__).resolve().parents[2]
DETECTION = ROOT / "detection"

errors: list[str] = []
warnings: list[str] = []


def check_sigma() -> tuple[int, set[str]]:
    sigma_dir = DETECTION / "sigma"
    if not sigma_dir.exists():
        return 0, set()

    count = 0
    ids: set[str] = set()
    required = ["title", "id", "status", "description", "logsource", "detection", "level"]

    for path in sorted(sigma_dir.rglob("*.yml")):
        count += 1
        rel = path.relative_to(ROOT)
        try:
            data = yaml.safe_load(path.read_text(encoding="utf-8"))
        except yaml.YAMLError as exc:
            errors.append(f"{rel}: YAML-Fehler: {exc}")
            continue
        if not isinstance(data, dict):
            errors.append(f"{rel}: kein YAML-Objekt")
            continue
        for field in required:
            if not data.get(field):
                errors.append(f"{rel}: Pflichtfeld '{field}' fehlt")
        rule_id = str(data.get("id", ""))
        try:
            uuid.UUID(rule_id)
        except ValueError:
            errors.append(f"{rel}: 'id' ist keine gültige UUID ('{rule_id}')")
        if rule_id in ids:
            errors.append(f"{rel}: doppelte Sigma-ID {rule_id}")
        ids.add(rule_id)
        detection = data.get("detection")
        if isinstance(detection, dict) and "condition" not in detection:
            errors.append(f"{rel}: 'detection.condition' fehlt")
        if data.get("status") not in {"experimental", "test", "stable", "deprecated", "unsupported"}:
            errors.append(f"{rel}: ungültiger Sigma-Status '{data.get('status')}'")
    return count, ids


def check_suricata() -> tuple[int, set[int]]:
    suricata_dir = DETECTION / "suricata"
    if not suricata_dir.exists():
        return 0, set()

    count = 0
    sids: set[int] = set()

    for path in sorted(suricata_dir.glob("*.rules")):
        rel = path.relative_to(ROOT)
        raw = path.read_text(encoding="utf-8")
        # Join backslash-continued rule lines.
        joined = re.sub(r"\\\s*\n", " ", raw)
        for lineno, line in enumerate(joined.splitlines(), start=1):
            stripped = line.strip()
            if not stripped or stripped.startswith("#"):
                continue
            if not re.match(r"^(alert|pass|drop|reject)\s+", stripped):
                errors.append(f"{rel}:{lineno}: keine gültige Regelzeile")
                continue
            count += 1
            if stripped.count("(") != stripped.count(")"):
                errors.append(f"{rel}:{lineno}: unbalancierte Klammern")
            if "sid:" not in stripped or "rev:" not in stripped:
                errors.append(f"{rel}:{lineno}: sid/rev fehlt")
            if "msg:" not in stripped:
                errors.append(f"{rel}:{lineno}: msg fehlt")
            sid_match = re.search(r"\bsid:\s*(\d+)\s*;", stripped)
            if not sid_match:
                errors.append(f"{rel}:{lineno}: sid nicht lesbar")
                continue
            sid = int(sid_match.group(1))
            if sid in sids:
                errors.append(f"{rel}:{lineno}: doppelte SID {sid}")
            sids.add(sid)
            if not 1000000 <= sid <= 1000099:
                warnings.append(f"{rel}:{lineno}: SID {sid} liegt außerhalb des lokalen Bereichs 1000001-1000099")
    return count, sids


def check_wazuh() -> tuple[int, int]:
    wazuh_dir = DETECTION / "wazuh"
    if not wazuh_dir.exists():
        return 0, 0

    rules = 0
    decoders = 0
    rule_ids: set[str] = set()

    for path in sorted(wazuh_dir.glob("*.xml")):
        rel = path.relative_to(ROOT)
        content = re.sub(r"^\s*<\?xml[^>]*\?>\s*", "", path.read_text(encoding="utf-8"))
        try:
            # Wazuh files may contain multiple top-level elements (rule/group/decoder),
            # so wrap the content before parsing it as XML.
            tree = ET.fromstring(f"<wazuh-snippet>{content}</wazuh-snippet>")
        except ET.ParseError as exc:
            errors.append(f"{rel}: XML-Fehler: {exc}")
            continue
        root = tree
        for element in root.iter("rule"):
            rules += 1
            rule_id = element.get("id", "")
            if not rule_id:
                errors.append(f"{rel}: <rule> ohne id")
            elif rule_id in rule_ids:
                errors.append(f"{rel}: doppelte Wazuh-Regel-ID {rule_id}")
            rule_ids.add(rule_id)
            if not rule_id.startswith("100"):
                warnings.append(f"{rel}: Wazuh-Regel {rule_id} liegt außerhalb des lokalen Bereichs 100100-100199")
            if element.get("overwrite") == "yes":
                errors.append(f"{rel}: Regel {rule_id} nutzt overwrite='yes' — Built-ins nicht überschreiben, lokale Kindregel verwenden")
        for element in root.iter("decoder"):
            decoders += 1
            if not element.get("name"):
                errors.append(f"{rel}: <decoder> ohne name")
    return rules, decoders


def main() -> int:
    sigma_count, _ = check_sigma()
    suricata_count, _ = check_suricata()
    wazuh_rules, wazuh_decoders = check_wazuh()

    print("Detection-as-Code Validierung")
    print(f"  Sigma-Regeln:   {sigma_count}")
    print(f"  Suricata-Regeln:{suricata_count}")
    print(f"  Wazuh-Regeln:   {wazuh_rules}")
    print(f"  Wazuh-Decoder:  {wazuh_decoders}")

    for warning in warnings:
        print(f"  WARNUNG: {warning}")
    if errors:
        print("\nFehler:")
        for error in errors:
            print(f"  - {error}")
        return 1
    print("\nOK")
    return 0


if __name__ == "__main__":
    sys.exit(main())
