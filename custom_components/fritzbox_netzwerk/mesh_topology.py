# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 401d1ecc5fa3ba46ee0f113ec2280239e5b2a5ba1193512ca168e874747116fc
"""Mesh-Topologie ueber ``fritzconnection.lib.fritztopology`` (Idee 5 aus feature-ideen.md).

Eigenes, von Home Assistant unabhaengiges Modul - wie ``connection.py`` -
damit sich die eigentliche Auswertung ohne laufende Home-Assistant-Instanz
testen laesst (siehe ``tests/test_mesh_topology.py``, das eine synthetische,
aber dem tatsaechlichen fritzconnection-Quelltext nachgebildete Topologie
durchspielt). Nutzt dieselbe, mit diesem Projekt gepinnte Bibliotheksversion
(1.15.1) wie der Rest der Integration - kein eigenes JSON-Parsing von
``X_AVM-DE_GetMeshListPath``.
"""

from __future__ import annotations

import heapq
import re
from typing import Any

from fritzconnection.lib.fritztopology import Connection, FritzMeshTopology

from .hosts import BAND_2_4, BAND_5, BAND_6, band_from_channel, band_from_frequency, mac_key, mesh_link_mbit


def fetch_mesh(
    fc: Any, debug: dict[str, Any] | None = None, cascade: bool = False
) -> tuple[
    dict[str, dict[str, Any]], dict[str, dict[str, str]], dict[str, Any], list[dict[str, Any]]
]:
    """Laedt die Mesh-Topologie einmal und liefert (Verbindungen, Mesh-Geraete, Hauptbox, Switches).

    Wie ``fetch_mesh_links``, gibt aber zusaetzlich die FRITZ!-Geraete im Mesh
    zurueck (siehe ``repeaters_from_topology``) - damit auch ein Repeater
    erkannt wird, dessen gemeldetes Modell nicht "Repeater"/"FRITZ!Box" heisst
    (Issue #16) - und die Angaben der Hauptbox (``master_from_topology``).

    Ist ``debug`` ein Dict, wird es mit der anonymisierten Beschreibung der
    Topologie gefuellt (``describe_topology``) - fuer den Diagnose-Export.

    ``cascade`` schaltet die experimentelle Kaskaden-Erkennung ein (Issue #41, seit 2.1.2
    Standard aus): eine kaskadierte FRITZ!Box zaehlt dann schon mit einer Kabelverbindung
    als Switch.
    """
    topology = FritzMeshTopology(fc)
    topology.load_topology()
    if debug is not None:
        try:
            description = describe_topology(topology, cascade)
        except Exception:  # noqa: BLE001 - reine Diagnose, darf die Auswertung nie kippen
            description = {"error": "Beschreibung der Topologie nicht moeglich"}
        debug.clear()
        debug.update(description)
    links = links_from_topology(topology, cascade)
    return (
        links,
        repeaters_from_topology(topology),
        master_from_topology(topology),
        switches_from_topology(topology, links, cascade),
    )


def fetch_mesh_links(fc: Any) -> dict[str, dict[str, Any]]:
    """Laedt die Mesh-Topologie von der Box und wertet sie aus.

    ``fc`` ist die ``FritzConnection``-Instanz, die auch ``FritzHosts``
    verwendet (siehe ``coordinator.py``, ``self.fritz_hosts.fc``). Kann jeden
    Fehler von ``FritzMeshTopology.load_topology()`` durchreichen (SOAP-/HTTP-
    Fehler, aber auch - bei unerwartetem Antwortformat - ``KeyError``);
    Fehlerbehandlung obliegt bewusst dem Aufrufer (siehe
    ``coordinator._fetch_mesh_topology``), damit dieses Modul selbst keine
    Logging-/Zustands-Seiteneffekte hat und einfach bleibt.
    """
    topology = FritzMeshTopology(fc)
    topology.load_topology()
    return links_from_topology(topology)


def _device_keys(device: Any) -> list[str]:
    """MAC-Schluessel eines Mesh-Geraets: Geraete-MAC und alle Schnittstellen-MACs.

    Ein WLAN-Repeater steht in der Hostliste der Box mit der MAC seiner
    Uplink-Schnittstelle, nicht mit der Geraete-MAC - ohne die Schnittstellen-
    MACs liesse sich seine Verbindung nicht zuordnen.
    """
    keys: list[str] = []
    for mac in [getattr(device, "mac", "")] + [
        getattr(interface, "mac", "") for interface in getattr(device, "interfaces", [])
    ]:
        key = mac_key(mac)
        if key and key not in keys:
            keys.append(key)
    return keys


def device_id(device: Any) -> str:
    """Kennung eines Mesh-Geraets (MAC-Schluessel seiner Geraete-MAC)."""
    return mac_key(getattr(device, "mac", ""))


def link_rate_mbit(connection: Any) -> float | None:
    """Verbindungsrate in Mbit/s: aktuelle Rate, sonst die maximale.

    ANNAHME (nicht an echter Hardware geprueft): Bei Kabelverbindungen und
    manchen Repeatern fehlt die aktuelle Rate (``cur_data_rate_*``); die
    maximale Rate (``max_data_rate_*``) ist dann die beste verfuegbare Angabe.
    Eine Rate von 0 gilt als unbekannt.
    """
    for name in ("cur_tx", "cur_rx", "max_tx", "max_rx"):
        value = mesh_link_mbit(getattr(connection, name, None))
        if value:
            return value
    return None


def _connected(device: Any) -> list[Any]:
    return [c for c in device.get_connections() if c.state == "CONNECTED"]


def rcpi_to_dbm(value: Any) -> int | None:
    """Liefert dBm aus einem ``rx_rcpi``/``tx_rcpi``-Wert der Mesh-Liste.

    Negative Werte (-120 bis -1) sind bereits dBm (so beschreibt es das Projekt
    homeassistant-fritzmesh; 2.5.0, Issue #51). Positive Werte 1 bis 220 gelten als RCPI
    (IEEE 802.11k): ``RCPI / 2 - 110``. 0, 255 und alles andere sind unbekannt.
    """
    try:
        number = float(value)
    except (TypeError, ValueError):
        return None
    if -120 <= number < 0:
        return round(number)
    if not 0 < number <= 220:
        return None
    return round(number / 2 - 110)


def link_signal_dbm(connection: Any) -> int | None:
    """Signalstaerke in dBm aus den RCPI-Feldern der Mesh-Verbindung (Issue #51).

    ANNAHME (nicht an echter Hardware geprueft): Die Mesh-Liste der Box fuehrt je WLAN-Verbindung
    ``rx_rcpi``/``tx_rcpi``. Welche Richtung die "Signalstaerke" der FRITZ!Box-Oberflaeche ist,
    steht nicht in der Dokumentation; deshalb zaehlt der staerkere der beiden Werte. Fehlen die
    Felder (aeltere FRITZ!OS-Staende, Kabelverbindung), bleibt es ``None``.
    """
    link = getattr(connection, "interface_link", None)
    values = [
        dbm
        for name in ("rx_rcpi", "tx_rcpi")
        if (dbm := rcpi_to_dbm(getattr(link, name, None))) is not None
    ]
    return max(values) if values else None


def _link_record(connection: Any) -> dict[str, Any]:
    target = connection.target
    record = {
        "connected_via": str(getattr(target, "name", "") or "").strip(),
        "via_id": device_id(target),
        "link_mbit": link_rate_mbit(connection),
        "band": link_band(connection),
        "type": str(getattr(connection, "type", "") or "").upper(),
    }
    # 2.4.0 (Issue #51): getrennte Sende-/Empfangsraten und Signalstaerke fuer WLAN-Geraete,
    # auch hinter Repeatern. Sicht des Geraets: "tx" sendet das Geraet zur Station.
    tx = mesh_link_mbit(getattr(connection, "cur_tx", None))
    rx = mesh_link_mbit(getattr(connection, "cur_rx", None))
    if tx:
        record["tx_mbit"] = tx
    if rx:
        record["rx_mbit"] = rx
    if record["type"] == "WLAN":
        dbm = link_signal_dbm(connection)
        if dbm is not None:
            record["signal_dbm"] = dbm
    return record


# Kosten einer aktiven Verbindung bei der Wegsuche. Eine Verbindung MIT gemeldeter aktueller
# Datenrate ist glaubwuerdig; eine ohne (Kabel - oder ein veralteter Eintrag, der noch als
# verbunden gilt) zaehlt mehr, damit sie einen echten Weg ueber einen Repeater nicht aussticht.
_COST_ACTIVE = 1.0
_COST_NO_RATE = 2.5


def _role(device: Any) -> str:
    return str(getattr(device, "mesh_role", "") or "").lower()


def _strict_mesh_flags(topology: FritzMeshTopology) -> bool:
    """Ob die Topologie ``is_meshed`` verlaesslich meldet (mindestens ein Repeater ausser der Hauptbox)."""
    return any(getattr(d, "is_meshed", False) and _role(d) != "master" for d in topology.devices)


# 2.5.0: Eine Powerline-Strecke leitet Verkehr weiter wie ein Kabel.
_WIRED_TYPES = frozenset({"LAN", "PLC"})


def _lan_neighbors(topology: FritzMeshTopology) -> dict[str, set[str]]:
    """Je Knoten die Nachbarn ueber aktive Kabelverbindungen (in beiden Richtungen gezaehlt)."""
    result: dict[str, set[str]] = {}
    for device in topology.devices:
        for connection in _connected(device):
            if str(getattr(connection, "type", "") or "").upper() not in _WIRED_TYPES:
                continue
            target = connection.target
            result.setdefault(device.uid, set()).add(target.uid)
            result.setdefault(target.uid, set()).add(device.uid)
    return result


def _wlan_clients(topology: FritzMeshTopology) -> set[str]:
    """Knoten mit aktiver WLAN-Verbindung zu Hauptbox oder Repeater (in beiden Richtungen)."""

    def station(node: Any) -> bool:
        return bool(getattr(node, "is_meshed", False)) or _role(node) in ("master", "slave")

    result: set[str] = set()
    for device in topology.devices:
        for connection in _connected(device):
            if str(getattr(connection, "type", "") or "").upper() != "WLAN":
                continue
            target = connection.target
            if station(target):
                result.add(device.uid)
            if station(device):
                result.add(target.uid)
    return result


def _switch_uids(topology: FritzMeshTopology, cascade: bool = False) -> set[str]:
    """Knoten, die als (nicht verwaltete) Switches gelten: Kabel-Zwischenstationen im Heimnetz.

    ANNAHME (Issue #37, nicht an echter Hardware geprueft): Ein Knoten, der weder Hauptbox noch
    Repeater ist (kein ``is_meshed``, keine Mesh-Rolle) und ueber mindestens ZWEI aktive
    Kabelverbindungen mit anderen Knoten verbunden ist, leitet Verkehr weiter - er hat einen
    Uplink und mindestens ein Geraet dahinter. Ein gewoehnliches Geraet hat nur den einen Uplink.

    Mit ``cascade`` (experimentell, seit 2.1.2 Standard aus) gilt zusaetzlich eine FRITZ!Box schon
    mit einer Kabelverbindung als Zwischenstation (Issue #41). Ohne ``cascade`` bleibt die
    Erkennung genau wie in 2.1.0 (in 2.1.1 galt die Kaskaden-Regel immer).
    """
    neighbors = _lan_neighbors(topology)
    wireless = _wlan_clients(topology)
    found: set[str] = set()
    for device in topology.devices:
        if getattr(device, "is_meshed", False) or _role(device) in ("master", "slave"):
            continue
        # 2.3.2: Wer per WLAN an Box oder Repeater haengt, ist kein Switch (gemeldet: 3D-Drucker).
        if device.uid in wireless and not _is_fritzbox_model(device):
            continue
        count = len(neighbors.get(device.uid, ()))
        # 2.1.1 (Issue #41, ANNAHME, nicht an echter Hardware geprueft): Eine FRITZ!Box, die als
        # eigener Router hinter einer anderen haengt (Kaskade), ist kein Mesh-Geraet, leitet aber
        # Verkehr weiter. Sie zaehlt schon mit einer Kabelverbindung als Zwischenstation - sonst
        # erschiene das letzte Glied der Kette nur als Geraet in der LAN-Wolke seiner Vorgaengerin.
        # 2.1.2: nur noch mit der experimentellen Option (``cascade``), weil die Regel in 2.1.1
        # jede per Kabel angeschlossene FRITZ!Box als Switch einstufte, auch reine Endgeraete.
        if count >= 2 or (cascade and count >= 1 and _is_fritzbox_model(device)):
            found.add(device.uid)
    return found


def _is_fritzbox_model(device: Any) -> bool:
    """Ob das Geraet laut gemeldetem Modell eine FRITZ!Box ist (kein Repeater, Powerline o. ae.)."""
    model = str(getattr(device, "model", "") or "").lower()
    return model.startswith("fritz!box") or model.startswith("fritzbox")


def _is_hub(device: Any, strict: bool, switches: Any = frozenset()) -> bool:
    """Ob ein Knoten Verkehr weiterleiten kann (Hauptbox, Repeater, Switch) - Clients sind nur Endpunkte.

    Ohne verlaessliche ``is_meshed``-Angaben (``strict`` falsch) gilt jeder Knoten als moeglicher
    Zwischenpunkt, wie bisher.
    """
    if not strict:
        return True
    return (
        bool(getattr(device, "is_meshed", False))
        or _role(device) in ("master", "slave")
        or getattr(device, "uid", None) in switches
    )


def _has_current_rate(connection: Any) -> bool:
    return any(mesh_link_mbit(getattr(connection, name, None)) for name in ("cur_tx", "cur_rx"))


def _mesh_paths(
    topology: FritzMeshTopology,
    cascade: bool = False,
) -> tuple[Any, dict[str, float], dict[str, tuple[Any, Any]]]:
    """Guenstigster Weg von der Hauptbox zu jedem Geraet: ``(master, abstand, vorgaenger)``.

    Wegsuche (Dijkstra) ueber die aktiven Verbindungen, ausgehend vom Mesh-Master; der
    ``vorgaenger`` eines Geraets ist ``(nachbar, verbindung)`` - sein Uplink. Nur Hauptbox und
    Repeater leiten weiter, Clients sind Endpunkte. Verbindungen mit aktueller Datenrate sind
    guenstiger als solche ohne (``_COST_*``); bei gleichen Kosten gewinnt die schnellere.
    Ohne Master ist das Ergebnis leer.
    """
    master = next((d for d in topology.devices if _role(d) == "master"), None)
    if master is None:
        return None, {}, {}
    strict = _strict_mesh_flags(topology)
    switches = _switch_uids(topology, cascade)
    adjacency: dict[str, list[tuple[Any, Any]]] = {}
    for device in topology.devices:
        for connection in _connected(device):
            target = connection.target
            adjacency.setdefault(device.uid, []).append((target, connection))
            adjacency.setdefault(target.uid, []).append((device, connection))
    distance: dict[str, float] = {master.uid: 0.0}
    parent: dict[str, tuple[Any, Any]] = {}
    best: dict[str, tuple[float, float]] = {}
    heap: list[tuple[float, int, Any]] = [(0.0, 0, master)]
    counter = 1
    while heap:
        dist, _order, current = heapq.heappop(heap)
        if dist > distance.get(current.uid, float("inf")) or not _is_hub(current, strict, switches):
            continue
        for neighbor, connection in adjacency.get(current.uid, []):
            if neighbor.uid == master.uid:
                continue
            cost = _COST_ACTIVE if _has_current_rate(connection) else _COST_NO_RATE
            key = (round(dist + cost, 6), -(link_rate_mbit(connection) or 0.0))
            if neighbor.uid not in best or key < best[neighbor.uid]:
                best[neighbor.uid] = key
                distance[neighbor.uid] = key[0]
                parent[neighbor.uid] = (current, connection)
                heapq.heappush(heap, (key[0], counter, neighbor))
                counter += 1
    return master, distance, parent


def _band_seen_from(connection: Any, access_point: Any, client: Any) -> str:
    """Band einer WLAN-Verbindung; die Schnittstelle des Access Points geht vor."""
    if str(getattr(connection, "type", "") or "").upper() != "WLAN":
        return ""
    link = connection.interface_link
    uids = {getattr(link, "node_interface_1_uid", None), getattr(link, "node_interface_2_uid", None)}
    for device in (access_point, client):
        for interface in getattr(device, "interfaces", []):
            if getattr(interface, "uid", None) in uids:
                band = band_from_interface(interface)
                if band:
                    return band
    return ""


def _band_rates(device: Any, neighbor: Any) -> dict[str, float]:
    """Datenrate je Funkband zwischen ``device`` und seinem Uplink (Issue #43).

    Eine Verbindung kann bei beiden Seiten oder nur beim Nachbarn gefuehrt sein.
    """
    rates: dict[str, float] = {}
    for owner, other in ((device, neighbor), (neighbor, device)):
        for connection in _connected(owner):
            if connection.target.uid != other.uid:
                continue
            band = _band_seen_from(connection, neighbor, device)
            rate = link_rate_mbit(connection)
            if band and rate:
                rates[band] = max(rate, rates.get(band, 0))
    return rates


def links_from_topology(
    topology: FritzMeshTopology, cascade: bool = False
) -> dict[str, dict[str, Any]]:
    """Baut "verbunden ueber" + Verbindungsrate je Geraet aus einer geladenen Topologie.

    Der Uplink eines Geraets ist der Vorgaenger auf dem guenstigsten Weg von der Hauptbox
    (``_mesh_paths``). Damit bekommt auch ein Repeater mit eigenen Clients - und ein Repeater
    hinter einem anderen Repeater (Kaskade) - seinen Uplink, selbst wenn die Box zusaetzlich
    eine veraltete, als verbunden markierte Verbindung ohne aktuelle Rate zur Hauptbox listet.

    Geraete, die von der Hauptbox aus nicht erreichbar sind (oder eine Topologie ohne
    Master), fallen auf die alte Regel zurueck: genau eine aktive Verbindung ergibt den
    Nachbarn, sonst keine Angabe. Die Hauptbox selbst bekommt nie einen Eintrag.

    Aufgeteilt von ``fetch_mesh_links()``, damit sich dieser Teil - die
    eigentliche Auswertungslogik - mit einer von Hand gebauten Topologie
    testen laesst, ohne eine echte FRITZ!Box zu brauchen.
    """
    links: dict[str, dict[str, Any]] = {}
    master, _distance, parent = _mesh_paths(topology, cascade)
    for device in topology.devices:
        keys = _device_keys(device)
        if not keys or (master is not None and device.uid == master.uid):
            continue
        record: dict[str, Any] | None = None
        rates: dict[str, float] = {}
        if device.uid in parent:
            neighbor, connection = parent[device.uid]
            if connection.target.uid != neighbor.uid:
                # Verbindung aus Sicht des Nachbarn gespeichert: Gegenstelle ist
                # dann das eigene Geraet - fuer die Anzeige zaehlt der Nachbar.
                connection = Connection(device, neighbor, connection.interface_link)
            record = _link_record(connection)
            rates = _band_rates(device, neighbor)
            if rates:
                record["band_rates"] = rates
        else:
            connected = _connected(device)
            if len(connected) == 1:
                record = _link_record(connected[0])
        if record is None or not (record["connected_via"] or record["via_id"]):
            continue
        for key in keys:
            links[key] = record
    return links


def describe_topology(topology: FritzMeshTopology, cascade: bool = False) -> dict[str, Any]:
    """Anonymisierte Beschreibung der Mesh-Topologie fuer den Diagnose-Export.

    Ohne Namen und MAC-Adressen: Hauptbox und Repeater als durchnummerierte Knoten
    (Rolle, Modell, ``is_meshed``, Abstand von der Hauptbox, gewaehlter Uplink) und die
    Verbindungen zwischen ihnen (Art, Zustand, aktuelle/maximale Rate). Clients werden
    nur gezaehlt. Damit laesst sich aus einer Meldung ablesen, was die Box wirklich liefert.
    """
    master, distance, parent = _mesh_paths(topology, cascade)
    strict = _strict_mesh_flags(topology)
    switches = _switch_uids(topology, cascade)
    hubs = [d for d in topology.devices if _is_hub(d, strict, switches)]
    index = {d.uid: number for number, d in enumerate(hubs, 1)}
    nodes: list[dict[str, Any]] = []
    for device in hubs:
        uplink = parent.get(device.uid)
        nodes.append(
            {
                "node": index[device.uid],
                "role": "switch" if device.uid in switches else (_role(device) or "?"),
                "model": str(getattr(device, "model", "") or ""),
                "meshed": bool(getattr(device, "is_meshed", False)),
                "distance": distance.get(device.uid),
                "uplink_node": index.get(uplink[0].uid) if uplink else None,
                "interfaces": sorted({str(getattr(i, "type", "") or "?") for i in device.interfaces}),
            }
        )
    seen: set[Any] = set()
    links: list[dict[str, Any]] = []
    for device in hubs:
        for connection in device.get_connections():
            target = connection.target
            if target.uid not in index:
                continue
            link_id = getattr(connection.interface_link, "uid", None) or tuple(sorted((device.uid, target.uid)))
            if link_id in seen:
                continue
            seen.add(link_id)
            links.append(
                {
                    "from": index[device.uid],
                    "to": index[target.uid],
                    "type": str(getattr(connection, "type", "") or "").upper(),
                    "state": str(getattr(connection, "state", "") or ""),
                    "signal_dbm": link_signal_dbm(connection),
                    "rcpi_fields": sorted(
                        name for name in ("rx_rcpi", "tx_rcpi") if hasattr(connection.interface_link, name)
                    ),
                    "cur_mbit": max(
                        mesh_link_mbit(getattr(connection, "cur_tx", None)) or 0.0,
                        mesh_link_mbit(getattr(connection, "cur_rx", None)) or 0.0,
                    ),
                    "max_mbit": max(
                        mesh_link_mbit(getattr(connection, "max_tx", None)) or 0.0,
                        mesh_link_mbit(getattr(connection, "max_rx", None)) or 0.0,
                    ),
                }
            )
    return {
        "master_found": master is not None,
        "meshed_flags_reliable": strict,
        "switches": len(switches),
        "cascade_enabled": bool(cascade),
        "nodes": nodes,
        "links": links,
        "clients": len(topology.devices) - len(hubs),
    }


def switches_from_topology(
    topology: FritzMeshTopology,
    links: dict[str, dict[str, Any]] | None = None,
    cascade: bool = False,
) -> list[dict[str, Any]]:
    """Switches im Heimnetz (siehe ``_switch_uids``): Kennung, Name, Modell, MAC und Uplink.

    ``links`` ist das Ergebnis von ``links_from_topology``; daraus kommen "verbunden ueber"
    (``connected_via``, ``via_id``), Verbindungsrate und Art. Ein Switch ohne bekannten Uplink
    wird trotzdem gemeldet (die Karte haengt ihn dann unter die Hauptbox).
    """
    uids = _switch_uids(topology, cascade)
    if links is None:
        links = links_from_topology(topology, cascade)
    found: list[dict[str, Any]] = []
    for device in topology.devices:
        if device.uid not in uids:
            continue
        keys = _device_keys(device)
        record = next((links[k] for k in keys if k in links), {})
        found.append(
            {
                "id": device_id(device),
                "name": str(getattr(device, "name", "") or "").strip(),
                "model": str(getattr(device, "model", "") or "").strip(),
                "mac": str(getattr(device, "mac", "") or "").strip(),
                "keys": keys,
                "via_id": record.get("via_id") or "",
                "connected_via": record.get("connected_via") or "",
                "link_mbit": record.get("link_mbit"),
                "type": record.get("type") or "",
                # 2.1.2: Router-Symbol nur mit der experimentellen Kaskaden-Erkennung.
                "cascade": bool(cascade and _is_fritzbox_model(device)),
            }
        )
    return found


def master_from_topology(topology: FritzMeshTopology) -> dict[str, Any]:
    """Angaben der Hauptbox (Mesh-Master): ``id``, ``name``, ``model``, ``keys``.

    Leer, wenn die Topologie keinen Master meldet.
    """
    for device in topology.devices:
        if str(getattr(device, "mesh_role", "") or "").lower() == "master":
            return {
                "id": device_id(device),
                "name": str(getattr(device, "name", "") or "").strip(),
                "model": str(getattr(device, "model", "") or "").strip(),
                "keys": _device_keys(device),
            }
    return {}


_BAND_TOKENS = ((r"(?<![0-9])2G|2[.,]4", BAND_2_4), (r"(?<![0-9])5G", BAND_5), (r"(?<![0-9])6G", BAND_6))


def band_from_interface(interface: Any) -> str:
    """Funkband einer Mesh-Schnittstelle: ``"2.4"``, ``"5"``, ``"6"`` oder ``""``.

    ANNAHME (nicht an echter Hardware geprueft): die Schnittstellennamen der
    AVM-Mesh-Liste tragen das Band, z. B. ``AP:2G:0`` / ``AP:5G:0``. Sonst
    zaehlt - nur fuer WLAN-Schnittstellen - ein gemeldeter Kanal.
    """
    if interface is None:
        return ""
    # 2.3.0 (Issue #48): die Mittenfrequenz ist eindeutig und geht vor.
    info = getattr(interface, "current_channel_info", None)
    if isinstance(info, dict):
        band = band_from_frequency(info.get("primary_freq"))
        if band:
            return band
    name = str(getattr(interface, "name", "") or "").upper()
    for pattern, band in _BAND_TOKENS:
        if re.search(pattern, name):
            return band
    if str(getattr(interface, "type", "") or "").upper() == "WLAN":
        for attr in ("current_channel", "channel"):
            band = band_from_channel(getattr(interface, attr, None))
            if band:
                return band
    return ""


def link_band(connection: Any) -> str:
    """Band einer WLAN-Verbindung - bevorzugt von der Seite des Access Points.

    Damit hat auch ein Geraet, das an einem Repeater haengt, ein Band (die
    FRITZ!Box kennt es in ihrer eigenen WLAN-Liste nicht, Issue #21). LAN- und
    andere Verbindungen ergeben ``""``.
    """
    if str(getattr(connection, "type", "") or "").upper() != "WLAN":
        return ""
    link = getattr(connection, "interface_link", None)
    own = getattr(link, "interface", None)
    target_interface = None
    try:
        uid = getattr(link, f"node_interface_{link.target_index}_uid", None)
        for candidate in getattr(connection.target, "interfaces", []):
            if getattr(candidate, "uid", None) == uid:
                target_interface = candidate
                break
    except (AttributeError, KeyError, TypeError):
        target_interface = None
    return band_from_interface(target_interface) or band_from_interface(own)


def repeaters_from_topology(topology: FritzMeshTopology) -> dict[str, dict[str, str]]:
    """FRITZ!-Geraete im Mesh: MAC-Schluessel jeder Schnittstelle -> Name/Modell.

    Als Mesh-Geraet gilt ein Knoten mit ``is_meshed``. Auch die Hauptbox ist
    ein solcher Knoten; der Aufrufer ueberspringt sie ueber ihre IP-Adresse
    (``hosts.apply_mesh_repeaters``). Ein WLAN-Repeater taucht in der Hostliste
    mit der MAC seiner Uplink-Schnittstelle auf, nicht mit der Geraete-MAC -
    deshalb werden alle Schnittstellen-MACs eingetragen.
    """
    found: dict[str, dict[str, str]] = {}
    for device in topology.devices:
        if not getattr(device, "is_meshed", False):
            continue
        if str(getattr(device, "mesh_role", "") or "").lower() == "master":
            continue
        info = {
            "name": str(getattr(device, "name", "") or ""),
            "model": str(getattr(device, "model", "") or ""),
            "id": device_id(device),
        }
        for key in _device_keys(device):
            found[key] = info
    return found
