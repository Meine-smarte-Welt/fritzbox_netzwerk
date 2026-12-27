# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 06481f195785c838bbe87fd6836731919f0dd86a46e163b794a16ed645067bef
"""DNS-Filter der FRITZ!Box (``/api/v0/beta/dnsfilter``, experimentell, 2.5.0).

Aufbau der Anfragen wie in der Weboberflaeche (FRITZ!OS 8.54 Labor, 5690 Pro).
Ohne Home-Assistant-Importe, damit mit nachgebauter Box pruefbar.
"""
from __future__ import annotations

import json
from typing import Any
from urllib.parse import quote, urlsplit

from .webui import TIMEOUT, login, logout

PATH = "api/v0/beta/dnsfilter"
INTERVALS = (0, 28800, 86400, 604800, 2592000)
ACTIONS = ("allow", "deny")


class DnsFilterError(ValueError):
    """Lesen oder Schreiben des DNS-Filters ist fehlgeschlagen."""


def _request(session: Any, base: str, sid: str, method: str, path: str = "", body: Any = None) -> Any:
    response = session.request(
        method,
        f"{base}/{PATH}{path}",
        headers={"AUTHORIZATION": f"AVM-SID {sid}", "Content-Type": "application/json", "Client-Name": "WebGUI"},
        data=json.dumps(body) if body is not None else None,
        timeout=TIMEOUT,
    )
    text = str(response.text or "")
    if "TWO-FACTOR" in text.upper() and method != "GET":
        raise DnsFilterError(
            "Die FRITZ!Box verlangt eine Bestaetigung (Zwei-Faktor). Es wurde nichts geaendert."
        )
    if not response.ok:
        if response.status_code == 404:
            raise DnsFilterError("Diese FRITZ!Box bzw. dieses FRITZ!OS hat keinen DNS-Filter.")
        raise DnsFilterError(f"{method} DNS-Filter: HTTP {response.status_code} {text[:160]}".strip())
    try:
        data = response.json()
    except ValueError:
        data = None
    if method == "GET" and not isinstance(data, dict):
        raise DnsFilterError("DNS-Filter: keine JSON-Antwort")
    return data


def parse(raw: dict[str, Any]) -> dict[str, Any]:
    """Antwort der Box in eine stabile Form bringen."""
    auto = raw.get("automaticUpdate") or {}
    counts = (raw.get("statistics") or {}).get("dnsQueryCount") or {}
    lists = []
    for item in raw.get("filterlists") or []:
        status = item.get("status") or {}
        error = (item.get("latestUpdate") or {}).get("error") or {}
        lists.append(
            {
                "id": str(item.get("UID") or ""),
                "name": str(item.get("name") or ""),
                "url": str(item.get("url") or ""),
                "enabled": bool(item.get("enabled")),
                "ready": bool(status.get("isReady")),
                "entries": status.get("entryCount"),
                "updated": status.get("lastSuccessfulUpdateTimestamp"),
                "error": str(error.get("message") or error.get("code") or ""),
            }
        )
    domains = [
        {
            "id": str(item.get("UID") or ""),
            "domain": str(item.get("domain") or ""),
            "action": str(item.get("action") or ""),
            "comment": str(item.get("comment") or ""),
            "enabled": bool(item.get("enabled", True)),
        }
        for item in raw.get("domains") or []
    ]
    return {
        "enabled": bool(raw.get("enabled")),
        "auto_update": bool(auto.get("enabled")),
        "interval": auto.get("interval"),
        "last_update": auto.get("lastTimestamp") or (raw.get("manualUpdate") or {}).get("lastTimestamp"),
        "queries_total": counts.get("total"),
        "queries_blocked": counts.get("blocked"),
        "lists": lists,
        "domains": domains,
    }


def check_url(url: Any) -> str:
    value = str(url or "").strip()
    parts = urlsplit(value)
    if parts.scheme not in ("http", "https") or not parts.netloc or len(value) > 500 or " " in value:
        raise DnsFilterError("Bitte eine vollstaendige http(s)-Adresse der Filterliste angeben.")
    return value


def check_domain(domain: Any) -> str:
    value = str(domain or "").strip().lower().rstrip(".")
    labels = value.split(".")
    ok = 0 < len(value) <= 253 and len(labels) > 1 and all(
        label and len(label) <= 63 and all(c.isalnum() or c in "-_*" for c in label) for label in labels
    )
    if not ok:
        raise DnsFilterError(f"Keine gueltige Domain: {value!r}")
    return value


def _find(items: list[dict[str, Any]], key: str, value: Any, what: str) -> dict[str, Any]:
    wanted = str(value or "").strip().lower()
    for item in items:
        if wanted and wanted in (item["id"].lower(), str(item[key]).lower()):
            return item
    raise DnsFilterError(f"{what} nicht gefunden: {value!r}")


def apply(session: Any, base: str, sid: str, operation: str, data: dict[str, Any]) -> None:
    """Eine Aenderung ausfuehren. ``operation`` siehe unten."""
    state = parse(_request(session, base, sid, "GET"))
    if operation == "settings":
        interval = int(data.get("interval", state["interval"] or 86400))
        if interval not in INTERVALS:
            raise DnsFilterError(f"Aktualisierung: erlaubt sind {INTERVALS} (Sekunden, 0 = nie).")
        _request(session, base, sid, "PUT", "", {
            "enabled": bool(data.get("enabled", state["enabled"])),
            "automaticUpdate": {
                "enabled": bool(data.get("auto_update", state["auto_update"])),
                "interval": interval,
            },
        })
    elif operation == "update_lists":
        _request(session, base, sid, "PUT", "", {"manualUpdate": {"trigger": True}})
    elif operation == "add_list":
        url = check_url(data.get("url"))
        if any(item["url"] == url for item in state["lists"]):
            raise DnsFilterError("Diese Filterliste ist schon eingetragen.")
        _request(session, base, sid, "POST", "/filterlists", {
            "enabled": True, "url": url, "name": str(data.get("name") or url)[:100],
        })
    elif operation in ("set_list", "remove_list"):
        item = _find(state["lists"], "url", data.get("list"), "Filterliste")
        path = f"/filterlists/{quote(item['id'], safe='')}"
        if operation == "remove_list":
            _request(session, base, sid, "DELETE", path)
        else:
            _request(session, base, sid, "PUT", path, {
                "enabled": bool(data.get("enabled", item["enabled"])),
                "url": item["url"],
                "name": item["name"],
            })
    elif operation == "add_domain":
        domain = check_domain(data.get("domain"))
        action = str(data.get("action") or "deny")
        if action not in ACTIONS:
            raise DnsFilterError("action muss 'allow' oder 'deny' sein.")
        if any(item["domain"].lower() == domain for item in state["domains"]):
            raise DnsFilterError("Zu dieser Domain gibt es schon eine Ausnahme.")
        _request(session, base, sid, "POST", "/domains", {
            "enabled": True, "domain": domain, "action": action, "comment": str(data.get("comment") or "")[:100],
        })
    elif operation == "remove_domain":
        item = _find(state["domains"], "domain", data.get("domain"), "Domain-Ausnahme")
        _request(session, base, sid, "DELETE", f"/domains/{quote(item['id'], safe='')}")
    else:
        raise DnsFilterError(f"Unbekannte Aktion: {operation}")


def read_dns_filter(session: Any, base: str, user: str, password: str) -> dict[str, Any]:
    sid = login(session, base, user, password)
    try:
        return parse(_request(session, base, sid, "GET"))
    finally:
        logout(session, base, sid)


def change_dns_filter(
    session: Any, base: str, user: str, password: str, operation: str, data: dict[str, Any]
) -> dict[str, Any]:
    """Aendert den DNS-Filter und liest danach den neuen Stand."""
    sid = login(session, base, user, password)
    try:
        apply(session, base, sid, operation, data)
        return parse(_request(session, base, sid, "GET"))
    finally:
        logout(session, base, sid)
