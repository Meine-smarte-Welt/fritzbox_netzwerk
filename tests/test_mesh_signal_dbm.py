"""Tests fuer die manuelle WLAN-Signalstaerke."""

import importlib.util
import sys
import types
from pathlib import Path

import pytest


@pytest.fixture
def topology():
    """Laedt manual_topology ohne die Home-Assistant-Integration."""
    root = Path(__file__).resolve().parents[1]
    module_path = root / "custom_components/fritzbox_netzwerk/manual_topology.py"

    package_name = "_mesh_signal_test"
    hosts_name = f"{package_name}.hosts"
    module_name = f"{package_name}.manual_topology"

    package = types.ModuleType(package_name)
    package.__path__ = [str(module_path.parent)]

    hosts = types.ModuleType(hosts_name)

    def mac_key(mac):
        if not mac:
            return ""
        return "".join(ch for ch in str(mac) if ch.isalnum()).lower()

    def apply_mesh_switches(host_list, switches):
        if not switches:
            return host_list
        by_key = {
            key: switch
            for switch in switches
            for key in switch.get("keys") or []
        }
        for host in host_list:
            switch = by_key.get(mac_key(host.get("mac")))
            if switch:
                host["switch"] = True
                host["mesh_id"] = switch.get("id") or ""
        return host_list

    hosts.mac_key = mac_key
    hosts.apply_mesh_switches = apply_mesh_switches

    sys.modules[package_name] = package
    sys.modules[hosts_name] = hosts

    spec = importlib.util.spec_from_file_location(module_name, module_path)
    module = importlib.util.module_from_spec(spec)
    sys.modules[module_name] = module
    spec.loader.exec_module(module)

    yield module

    for name in (module_name, hosts_name, package_name):
        sys.modules.pop(name, None)


@pytest.mark.parametrize(
    ("value", "expected"),
    [
        (-50, -50),
        (-65, -65),
        (-120, -120),
        (0, 0),
        (-150, None),
        (10, None),
        (True, None),
        ("abc", None),
        (None, None),
    ],
)
def test_clean_meta_signal(topology, value, expected):
    meta = topology.clean_meta(signal_dbm=value)
    assert meta.get("signal_dbm") == expected


def test_signal_can_be_updated(topology):
    first = topology.clean_meta(signal_dbm=-50)
    updated = topology.clean_meta(signal_dbm=-65)

    assert first["signal_dbm"] == -50
    assert updated["signal_dbm"] == -65


def test_restore_original_signal(topology):
    host = {
        "mac": "AA:BB:CC:DD:EE:FF",
        "manual_parent": True,
        "link_signal_dbm": -50,
        "auto_link_signal_dbm": -65,
    }

    topology._restore_auto([host])

    assert host["link_signal_dbm"] == -65
    assert "auto_link_signal_dbm" not in host
    assert "manual_parent" not in host


def test_restore_missing_signal(topology):
    host = {
        "mac": "AA:BB:CC:DD:EE:FF",
        "manual_parent": True,
        "link_signal_dbm": -50,
        "auto_link_signal_dbm": None,
    }

    topology._restore_auto([host])

    assert "link_signal_dbm" not in host
    assert "auto_link_signal_dbm" not in host
def test_apply_manual_topology_signal(topology):
    """Prueft, ob eine manuelle Zuordnung die Signalstaerke uebernimmt."""
    child_mac = "AA:BB:CC:DD:EE:FF"
    child_ref = topology.mac_key(child_mac)

    hosts = [
        {
            "mac": child_mac,
            "name": "Test-Client",
            "via_id": "box",
            "connected_via": "FRITZ!Box",
            "link_signal_dbm": -75,
        }
    ]

    def members_factory(host_list, switches):
        return [
            {
                "mesh_id": "box",
                "name": "FRITZ!Box",
                "role": "box",
                "via_id": "",
            },
            {
                "mesh_id": "aabbcc112233",
                "name": "OpenWrt",
                "role": "switch",
                "via_id": "box",
            },
        ]

    overrides = topology.empty_overrides()
    overrides["parents"][child_ref] = "aabbcc112233"
    overrides["parent_meta"][child_ref] = {"signal_dbm": -50}

    topology.apply_manual_topology(
        hosts,
        [],
        overrides,
        members_factory,
    )

    assert hosts[0]["link_signal_dbm"] == -50
    assert hosts[0]["auto_link_signal_dbm"] == -75
    assert hosts[0]["manual_parent"] is True
    # Manuelle Zuordnung entfernen und automatische Werte wiederherstellen.
    overrides["parents"].clear()
    overrides["parent_meta"].clear()

    topology.apply_manual_topology(
        hosts,
        [],
        overrides,
        members_factory,
    )

    assert hosts[0]["link_signal_dbm"] == -75
    assert "auto_link_signal_dbm" not in hosts[0]
    assert "manual_parent" not in hosts[0]