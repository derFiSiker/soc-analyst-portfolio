#!/usr/bin/env python3
"""Query Wazuh alerts for a PL-001 loop window.

The Wazuh manager API (port 55000) does not expose alerts; alerts live in the
indexer under ``wazuh-alerts-*``. This helper supports both access paths:

* Dashboard proxy (default): ``WAZUH_DASHBOARD_URL``, ``WAZUH_DASHBOARD_USER``,
  ``WAZUH_DASHBOARD_PASS``. Queries ``/api/console/proxy``.
* Direct indexer: ``WAZUH_INDEXER_URL``, ``WAZUH_INDEXER_USER``,
  ``WAZUH_INDEXER_PASS``. Only works when port 9200 is reachable from Kali.

No third-party packages; uses the Python standard library.
"""
from __future__ import annotations

import argparse
import base64
import json
import os
import ssl
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

SSL_CONTEXT = ssl._create_unverified_context()
INDEX = "wazuh-alerts-*"


def basic_auth(user: str, password: str) -> str:
    token = base64.b64encode(f"{user}:{password}".encode("utf-8")).decode("ascii")
    return f"Basic {token}"


def request_json(url: str, body, headers: dict[str, str], timeout: int = 20):
    data = json.dumps(body).encode("utf-8") if body is not None else None
    req = urllib.request.Request(url, data=data, headers=headers, method="POST")
    try:
        with urllib.request.urlopen(req, context=SSL_CONTEXT, timeout=timeout) as resp:
            raw = resp.read().decode("utf-8", errors="replace")
            return resp.status, (json.loads(raw) if raw else {}), resp.headers
    except urllib.error.HTTPError as exc:
        raw = exc.read().decode("utf-8", errors="replace")
        try:
            parsed = json.loads(raw) if raw else {}
        except json.JSONDecodeError:
            parsed = {"raw": raw}
        return exc.code, parsed, exc.headers
    except urllib.error.URLError as exc:
        raise SystemExit(f"Verbindung fehlgeschlagen ({url}): {exc.reason}") from exc


def build_query(start: str, end: str, rule_id: str, agent_ids: str, size: int) -> dict:
    filters = [{"range": {"@timestamp": {"gte": start, "lte": end}}}]
    if rule_id:
        filters.append({"term": {"rule.id": rule_id}})
    agents = [item.strip() for item in agent_ids.split(",") if item.strip()]
    if agents:
        filters.append({"terms": {"agent.id": agents}})
    return {
        "size": size,
        "sort": [{"@timestamp": "asc"}],
        "query": {"bool": {"filter": filters}},
    }


def pick(source: dict, *paths: str):
    for item in paths:
        current = source
        for key in item.split("."):
            if not isinstance(current, dict):
                current = None
                break
            current = current.get(key)
        if current not in (None, ""):
            return current
    return None


def compact_alert(hit: dict) -> dict:
    src = hit.get("_source", {})
    return {
        "@timestamp": pick(src, "@timestamp"),
        "rule_id": pick(src, "rule.id"),
        "rule_level": pick(src, "rule.level"),
        "rule_description": pick(src, "rule.description"),
        "agent_id": pick(src, "agent.id"),
        "agent_name": pick(src, "agent.name"),
        "agent_ip": pick(src, "agent.ip"),
        "srcip": pick(src, "data.srcip", "data.src_ip", "srcip"),
        "dstip": pick(src, "data.dstip", "data.dst_ip", "dstip"),
        "dstport": pick(src, "data.dstport", "data.dst_port", "dstport"),
        "protocol": pick(src, "data.protocol", "protocol"),
        "location": pick(src, "location"),
    }


def hits_total(payload: dict) -> int:
    total = payload.get("hits", {}).get("total", 0)
    if isinstance(total, dict):
        return int(total.get("value", 0))
    return int(total or 0)


def query_dashboard(base: str, user: str, password: str, query: dict) -> dict:
    encoded = urllib.parse.quote(f"{INDEX}/_search", safe="")
    url = f"{base}/api/console/proxy?path={encoded}&method=POST"
    headers = {
        "Content-Type": "application/json",
        "osd-xsrf": "true",
        "securitytenant": "global",
        "Authorization": basic_auth(user, password),
    }
    status, body, resp_headers = request_json(url, query, headers)
    if status == 401:
        # OpenSearch Dashboards login: returns the security_authentication cookie.
        login_headers = {
            "Content-Type": "application/json",
            "osd-xsrf": "true",
        }
        login_status, login_body, login_headers_resp = request_json(
            f"{base}/auth/login",
            {"username": user, "password": password},
            login_headers,
        )
        if login_status != 200:
            raise SystemExit(
                f"Dashboard-Login fehlgeschlagen (HTTP {login_status}): {login_body}"
            )
        cookies = [
            cookie.split(";", 1)[0]
            for cookie in login_headers_resp.get_all("Set-Cookie", [])
        ]
        headers.pop("Authorization", None)
        headers["Cookie"] = "; ".join(cookies)
        status, body, resp_headers = request_json(url, query, headers)
    if status != 200:
        raise SystemExit(f"Dashboard-Abfrage fehlgeschlagen (HTTP {status}): {body}")
    return body


def query_indexer(base: str, user: str, password: str, query: dict) -> dict:
    url = f"{base.rstrip('/')}/{INDEX}/_search"
    headers = {
        "Content-Type": "application/json",
        "Authorization": basic_auth(user, password),
    }
    status, body, _ = request_json(url, query, headers)
    if status != 200:
        raise SystemExit(f"Indexer-Abfrage fehlgeschlagen (HTTP {status}): {body}")
    return body


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--start", required=True, help="UTC start (ISO 8601, e.g. 2026-12-21T10:00:00Z)")
    parser.add_argument("--end", required=True, help="UTC end (inclusive)")
    parser.add_argument("--rule-id", default="", help="Optional Wazuh rule ID filter (e.g. 92110)")
    parser.add_argument("--agent-id", default="", help="Optional comma-separated agent IDs (e.g. 007,008,009)")
    parser.add_argument("--size", type=int, default=20)
    parser.add_argument("--out", help="Write the compact JSON result to this file")
    args = parser.parse_args()

    rule_id = args.rule_id.strip()
    agent_ids = args.agent_id.strip()
    query = build_query(args.start, args.end, rule_id, agent_ids, args.size)

    if os.environ.get("WAZUH_INDEXER_URL"):
        backend = "indexer"
        base = os.environ["WAZUH_INDEXER_URL"].rstrip("/")
        user = os.environ.get("WAZUH_INDEXER_USER", "")
        password = os.environ.get("WAZUH_INDEXER_PASS", "")
        if not user or not password:
            raise SystemExit("WAZUH_INDEXER_USER/WAZUH_INDEXER_PASS fehlen.")
        payload = query_indexer(base, user, password, query)
    elif os.environ.get("WAZUH_DASHBOARD_URL"):
        backend = "dashboard"
        base = os.environ["WAZUH_DASHBOARD_URL"].rstrip("/")
        user = os.environ.get("WAZUH_DASHBOARD_USER", "")
        password = os.environ.get("WAZUH_DASHBOARD_PASS", "")
        if not user or not password:
            raise SystemExit("WAZUH_DASHBOARD_USER/WAZUH_DASHBOARD_PASS fehlen.")
        try:
            payload = query_dashboard(base, user, password, query)
        except SystemExit:
            raise
    else:
        raise SystemExit(
            "Keine Zugangsdaten: WAZUH_DASHBOARD_URL oder WAZUH_INDEXER_URL setzen "
            "(siehe lab/.wazuh-api.env.example)."
        )

    hits = payload.get("hits", {}).get("hits", [])
    result = {
        "backend": backend,
        "index": INDEX,
        "start_utc": args.start,
        "end_utc": args.end,
        "rule_id": rule_id,
        "agent_ids": agent_ids,
        "total": hits_total(payload),
        "shown": len(hits),
        "alerts": [compact_alert(hit) for hit in hits],
    }

    text = json.dumps(result, indent=2, ensure_ascii=False)
    if args.out:
        Path(args.out).write_text(f"{text}\n", encoding="utf-8")
    print(text)
    return 0


if __name__ == "__main__":
    sys.exit(main())
