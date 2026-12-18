# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): dd9f32649c01bd6cb2dba649d1223394f91d9db5298f8cc331398c6c010967b3
"""Manuelle Mesh-Zuordnung (2.2.0): Mutter-Kind-Verbindungen per Hand festlegen.

Die FRITZ!Box meldet ihre Topologie nur fuer AVM-Mesh-Geraete verlaesslich. Kaskadierte
FRITZ!Boxen, verwaltete Switches oder Repeater-Ketten stimmen daher in der Karte nicht
immer (Issues #37, #41). Dieses Modul legt eine Schicht darueber, die der Nutzer in der
Karte per Drag und Drop (oder im Geraete-Popup) bestimmt:

* ``parents``: Kind -> Mutter. Das Kind ist ein Client, ein Repeater oder ein Switch, die
  Mutter die Box, ein Repeater oder ein Switch (Zwischenstation).
* ``hubs``: Geraete, die der Nutzer selbst zur Zwischenstation (Switch) erklaert hat, z. B.
  eine kaskadierte FRITZ!Box. Sie erscheinen in der Karte als Station und nehmen Kinder auf.
* ``not_hubs`` (2.3.6): automatisch als Switch erkannte Geraete, die der Nutzer als "kein
  Switch" markiert hat. Sie erscheinen wieder als normales Geraet; ihre Kinder haengen an
  der Gegenstelle des Geraets.

Gespeichert wird nur in Home Assistant, die FRITZ!Box wird nie veraendert. Das Modul hat
keine Home-Assistant-Importe und ist mit einfachen Dictionaries pruefbar.
"""
from __future__ import annotations

import secrets
from collections.abc import Callable
from typing import Any

from .hosts import apply_mesh_switches, mac_key

ROOT_REF = "box"
MAX_ENTRIES = 500
MAX_VIRTUAL = 50
MAX_NAME = 40
MAX_PORT = 12
# Kennung selbst angelegter Switches: lokal verwaltete Adresse mit festem Anfang.
VIRTUAL_PREFIX = "02f5"
STORAGE_VERSION = 1

# Sichert automatisch erkannte Verbindungsdaten (Zuordnung, Band, Linkrate und
# Signalstaerke), damit sie nach dem Aufheben einer manuellen Zuordnung
# ohne erneute Abfrage wiederhergestellt werden koennen.
_AUTO_FIELDS = (
    ("via_id", "auto_via_id"),
    ("connected_via", "auto_connected_via"),
    ("link_mbit", "auto_link_mbit"),
    ("band", "auto_band"),
    ("link_signal_dbm", "auto_link_signal_dbm"),
)
MAX_SOURCE = 40


def _clean_ref(value: Any) -> str:
    """Bereinigt eine Kennung: ``box`` bleibt, sonst nur Kleinbuchstaben und Ziffern."""
    text = str(value or "").strip().lower()
    if text == ROOT_REF:
        return ROOT_REF
    return mac_key(text)


def clean_text(value: Any, limit: int) -> str:
    """Einzeiliger, gekuerzter Text ohne Steuerzeichen."""
    text = "".join(ch for ch in str(value or "") if ch.isprintable())
    return " ".join(text.split())[:limit]


def new_virtual_id() -> str:
    return VIRTUAL_PREFIX + secrets.token_hex(4)


def empty_overrides() -> dict[str, Any]:
    return {"parents": {}, "parent_meta": {}, "hubs": [], "virtual": [], "ports": {}, "not_hubs": [], "aps": []}


def normalize_band(value: Any) -> str | None:
    """Funkband als ``"2.4"``, ``"5"`` oder ``"6"``; auch ``5``, ``"5.0"`` und ``"5 GHz"`` sind erlaubt (2.4.1)."""
    if value is None or isinstance(value, bool):
        return None
    text = str(value).strip().lower().replace("ghz", "").replace(",", ".").strip()
    try:
        number = float(text)
    except ValueError:
        return None
    for band in ("2.4", "5", "6"):
        if number == float(band):
            return band
    return None


def clean_meta(
    band: Any = None,
    source: Any = None,
    link_mbit: Any = None,
    signal_dbm: Any = None,
) -> dict[str, Any]:
    """Bereinigt optionale Angaben zur manuellen Zuordnung.

    Unterstuetzt Band, Quelle, Linkrate und Signalstaerke in dBm.
    Unbrauchbare oder leere Werte entfallen.
    """
    meta: dict[str, Any] = {}

    band_text = normalize_band(band)
    if band_text:
        meta["band"] = band_text

    source_text = clean_text(source, MAX_SOURCE)
    if source_text:
        meta["source"] = source_text

    if (
        isinstance(link_mbit, (int, float))
        and not isinstance(link_mbit, bool)
        and 0 <= link_mbit <= 100000
    ):
        meta["link_mbit"] = float(link_mbit)

    # Optionale WLAN-Signalstaerke in dBm.
    if (
        isinstance(signal_dbm, (int, float))
        and not isinstance(signal_dbm, bool)
        and -120 <= signal_dbm <= 0
    ):
        meta["signal_dbm"] = int(signal_dbm)

    return meta


def load_overrides(stored: Any) -> dict[str, Any]:
    """Liest den gespeicherten Bestand tolerant; Unbrauchbares wird verworfen."""
    result = empty_overrides()
    if not isinstance(stored, dict):
        return result
    parents = stored.get("parents")
    if isinstance(parents, dict):
        for child, parent in list(parents.items())[:MAX_ENTRIES]:
            c, p = _clean_ref(child), _clean_ref(parent)
            if c and p and c != ROOT_REF and c != p:
                result["parents"][c] = p
    # 2.4.x: optionale Angaben (Band, Quelle, Linkrate) zu einer manuellen Zuordnung.
    parent_meta = stored.get("parent_meta")
    if isinstance(parent_meta, dict):
        for child, meta in list(parent_meta.items())[:MAX_ENTRIES]:
            ref = _clean_ref(child)
            if ref and ref in result["parents"] and isinstance(meta, dict):
                cleaned = clean_meta(
                    meta.get("band"),
                    meta.get("source"),
                    meta.get("link_mbit"),
                    meta.get("signal_dbm"),
                )
                if cleaned:
                    result["parent_meta"][ref] = cleaned
    hubs = stored.get("hubs")
    if isinstance(hubs, list):
        for item in hubs[:MAX_ENTRIES]:
            ref = _clean_ref(item)
            if ref and ref != ROOT_REF and ref not in result["hubs"]:
                result["hubs"].append(ref)
    # 2.3.6: automatisch erkannte Switches, die der Nutzer als "kein Switch" markiert hat.
    not_hubs = stored.get("not_hubs")
    if isinstance(not_hubs, list):
        for item in not_hubs[:MAX_ENTRIES]:
            ref = _clean_ref(item)
            if ref and ref != ROOT_REF and ref not in result["not_hubs"]:
                result["not_hubs"].append(ref)
    # 2.4.0 (Wunsch aus #46): Stationen, die ein WLAN-Access-Point sind (Geraete dahinter gelten als WLAN).
    aps = stored.get("aps")
    if isinstance(aps, list):
        for item in aps[:MAX_ENTRIES]:
            ref = _clean_ref(item)
            if ref and ref != ROOT_REF and ref not in result["aps"]:
                result["aps"].append(ref)
    virtual = stored.get("virtual")
    if isinstance(virtual, list):
        for item in virtual[:MAX_VIRTUAL]:
            if not isinstance(item, dict):
                continue
            ref = _clean_ref(item.get("id"))
            name = clean_text(item.get("name"), MAX_NAME)
            if ref.startswith(VIRTUAL_PREFIX) and name and all(v["id"] != ref for v in result["virtual"]):
                result["virtual"].append({"id": ref, "name": name})
    ports = stored.get("ports")
    if isinstance(ports, dict):
        for child, port in list(ports.items())[:MAX_ENTRIES]:
            ref, text = _clean_ref(child), clean_text(port, MAX_PORT)
            if ref and ref != ROOT_REF and text:
                result["ports"][ref] = text
    return result


def dump_overrides(overrides: dict[str, Any]) -> dict[str, Any]:
    return {
        "parents": dict(overrides.get("parents", {})),
        "parent_meta": {ref: dict(meta) for ref, meta in overrides.get("parent_meta", {}).items()},
        "hubs": list(overrides.get("hubs", [])),
        "virtual": [dict(item) for item in overrides.get("virtual", [])],
        "ports": dict(overrides.get("ports", {})),
        "not_hubs": list(overrides.get("not_hubs", [])),
        "aps": list(overrides.get("aps", [])),
    }


def host_ref(host: dict[str, Any]) -> str:
    """Kennung eines Geraets: bei Zwischenstationen die Mesh-Kennung, sonst die MAC."""
    return _clean_ref(host.get("mesh_id")) or mac_key(host.get("mac"))


def member_ref(member: dict[str, Any]) -> str:
    """Kennung einer Station der Mesh-Gruppe (Box: ``box``)."""
    if member.get("role") == "box":
        return ROOT_REF
    return _clean_ref(member.get("mesh_id")) or mac_key(member.get("mac"))


def _member_aliases(member: dict[str, Any]) -> set[str]:
    aliases = {member_ref(member), _clean_ref(member.get("mesh_id")), mac_key(member.get("mac"))}
    aliases.update(_clean_ref(key) for key in member.get("keys") or [])
    aliases.discard("")
    return aliases


def merge_manual_hubs(
    hosts: list[dict[str, Any]],
    switches: list[dict[str, Any]] | None,
    hub_refs: list[str],
) -> list[dict[str, Any]]:
    """Switch-Liste samt der vom Nutzer erklaerten Zwischenstationen (Kopie, Eingabe bleibt)."""
    result = [dict(switch) for switch in switches or []]
    known: set[str] = set()
    for switch in result:
        known.add(_clean_ref(switch.get("id")))
        known.update(_clean_ref(key) for key in switch.get("keys") or [])
    for host in hosts:
        key = mac_key(host.get("mac"))
        if not key or key not in hub_refs or key in known or host.get("repeater"):
            continue
        model = str(host.get("model") or "")
        result.append(
            {
                "id": key,
                "name": host.get("label") or host.get("name") or host.get("mac") or "Switch",
                "model": model,
                "mac": host.get("mac") or "",
                "keys": [key],
                "via_id": host.get("auto_via_id", host.get("via_id")) or "",
                "connected_via": host.get("auto_connected_via", host.get("connected_via")) or "",
                "link_mbit": host.get("auto_link_mbit", host.get("link_mbit")),
                "type": str(host.get("link_type") or "LAN"),
                # Eine kaskadierte FRITZ!Box bekommt in der Karte das Router-Symbol (Issue #41).
                "cascade": model.lower().startswith(("fritz!box", "fritzbox")),
                "manual": True,
            }
        )
        known.add(key)
    return result


def _switch_refs(switch: dict[str, Any]) -> set[str]:
    refs = {_clean_ref(switch.get("id")), *(_clean_ref(k) for k in switch.get("keys") or [])}
    refs.discard("")
    return refs


def drop_excluded_switches(
    hosts: list[dict[str, Any]],
    switches: list[dict[str, Any]] | None,
    excluded: list[str],
) -> list[dict[str, Any]]:
    """Entfernt die als "kein Switch" markierten Geraete aus der erkannten Switch-Liste (2.3.6).

    Ein ausgeschlossener Switch wird in ``hosts`` wieder ein normales Geraet. Geraete, die laut
    FRITZ!Box an ihm hingen, haengen danach an seiner Gegenstelle (sonst landeten sie ohne
    Station unter der Hauptbox). Die urspruengliche Zuordnung bleibt in den ``auto_``-Feldern,
    damit sie nach dem Zuruecknehmen wiederhergestellt wird. Gibt die gefilterte Liste zurueck.
    """
    result = [dict(switch) for switch in switches or []]
    if not excluded:
        return result
    marked = set(excluded)
    kept: list[dict[str, Any]] = []
    dropped: dict[str, dict[str, Any]] = {}
    for switch in result:
        refs = _switch_refs(switch)
        if refs & marked:
            for ref in refs:
                dropped[ref] = switch
        else:
            kept.append(switch)
    if not dropped:
        return kept
    for host in hosts:
        key = mac_key(host.get("mac"))
        if key in dropped or (host.get("switch") and _clean_ref(host.get("mesh_id")) in dropped):
            if host.get("switch"):
                host.pop("switch", None)
                host["mesh_id"] = ""
            host["not_hub"] = True
    for host in hosts:
        # Einer Kette ausgeschlossener Switches bis zur ersten echten Station folgen.
        seen: set[str] = set()
        via = _clean_ref(host.get("via_id"))
        target = None
        while via in dropped and via not in seen:
            seen.add(via)
            target = dropped[via]
            via = _clean_ref(target.get("via_id"))
        if target is None:
            continue
        for field, backup in _AUTO_FIELDS:
            host.setdefault(backup, host.get(field))
        host["via_id"] = str(target.get("via_id") or "")
        host["connected_via"] = str(target.get("connected_via") or "")
        host["link_mbit"] = None
    return kept


def _restore_auto(hosts: list[dict[str, Any]]) -> None:
    """Stellt die automatisch erkannte Zuordnung wieder her (nach frueherer manueller Zuordnung)."""
    for host in hosts:
        host.pop("not_hub", None)
        host.pop("via_ap", None)
        if host.get("manual_hub"):
            # Eine fruehere manuelle Zwischenstation zuruecknehmen; apply_mesh_switches setzt sie neu.
            host.pop("manual_hub", None)
            host.pop("switch", None)
            if host.get("mesh_id") == mac_key(host.get("mac")):
                host.pop("mesh_id", None)
        if "manual_parent" not in host and "auto_via_id" not in host:
            continue
        for field, backup in _AUTO_FIELDS:
            if backup in host:
                original = host.pop(backup)
                if field == "link_signal_dbm" and original is None:
                    host.pop(field, None)
                else:
                    host[field] = original

        host.pop("manual_parent", None)
        host.pop("manual_source", None)


def would_cycle(members: list[dict[str, Any]], child: str, parent: str) -> bool:
    """Ob ``parent`` unterhalb von ``child`` haengt (oder gleich ist) - dann entstuende ein Kreis."""
    child, parent = _clean_ref(child), _clean_ref(parent)
    if not child or child == parent:
        return True
    by_alias: dict[str, dict[str, Any]] = {}
    for member in members:
        for alias in _member_aliases(member):
            by_alias.setdefault(alias, member)
    by_id = {m.get("mesh_id"): m for m in members if m.get("mesh_id")}
    node = by_alias.get(parent)
    seen: set[str] = set()
    while node is not None:
        ref = member_ref(node)
        if ref == child or child in _member_aliases(node):
            return True
        if ref in seen or node.get("role") == "box":
            return False
        seen.add(ref)
        node = by_id.get(node.get("via_id")) or by_alias.get(_clean_ref(node.get("via_id")))
    return False


def _mark_access_points(
    hosts: list[dict[str, Any]], switches: list[dict[str, Any]], ap_refs: list[str]
) -> None:
    """Kennzeichnet WLAN-Access-Points (``ap``) und die Geraete dahinter (``via_ap``, 2.4.0).

    Die FRITZ!Box sieht einen Access Point nur als Kabelgeraet; die Geraete dahinter erscheinen
    deshalb als LAN. Der Nutzer erklaert die Station zum Access Point (Dienst ``set_mesh_ap``),
    die Karte zeigt die Geraete dahinter dann als WLAN. Aendert nichts an der Box.
    """
    for switch in switches:
        switch.pop("ap", None)
    if not ap_refs:
        return
    wanted = set(ap_refs)
    ap_ids: set[str] = set()
    for switch in switches:
        if _switch_refs(switch) & wanted:
            switch["ap"] = True
            ap_ids.update(_switch_refs(switch))
    if not ap_ids:
        return
    for host in hosts:
        if _clean_ref(host.get("via_id")) in ap_ids:
            host["via_ap"] = True


def apply_manual_topology(
    hosts: list[dict[str, Any]],
    switches: list[dict[str, Any]] | None,
    overrides: dict[str, Any],
    members_factory: Callable[[list[dict[str, Any]], list[dict[str, Any]]], list[dict[str, Any]]],
) -> list[dict[str, Any]]:
    """Legt die manuelle Zuordnung ueber die erkannte Topologie.

    Aendert ``hosts`` an Ort und Stelle und gibt die wirksame Switch-Liste zurueck (der
    Cache des Koordinators bleibt unveraendert). ``members_factory(hosts, switches)`` baut
    die Gruppe wie ``hosts.mesh_members``; sie dient hier nur zum Nachschlagen der Muetter.
    """
    _restore_auto(hosts)
    switches = drop_excluded_switches(hosts, switches, list(overrides.get("not_hubs", [])))
    effective = merge_manual_hubs(hosts, switches, list(overrides.get("hubs", [])))
    for item in overrides.get("virtual", []):
        effective.append(
            {
                "id": item["id"], "name": item["name"], "model": "", "mac": "", "keys": [item["id"]],
                "via_id": "", "connected_via": "", "link_mbit": None, "type": "LAN",
                "cascade": False, "manual": True, "virtual": True,
            }
        )
    ports: dict[str, str] = overrides.get("ports", {})
    for host in hosts:
        host.pop("port", None)
        port = ports.get(mac_key(host.get("mac"))) or ports.get(host_ref(host))
        if port:
            host["port"] = port
    for switch in effective:
        switch.pop("port", None)
        for key in [_clean_ref(switch.get("id")), *(_clean_ref(k) for k in switch.get("keys") or [])]:
            if ports.get(key):
                switch["port"] = ports[key]
                break
    apply_mesh_switches(hosts, effective)
    for host in hosts:
        if host.get("switch") and mac_key(host.get("mac")) in overrides.get("hubs", []):
            host["manual_hub"] = True
    for switch in effective:
        switch.pop("manual_parent", None)

    parents: dict[str, str] = overrides.get("parents", {})
    parent_meta: dict[str, dict[str, Any]] = overrides.get("parent_meta", {})
    if not parents:
        _mark_access_points(hosts, effective, list(overrides.get("aps", [])))
        return effective

    members = members_factory(hosts, effective)
    member_by_alias: dict[str, dict[str, Any]] = {}
    for member in members:
        for alias in _member_aliases(member):
            member_by_alias.setdefault(alias, member)
    host_by_alias: dict[str, dict[str, Any]] = {}
    for host in hosts:
        for alias in {host_ref(host), mac_key(host.get("mac")), _clean_ref(host.get("mesh_id"))} - {""}:
            host_by_alias.setdefault(alias, host)
    switch_by_alias: dict[str, dict[str, Any]] = {}
    for switch in effective:
        for alias in {_clean_ref(switch.get("id")), *(_clean_ref(k) for k in switch.get("keys") or [])} - {""}:
            switch_by_alias.setdefault(alias, switch)

    # Der Reihe nach anwenden; ein Eintrag, der einen Kreis erzeugen wuerde, wird uebersprungen.
    for child_key, parent_key in parents.items():
        mother = member_by_alias.get(parent_key)
        if mother is None:
            continue
        host = host_by_alias.get(child_key)
        switch = switch_by_alias.get(child_key)
        if host is None and switch is None:
            continue
        child_member = member_by_alias.get(child_key)
        if child_member is not None and would_cycle(members, child_member.get("mesh_id") or child_key, member_ref(mother)):
            continue
        via_id = str(mother.get("mesh_id") or "")
        via_name = str(mother.get("name") or "")
        if host is not None:
            for field, backup in _AUTO_FIELDS:
                host.setdefault(backup, host.get(field))
            host.update({"via_id": via_id, "connected_via": via_name, "manual_parent": True})
            if host.get("auto_via_id") != via_id or host.get("auto_connected_via") != via_name:
                host["link_mbit"] = None
            # Angaben des Nutzers (z. B. von einem Access Point) haben Vorrang vor der Box.
            meta = parent_meta.get(child_key) or {}
            if meta.get("band"):
                host["band"] = meta["band"]
            if meta.get("link_mbit") is not None:
                host["link_mbit"] = meta["link_mbit"]
            if meta.get("signal_dbm") is not None:
                host["link_signal_dbm"] = meta["signal_dbm"]
            if meta.get("source"):
                host["manual_source"] = meta["source"]
        if switch is not None:
            switch.update(
                {
                    "auto_via_id": switch.get("via_id") or "",
                    "auto_connected_via": switch.get("connected_via") or "",
                    "via_id": via_id,
                    "connected_via": via_name,
                    "link_mbit": None,
                    "manual_parent": True,
                }
            )
        # Die Gruppe fuer die naechste Pruefung auf Kreise aktuell halten.
        if child_member is not None:
            child_member["via_id"] = via_id
            child_member["connected_via"] = via_name
    _mark_access_points(hosts, effective, list(overrides.get("aps", [])))
    return effective
