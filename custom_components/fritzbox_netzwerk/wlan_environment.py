# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): cd428e08c00681c180fb56a683440691343407a5b3c0939af545ec14b3f150b3
"""WLAN-Umgebung und Stoerquellen ueber die Weboberflaeche (Issue #49, experimentell, 2.5.0).

Wie die Seite "WLAN > Funkkanal" (FRITZ!OS 8.54 Labor, 5690 Pro): die Umgebung
steht in ``api/v0/generic/wlan``; ``{"scan_apenv": 1}`` startet eine neue Suche.
Waehrend der Suche trennt die Box kurz alle WLAN-Verbindungen.
"""
from __future__ import annotations

import json
import re
import time
from typing import Any

from .webui import TIMEOUT, data_lua, login, logout

PATH = "api/v0/generic/wlan"
_STATUS = ("APEnvStatus", "APEnvStatus_scnd", "APEnvStatus_frth")
_BANDS = {"24ghz": "2.4", "5ghz": "5", "6ghz": "6"}
SCAN_POLLS = 18
SCAN_PAUSE = 5


class WlanEnvironmentError(ValueError):
    """Lesen oder Suchen ist fehlgeschlagen."""


def _request(session: Any, base: str, sid: str, method: str, body: Any = None) -> Any:
    response = session.request(
        method,
        f"{base}/{PATH}",
        headers={"AUTHORIZATION": f"AVM-SID {sid}", "Content-Type": "application/json", "Client-Name": "WebGUI"},
        data=json.dumps(body) if body is not None else None,
        timeout=TIMEOUT,
    )
    if not response.ok:
        raise WlanEnvironmentError(f"{method} WLAN-Umgebung: HTTP {response.status_code}")
    try:
        return response.json()
    except ValueError as err:
        if method == "GET":
            raise WlanEnvironmentError("WLAN-Umgebung: keine JSON-Antwort") from err
        return {}


def _field(params: str, name: str) -> str | None:
    """Ein Feld aus der Lua-Tabelle lesen, z. B. ``rssi = -81`` oder ``ssid = "x"``."""
    match = re.search(rf'(?<![A-Za-z_]){name}\s*=\s*(?:"((?:\\.|[^"\\])*)"|(-?\d+))', params)
    if not match:
        return None
    if match.group(1) is None:
        return match.group(2)
    return re.sub(r"\\(.)", r"\1", match.group(1))


def parse_entry(entry: dict[str, Any]) -> dict[str, Any] | None:
    params = str(entry.get("params") or "")
    start, end, used = (_field(params, key) for key in ("startch", "endch", "usedch"))
    if used is None:
        return None
    radio = _field(params, "radioband")
    rssi = _field(params, "rssi")
    return {
        "band": {"1": "2.4", "2": "5", "3": "6"}.get(radio or "", radio),
        "ssid": _field(params, "ssid") or str(entry.get("ssid") or ""),
        "mac": _field(params, "mac") or "",
        "channel": int(used),
        "from": int(start or used),
        "to": int(end or used),
        "rssi": int(rssi) if rssi is not None else None,
    }


def parse(wlan: dict[str, Any], channel_page: Any = None) -> dict[str, Any]:
    entries = [parse_entry(item) for item in wlan.get("APEnv") or [] if isinstance(item, dict)]
    entries = [item for item in entries if item]
    data = channel_page.get("data") if isinstance(channel_page, dict) else None
    bands: dict[str, Any] = {}
    for key, band in _BANDS.items():
        info = (data or {}).get(key) or {}
        channels = info.get("channels")
        if isinstance(channels, str):
            try:
                channels = json.loads(channels)
            except ValueError:
                channels = None
        if not isinstance(channels, list):
            continue
        bands[band] = {
            "channel": info.get("usedChannel"),
            "interference": [c.get("value") for c in channels if c.get("interference")],
            "noise": [c.get("value") for c in channels if c.get("noise")],
        }
    return {
        # Ohne MAC und Netzname: Funksignal, das kein WLAN-Netz ist (Annahme).
        "networks": [item for item in entries if item["mac"] or item["ssid"]],
        "interferers": [item for item in entries if not (item["mac"] or item["ssid"])],
        "bands": bands,
        "last_scan": (data or {}).get("lastScantime"),
    }


def _scanning(wlan: dict[str, Any]) -> bool:
    return any(str(wlan.get(key)) in ("1", "3") for key in _STATUS)


def _read(session: Any, base: str, sid: str) -> dict[str, Any]:
    wlan = _request(session, base, sid, "GET")
    try:
        page = data_lua(session, base, sid, "chan", xhrId="environment", requestCount="1", useajax="1")
    except ValueError:
        page = None
    return parse(wlan, page)


def read_wlan_environment(session: Any, base: str, user: str, password: str) -> dict[str, Any]:
    sid = login(session, base, user, password)
    try:
        return _read(session, base, sid)
    finally:
        logout(session, base, sid)


def scan_wlan_environment(
    session: Any, base: str, user: str, password: str, pause: float = SCAN_PAUSE
) -> dict[str, Any]:
    """Startet die Suche, wartet auf das Ende und liefert das Ergebnis."""
    sid = login(session, base, user, password)
    try:
        _request(session, base, sid, "PUT", {"scan_apenv": 1})
        for _ in range(SCAN_POLLS):
            time.sleep(pause)
            try:
                wlan = _request(session, base, sid, "GET")
            except (OSError, WlanEnvironmentError):
                continue  # die Verbindung kann waehrend der Suche kurz weg sein
            if not _scanning(wlan):
                if any(str(wlan.get(key)) == "2" for key in _STATUS):
                    raise WlanEnvironmentError("Die FRITZ!Box meldet einen Fehler bei der Suche.")
                return _read(session, base, sid)
        raise WlanEnvironmentError("Die Suche ist nach 90 Sekunden noch nicht fertig.")
    finally:
        logout(session, base, sid)
