# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): fd54f7fbc1f72c45f781de3a2cf33601511c2a3ab497916c60a022f9d7ba0572
"""Die Integration fritzbox_netzwerk."""

from __future__ import annotations

import base64
import logging
import os
import shutil
from collections.abc import Mapping
from typing import Any, Final

import voluptuous as vol
from fritzconnection.core.exceptions import (
    FritzAuthorizationError,
    FritzConnectionException,
    FritzSecurityError,
    FritzServiceError,
)
from fritzconnection.lib.fritzhosts import FritzHosts
from fritzconnection.lib.fritzwlan import FritzWLAN
from requests.exceptions import ConnectionError as RequestsConnectionError

from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_HOST
from homeassistant.core import HomeAssistant, ServiceCall, SupportsResponse
from homeassistant.exceptions import ConfigEntryAuthFailed, ConfigEntryNotReady, HomeAssistantError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import issue_registry as ir
from homeassistant.helpers.service import async_register_admin_service

from .auth_guard import AUTH_FAILURE_LIMIT, AuthFailureGuard
from .connection import create_connection
from .const import (
    IMAGES_DIRNAME,
    USER_DATA_DIRNAME,
    ATTR_BAND,
    ATTR_BLOCKED_PARAM,
    ATTR_CONFIG_ENTRY,
    ATTR_DRY_RUN,
    ATTR_IP_FILTER,
    ATTR_LINK_MBIT,
    ATTR_SERVICE,
    ATTR_SOURCE,
    ATTR_SIGNAL_DBM,
    SERVICE_MARK_RESERVED,
    SERVICE_REMOVE_UNUSED,
    ATTR_CHILD,
    ATTR_ENABLED,
    ATTR_LABEL,
    ATTR_PARENT,
    ATTR_PORT,
    ATTR_SWITCH_ID,
    SERVICE_ADD_MESH_SWITCH,
    SERVICE_REMOVE_MESH_SWITCH,
    SERVICE_SET_MESH_AP,
    SERVICE_SET_MESH_PORT,
    ATTR_MAC,
    ATTR_MINUTES,
    ATTR_NAME,
    ATTR_NOTE,
    ATTR_OVERWRITE,
    ATTR_PROFILE,
    ATTR_HIDDEN,
    ATTR_LOST_IGNORE,
    ATTR_RESERVED,
    CARD_FILENAME,
    CARD_URL,
    CONF_REMOTE_ACCESS,
    DOMAIN,
    GAST_WLAN_SERVICE_INDEX,
    MANUFACTURER,
    MAX_FRIENDLY_NAME_LENGTH,
    MAX_PAIRING_MINUTES,
    MIN_PAIRING_MINUTES,
    PLATFORMS,
    SERVICE_GAST_WLAN_INFO,
    SERVICE_SET_WLAN_CHANNEL,
    SERVICE_GET_DNS_FILTER,
    SERVICE_CHANGE_DNS_FILTER,
    SERVICE_GET_WLAN_ENVIRONMENT,
    SERVICE_SCAN_WLAN_ENVIRONMENT,
    SERVICE_GET_DNS_SETTINGS,
    SERVICE_INSTALL_BLUEPRINTS,
    SERVICE_GET_ACCESS_PROFILE,
    SERVICE_LIST_ACCESS_PROFILES,
    SERVICE_SET_ACCESS_PROFILE,
    SERVICE_REBOOT_MESH,
    SERVICE_RESET_MESH_TOPOLOGY,
    SERVICE_SET_DEVICE_NAME,
    SERVICE_SET_DEVICE_NOTE,
    SERVICE_SET_DNS_SETTINGS,
    SERVICE_SET_MESH_HUB,
    SERVICE_SET_MESH_PARENT,
    SERVICE_SET_STATIC_IP,
    SERVICE_SET_INTERNET_ACCESS,
    SERVICE_SET_MAC_FILTER,
    SERVICE_START_PAIRING,
    SERVICE_UPDATE_OUI,
    SERVICE_WAKE_ON_LAN,
    URL_BASE,
    URL_BRAND,
    VERSION,
)
from .coordinator import FritzboxNetzwerkCoordinator
from .manual_topology import normalize_band
from .dns_settings import CHANGE_FIELDS, FIELD_MAP
from .hosts import normalize_mac
from .image_view import DeviceImageView
from .repeater import device_removable

# Beacontype -> "offenes Netz, kein Passwort noetig". Gespiegelt aus
# fritzconnection.lib.fritzwlan._BEACONTYPE_TO_QR_SECURITY (Version 1.15.1,
# siehe requirements in manifest.json) - dort nicht als oeffentliche API
# gedacht (fuehrender Unterstrich), darum hier eine eigene, auf das fuer
# diese Integration Noetige reduzierte Kopie statt eines Imports einer
# privaten Fremd-Funktion.
_OPEN_BEACON_TYPES: Final = frozenset({"None", "OWE", "OWETrans"})

_LOGGER = logging.getLogger(__name__)

type FritzboxNetzwerkConfigEntry = ConfigEntry[FritzboxNetzwerkCoordinator]

MAC_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_MAC): cv.string,
        vol.Optional(ATTR_NAME): cv.string,
        vol.Optional(ATTR_CONFIG_ENTRY): cv.string,
    }
)

INTERNET_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_MAC): cv.string,
        vol.Required(ATTR_BLOCKED_PARAM): cv.boolean,
        vol.Optional(ATTR_MINUTES): vol.All(vol.Coerce(int), vol.Range(min=1, max=10080)),
        vol.Optional(ATTR_CONFIG_ENTRY): cv.string,
    }
)

MAC_FILTER_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_ENABLED): cv.boolean,
        vol.Optional(ATTR_CONFIG_ENTRY): cv.string,
    }
)

PAIRING_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_MINUTES): vol.All(
            vol.Coerce(int), vol.Range(min=MIN_PAIRING_MINUTES, max=MAX_PAIRING_MINUTES)
        ),
        vol.Optional(ATTR_CONFIG_ENTRY): cv.string,
    }
)

SET_WLAN_CHANNEL_SCHEMA = vol.Schema(
    {
        vol.Required("band"): vol.All(cv.string, vol.In(["2.4", "5", "6"])),
        vol.Required("channel"): vol.All(vol.Coerce(int), vol.Range(min=1, max=233)),
        vol.Optional("radio", default=1): vol.All(vol.Coerce(int), vol.Range(min=1, max=2)),
        vol.Optional(ATTR_DRY_RUN, default=False): vol.Boolean(),
        vol.Optional(ATTR_CONFIG_ENTRY): cv.string,
    }
)

REBOOT_MESH_SCHEMA = vol.Schema({vol.Optional(ATTR_CONFIG_ENTRY): cv.string})

GAST_WLAN_INFO_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_CONFIG_ENTRY): cv.string,
        # Dienstnummer erzwingen, falls die automatische Erkennung danebenliegt.
        vol.Optional(ATTR_SERVICE): vol.All(vol.Coerce(int), vol.Range(min=1, max=4)),
    }
)

# Sammelmarkierung "reserviert" (Issue #22/#23).
MARK_RESERVED_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_IP_FILTER): cv.string,
        vol.Optional(ATTR_RESERVED, default=True): cv.boolean,
        vol.Optional(ATTR_DRY_RUN, default=False): cv.boolean,
        vol.Optional(ATTR_CONFIG_ENTRY): cv.string,
    }
)

# Nicht uebergebene Felder bleiben unveraendert; ein leerer Text loescht das Feld.
DEVICE_NOTE_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_MAC): cv.string,
        vol.Optional(ATTR_LABEL): cv.string,
        vol.Optional(ATTR_NOTE): cv.string,
        vol.Optional(ATTR_RESERVED): cv.boolean,
        vol.Optional(ATTR_LOST_IGNORE): cv.boolean,
        vol.Optional(ATTR_HIDDEN): cv.boolean,
        vol.Optional(ATTR_CONFIG_ENTRY): cv.string,
    }
)

UPDATE_OUI_SCHEMA = vol.Schema({vol.Optional(ATTR_CONFIG_ENTRY): cv.string})

# 2.2.0: manuelle Mesh-Zuordnung (nur Administratoren). Ohne "parent" gilt wieder die Erkennung.
def _band_value(value: Any) -> str:
    """Prueft das Funkband von ``set_mesh_parent`` (2.4, 5 oder 6; auch ``5.0`` und ``5 GHz``)."""
    band = normalize_band(value)
    if band is None:
        raise vol.Invalid("band muss 2.4, 5 oder 6 sein")
    return band


SET_MESH_PARENT_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_CHILD): cv.string,
        vol.Optional(ATTR_PARENT): vol.Any(None, cv.string),
        # 2.4.x, optional: Angaben zur Verbindung, die die Box nicht kennt (z. B. von einem Access Point).
        vol.Optional(ATTR_BAND): vol.Any(None, vol.All(_band_value)),
        vol.Optional(ATTR_SOURCE): vol.Any(None, vol.All(cv.string, vol.Length(max=40))),
        vol.Optional(ATTR_LINK_MBIT): vol.Any(None, vol.All(vol.Coerce(float), vol.Range(min=0, max=100000))),
        vol.Optional(ATTR_SIGNAL_DBM): vol.Any(None, vol.All(vol.Coerce(int), vol.Range(min=-120, max=0))),
        vol.Optional(ATTR_CONFIG_ENTRY): cv.string,
    }
)
SET_MESH_HUB_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_MAC): cv.string,
        vol.Required(ATTR_ENABLED): cv.boolean,
        vol.Optional(ATTR_CONFIG_ENTRY): cv.string,
    }
)
RESET_MESH_SCHEMA = vol.Schema({vol.Optional(ATTR_CONFIG_ENTRY): cv.string})
ADD_MESH_SWITCH_SCHEMA = vol.Schema(
    {vol.Required(ATTR_NAME): cv.string, vol.Optional(ATTR_CONFIG_ENTRY): cv.string}
)
REMOVE_MESH_SWITCH_SCHEMA = vol.Schema(
    {vol.Required(ATTR_SWITCH_ID): cv.string, vol.Optional(ATTR_CONFIG_ENTRY): cv.string}
)
SET_MESH_AP_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_CHILD): cv.string,
        vol.Required(ATTR_ENABLED): cv.boolean,
        vol.Optional(ATTR_CONFIG_ENTRY): cv.string,
    }
)

SET_MESH_PORT_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_CHILD): cv.string,
        vol.Optional(ATTR_PORT, default=""): cv.string,
        vol.Optional(ATTR_CONFIG_ENTRY): cv.string,
    }
)

INSTALL_BLUEPRINTS_SCHEMA = vol.Schema(
    {vol.Optional(ATTR_OVERWRITE, default=False): cv.boolean, vol.Optional(ATTR_CONFIG_ENTRY): cv.string}
)

LIST_PROFILES_SCHEMA = vol.Schema({vol.Optional(ATTR_CONFIG_ENTRY): cv.string})

GET_PROFILE_SCHEMA = vol.Schema(
    {vol.Required(ATTR_MAC): cv.string, vol.Optional(ATTR_CONFIG_ENTRY): cv.string}
)

SET_PROFILE_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_MAC): cv.string,
        vol.Required(ATTR_PROFILE): cv.string,
        vol.Optional(ATTR_MINUTES): vol.All(vol.Coerce(int), vol.Range(min=1, max=10080)),
        vol.Optional(ATTR_CONFIG_ENTRY): cv.string,
    }
)


GET_DNS_SCHEMA = vol.Schema({vol.Optional(ATTR_CONFIG_ENTRY): cv.string})


def _dns_field_validator(field: str) -> Any:
    kind = FIELD_MAP[field][2]
    return cv.boolean if kind == "bool" else cv.string


# Nicht uebergebene Felder bleiben unveraendert. Bei den "optionalen" Adressen
# (zweiter Server, Internet-DNS) loescht ein leerer Text den Eintrag.
SET_DNS_SCHEMA = vol.Schema(
    {
        **{vol.Optional(field): _dns_field_validator(field) for field in CHANGE_FIELDS},
        vol.Optional(ATTR_DRY_RUN, default=False): cv.boolean,
        vol.Optional(ATTR_CONFIG_ENTRY): cv.string,
    }
)


DNS_FILTER_SCHEMA = vol.Schema(
    {
        vol.Required("operation"): vol.In(
            ["settings", "update_lists", "add_list", "set_list", "remove_list", "add_domain", "remove_domain"]
        ),
        vol.Optional("enabled"): cv.boolean,
        vol.Optional("auto_update"): cv.boolean,
        vol.Optional("interval"): vol.All(vol.Coerce(int), vol.In([0, 28800, 86400, 604800, 2592000])),
        vol.Optional("url"): cv.string,
        vol.Optional("name"): cv.string,
        vol.Optional("list"): cv.string,
        vol.Optional("domain"): cv.string,
        vol.Optional("action"): vol.In(["allow", "deny"]),
        vol.Optional("comment"): cv.string,
        vol.Optional(ATTR_CONFIG_ENTRY): cv.string,
    }
)
SCAN_SCHEMA = vol.Schema({vol.Required("confirm"): vol.Equal(True), vol.Optional(ATTR_CONFIG_ENTRY): cv.string})
ENTRY_ONLY_SCHEMA = vol.Schema({vol.Optional(ATTR_CONFIG_ENTRY): cv.string})


# Ungenutzte Verbindungen entfernen (seit 2.0.2), siehe cleanup.py.
REMOVE_UNUSED_SCHEMA = vol.Schema(
    {
        vol.Optional(ATTR_DRY_RUN, default=False): cv.boolean,
        vol.Optional(ATTR_CONFIG_ENTRY): cv.string,
    }
)

# Feste IPv4-Adresse (experimentell): Pruefung gegen Doppelvergabe, siehe static_ip.py.
SET_STATIC_IP_SCHEMA = vol.Schema(
    {
        vol.Required(ATTR_MAC): cv.string,
        vol.Required("ip"): cv.string,
        vol.Optional(ATTR_DRY_RUN, default=False): cv.boolean,
        vol.Optional(ATTR_CONFIG_ENTRY): cv.string,
    }
)


async def async_setup_entry(
    hass: HomeAssistant, entry: FritzboxNetzwerkConfigEntry
) -> bool:
    """Richtet einen Konfigurationseintrag ein."""

    def _connect() -> FritzHosts:
        connection = create_connection(entry.data)
        return FritzHosts(fc=connection)

    # Ein Zaehler je Home-Assistant-Lauf: ueberlebt die Wiederholungen beim
    # Start, damit eine kurzzeitig ablehnende Box nicht sofort die erneute
    # Anmeldung ausloest (siehe auth_guard.py).
    guard: AuthFailureGuard = hass.data.setdefault(f"{DOMAIN}_auth_guard", AuthFailureGuard())

    try:
        fritz_hosts = await hass.async_add_executor_job(_connect)
    except (FritzSecurityError, FritzAuthorizationError) as err:
        count, give_up = guard.failure(entry.entry_id)
        if give_up:
            raise ConfigEntryAuthFailed(str(err)) from err
        raise ConfigEntryNotReady(
            f"FRITZ!Box hat die Anmeldung abgelehnt (Versuch {count} von "
            f"{AUTH_FAILURE_LIMIT}), neuer Versuch folgt: {err}"
        ) from err
    except (FritzConnectionException, RequestsConnectionError) as err:
        raise ConfigEntryNotReady(
            f"FRITZ!Box unter {entry.data[CONF_HOST]} nicht erreichbar: {err}"
        ) from err

    coordinator = FritzboxNetzwerkCoordinator(hass, entry, fritz_hosts, guard)
    await coordinator.async_load_last_seen()
    await coordinator.async_load_first_seen()
    await coordinator.async_load_traffic()
    await coordinator.async_load_volume()
    await coordinator.async_load_notes()
    await coordinator.async_load_topology()
    await coordinator.async_load_blocks()
    await coordinator.async_load_profile_reverts()
    await coordinator.async_load_oui()
    await coordinator.async_config_entry_first_refresh()
    entry.runtime_data = coordinator

    # Lief beim letzten Stopp ein Pairing (MAC-Filter zeitweise aus), wird es
    # hier fortgesetzt bzw. - bei abgelaufener Frist - sofort beendet.
    await coordinator.async_restore_pairing()
    entry.async_on_unload(coordinator.async_cancel_pairing_timer)

    # Das Hauptgeraet (die FRITZ!Box) schon vor den Plattformen anlegen: die
    # Repeater-Geraete haengen per ``via_device`` daran und brauchen es beim
    # Anlegen bereits in der Geraeteregistrierung.
    dr.async_get(hass).async_get_or_create(
        config_entry_id=entry.entry_id,
        identifiers={(DOMAIN, entry.entry_id)},
        manufacturer=MANUFACTURER,
        name=entry.title,
    )

    await _async_register_card(hass)
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    _async_register_services(hass)
    _async_update_remote_access_issue(hass, entry)

    # Optional: Katalog und Ausgangszustand ans Notification Center melden. Ohne
    # installiertes Notification Center bleibt das ohne Wirkung. Eine geaenderte
    # Option laedt den Eintrag neu (OptionsFlowWithReload), dabei laeuft das erneut.
    coordinator.async_nc_start()

    # Kein add_update_listener: der Neuladen bei Options-Aenderungen wird von
    # OptionsFlowWithReload (siehe config_flow.py) uebernommen. Beides zusammen
    # loest seit einer aktuellen Home-Assistant-Version einen Fehler aus
    # ("update listeners should not be used with OptionsFlowWithReload").
    return True


def _remote_access_issue_id(entry: FritzboxNetzwerkConfigEntry) -> str:
    return f"remote_access_no_tls_verification_{entry.entry_id}"


def _async_update_remote_access_issue(
    hass: HomeAssistant, entry: FritzboxNetzwerkConfigEntry
) -> None:
    """Legt bei aktivem Fernzugriff einen Reparaturhinweis an (Idee 15).

    ``fritzconnection`` prueft TLS-Zertifikate grundsaetzlich nicht
    (``verify=False``, siehe README "Zugriff auf eine entfernte FRITZ!Box",
    seit 1.6.2). Im lokalen Heimnetz ein akzeptiertes, geringes Risiko - beim
    Fernzugriff ueber das offene Internet aber ein hoeheres (potenziell
    Man-in-the-Middle). Bisher stand das nur im README; seit 1.6.3 zusaetzlich
    als sichtbarer, nicht automatisch behebbarer Hinweis unter Einstellungen >
    Reparaturen, solange der Fernzugriff eingeschaltet ist. Wird bei jedem
    Setup neu bewertet, damit ein spaeteres Abschalten (Optionen/Reconfigure
    loesen beide einen Neuladen aus) den Hinweis automatisch wieder entfernt.
    """
    issue_id = _remote_access_issue_id(entry)
    if entry.data.get(CONF_REMOTE_ACCESS):
        ir.async_create_issue(
            hass,
            DOMAIN,
            issue_id,
            is_fixable=False,
            is_persistent=False,
            severity=ir.IssueSeverity.WARNING,
            translation_key="remote_access_no_tls_verification",
            translation_placeholders={"host": entry.data.get(CONF_HOST, "")},
        )
    else:
        ir.async_delete_issue(hass, DOMAIN, issue_id)


async def async_unload_entry(
    hass: HomeAssistant, entry: FritzboxNetzwerkConfigEntry
) -> bool:
    """Entlaedt einen Konfigurationseintrag."""
    ir.async_delete_issue(hass, DOMAIN, _remote_access_issue_id(entry))
    unloaded = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unloaded:
        # 2.1.0 (Issue #35): die zur Wiederverwendung gemerkte Sitzung der Weboberflaeche
        # ordentlich beenden, damit sie nicht bis zum Zeitlimit der Box offen bleibt.
        coordinator = getattr(entry, "runtime_data", None)
        close = getattr(coordinator, "async_close_web_session", None)
        if close is not None:
            await close()
    if (
        unloaded
        and entry.disabled_by is not None
        and not hass.config_entries.async_loaded_entries(DOMAIN)
    ):
        # 2.1.1 (Issue #40): Wird die letzte Box deaktiviert, liefert Home Assistant die
        # Karten-Datei nicht mehr aus - die Lovelace-Ressource muss mit, sonst meldet der
        # Browser bei jedem Laden "Failed to load Lovelace resource". Ein Neuladen oder der
        # Neustart von Home Assistant laesst die Ressource unberuehrt (nur bei "deaktiviert").
        await _async_remove_lovelace_resource(hass)
    if unloaded and not hass.config_entries.async_loaded_entries(DOMAIN):
        for service in (
            SERVICE_SET_DEVICE_NAME,
            SERVICE_WAKE_ON_LAN,
            SERVICE_SET_INTERNET_ACCESS,
            SERVICE_SET_MAC_FILTER,
            SERVICE_START_PAIRING,
            SERVICE_REBOOT_MESH,
            SERVICE_GAST_WLAN_INFO,
            SERVICE_SET_WLAN_CHANNEL,
            SERVICE_GET_DNS_FILTER,
            SERVICE_CHANGE_DNS_FILTER,
            SERVICE_GET_WLAN_ENVIRONMENT,
            SERVICE_SCAN_WLAN_ENVIRONMENT,
            SERVICE_SET_DEVICE_NOTE,
            SERVICE_MARK_RESERVED,
            SERVICE_REMOVE_UNUSED,
            SERVICE_UPDATE_OUI,
            SERVICE_LIST_ACCESS_PROFILES,
            SERVICE_GET_ACCESS_PROFILE,
            SERVICE_SET_ACCESS_PROFILE,
            SERVICE_GET_DNS_SETTINGS,
            SERVICE_SET_DNS_SETTINGS,
            SERVICE_SET_MESH_PARENT,
            SERVICE_SET_MESH_HUB,
            SERVICE_RESET_MESH_TOPOLOGY,
            SERVICE_ADD_MESH_SWITCH,
            SERVICE_REMOVE_MESH_SWITCH,
            SERVICE_SET_MESH_AP,
    SERVICE_SET_MESH_PORT,
            SERVICE_SET_STATIC_IP,
            SERVICE_INSTALL_BLUEPRINTS,
        ):
            hass.services.async_remove(DOMAIN, service)
    return unloaded


async def async_remove_config_entry_device(
    hass: HomeAssistant, entry: FritzboxNetzwerkConfigEntry, device: dr.DeviceEntry
) -> bool:
    """Erlaubt das Loeschen verwaister Geraete in Home Assistant (Issue #45)."""
    coordinator = getattr(entry, "runtime_data", None)
    data = getattr(coordinator, "data", None)
    return device_removable(entry.entry_id, device.identifiers, data)


async def async_remove_entry(
    hass: HomeAssistant, entry: FritzboxNetzwerkConfigEntry
) -> None:
    """Raeumt beim Loeschen einer Box ihre Geraete-Fotos und bei der letzten die Kartenressource auf (Issue #40)."""
    # 2.2.0: Fotos dieser Box (<config>/fritzbox_netzwerk/images/<entry_id>) entfernen.
    images_dir = os.path.join(hass.config.path(USER_DATA_DIRNAME), IMAGES_DIRNAME, entry.entry_id)
    await hass.async_add_executor_job(shutil.rmtree, images_dir, True)
    others = [
        other
        for other in hass.config_entries.async_entries(DOMAIN)
        if other.entry_id != entry.entry_id and other.disabled_by is None
    ]
    if not others:
        await _async_remove_lovelace_resource(hass)


# ---------------------------------------------------------------------------
# Dashboard-Karte
# ---------------------------------------------------------------------------


async def _async_register_card(hass: HomeAssistant) -> None:
    """Stellt die Karten-Datei bereit und traegt sie als Ressource ein."""
    card_path = os.path.join(os.path.dirname(__file__), "www", CARD_FILENAME)
    if not os.path.exists(card_path):
        _LOGGER.warning("Karten-Datei %s nicht gefunden", card_path)
        return

    if URL_BASE not in hass.data.setdefault(f"{DOMAIN}_static_paths", set()):
        await hass.http.async_register_static_paths(
            [
                StaticPathConfig(
                    URL_BASE, os.path.join(os.path.dirname(__file__), "www"), False
                )
            ]
        )
        hass.data[f"{DOMAIN}_static_paths"].add(URL_BASE)

    # Das Symbol der Integration fuer die Titelzeile der Karte (nur Bilder aus brand/).
    brand_dir = os.path.join(os.path.dirname(__file__), "brand")
    if os.path.isdir(brand_dir) and URL_BRAND not in hass.data[f"{DOMAIN}_static_paths"]:
        await hass.http.async_register_static_paths(
            [StaticPathConfig(URL_BRAND, brand_dir, False)]
        )
        hass.data[f"{DOMAIN}_static_paths"].add(URL_BRAND)

    # 2.2.0: Geraetebilder (Abrufen/Hochladen/Entfernen) als angemeldeter Zugang.
    if "image_view" not in hass.data[f"{DOMAIN}_static_paths"]:
        hass.http.register_view(DeviceImageView(hass))
        hass.data[f"{DOMAIN}_static_paths"].add("image_view")

    await _async_ensure_lovelace_resource(hass)


async def _async_ensure_lovelace_resource(hass: HomeAssistant) -> None:
    """Traegt die Karte einmalig in die Lovelace-Ressourcen ein.

    Bewusst KEIN ``add_extra_js_url()`` zusaetzlich: ein Browser fuehrt
    eine Modul-URL nur einmal aus, ein doppelter Ladeweg laesst die Karte
    stumm scheitern. Ein vorhandener Eintrag wird aktualisiert statt
    dupliziert, damit der Versionsparameter den Browser-Cache umgeht.
    """
    versioned_url = f"{CARD_URL}?v={VERSION}"
    lovelace = hass.data.get("lovelace")
    if lovelace is None:
        _LOGGER.debug("Lovelace noch nicht geladen, Ressource nicht eingetragen")
        return

    resources = getattr(lovelace, "resources", None)
    if resources is None and isinstance(lovelace, dict):
        resources = lovelace.get("resources")
    if resources is None:
        return

    # Im YAML-Modus verwaltet der Nutzer die Ressourcen selbst.
    if getattr(resources, "store", None) is None:
        _LOGGER.info(
            "Lovelace laeuft im YAML-Modus. Bitte '%s' manuell als Modul-Ressource "
            "eintragen",
            versioned_url,
        )
        return

    if not getattr(resources, "loaded", False):
        await resources.async_load()
        resources.loaded = True

    for item in resources.async_items():
        url = str(item.get("url", ""))
        if url.split("?")[0] != CARD_URL:
            continue
        if url != versioned_url:
            await resources.async_update_item(item["id"], {"url": versioned_url})
            _LOGGER.debug("Lovelace-Ressource auf %s aktualisiert", versioned_url)
        return

    await resources.async_create_item({"res_type": "module", "url": versioned_url})
    _LOGGER.debug("Lovelace-Ressource %s angelegt", versioned_url)


async def _async_remove_lovelace_resource(hass: HomeAssistant) -> None:
    """Entfernt die Karte aus den Lovelace-Ressourcen (Gegenstueck zu ``_async_ensure_lovelace_resource``).

    Im YAML-Modus bleibt alles unberuehrt (dort verwaltet der Nutzer die Ressourcen selbst).
    Fehler werden nur protokolliert: das Aufraeumen darf Deaktivieren/Loeschen nie verhindern.
    """
    try:
        lovelace = hass.data.get("lovelace")
        if lovelace is None:
            return
        resources = getattr(lovelace, "resources", None)
        if resources is None and isinstance(lovelace, dict):
            resources = lovelace.get("resources")
        if resources is None or getattr(resources, "store", None) is None:
            return
        if not getattr(resources, "loaded", False):
            await resources.async_load()
            resources.loaded = True
        for item in list(resources.async_items()):
            if str(item.get("url", "")).split("?")[0] == CARD_URL:
                await resources.async_delete_item(item["id"])
                _LOGGER.debug("Lovelace-Ressource %s entfernt", item.get("url"))
    except Exception:  # noqa: BLE001 - reines Aufraeumen, darf nie scheitern lassen
        _LOGGER.debug("Lovelace-Ressource konnte nicht entfernt werden", exc_info=True)


# ---------------------------------------------------------------------------
# Dienste
# ---------------------------------------------------------------------------


def _async_register_services(hass: HomeAssistant) -> None:
    """Meldet die Dienste an (einmalig, unabhaengig von der Anzahl der Boxen)."""

    def _resolve_coordinator(call_data: Mapping[str, Any]) -> FritzboxNetzwerkCoordinator:
        """Liefert die FRITZ!Box, auf die sich ein Dienstaufruf bezieht.

        Ohne das optionale Feld ``config_entry`` wirkt der Dienst wie bisher
        (vor 1.6.3) auf die zuerst geladene Box - das deckt weiterhin den
        Normalfall (eine Box) ab, ohne bestehende Automationen/Skripte zu
        brechen. Erst mit mehreren eingerichteten Boxen (Idee 14 aus
        feature-ideen.md) wird das Feld gebraucht, um gezielt eine davon
        anzusprechen.
        """
        entries = hass.config_entries.async_loaded_entries(DOMAIN)
        if not entries:
            raise HomeAssistantError("Keine eingerichtete FRITZ!Box gefunden")

        entry_id = call_data.get(ATTR_CONFIG_ENTRY)
        if not entry_id:
            return entries[0].runtime_data

        for entry in entries:
            if entry.entry_id == entry_id:
                return entry.runtime_data
        raise HomeAssistantError(
            f"Keine geladene FRITZ!Box mit config_entry '{entry_id}' gefunden. "
            "Zur Auswahl stehen: "
            + ", ".join(f"{entry.title} ({entry.entry_id})" for entry in entries)
        )

    async def _handle_set_device_name(call: ServiceCall) -> None:
        """Setzt die Bezeichnung (X_AVM-DE_FriendlyName) eines Geraets.

        Bewusst NICHT ``X_AVM-DE_SetHostNameByMACAddress`` (das setzt den
        technischen DNS-Hostnamen; laut AVMs TR-064-Beschreibung sind dort
        nur ASCII-Buchstaben und -Ziffern erlaubt - kein Leerzeichen, Punkt
        oder Sonderzeichen, sonst UPnPError 402 "Invalid Args"). Angezeigt
        wird in der Karte und in ``name_writeable`` ohnehin die
        ``X_AVM-DE_FriendlyName`` (siehe ``hosts.display_name()`` und
        ``X_AVM-DE_FriendlyNameIsWriteable``); dieser Dienst schreibt jetzt
        genau dorthin. Laut AVM 1-64 Zeichen, keine dokumentierte
        Zeichenbeschraenkung.
        """
        coordinator = _resolve_coordinator(call.data)
        mac = normalize_mac(call.data[ATTR_MAC])
        name = call.data.get(ATTR_NAME, "")
        if not name:
            raise HomeAssistantError("Es wurde kein neuer Name uebergeben")
        if len(name) > MAX_FRIENDLY_NAME_LENGTH:
            raise HomeAssistantError(
                f"Der Name ist zu lang ({len(name)} Zeichen) - die FRITZ!Box "
                f"erlaubt hoechstens {MAX_FRIENDLY_NAME_LENGTH} Zeichen."
            )

        def _rename() -> None:
            coordinator.fritz_hosts.fc.call_action(
                "Hosts1",
                "X_AVM-DE_SetFriendlyNameByMAC",
                arguments={
                    "NewMACAddress": mac,
                    "NewX_AVM-DE_FriendlyName": name,
                },
            )

        try:
            await hass.async_add_executor_job(_rename)
        except FritzAuthorizationError as err:
            raise HomeAssistantError(
                "Umbenennen abgelehnt (fehlende Rechte). Das FRITZ!Box-Benutzerkonto "
                "der Integration braucht dafuer das Zugriffsrecht 'App' - unter "
                "FRITZ!Box-Oberflaeche > System > FRITZ!Box-Benutzer pruefen."
            ) from err
        except FritzConnectionException as err:
            raise HomeAssistantError(
                f"Umbenennen von {mac} fehlgeschlagen: {err}"
            ) from err
        await coordinator.async_request_refresh()

    async def _handle_wake_on_lan(call: ServiceCall) -> None:
        coordinator = _resolve_coordinator(call.data)
        mac = normalize_mac(call.data[ATTR_MAC])

        def _wake() -> None:
            coordinator.fritz_hosts.fc.call_action(
                "Hosts1", "X_AVM-DE_WakeOnLANByMACAddress", NewMACAddress=mac
            )

        try:
            await hass.async_add_executor_job(_wake)
        except FritzConnectionException as err:
            raise HomeAssistantError(
                f"Aufwecken von {mac} fehlgeschlagen: {err}"
            ) from err

    async def _handle_set_internet_access(call: ServiceCall) -> None:
        """Sperrt oder erlaubt den Internetzugang eines Geraets (optional mit Frist)."""
        await _resolve_coordinator(call.data).async_set_internet_access(
            call.data[ATTR_MAC],
            bool(call.data[ATTR_BLOCKED_PARAM]),
            call.data.get(ATTR_MINUTES),
        )

    async def _handle_set_mac_filter(call: ServiceCall) -> None:
        """Schaltet den WLAN-MAC-Filter dauerhaft an oder aus."""
        await _resolve_coordinator(call.data).async_set_mac_filter(call.data[ATTR_ENABLED])

    async def _handle_start_pairing(call: ServiceCall) -> None:
        """Schaltet den MAC-Filter fuer einige Minuten aus (Pairing)."""
        await _resolve_coordinator(call.data).async_start_pairing(call.data.get(ATTR_MINUTES))

    async def _handle_reboot_mesh(call: ServiceCall) -> None:
        """Startet Repeater und FRITZ!Box neu (Repeater zuerst)."""
        await _resolve_coordinator(call.data).async_reboot_mesh()

    async def _handle_gast_wlan_info(call: ServiceCall) -> dict[str, Any]:
        """Liefert SSID, Status und einen QR-Code fuers Gast-WLAN (Idee 11).

        Gibt die Zugangsdaten AUSSCHLIESSLICH als Dienst-Rueckgabe zurueck
        (``SupportsResponse.ONLY``) - sie landen damit nie in einem
        Sensor-Attribut oder im Verlauf. Das ist eine ausdrueckliche Vorgabe
        aus feature-ideen.md zu dieser Idee: "Der Schluessel darf nur in der
        Karte erscheinen, nicht in Sensor-Attributen/Verlauf." Dienst-
        Rueckgaben durchlaufen den Recorder nicht, im Unterschied zu
        Entitaets-Zustaenden/-Attributen.

        Der QR-Code wird mit der bereits in ``fritzconnection`` (Version
        1.15.1, ``lib.fritzwlan.FritzWLAN.get_wifi_qr_code``) eingebauten
        Funktion erzeugt, die intern ``segno`` nutzt - belegt per Quelltext
        und an echten Beispielen (verschiedene SSIDs/Passwoerter, auch mit
        Sonderzeichen wie ``;``/``\\``/``:`` sowie ein offenes Netz ohne
        Passwort) mit ``zbarimg`` erfolgreich rueckdekodiert. Dieser Dienst
        schreibt also KEINEN eigenen QR-Code-Generator, sondern verlaesst
        sich auf die bereits getestete, gepinnte Bibliothek.
        """
        coordinator = _resolve_coordinator(call.data)
        wlan = (coordinator.data or {}).get("wlan") or {}
        if f"wlan{GAST_WLAN_SERVICE_INDEX}" not in wlan:
            raise HomeAssistantError(
                "Diese FRITZ!Box bietet kein separates Gast-WLAN (Dienst "
                f"WLANConfiguration{GAST_WLAN_SERVICE_INDEX} wurde nicht "
                "gefunden)."
            )

        def _fetch() -> dict[str, Any]:
            # 2.5.0: Den Dienst bestimmt allein die Integration (Erkennung oder die Option
            # "Gast-WLAN-Dienst", nur fuer Administratoren). ``service`` aus alten Skripten
            # wird nur noch akzeptiert, wenn er genau diesem Dienst entspricht.
            service = coordinator.guest_network_service()
            wanted = call.data.get(ATTR_SERVICE)
            if wanted and wanted != service:
                raise HomeAssistantError(
                    f"Dienst {wanted} ist nicht das Gast-WLAN. Der Parameter 'service' entfaellt; "
                    "eine andere Nummer waehlst du in den Optionen unter 'Gast-WLAN-Dienst'."
                )
            guest = FritzWLAN(fc=coordinator.fritz_hosts.fc, service=service)
            info = guest.get_info()
            enabled = bool(info.get("NewEnable"))
            ssid = str(info.get("NewSSID") or "")
            offen = str(info.get("NewBeaconType") or "") in _OPEN_BEACON_TYPES
            password = None if offen else guest.get_password()

            qr_code_svg_base64 = None
            try:
                stream = guest.get_wifi_qr_code(kind="svg", scale=6, border=1)
            except AttributeError as err:
                # Laut fritzconnection-Quelltext der erwartete Fehler, wenn
                # segno (siehe manifest.json) ausnahmsweise doch fehlt.
                raise HomeAssistantError(
                    "Das Python-Paket 'segno' fehlt - es wird fuer den "
                    "QR-Code benoetigt und sollte mit der Integration "
                    "automatisch installiert worden sein. Bitte Home "
                    "Assistant neu starten; hilft das nicht, die "
                    "Integration einmal entfernen und neu einrichten."
                ) from err
            else:
                qr_code_svg_base64 = base64.b64encode(stream.read()).decode("ascii")

            return {
                "dienst": service,
                "ssid": ssid,
                "eingeschaltet": enabled,
                "offen": offen,
                "passwort": password,
                "qr_code_svg_base64": qr_code_svg_base64,
            }

        try:
            return await hass.async_add_executor_job(_fetch)
        except FritzServiceError as err:
            raise HomeAssistantError(
                "Diese FRITZ!Box stellt die Gast-WLAN-Zugangsdaten ueber "
                f"TR-064 nicht wie erwartet bereit: {err}"
            ) from err
        except FritzConnectionException as err:
            raise HomeAssistantError(
                f"Gast-WLAN-Zugangsdaten konnten nicht gelesen werden: {err}"
            ) from err

    async def _handle_set_device_note(call: ServiceCall) -> None:
        """Setzt Etikett, Notiz und "reserviert"-Markierung eines Geraets (Idee 3).

        Nur in Home Assistant gespeichert - die FRITZ!Box wird nicht
        angesprochen. Nicht uebergebene Felder bleiben unveraendert; ein
        leerer Text loescht das jeweilige Feld.
        """
        coordinator = _resolve_coordinator(call.data)
        await coordinator.async_set_note(
            call.data[ATTR_MAC],
            label=call.data.get(ATTR_LABEL),
            note=call.data.get(ATTR_NOTE),
            reserved=call.data.get(ATTR_RESERVED),
            lost_ignore=call.data.get(ATTR_LOST_IGNORE),
            hidden=call.data.get(ATTR_HIDDEN),
        )

    async def _handle_set_mesh_parent(call: ServiceCall) -> dict[str, Any]:
        """Haengt ein Geraet unter eine Station der Mesh-Gruppe (nur in Home Assistant gespeichert)."""
        return await _resolve_coordinator(call.data).async_set_mesh_parent(
            call.data[ATTR_CHILD],
            call.data.get(ATTR_PARENT),
            band=call.data.get(ATTR_BAND),
            source=call.data.get(ATTR_SOURCE),
            link_mbit=call.data.get(ATTR_LINK_MBIT),
            signal_dbm=call.data.get(ATTR_SIGNAL_DBM),
        )

    async def _handle_set_mesh_hub(call: ServiceCall) -> dict[str, Any]:
        """Erklaert ein Geraet zur Zwischenstation (z. B. kaskadierte FRITZ!Box) oder nimmt es zurueck."""
        return await _resolve_coordinator(call.data).async_set_mesh_hub(
            call.data[ATTR_MAC], bool(call.data[ATTR_ENABLED])
        )

    async def _handle_reset_mesh(call: ServiceCall) -> None:
        """Verwirft alle manuellen Mesh-Zuordnungen."""
        await _resolve_coordinator(call.data).async_reset_mesh_topology()

    async def _handle_add_mesh_switch(call: ServiceCall) -> dict[str, Any]:
        """Legt einen Switch ohne eigene Adresse an (Issue #46)."""
        return await _resolve_coordinator(call.data).async_add_mesh_switch(call.data[ATTR_NAME])

    async def _handle_remove_mesh_switch(call: ServiceCall) -> None:
        await _resolve_coordinator(call.data).async_remove_mesh_switch(call.data[ATTR_SWITCH_ID])

    async def _handle_set_mesh_ap(call: ServiceCall) -> dict[str, Any]:
        return await _resolve_coordinator(call.data).async_set_mesh_ap(
            call.data[ATTR_CHILD], bool(call.data[ATTR_ENABLED])
        )

    async def _handle_set_mesh_port(call: ServiceCall) -> dict[str, Any]:
        return await _resolve_coordinator(call.data).async_set_mesh_port(
            call.data[ATTR_CHILD], call.data.get(ATTR_PORT, "")
        )

    async def _handle_mark_reserved(call: ServiceCall) -> dict[str, Any]:
        """Markiert viele Geraete (IP-Muster) auf einmal als "reserviert" (Issue #22/#23).

        Nur in Home Assistant gespeichert - die FRITZ!Box wird nicht angesprochen.
        """
        return await _resolve_coordinator(call.data).async_mark_reserved(
            call.data[ATTR_IP_FILTER],
            bool(call.data.get(ATTR_RESERVED, True)),
            bool(call.data.get(ATTR_DRY_RUN, False)),
        )

    async def _handle_update_oui(call: ServiceCall) -> dict[str, Any]:
        """Aktualisiert die Herstellerliste aus den IEEE-Registern (Idee 4b)."""
        counts = await _resolve_coordinator(call.data).async_update_oui()
        return {"eintraege": counts, "gesamt": sum(counts.values())}

    async def _handle_list_profiles(call: ServiceCall) -> dict[str, Any]:
        """Listet die Zugangsprofile der Kindersicherung."""
        profiles = await _resolve_coordinator(call.data).async_list_access_profiles()
        return {"profile": profiles}

    async def _handle_get_profile(call: ServiceCall) -> dict[str, Any]:
        """Liefert das aktuelle Zugangsprofil eines Geraets."""
        return await _resolve_coordinator(call.data).async_get_access_profile(call.data[ATTR_MAC])

    async def _handle_set_profile(call: ServiceCall) -> dict[str, Any]:
        """Weist einem Geraet ein Zugangsprofil zu, optional mit Frist."""
        return await _resolve_coordinator(call.data).async_set_access_profile(
            call.data[ATTR_MAC], call.data[ATTR_PROFILE], call.data.get(ATTR_MINUTES)
        )

    async def _handle_get_dns_filter(call: ServiceCall) -> dict[str, Any]:
        return await _resolve_coordinator(call.data).async_get_dns_filter()

    async def _handle_change_dns_filter(call: ServiceCall) -> dict[str, Any]:
        data = {k: v for k, v in call.data.items() if k not in ("operation", ATTR_CONFIG_ENTRY)}
        return await _resolve_coordinator(call.data).async_change_dns_filter(call.data["operation"], data)

    async def _handle_get_wlan_environment(call: ServiceCall) -> dict[str, Any]:
        return await _resolve_coordinator(call.data).async_wlan_environment()

    async def _handle_scan_wlan_environment(call: ServiceCall) -> dict[str, Any]:
        return await _resolve_coordinator(call.data).async_scan_wlan_environment()

    async def _handle_get_dns(call: ServiceCall) -> dict[str, Any]:
        """Liest die DNS-Einstellungen der Box (nur lesend)."""
        return await _resolve_coordinator(call.data).async_get_dns_settings()

    async def _handle_set_dns(call: ServiceCall) -> dict[str, Any]:
        """Aendert DNS-Einstellungen der Box (Option noetig)."""
        changes = {field: call.data[field] for field in CHANGE_FIELDS if field in call.data}
        return await _resolve_coordinator(call.data).async_set_dns_settings(
            changes, bool(call.data.get(ATTR_DRY_RUN, False))
        )

    async def _handle_set_static_ip(call: ServiceCall) -> dict[str, Any]:
        """Setzt eine feste IPv4-Adresse fuer ein Geraet (experimentell, Option noetig)."""
        return await _resolve_coordinator(call.data).async_set_static_ip(
            call.data[ATTR_MAC], call.data["ip"], bool(call.data.get(ATTR_DRY_RUN, False))
        )

    async def _handle_set_wlan_channel(call: ServiceCall) -> dict[str, Any]:
        """Setzt den Funkkanal eines Bandes (Issue #49, experimentell, Option noetig)."""
        return await _resolve_coordinator(call.data).async_set_wlan_channel(
            call.data["band"],
            call.data["channel"],
            call.data.get("radio", 1),
            bool(call.data.get(ATTR_DRY_RUN, False)),
        )

    async def _handle_remove_unused(call: ServiceCall) -> dict[str, Any]:
        """Entfernt die ungenutzten Verbindungen der Box (Option noetig)."""
        return await _resolve_coordinator(call.data).async_remove_unused_connections(
            bool(call.data.get(ATTR_DRY_RUN, False))
        )

    async def _handle_install_blueprints(call: ServiceCall) -> dict[str, Any]:
        """Kopiert die mitgelieferten Blueprints in das Konfigurationsverzeichnis."""
        return await _resolve_coordinator(call.data).async_install_blueprints(
            bool(call.data.get(ATTR_OVERWRITE, False))
        )

    # 2.5.0 (Sicherheitsmeldung zu 2.4.2): Nur Lesendes ohne Zugangsdaten steht allen offen.
    for name, handler, schema, response in (
        (SERVICE_LIST_ACCESS_PROFILES, _handle_list_profiles, LIST_PROFILES_SCHEMA, SupportsResponse.ONLY),
        (SERVICE_GET_ACCESS_PROFILE, _handle_get_profile, GET_PROFILE_SCHEMA, SupportsResponse.ONLY),
        (SERVICE_GET_DNS_SETTINGS, _handle_get_dns, GET_DNS_SCHEMA, SupportsResponse.ONLY),
    ):
        if not hass.services.has_service(DOMAIN, name):
            hass.services.async_register(
                DOMAIN, name, handler, schema=schema, supports_response=response
            )

    # Alles, was die Box oder Home Assistant aendert, etwas sendet oder ein WLAN-Passwort
    # herausgibt, ist Administratoren vorbehalten. Automationen ohne Benutzer laufen weiter.
    # (2.2.0: auch die manuelle Mesh-Zuordnung.)
    for name, handler, schema, response in (
        (SERVICE_GAST_WLAN_INFO, _handle_gast_wlan_info, GAST_WLAN_INFO_SCHEMA, SupportsResponse.ONLY),
        (SERVICE_SET_INTERNET_ACCESS, _handle_set_internet_access, INTERNET_SCHEMA, SupportsResponse.NONE),
        (SERVICE_SET_MAC_FILTER, _handle_set_mac_filter, MAC_FILTER_SCHEMA, SupportsResponse.NONE),
        (SERVICE_START_PAIRING, _handle_start_pairing, PAIRING_SCHEMA, SupportsResponse.NONE),
        (SERVICE_REBOOT_MESH, _handle_reboot_mesh, REBOOT_MESH_SCHEMA, SupportsResponse.NONE),
        (SERVICE_SET_ACCESS_PROFILE, _handle_set_profile, SET_PROFILE_SCHEMA, SupportsResponse.OPTIONAL),
        (SERVICE_SET_DNS_SETTINGS, _handle_set_dns, SET_DNS_SCHEMA, SupportsResponse.OPTIONAL),
        (SERVICE_SET_STATIC_IP, _handle_set_static_ip, SET_STATIC_IP_SCHEMA, SupportsResponse.OPTIONAL),
        (SERVICE_SET_WLAN_CHANNEL, _handle_set_wlan_channel, SET_WLAN_CHANNEL_SCHEMA, SupportsResponse.OPTIONAL),
        (SERVICE_GET_DNS_FILTER, _handle_get_dns_filter, ENTRY_ONLY_SCHEMA, SupportsResponse.ONLY),
        (SERVICE_CHANGE_DNS_FILTER, _handle_change_dns_filter, DNS_FILTER_SCHEMA, SupportsResponse.OPTIONAL),
        (SERVICE_GET_WLAN_ENVIRONMENT, _handle_get_wlan_environment, ENTRY_ONLY_SCHEMA, SupportsResponse.ONLY),
        (SERVICE_SCAN_WLAN_ENVIRONMENT, _handle_scan_wlan_environment, SCAN_SCHEMA, SupportsResponse.OPTIONAL),
        (SERVICE_SET_DEVICE_NAME, _handle_set_device_name, MAC_SCHEMA, SupportsResponse.NONE),
        (SERVICE_WAKE_ON_LAN, _handle_wake_on_lan, MAC_SCHEMA, SupportsResponse.NONE),
        (SERVICE_SET_DEVICE_NOTE, _handle_set_device_note, DEVICE_NOTE_SCHEMA, SupportsResponse.NONE),
        (SERVICE_MARK_RESERVED, _handle_mark_reserved, MARK_RESERVED_SCHEMA, SupportsResponse.OPTIONAL),
        (SERVICE_UPDATE_OUI, _handle_update_oui, UPDATE_OUI_SCHEMA, SupportsResponse.OPTIONAL),
        (SERVICE_INSTALL_BLUEPRINTS, _handle_install_blueprints, INSTALL_BLUEPRINTS_SCHEMA, SupportsResponse.OPTIONAL),
        (SERVICE_REMOVE_UNUSED, _handle_remove_unused, REMOVE_UNUSED_SCHEMA, SupportsResponse.OPTIONAL),
        (SERVICE_SET_MESH_PARENT, _handle_set_mesh_parent, SET_MESH_PARENT_SCHEMA, SupportsResponse.OPTIONAL),
        (SERVICE_SET_MESH_HUB, _handle_set_mesh_hub, SET_MESH_HUB_SCHEMA, SupportsResponse.OPTIONAL),
        (SERVICE_RESET_MESH_TOPOLOGY, _handle_reset_mesh, RESET_MESH_SCHEMA, SupportsResponse.NONE),
        (SERVICE_ADD_MESH_SWITCH, _handle_add_mesh_switch, ADD_MESH_SWITCH_SCHEMA, SupportsResponse.OPTIONAL),
        (SERVICE_REMOVE_MESH_SWITCH, _handle_remove_mesh_switch, REMOVE_MESH_SWITCH_SCHEMA, SupportsResponse.NONE),
        (SERVICE_SET_MESH_PORT, _handle_set_mesh_port, SET_MESH_PORT_SCHEMA, SupportsResponse.OPTIONAL),
        (SERVICE_SET_MESH_AP, _handle_set_mesh_ap, SET_MESH_AP_SCHEMA, SupportsResponse.OPTIONAL),
    ):
        if not hass.services.has_service(DOMAIN, name):
            async_register_admin_service(
                hass, DOMAIN, name, handler, schema, supports_response=response
            )
