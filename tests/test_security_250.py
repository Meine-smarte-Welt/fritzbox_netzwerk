"""2.5.0: Adminrecht der Dienste, Gast-WLAN-Schutz, dBm, Powerline, Funkkanal.

Braucht ein installiertes Home Assistant (getestet mit 2026.2.3) und fritzconnection;
die FRITZ!Box ist nachgebaut.  Start:  python -m pytest tests/test_security_250.py
"""
import asyncio
import sys
import tempfile
from pathlib import Path
from types import SimpleNamespace

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from fritzconnection.core.exceptions import FritzServiceError  # noqa: E402
from homeassistant.auth import auth_manager_from_config  # noqa: E402
from homeassistant.auth.const import GROUP_ID_ADMIN, GROUP_ID_READ_ONLY, GROUP_ID_USER  # noqa: E402
from homeassistant.core import Context, HomeAssistant  # noqa: E402
from homeassistant.exceptions import HomeAssistantError, Unauthorized  # noqa: E402

import custom_components.fritzbox_netzwerk as integration  # noqa: E402
from custom_components.fritzbox_netzwerk.coordinator import (  # noqa: E402
    FritzboxNetzwerkCoordinator as Coordinator,
)
from custom_components.fritzbox_netzwerk.mesh_topology import rcpi_to_dbm  # noqa: E402

OPEN = {"list_access_profiles", "get_access_profile", "get_dns_settings"}
MAC = "AA:BB:CC:DD:EE:FF"
CALLS = {
    "gast_wlan_info": {},
    "set_internet_access": {"mac": MAC, "blocked": False},
    "set_mac_filter": {"enabled": False},
    "start_pairing": {},
    "reboot_mesh": {},
    "set_access_profile": {"mac": MAC, "profile": "x"},
    "set_dns_settings": {},
    "set_static_ip": {"mac": MAC, "ip": "192.168.178.9"},
    "set_wlan_channel": {"band": "5", "channel": 36},
    "set_device_name": {"mac": MAC, "name": "x"},
    "wake_on_lan": {"mac": MAC},
    "set_device_note": {"mac": MAC, "note": "x"},
    "mark_devices_reserved": {"ip_filter": "*"},
    "update_oui": {},
    "install_blueprints": {},
    "remove_unused_connections": {},
    "get_dns_filter": {},
    "change_dns_filter": {"operation": "update_lists"},
    "get_wlan_environment": {},
    "scan_wlan_environment": {"confirm": True},
}


def test_services_need_admin():
    async def run():
        with tempfile.TemporaryDirectory() as folder:
            hass = HomeAssistant(folder)
            hass.auth = await auth_manager_from_config(hass, [], [])
            users = {
                group: await hass.auth.async_create_user(group, group_ids=[group])
                for group in (GROUP_ID_ADMIN, GROUP_ID_USER, GROUP_ID_READ_ONLY)
            }
            integration._async_register_services(hass)
            registered = set(hass.services.async_services()["fritzbox_netzwerk"])
            # Jeder Dienst ist entweder offen (nur lesend) oder hier als Admin-Dienst gelistet.
            admin_mesh = {s for s in registered if "mesh" in s and s != "reboot_mesh"}
            assert registered - OPEN - admin_mesh == set(CALLS)

            async def call(name, user):
                await hass.services.async_call(
                    "fritzbox_netzwerk", name, CALLS[name], blocking=True,
                    context=Context(user_id=user.id if user else None),
                    return_response=name in ("gast_wlan_info", "get_dns_filter", "get_wlan_environment"),
                )

            # hass.config_entries gibt es hier nicht: erlaubte Aufrufe scheitern erst im Handler.
            hass.config_entries = SimpleNamespace(async_loaded_entries=lambda domain: [])
            for name in CALLS:
                for group in (GROUP_ID_USER, GROUP_ID_READ_ONLY):
                    with pytest.raises(Unauthorized):
                        await call(name, users[group])
                for user in (users[GROUP_ID_ADMIN], None):  # None = Automation
                    with pytest.raises(HomeAssistantError, match="Keine eingerichtete"):
                        await call(name, user)
            await hass.async_stop(force=True)

    asyncio.run(run())


class FakeBox:
    """WLANConfiguration1..4 mit SSID und Band."""

    def __init__(self, wlan):
        self.wlan, self.written = wlan, []

    def call_action(self, service, action, **kwargs):
        index = int(service[-1])
        if index not in self.wlan:
            raise FritzServiceError(service)
        ssid, band = self.wlan[index]
        if action == "GetInfo":
            return {"NewSSID": ssid, "NewX_AVM-DE_FrequencyBand": band}
        if action == "GetChannelInfo":
            return {"NewChannel": 100, "NewPossibleChannels": "36,40,44,100"}
        self.written.append((service, action, kwargs))
        return {}


def coordinator(box, option=0):
    obj = object.__new__(Coordinator)
    obj.entry = SimpleNamespace(options={"guest_service": option, "enable_controls": True})
    obj.fritz_hosts = SimpleNamespace(fc=box)
    obj._guest_service, obj._guest_bands = None, {}
    return obj


def test_guest_service_never_main_network():
    box = FakeBox({1: ("Heim", "2400"), 2: ("Heim", "5000"), 3: ("Gast", "")})
    assert coordinator(box).guest_network_service() == 3
    assert coordinator(box, option=1).guest_network_service() == 3  # Dienst 1 wird ignoriert
    # Dreiband ohne Gastnetz-Dienst: Dienst 3 ist ein zweites Hauptnetz mit gleichem Namen.
    tri = FakeBox({1: ("Heim", "2400"), 2: ("Heim", "5000"), 3: ("Heim", "5000")})
    with pytest.raises(HomeAssistantError):
        coordinator(tri).guest_network_service()


def test_set_wlan_channel():
    box = FakeBox({1: ("Heim", "2400"), 2: ("Heim", "5000"), 3: ("Gast", "")})

    async def run():
        obj = coordinator(box)
        async def job(func, *args):
            return func(*args)
        async def refresh():
            return None
        obj.hass = SimpleNamespace(async_add_executor_job=job)
        obj.async_request_refresh = refresh
        dry = await obj.async_set_wlan_channel("5", 36, dry_run=True)
        assert dry["geaendert"] is False and not box.written
        assert (await obj.async_set_wlan_channel("5", 36))["geaendert"]
        assert box.written == [("WLANConfiguration2", "SetChannel", {"NewChannel": 36})]
        for band, channel in (("5", 13), ("6", 36)):
            with pytest.raises(HomeAssistantError):
                await obj.async_set_wlan_channel(band, channel)

    asyncio.run(run())


@pytest.mark.parametrize(
    ("raw", "dbm"),
    [(-52, -52), ("-69", -69), (116, -52), (255, None), (0, None), (-200, None), (None, None)],
)
def test_signal_values(raw, dbm):
    assert rcpi_to_dbm(raw) == dbm
