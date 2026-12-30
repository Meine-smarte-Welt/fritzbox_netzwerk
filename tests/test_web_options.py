"""DNS-Filter und WLAN-Umgebung duerfen nicht an der Kindersicherungs-Option haengen."""
import asyncio
import sys
from pathlib import Path
from types import SimpleNamespace

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

pytest.importorskip("homeassistant")
from homeassistant.exceptions import HomeAssistantError  # noqa: E402

from custom_components.fritzbox_netzwerk.coordinator import (  # noqa: E402
    FritzboxNetzwerkCoordinator,
)


def _coordinator(**options):
    async def run(func, *args):
        return func(*args)

    async def refresh():
        return None

    coordinator = object.__new__(FritzboxNetzwerkCoordinator)
    coordinator.entry = SimpleNamespace(options=options)
    coordinator.hass = SimpleNamespace(async_add_executor_job=run)
    coordinator._run_web = lambda func, *args: {"func": func.__name__}
    coordinator.async_request_refresh = refresh
    return coordinator


def test_dns_filter_only_needs_dns_option():
    coordinator = _coordinator(enable_dns_settings=True)
    assert asyncio.run(coordinator.async_get_dns_filter())["func"] == "read_dns_filter"
    result = asyncio.run(coordinator.async_change_dns_filter("settings", {"enabled": False}))
    assert result["func"] == "change_dns_filter"


def test_change_dns_filter_still_needs_dns_option():
    with pytest.raises(HomeAssistantError, match="DNS-Einstellungen"):
        asyncio.run(_coordinator().async_change_dns_filter("settings", {"enabled": False}))


def test_wlan_environment_needs_no_parental_option():
    assert asyncio.run(_coordinator().async_wlan_environment())["func"] == "read_wlan_environment"


def test_profiles_still_need_parental_option():
    with pytest.raises(HomeAssistantError, match="Kindersicherung"):
        asyncio.run(_coordinator(enable_dns_settings=True).async_list_access_profiles())
    allowed = _coordinator(enable_parental_control=True)
    assert asyncio.run(allowed.async_list_access_profiles())["func"] == "list_profiles"


def test_fritzos_is_not_split_into_characters():
    coordinator = _coordinator()
    coordinator.fritz_hosts = SimpleNamespace(fc=SimpleNamespace(system_version="8.55"))
    assert coordinator._fritzos() == "8.55"
