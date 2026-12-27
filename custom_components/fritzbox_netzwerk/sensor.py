# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 2fc6905f22028a38a594b7c5cef2ebbae28e80cf6e566c4706dce26790c35798
"""Sensoren der Integration fritzbox_netzwerk."""

from __future__ import annotations

from datetime import timedelta
from typing import TYPE_CHECKING, Any

from homeassistant.components.sensor import (
    SensorDeviceClass,
    SensorEntity,
    SensorStateClass,
)
from homeassistant.const import (
    PERCENTAGE,
    CONF_HOST,
    EntityCategory,
    UnitOfDataRate,
    UnitOfInformation,
    UnitOfTemperature,
)
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity
from homeassistant.util import dt as dt_util
from homeassistant.util import slugify

from .const import (
    ATTR_ACTIVE,
    ATTR_ADDRESS_SOURCE_SCAN,
    ATTR_ADDRESS_SOURCE_STATE,
    ATTR_BLOCKED,
    ATTR_GUESTS,
    ATTR_HOSTS,
    ATTR_INACTIVE,
    ATTR_LAST_SCAN,
    ATTR_STATIC,
    ATTR_TOTAL,
    ATTR_UPDATES,
    CONF_IP_RANGES,
    DEFAULT_IP_RANGES,
    DOMAIN,
    MANUFACTURER,
    VERSION,
)
from .coordinator import FritzboxNetzwerkCoordinator
from .hosts import (
    BAND_2_4,
    BAND_5,
    BAND_6,
    count_band,
    count_ip_range,
    dhcp_pool_usage,
    mac_key,
    mesh_summary,
    normalize_mac,
    parse_ip_ranges,
    slowest_mesh_link,
)
from .repeater import (
    find_repeater,
    repeater_device_info,
    repeater_hosts,
    repeater_identifier,
    repeaters_enabled,
    via_device_info,
)

if TYPE_CHECKING:
    from . import FritzboxNetzwerkConfigEntry


async def async_setup_entry(
    hass: HomeAssistant,
    entry: FritzboxNetzwerkConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Legt die Sensoren an."""
    coordinator = entry.runtime_data
    async_add_entities(
        [
            FritzboxNetzwerkGeraeteSensor(coordinator, entry),
            # Seit 2.0.3 (Issue #34): Gesamtzahl aller bekannten Geraete - dieselbe
            # Zahl wie "Geraete gesamt" unter Heimnetz in der Karte.
            FritzboxNetzwerkKennzahlSensor(coordinator, entry, "total", "geraete_gesamt"),
            FritzboxNetzwerkKennzahlSensor(coordinator, entry, "updates", "updates"),
            FritzboxNetzwerkKennzahlSensor(coordinator, entry, "blocked", "gesperrt"),
            # Down/Up: aktuelle Rate (kByte/s) und Leitungs-Sync-Rate (Mbit/s).
            FritzboxNetzwerkRateSensor(
                coordinator, entry, "down_rate", "download",
                UnitOfDataRate.KILOBYTES_PER_SECOND, "mdi:download",
            ),
            FritzboxNetzwerkRateSensor(
                coordinator, entry, "up_rate", "upload",
                UnitOfDataRate.KILOBYTES_PER_SECOND, "mdi:upload",
            ),
            FritzboxNetzwerkRateSensor(
                coordinator, entry, "down_max", "download_max",
                UnitOfDataRate.MEGABITS_PER_SECOND, "mdi:download-network",
            ),
            FritzboxNetzwerkRateSensor(
                coordinator, entry, "up_max", "upload_max",
                UnitOfDataRate.MEGABITS_PER_SECOND, "mdi:upload-network",
            ),
            # Seit 1.6.2: externe IP und Online-Zeit der Internetverbindung
            # (Standard-TR-064, derselbe Dienst wie die Down-/Upload-Raten).
            FritzboxNetzwerkExternalIpSensor(coordinator, entry),
            FritzboxNetzwerkExternalIpv6Sensor(coordinator, entry),
            FritzboxNetzwerkOnlineSinceSensor(coordinator, entry),
        ]
        # Idee 7 aus feature-ideen.md: ein Zaehler je benanntem IP-Bereich aus
        # den Integrationsoptionen, z. B. "Drucker online: 2 von 3". Ohne
        # konfigurierte Bereiche entsteht kein einziger dieser Sensoren.
        + [
            FritzboxNetzwerkIpRangeSensor(coordinator, entry, ip_range)
            for ip_range in parse_ip_ranges(
                entry.options.get(CONF_IP_RANGES, DEFAULT_IP_RANGES)
            )
        ]
    )

    # Seit 2.0.2: Zaehler "Verlorene Geraete" - nur mit eingeschalteter Funktion
    # (Option "verloren nach N Tagen" > 0; eine Aenderung laedt die Integration neu).
    if coordinator.lost_after_days > 0:
        async_add_entities([FritzboxNetzwerkKennzahlSensor(coordinator, entry, "lost", "verloren")])

    # 2.5.0 (experimentell): blockierte DNS-Anfragen, nur mit der DNS-Option.
    if coordinator.dns_write_enabled:
        async_add_entities([FritzboxNetzwerkDnsBlockedSensor(coordinator, entry)])

    # Idee 21: CPU/RAM/Temperatur aus der Weboberflaeche - nur
    # auf ausdruecklichen Wunsch (Option), siehe webui.py.
    if coordinator.system_stats_enabled:
        async_add_entities(
            [
                FritzboxNetzwerkSystemSensor(coordinator, entry, "cpu", "cpu_auslastung", "mdi:cpu-64-bit", PERCENTAGE),
                FritzboxNetzwerkSystemSensor(coordinator, entry, "ram", "ram_auslastung", "mdi:memory", PERCENTAGE),
                FritzboxNetzwerkSystemSensor(
                    coordinator, entry, "temperature", "cpu_temperatur", "mdi:thermometer", UnitOfTemperature.CELSIUS
                ),
            ]
        )

    # Seit 2.3.6 (experimentell, Wunsch aus den Rueckmeldungen): Download und Upload des
    # laufenden Monats aus den TR-064-Zaehlern der Box (ohne Weboberflaeche, siehe volume.py).
    # Ohne WAN-Dienst (z. B. Access-Point-Modus) bleiben sie "nicht verfuegbar".
    async_add_entities(
        [
            FritzboxNetzwerkVolumeSensor(coordinator, entry, "down"),
            FritzboxNetzwerkVolumeSensor(coordinator, entry, "up"),
        ]
    )

    # Seit 2.0.0b3 (experimentell): Datenverbrauch je Geraet - Status, Summe und
    # groesster Verbraucher sofort, je Geraet "7 Tage" und "heute" erst, wenn
    # fuer das Geraet Messwerte vorliegen (siehe traffic.py).
    if coordinator.traffic_enabled:
        async_add_entities(
            [
                FritzboxNetzwerkTrafficStatusSensor(coordinator, entry),
                FritzboxNetzwerkTrafficTotalSensor(coordinator, entry),
                FritzboxNetzwerkTrafficTopSensor(coordinator, entry),
            ]
        )
        traffic_known: set[str] = set()

        @callback
        def _add_traffic_devices() -> None:
            new: list[SensorEntity] = []
            for host in (coordinator.data or {}).get("hosts", []):
                key = mac_key(host.get("mac"))
                if (
                    not key
                    or key in traffic_known
                    or host.get("mac_synthetic")
                    or host.get("traffic_week") is None
                ):
                    continue
                traffic_known.add(key)
                new.append(FritzboxNetzwerkTrafficDeviceSensor(coordinator, entry, host["mac"], "week"))
                new.append(FritzboxNetzwerkTrafficDeviceSensor(coordinator, entry, host["mac"], "today"))
            if new:
                async_add_entities(new)

        _add_traffic_devices()
        entry.async_on_unload(coordinator.async_add_listener(_add_traffic_devices))

    # Idee 7 aus feature-ideen.md: Zaehler "WLAN 2,4 GHz" / "WLAN 5 GHz" - nur
    # sinnvoll, wenn das Funkband ueberhaupt erfasst wird (siehe
    # coordinator.track_wlan_band), sonst waere jeder Zaehler immer 0.
    if coordinator.track_wlan_band:
        async_add_entities(
            [
                FritzboxNetzwerkBandSensor(coordinator, entry, BAND_2_4),
                FritzboxNetzwerkBandSensor(coordinator, entry, BAND_5),
            ]
        )
        # 6-GHz-WLAN ist (Stand 2026) noch selten; der Sensor entsteht erst,
        # sobald tatsaechlich ein Geraet in diesem Band auftaucht - wie beim
        # Mesh-Sensor unten, damit nicht jede Installation einen dauerhaft
        # leeren 6-GHz-Zaehler bekommt.
        band6_added = False

        @callback
        def _add_band6() -> None:
            nonlocal band6_added
            if band6_added:
                return
            hosts = (coordinator.data or {}).get("hosts", [])
            if not any(host.get("band") == BAND_6 for host in hosts):
                return
            band6_added = True
            async_add_entities([FritzboxNetzwerkBandSensor(coordinator, entry, BAND_6)])

        _add_band6()
        entry.async_on_unload(coordinator.async_add_listener(_add_band6))

    # Idee 8 aus feature-ideen.md: Belegung des DHCP-Bereichs. Der Bereich
    # steht erst nach dem ersten erfolgreichen ``LANHostConfigManagement1``-
    # Abruf fest (siehe coordinator._dhcp_pool_due) - deshalb wie beim
    # Mesh-Sensor erst dynamisch ergaenzen, statt mit einem dauerhaft
    # "nicht verfuegbaren" Sensor zu starten.
    pool_added = False

    @callback
    def _add_dhcp_pool() -> None:
        nonlocal pool_added
        if pool_added or coordinator.dhcp_pool is None:
            return
        pool_added = True
        async_add_entities([FritzboxNetzwerkDhcpPoolSensor(coordinator, entry)])

    _add_dhcp_pool()
    entry.async_on_unload(coordinator.async_add_listener(_add_dhcp_pool))

    # Idee 5 aus feature-ideen.md: "Schwaechstes Geraet" - entsteht erst,
    # sobald ueberhaupt ein Geraet eine bekannte Mesh-Verbindungsrate hat
    # (setzt also mindestens einen Repeater UND eine erfolgreich abgerufene
    # Mesh-Topologie voraus, siehe coordinator._fetch_mesh_topology).
    weakest_added = False

    @callback
    def _add_weakest() -> None:
        nonlocal weakest_added
        if weakest_added:
            return
        hosts = (coordinator.data or {}).get("hosts", [])
        if slowest_mesh_link(hosts) is None:
            return
        weakest_added = True
        async_add_entities([FritzboxNetzwerkWeakestLinkSensor(coordinator, entry)])

    _add_weakest()
    entry.async_on_unload(coordinator.async_add_listener(_add_weakest))

    # Der Mesh-Sensor entsteht, sobald es neben der Box einen Repeater gibt.
    if not repeaters_enabled(entry):
        return
    mesh_added = False

    @callback
    def _add_mesh() -> None:
        nonlocal mesh_added
        if mesh_added or not repeater_hosts(coordinator.data):
            return
        mesh_added = True
        async_add_entities([FritzboxNetzwerkMeshSensor(coordinator, entry)])

    _add_mesh()
    entry.async_on_unload(coordinator.async_add_listener(_add_mesh))

    # 2.2.0 (Issue #43): je Repeater die aktuelle Verbindungsrate zu seinem Uplink als Sensor,
    # z. B. um einen Repeater neu zu starten, wenn er aus dem 5-GHz-Band faellt.
    rate_known: set[str] = set()

    @callback
    def _add_link_rates() -> None:
        new: list[SensorEntity] = []
        for host in repeater_hosts(coordinator.data):
            key = mac_key(host["mac"])
            if key in rate_known:
                continue
            rate_known.add(key)
            new.append(FritzboxNetzwerkRepeaterLinkRate(hass, coordinator, entry, host))
            new.append(FritzboxNetzwerkRepeaterClients(hass, coordinator, entry, host))
            new.append(FritzboxNetzwerkRepeaterUplink(hass, coordinator, entry, host))
        if new:
            async_add_entities(new)

    _add_link_rates()
    entry.async_on_unload(coordinator.async_add_listener(_add_link_rates))

    # 2.3.0 (Issue #49): aktueller Funkkanal je Band - entsteht, sobald die Box ihn meldet.
    channels_known: set[str] = set()

    @callback
    def _add_channels() -> None:
        if not coordinator.wlan_quality_enabled:
            return
        new = [band for band in coordinator.wifi_channels if band not in channels_known]
        if not new:
            return
        channels_known.update(new)
        async_add_entities([FritzboxNetzwerkChannelSensor(coordinator, entry, band) for band in sorted(new)])

    _add_channels()
    entry.async_on_unload(coordinator.async_add_listener(_add_channels))


class FritzboxNetzwerkRepeaterLinkRate(CoordinatorEntity[FritzboxNetzwerkCoordinator], SensorEntity):
    """Verbindungsrate eines Repeaters zu seinem Uplink in Mbit/s (Issue #43).

    Die Rate stammt aus der Mesh-Topologie der FRITZ!Box (aktuelle Rate, sonst die maximale)
    und wird hoechstens alle ``SLOW_FETCH_INTERVAL`` Sekunden neu gelesen. Ohne Angabe der
    Box (Repeater ausgeschaltet, Topologie nicht lesbar) ist der Sensor "nicht verfuegbar".
    """

    _attr_has_entity_name = True
    _attr_translation_key = "repeater_link_rate"
    _attr_device_class = SensorDeviceClass.DATA_RATE
    _attr_native_unit_of_measurement = UnitOfDataRate.MEGABITS_PER_SECOND
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_suggested_display_precision = 0

    def __init__(self, hass, coordinator, entry, host: dict[str, Any]) -> None:
        super().__init__(coordinator)
        self._key = mac_key(host["mac"])
        self._attr_unique_id = f"{repeater_identifier(entry, self._key)}_link_rate"
        self._attr_device_info = repeater_device_info(hass, entry, host)

    def _host(self) -> dict[str, Any] | None:
        return find_repeater(self.coordinator.data, self._key)

    @property
    def native_value(self) -> float | None:
        host = self._host()
        value = (host or {}).get("link_mbit")
        return float(value) if isinstance(value, (int, float)) and value > 0 else None

    @property
    def available(self) -> bool:
        return super().available and self._host() is not None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        host = self._host() or {}
        attrs: dict[str, Any] = {}
        if host.get("connected_via"):
            attrs["verbunden_ueber"] = host["connected_via"]
        if host.get("band"):
            attrs["band"] = host["band"]
        if host.get("link_type"):
            attrs["verbindung"] = host["link_type"]
        if host.get("band_rates"):
            attrs["raten_je_band"] = {f"{band} GHz": rate for band, rate in sorted(host["band_rates"].items())}
        # 2.4.0 (Issue #51): getrennte Raten und Signalstaerke (dBm) der Mesh-Verbindung.
        for field, name in (
            ("link_tx_mbit", "senderate_mbit"),
            ("link_rx_mbit", "empfangsrate_mbit"),
            ("link_signal_dbm", "signalstaerke_dbm"),
        ):
            if host.get(field) is not None:
                attrs[name] = host[field]
        return attrs


class _RepeaterSensor(CoordinatorEntity[FritzboxNetzwerkCoordinator], SensorEntity):
    """Grundlage der Sensoren je Repeater (2.5.0)."""

    _attr_has_entity_name = True
    _suffix = ""

    def __init__(self, hass, coordinator, entry, host: dict[str, Any]) -> None:
        super().__init__(coordinator)
        self._key = mac_key(host["mac"])
        self._attr_unique_id = f"{repeater_identifier(entry, self._key)}_{self._suffix}"
        self._attr_device_info = repeater_device_info(hass, entry, host)

    def _host(self) -> dict[str, Any] | None:
        return find_repeater(self.coordinator.data, self._key)

    @property
    def available(self) -> bool:
        return super().available and self._host() is not None


class FritzboxNetzwerkRepeaterClients(_RepeaterSensor):
    """Anzahl der aktiven Geraete, die ueber diesen Repeater verbunden sind."""

    _attr_translation_key = "repeater_clients"
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_icon = "mdi:devices"
    _suffix = "clients"

    def _clients(self) -> list[dict[str, Any]] | None:
        mesh_id = (self._host() or {}).get("mesh_id")
        if not mesh_id:
            return None
        return [
            host
            for host in (self.coordinator.data or {}).get("hosts", [])
            if host.get("active") and host.get("via_id") == mesh_id
        ]

    @property
    def native_value(self) -> int | None:
        clients = self._clients()
        return None if clients is None else len(clients)

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        clients = self._clients()
        if clients is None:
            return {}
        return {
            "wlan": sum(1 for host in clients if host.get("connection") == "wlan"),
            "kabel": sum(1 for host in clients if host.get("connection") in ("lan", "powerline")),
        }


class FritzboxNetzwerkRepeaterUplink(_RepeaterSensor):
    """Wie der Repeater an seiner Gegenstelle haengt: LAN, WLAN oder Powerline."""

    _attr_translation_key = "repeater_uplink"
    _attr_device_class = SensorDeviceClass.ENUM
    _attr_options = ["lan", "wlan", "plc"]
    _attr_icon = "mdi:lan-connect"
    _suffix = "uplink"

    @property
    def native_value(self) -> str | None:
        value = str((self._host() or {}).get("link_type") or "").lower()
        return value if value in self._attr_options else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        via = (self._host() or {}).get("connected_via")
        return {"verbunden_ueber": via} if via else {}


class FritzboxNetzwerkBase(CoordinatorEntity[FritzboxNetzwerkCoordinator], SensorEntity):
    """Gemeinsame Basis aller Sensoren dieser Integration."""

    _attr_has_entity_name = True

    def __init__(self, coordinator: FritzboxNetzwerkCoordinator, entry) -> None:
        """Initialisiert den Sensor."""
        super().__init__(coordinator)
        self._entry = entry
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            manufacturer=MANUFACTURER,
            name=entry.title,
            configuration_url=f"http://{entry.data[CONF_HOST]}",
            sw_version=VERSION,
        )

    @property
    def _summary(self) -> dict[str, int]:
        """Kennzahlen der letzten Aktualisierung."""
        return (self.coordinator.data or {}).get("summary", {})


class FritzboxNetzwerkDnsBlockedSensor(FritzboxNetzwerkBase):
    """Vom DNS-Filter der Box blockierte Anfragen (Zaehler der Box, experimentell)."""

    _attr_translation_key = "dns_blocked"
    _attr_icon = "mdi:dns"
    _attr_state_class = SensorStateClass.TOTAL_INCREASING

    def __init__(self, coordinator, entry) -> None:
        super().__init__(coordinator, entry)
        self._attr_unique_id = f"{entry.entry_id}_dns_blocked"

    @property
    def available(self) -> bool:
        return super().available and self.coordinator.dns_filter is not None

    @property
    def native_value(self) -> int | None:
        return (self.coordinator.dns_filter or {}).get("queries_blocked")

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return {"queries_total": (self.coordinator.dns_filter or {}).get("queries_total")}


class FritzboxNetzwerkGeraeteSensor(FritzboxNetzwerkBase):
    """Sammelsensor: Zustand ist die Anzahl aktiver Geraete.

    Die vollstaendige Geraeteliste haengt als Attribut ``hosts`` daran -
    genau das liest die Dashboard-Karte aus.
    """

    _attr_translation_key = "geraete"
    _attr_icon = "mdi:lan"
    _attr_state_class = SensorStateClass.MEASUREMENT
    # Die Einheit ("Geräte" / "devices" / "apparaten") kommt aus den
    # Uebersetzungen (``unit_of_measurement`` in strings.json) - sie darf hier
    # NICHT als ``_attr_native_unit_of_measurement`` stehen: Home Assistant
    # bricht bei beidem gleichzeitig mit einem Fehler ab.
    # Ohne die naechste Zeile schriebe der Recorder die komplette Geraeteliste bei
    # jeder Zustandsaenderung in die Datenbank - bei 60 Geraeten sind das
    # schnell 15-20 kB pro Eintrag.
    _unrecorded_attributes = frozenset({ATTR_HOSTS, "box", "dns_filter"})

    def __init__(self, coordinator, entry) -> None:
        """Initialisiert den Sammelsensor."""
        super().__init__(coordinator, entry)
        self._attr_unique_id = f"{entry.entry_id}_geraete"

    @property
    def native_value(self) -> int | None:
        """Anzahl der aktuell verbundenen Geraete."""
        return self._summary.get("active")

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Geraeteliste, Kennzahlen sowie - fuer die Karte - Verbindungsdaten
        und (falls aktiviert) die Steuerungs-Entitaeten."""
        data = self.coordinator.data or {}
        summary = self._summary
        attributes: dict[str, Any] = {
            ATTR_HOSTS: data.get("hosts", []),
            ATTR_TOTAL: summary.get("total", 0),
            ATTR_ACTIVE: summary.get("active", 0),
            ATTR_INACTIVE: summary.get("inactive", 0),
            ATTR_GUESTS: summary.get("guests", 0),
            ATTR_BLOCKED: summary.get("blocked", 0),
            ATTR_UPDATES: summary.get("updates", 0),
            ATTR_STATIC: summary.get("static", 0),
            ATTR_LAST_SCAN: data.get("last_scan"),
            ATTR_ADDRESS_SOURCE_SCAN: data.get("address_source_scan"),
            ATTR_ADDRESS_SOURCE_STATE: data.get("track_address_source", False),
            # Live-Down/Up (kann None sein) - die Karte zeigt es in der
            # optionalen Steuerungsleiste an.
            "connection": data.get("connection"),
            # 2.3.0: WLAN-Qualitaet - Zustand und Funkkanaele fuer die Karte.
            "wlan_quality": (
                {"channels": self.coordinator.wifi_channels, "channel_lists": self.coordinator.wifi_channel_lists}
                if self.coordinator.wlan_quality_enabled
                else None
            ),
            # Steuerungs-Entitaeten (WLAN-Schalter, Reconnect, Neustart), damit
            # die Karte sie generisch bedienen kann. None, wenn die Steuerung
            # in den Integrationseinstellungen nicht aktiviert ist.
            "controls": self._controls_attribute(),
            # Mesh-Gruppe (FRITZ!Box + Repeater) fuer die Karte; None ohne Repeater.
            "mesh": self._mesh_attribute(),
            # 2.2.0: Kennung des Eintrags fuer die Bild-Adresse (/api/fritzbox_netzwerk/image/<entry>/<mac>).
            "entry_id": self._entry.entry_id,
            "trackers": self._trackers_attribute(),
            # Versionsanzeige und Update-Hinweis der Karte (Steuerungsseite).
            "version": data.get("version"),
            # Online-Monitor-Reiter (Raten, Verbindungsdetails, Zaehler); None ohne Erfassung.
            "online_monitor": data.get("online_monitor"),
            "dns_filter": data.get("dns_filter"),
            # FRITZ!Box-Angaben (Modell, FRITZ!OS, Laufzeit, Temperatur) fuer den Reiter "Einstellungen".
            "box": data.get("box"),
            # Ob die Zugangsprofil-Funktionen freigeschaltet sind (Popup der Karte).
            "parental": self.coordinator.parental_enabled,
            # Ob der Button "Statische IP" im Popup freigeschaltet ist.
            "static_ip": self.coordinator.static_ip_enabled,
            # Seit 2.0.2: Schwelle fuer "verloren" (0 = aus) und ob der Knopf
            # "Ungenutzte Verbindungen entfernen" freigeschaltet ist.
            "lost_after_days": self.coordinator.lost_after_days,
            "cleanup": self.coordinator.cleanup_enabled,
        }
        return attributes

    def _trackers_attribute(self) -> dict[str, str] | None:
        """Ordnet MAC-Schluessel den device_tracker-Entitaeten zu.

        Ermoeglicht der Karte, im Detail-Popup direkt zum Anwesenheits-
        Tracker eines Geraets zu verlinken. None, wenn die Tracker in den
        Integrationseinstellungen nicht aktiviert sind.
        """
        from .const import CONF_ENABLE_DEVICE_TRACKER, DEFAULT_ENABLE_DEVICE_TRACKER

        if not self._entry.options.get(
            CONF_ENABLE_DEVICE_TRACKER, DEFAULT_ENABLE_DEVICE_TRACKER
        ):
            return None
        registry = er.async_get(self.hass)
        entry_id = self._entry.entry_id
        mapping: dict[str, str] = {}
        for host in (self.coordinator.data or {}).get("hosts", []):
            key = mac_key(host.get("mac"))
            if not key:
                continue
            # WICHTIG: Home Assistants ``ScannerEntity`` ueberschreibt
            # die unique_id-Eigenschaft und gibt IMMER die MAC-Adresse zurueck -
            # unser ``_attr_unique_id`` im Tracker greift dort also gar nicht.
            # Die Registry kennt den Tracker deshalb unter der MAC, nicht unter
            # "<entry_id>_track_<mac>". Bis 1.5.1 wurde nur der zweite, nie
            # vergebene Schluessel gesucht - die Zuordnung blieb dadurch immer
            # leer und die Karte zeigte keine Anwesenheits-Zeile.
            eid = registry.async_get_entity_id(
                "device_tracker", DOMAIN, normalize_mac(host.get("mac"))
            )
            if not eid:
                # Rueckfallweg, falls Home Assistant die unique_id eines Tages
                # doch aus ``_attr_unique_id`` uebernimmt.
                eid = registry.async_get_entity_id(
                    "device_tracker", DOMAIN, f"{entry_id}_track_{key}"
                )
            if eid:
                mapping[key] = eid
        return mapping

    def _mesh_attribute(self) -> dict[str, Any] | None:
        """Die Mesh-Gruppe fuer die Karte: Mitglieder, Zaehler, Neustart-Button."""
        members = (self.coordinator.data or {}).get("mesh") or []
        if len(members) < 2:
            return None
        registry = er.async_get(self.hass)
        reboot_all = None
        if self.coordinator.controls_enabled:
            reboot_all = registry.async_get_entity_id(
                "button", DOMAIN, f"{self._entry.entry_id}_reboot_mesh"
            )
        return {
            "members": members,
            **mesh_summary(members),
            "reboot_all": reboot_all,
        }

    def _controls_attribute(self) -> dict[str, Any] | None:
        """Loest die Steuerungs-Entitaeten ueber die Registry auf.

        Liefert deren entity_id (fuer generische Dienstaufrufe der Karte)
        und - fuer die WLAN-Schalter - den aktuellen An/Aus-Zustand.
        """
        if not self.coordinator.controls_enabled:
            return None
        registry = er.async_get(self.hass)
        entry_id = self._entry.entry_id

        def _eid(platform: str, suffix: str) -> str | None:
            return registry.async_get_entity_id(platform, DOMAIN, f"{entry_id}_{suffix}")

        wlan_states = (self.coordinator.data or {}).get("wlan") or {}
        wlan: list[dict[str, Any]] = []
        for index, key in ((1, "wlan_24"), (2, "wlan_5"), (4, "wlan_6"), (3, "wlan_guest")):
            eid = _eid("switch", key)
            if not eid:
                continue
            wlan.append(
                {"key": key, "entity_id": eid, "on": wlan_states.get(f"wlan{index}")}
            )
        until = self.coordinator.pairing_until
        return {
            "wlan": wlan,
            # Issue #20: Dienstnummer des Gast-WLANs, damit die Karte sie dem
            # Dienst gast_wlan_info mitgibt (gleiche Quelle wie die Schalter).
            "guest_service": self.coordinator.guest_service,
            "reconnect": _eid("button", "reconnect"),
            "reboot": _eid("button", "reboot"),
            "reboot_mesh": _eid("button", "reboot_mesh"),
            # MAC-Filter und Pairing (None, wenn die Box den Filter nicht meldet).
            "mac_filter": _eid("switch", "mac_filter"),
            "mac_filter_on": wlan_states.get("mac_filter"),
            "pairing": _eid("button", "pairing"),
            "pairing_ends": until.isoformat() if until else None,
        }


class FritzboxNetzwerkMeshSensor(FritzboxNetzwerkBase):
    """Mesh-Gruppe: wie viele FRITZ!-Geraete (Box + Repeater) sind online?

    Der Zustand ist die Zahl der erreichbaren Geraete; die Attribute nennen
    Gesamtzahl, ob das Mesh vollstaendig ist, und jedes Mitglied einzeln -
    etwa fuer eine Automation "ein Repeater ist ausgefallen".
    """

    _attr_translation_key = "mesh"
    _attr_icon = "mdi:router-network"
    _attr_state_class = SensorStateClass.MEASUREMENT
    _unrecorded_attributes = frozenset({"members"})

    def __init__(self, coordinator, entry) -> None:
        """Initialisiert den Mesh-Sensor."""
        super().__init__(coordinator, entry)
        self._attr_unique_id = f"{entry.entry_id}_mesh"

    @property
    def _members(self) -> list[dict[str, Any]]:
        return (self.coordinator.data or {}).get("mesh") or []

    @property
    def native_value(self) -> int | None:
        """Anzahl erreichbarer FRITZ!-Geraete im Mesh."""
        members = self._members
        return mesh_summary(members)["online"] if members else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Gesamtzahl, Vollstaendigkeit und die einzelnen Mitglieder."""
        members = self._members
        summary = mesh_summary(members) if members else {"total": 0, "complete": False}
        return {
            "gesamt": summary["total"],
            "vollstaendig": summary["complete"],
            "members": members,
        }


class FritzboxNetzwerkKennzahlSensor(FritzboxNetzwerkBase):
    """Kleiner Zaehler-Sensor fuer Automatisierungen."""

    _attr_state_class = SensorStateClass.MEASUREMENT

    _ICONS = {
        "total": "mdi:devices",
        "updates": "mdi:package-down",
        "blocked": "mdi:web-off",
        "lost": "mdi:lan-disconnect",
    }

    def __init__(self, coordinator, entry, key: str, slug: str) -> None:
        """Initialisiert den Zaehler."""
        super().__init__(coordinator, entry)
        self._key = key
        self._attr_translation_key = slug
        self._attr_unique_id = f"{entry.entry_id}_{slug}"
        self._attr_icon = self._ICONS.get(key, "mdi:counter")

    @property
    def native_value(self) -> int | None:
        """Aktueller Zaehlerstand."""
        return self._summary.get(self._key)


class FritzboxNetzwerkRateSensor(FritzboxNetzwerkBase):
    """Down-/Upload-Rate der FRITZ!Box-Internetverbindung.

    Liest den jeweiligen Wert aus dem ``connection``-Teil der
    Coordinator-Daten. Ist keine Verbindung ermittelbar (z. B. FRITZ!Box im
    Access-Point-Betrieb), bleibt der Zustand ``None`` und der Sensor damit
    "unbekannt".
    """

    _attr_device_class = SensorDeviceClass.DATA_RATE
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_suggested_display_precision = 1

    def __init__(self, coordinator, entry, key: str, slug: str, unit, icon: str) -> None:
        """Initialisiert den Rate-Sensor."""
        super().__init__(coordinator, entry)
        self._key = key
        self._attr_translation_key = slug
        self._attr_unique_id = f"{entry.entry_id}_{slug}"
        self._attr_native_unit_of_measurement = unit
        self._attr_icon = icon

    @property
    def native_value(self) -> float | None:
        """Aktueller Wert oder None, wenn keine Verbindungsdaten vorliegen."""
        connection = (self.coordinator.data or {}).get("connection")
        if not connection:
            return None
        return connection.get(self._key)


class FritzboxNetzwerkSystemSensor(FritzboxNetzwerkBase):
    """CPU-Auslastung, RAM-Auslastung oder Temperatur der Box.

    Die Werte kommen NICHT aus TR-064, sondern aus der Weboberflaeche der Box
    (``data.lua``, Seite ``ecoStat``) - siehe ``webui.py``. Es sind Momentwerte
    aus einem Verlauf, die Zuordnung ist an keiner echten Box geprueft.
    """

    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_entity_registry_enabled_default = True

    def __init__(self, coordinator, entry, key, translation_key, icon, unit) -> None:
        """Initialisiert den Sensor."""
        super().__init__(coordinator, entry)
        self._key = key
        self._attr_translation_key = translation_key
        self._attr_icon = icon
        self._attr_native_unit_of_measurement = unit
        self._attr_unique_id = f"{entry.entry_id}_system_{key}"

    @property
    def native_value(self) -> float | None:
        """Letzter gelesener Wert oder ``None``."""
        system = (self.coordinator.data or {}).get("system")
        return (system or {}).get(self._key)


class FritzboxNetzwerkExternalIpSensor(FritzboxNetzwerkBase):
    """Aktuelle oeffentliche IPv4-Adresse der FRITZ!Box.

    Standard-TR-064 (``WANIPConn``/``GetExternalIPAddress``), derselbe Dienst,
    der schon fuer die Down-/Upload-Raten verwendet wird - kein zusaetzlicher
    SOAP-Aufruf fuer eine Box ohne diesen Dienst. Bleibt ``None`` ohne eigene
    oeffentliche IPv4 (z. B. DS-Lite) oder wenn die Box im reinen
    Access-Point-Betrieb laeuft. Fuer eine Automation bei Aenderung siehe die
    Event-Entitaet "Externe IP geaendert".
    """

    _attr_translation_key = "externe_ip"
    _attr_icon = "mdi:ip-network-outline"

    def __init__(self, coordinator, entry) -> None:
        """Initialisiert den Sensor."""
        super().__init__(coordinator, entry)
        self._attr_unique_id = f"{entry.entry_id}_external_ip"

    @property
    def native_value(self) -> str | None:
        """Aktuelle externe IPv4-Adresse, oder ``None``."""
        connection = (self.coordinator.data or {}).get("connection")
        return (connection or {}).get("external_ip")


class FritzboxNetzwerkExternalIpv6Sensor(FritzboxNetzwerkBase):
    """Oeffentliche IPv6-Adresse der FRITZ!Box (2.1.0, Issue #36).

    ``WANIPConn``/``X_AVM_DE_GetExternalIPv6Address``; das delegierte Praefix steht
    als Attribut daneben. Bleibt ``None`` ohne IPv6-Anschluss.
    """

    _attr_translation_key = "externe_ipv6"
    _attr_icon = "mdi:ip-network-outline"

    def __init__(self, coordinator, entry) -> None:
        """Initialisiert den Sensor."""
        super().__init__(coordinator, entry)
        self._attr_unique_id = f"{entry.entry_id}_external_ipv6"

    def _connection(self) -> dict:
        return (self.coordinator.data or {}).get("connection") or {}

    @property
    def native_value(self) -> str | None:
        """Aktuelle externe IPv6-Adresse, oder ``None``."""
        return self._connection().get("external_ipv6")

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Delegiertes IPv6-Praefix samt Laenge."""
        connection = self._connection()
        return {
            "prefix": connection.get("ipv6_prefix"),
            "prefix_length": connection.get("ipv6_prefix_length"),
        }


class FritzboxNetzwerkOnlineSinceSensor(FritzboxNetzwerkBase):
    """Zeitpunkt, seit dem die aktuelle Internetverbindung steht.

    Berechnet aus der von der FRITZ!Box gemeldeten Verbindungs-Uptime
    (``WANIPConn``/``GetStatusInfo``, Feld ``NewUptime``) relativ zu "jetzt" -
    bewusst NICHT aus ``DeviceInfo1``/``GetInfo`` (Geraete-Uptime), das manche
    Boxen (beobachtet: FRITZ!Box 5690 Pro) mit HTTP 401 ablehnen, siehe
    ``config_flow.py``. Dadurch kann der angezeigte Zeitpunkt von Abfrage zu
    Abfrage um ein paar Sekunden schwanken - das ist kosmetisch und bewusst
    in Kauf genommen, statt eine zweite, fehleranfaellige Abfrage einzufuehren.
    """

    _attr_translation_key = "online_seit"
    _attr_icon = "mdi:clock-start"
    _attr_device_class = SensorDeviceClass.TIMESTAMP

    def __init__(self, coordinator, entry) -> None:
        """Initialisiert den Sensor."""
        super().__init__(coordinator, entry)
        self._attr_unique_id = f"{entry.entry_id}_online_since"

    @property
    def native_value(self):
        """Zeitpunkt des Verbindungsaufbaus, oder ``None``."""
        connection = (self.coordinator.data or {}).get("connection")
        uptime = (connection or {}).get("uptime")
        if not isinstance(uptime, int) or uptime < 0:
            return None
        return dt_util.utcnow() - timedelta(seconds=uptime)


class FritzboxNetzwerkIpRangeSensor(FritzboxNetzwerkBase):
    """Zaehler-Sensor fuer einen benannten IP-Bereich aus den Optionen.

    Idee 7 aus feature-ideen.md: Passend zum Kartenfeld ``ip_filter`` lassen
    sich in den Integrationseinstellungen benannte Bereiche anlegen (z. B.
    "Drucker=192.168.2.*"), aus denen je ein Sensor "<Name> online: 2 von 3"
    fuer Automationen entsteht. Der Zustand ist die Zahl AKTIVER Geraete im
    Bereich; die Gesamtzahl (unabhaengig vom Online-Status) steht als
    Attribut daneben.

    Der Name kommt direkt vom Nutzer (kein ``translation_key``) - ebenso wie
    bei einem per Hand benannten Geraet in Home Assistant ueblich.
    """

    _attr_icon = "mdi:lan-check"
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_native_unit_of_measurement = "Geräte"

    def __init__(self, coordinator, entry, ip_range: dict[str, Any]) -> None:
        """Initialisiert den Bereichs-Sensor."""
        super().__init__(coordinator, entry)
        self._ip_range = ip_range
        self._attr_name = ip_range["name"]
        self._attr_unique_id = f"{entry.entry_id}_bereich_{slugify(ip_range['name'])}"

    @property
    def native_value(self) -> int:
        """Anzahl der aktuell aktiven Geraete in diesem Bereich."""
        hosts = (self.coordinator.data or {}).get("hosts", [])
        return count_ip_range(hosts, self._ip_range)["active"]

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Gesamtzahl der Geraete im Bereich (aktiv und inaktiv) sowie das Muster."""
        hosts = (self.coordinator.data or {}).get("hosts", [])
        counts = count_ip_range(hosts, self._ip_range)
        return {"gesamt": counts["total"], "muster": self._ip_range["pattern"]}


class FritzboxNetzwerkBandSensor(FritzboxNetzwerkBase):
    """Zaehler-Sensor fuer ein WLAN-Funkband (Idee 7 aus feature-ideen.md).

    Zustand ist die Zahl der aktuell aktiven Geraete in diesem Band; die
    Gesamtzahl (auch inaktive, zuletzt dort verbundene Geraete) steht als
    Attribut daneben. Setzt voraus, dass "WLAN-Band je Gerät erfassen"
    eingeschaltet ist (siehe ``async_setup_entry``) - sonst bliebe ``band``
    bei jedem Geraet leer und der Sensor zeigte dauerhaft 0.
    """

    # Die Einheit kommt - wie bei "geraete"/"updates"/"gesperrt"/"mesh" - aus
    # den Uebersetzungen (``unit_of_measurement`` in strings.json): zusaetzlich
    # ``_attr_native_unit_of_measurement`` zu setzen, bricht bei einem Sensor
    # mit ``translation_key`` mit einem Fehler ab.
    _attr_icon = "mdi:wifi"
    _attr_state_class = SensorStateClass.MEASUREMENT

    _TRANSLATION_KEYS = {BAND_2_4: "band_24", BAND_5: "band_5", BAND_6: "band_6"}

    def __init__(self, coordinator, entry, band: str) -> None:
        """Initialisiert den Band-Sensor."""
        super().__init__(coordinator, entry)
        self._band = band
        self._attr_translation_key = self._TRANSLATION_KEYS[band]
        self._attr_unique_id = f"{entry.entry_id}_{self._attr_translation_key}"

    @property
    def native_value(self) -> int:
        """Anzahl der aktuell aktiven Geraete in diesem Band."""
        hosts = (self.coordinator.data or {}).get("hosts", [])
        return count_band(hosts, self._band)["active"]

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Gesamtzahl der Geraete in diesem Band (aktiv und inaktiv)."""
        hosts = (self.coordinator.data or {}).get("hosts", [])
        return {"gesamt": count_band(hosts, self._band)["total"]}


class FritzboxNetzwerkChannelSensor(FritzboxNetzwerkBase):
    """Funkkanal, auf dem die FRITZ!Box in einem Band gerade sendet (Issue #49)."""

    _attr_icon = "mdi:access-point"
    _attr_entity_category = EntityCategory.DIAGNOSTIC

    _TRANSLATION_KEYS = {BAND_2_4: "wlan_channel_24", BAND_5: "wlan_channel_5", BAND_6: "wlan_channel_6"}

    def __init__(self, coordinator, entry, band: str) -> None:
        super().__init__(coordinator, entry)
        self._band = band
        self._attr_translation_key = self._TRANSLATION_KEYS[band]
        self._attr_unique_id = f"{entry.entry_id}_{self._attr_translation_key}"

    @property
    def native_value(self) -> int | None:
        return self.coordinator.wifi_channels.get(self._band)

    @property
    def extra_state_attributes(self) -> dict[str, list[int]]:
        return {"alle_kanaele": self.coordinator.wifi_channel_lists.get(self._band, [])}

    @property
    def available(self) -> bool:
        return super().available and self._band in self.coordinator.wifi_channels


class FritzboxNetzwerkDhcpPoolSensor(FritzboxNetzwerkBase):
    """Belegung des DHCP-Bereichs der FRITZ!Box (Idee 8 aus feature-ideen.md).

    Zustand ist die Zahl aktuell aktiver Geraete mit einer Adresse im
    DHCP-Bereich (siehe ``hosts.dhcp_pool_usage`` fuer die Annahme dahinter -
    TR-064 liefert keine echte Lease-Tabelle); die Attribute nennen
    Gesamtgroesse, freie Adressen und den Prozentsatz. Entsteht erst, sobald
    der Bereich einmal erfolgreich ermittelt wurde (siehe ``async_setup_entry``).
    """

    # Einheit kommt aus den Uebersetzungen, siehe Hinweis bei FritzboxNetzwerkBandSensor.
    _attr_translation_key = "dhcp_pool"
    _attr_icon = "mdi:ip-network"
    _attr_state_class = SensorStateClass.MEASUREMENT

    def __init__(self, coordinator, entry) -> None:
        """Initialisiert den DHCP-Auslastungssensor."""
        super().__init__(coordinator, entry)
        self._attr_unique_id = f"{entry.entry_id}_dhcp_pool"

    def _usage(self) -> dict[str, int] | None:
        hosts = (self.coordinator.data or {}).get("hosts", [])
        return dhcp_pool_usage(hosts, self.coordinator.dhcp_pool)

    @property
    def available(self) -> bool:
        """Nicht verfuegbar, wenn der DHCP-Bereich (nicht mehr) bekannt ist."""
        return super().available and self._usage() is not None

    @property
    def native_value(self) -> int | None:
        """Zahl der aktuell belegten Adressen im Pool."""
        usage = self._usage()
        return usage["used"] if usage else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Gesamtgroesse, freie Adressen und Auslastung in Prozent."""
        usage = self._usage()
        if not usage:
            return {}
        total = usage["total"]
        percent = round(usage["used"] * 100 / total, 1) if total else 0
        return {
            "gesamt": total,
            "frei": usage["free"],
            "auslastung_prozent": percent,
        }


class FritzboxNetzwerkWeakestLinkSensor(FritzboxNetzwerkBase):
    """Das Geraet mit der aktuell langsamsten Mesh-Verbindung (Idee 5).

    Zustand ist der Geraetename, die Rate (Mbit/s) und die MAC-Adresse
    stehen als Attribut daneben. Bewusst ueber die Verbindungsrate statt
    einer Signalstaerke in dBm - siehe Begruendung in
    ``hosts.slowest_mesh_link``, dort auch der Hinweis, dass die genaue
    Mesh-JSON-Struktur nicht an echter Hardware verifiziert ist.
    """

    _attr_translation_key = "schwaechstes_geraet"
    _attr_icon = "mdi:wifi-strength-1"

    def __init__(self, coordinator, entry) -> None:
        """Initialisiert den Sensor."""
        super().__init__(coordinator, entry)
        self._attr_unique_id = f"{entry.entry_id}_weakest_link"

    def _weakest(self) -> dict[str, Any] | None:
        hosts = (self.coordinator.data or {}).get("hosts", [])
        return slowest_mesh_link(hosts)

    @property
    def available(self) -> bool:
        """Nicht verfuegbar, solange keine Mesh-Verbindungsraten bekannt sind."""
        return super().available and self._weakest() is not None

    @property
    def native_value(self) -> str | None:
        """Name des Geraets mit der langsamsten aktuellen Verbindung."""
        weakest = self._weakest()
        return weakest["name"] if weakest else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """MAC-Adresse, Verbindungsrate und Mesh-Nachbar des Geraets."""
        weakest = self._weakest()
        if not weakest:
            return {}
        return {
            "mac": weakest.get("mac"),
            "verbindungsrate_mbit": weakest.get("link_mbit"),
            "verbunden_ueber": weakest.get("connected_via"),
        }


class FritzboxNetzwerkTrafficStatusSensor(FritzboxNetzwerkBase):
    """Zeigt, ob die Verbrauchserfassung Daten liefert - und wenn nicht, warum.

    Zustand: ``ok``, ``waiting``, ``no_mapping``, ``no_samples``, ``error``
    oder ``disabled`` (Texte aus den Uebersetzungen). Die Attribute nennen den
    Fehlergrund der Box und die Zaehler der Zuordnung.
    """

    _attr_translation_key = "traffic_status"
    _attr_icon = "mdi:chart-bar"
    _attr_entity_category = EntityCategory.DIAGNOSTIC
    _attr_device_class = SensorDeviceClass.ENUM

    def __init__(self, coordinator, entry) -> None:
        super().__init__(coordinator, entry)
        self._attr_unique_id = f"{entry.entry_id}_traffic_status"
        self._attr_options = ["ok", "waiting", "no_mapping", "no_samples", "error", "disabled"]

    @property
    def native_value(self) -> str:
        return self.coordinator.traffic_status[0]

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        return self.coordinator.traffic_status[1]


def _traffic_hosts(coordinator) -> list[dict[str, Any]]:
    return [
        host
        for host in (coordinator.data or {}).get("hosts", [])
        if host.get("traffic_week") is not None
    ]


class _TrafficSizeMixin:
    """Gemeinsame Einstellungen der Datenmengen-Sensoren (Byte, Anzeige in GB)."""

    _attr_device_class = SensorDeviceClass.DATA_SIZE
    _attr_state_class = SensorStateClass.MEASUREMENT
    _attr_native_unit_of_measurement = UnitOfInformation.BYTES
    _attr_suggested_unit_of_measurement = UnitOfInformation.GIGABYTES
    _attr_suggested_display_precision = 2


class FritzboxNetzwerkTrafficTotalSensor(_TrafficSizeMixin, FritzboxNetzwerkBase):
    """Summe des Datenverbrauchs aller erfassten Geraete der letzten 7 Tage."""

    _attr_translation_key = "traffic_total"
    _attr_icon = "mdi:chart-bar"

    def __init__(self, coordinator, entry) -> None:
        super().__init__(coordinator, entry)
        self._attr_unique_id = f"{entry.entry_id}_traffic_total"

    @property
    def available(self) -> bool:
        return super().available and bool(_traffic_hosts(self.coordinator))

    @property
    def native_value(self) -> int | None:
        hosts = _traffic_hosts(self.coordinator)
        return sum(int(h.get("traffic_week") or 0) for h in hosts) if hosts else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        hosts = _traffic_hosts(self.coordinator)
        return {
            "download": sum(int(h.get("traffic_week_down") or 0) for h in hosts),
            "upload": sum(int(h.get("traffic_week_up") or 0) for h in hosts),
            "heute": sum(int(h.get("traffic_today") or 0) for h in hosts),
            "geraete": len(hosts),
        }


class FritzboxNetzwerkTrafficTopSensor(FritzboxNetzwerkBase):
    """Das Geraet mit dem groessten Verbrauch der letzten 7 Tage.

    Zustand ist der Geraetename; die Attribute nennen die Menge und eine
    Rangliste der fuenf groessten Verbraucher.
    """

    _attr_translation_key = "traffic_top"
    _attr_icon = "mdi:podium-gold"

    def __init__(self, coordinator, entry) -> None:
        super().__init__(coordinator, entry)
        self._attr_unique_id = f"{entry.entry_id}_traffic_top"

    def _ranking(self) -> list[dict[str, Any]]:
        hosts = sorted(
            _traffic_hosts(self.coordinator),
            key=lambda h: int(h.get("traffic_week") or 0),
            reverse=True,
        )
        return [
            {
                "name": str(h.get("name") or h.get("mac") or ""),
                "mac": h.get("mac"),
                "bytes": int(h.get("traffic_week") or 0),
                "download": int(h.get("traffic_week_down") or 0),
                "upload": int(h.get("traffic_week_up") or 0),
            }
            for h in hosts[:5]
        ]

    @property
    def available(self) -> bool:
        return super().available and bool(_traffic_hosts(self.coordinator))

    @property
    def native_value(self) -> str | None:
        ranking = self._ranking()
        return ranking[0]["name"] if ranking else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        ranking = self._ranking()
        if not ranking:
            return {}
        return {"bytes": ranking[0]["bytes"], "mac": ranking[0]["mac"], "rangliste": ranking}


class FritzboxNetzwerkTrafficDeviceSensor(_TrafficSizeMixin, FritzboxNetzwerkBase):
    """Datenverbrauch eines Geraets: ``week`` (7 Tage) oder ``today`` (heute).

    Haengt per MAC-Adresse am selben Home-Assistant-Geraet wie andere
    Integrationen (z. B. der Tracker), der Name folgt dem Geraetenamen der Box.
    """

    _attr_has_entity_name = False
    _attr_icon = "mdi:chart-bar"

    def __init__(self, coordinator, entry, mac: str, period: str) -> None:
        super().__init__(coordinator, entry)
        self._mac = normalize_mac(mac)
        self._key = mac_key(mac)
        self._period = period
        self._attr_unique_id = f"{entry.entry_id}_traffic_{period}_{self._key}"
        host = self._host() or {}
        # 2.2.0 (Issue #44): ``via_device`` ist veraltet (ab Home Assistant 2027.8 ohne Wirkung);
        # der Helfer liefert je nach Version ``via_device_id`` oder - bei aelteren Staenden - ``via_device``.
        # 2.4.2 (Issue #54): Felder im Konstruktor uebergeben statt ``update()`` (veraltet).
        self._attr_device_info = DeviceInfo(
            connections={(dr.CONNECTION_NETWORK_MAC, self._mac)},
            name=str(host.get("name") or self._mac),
            **via_device_info(coordinator.hass, entry),
        )

    def _host(self) -> dict[str, Any] | None:
        for host in (self.coordinator.data or {}).get("hosts", []):
            if mac_key(host.get("mac")) == self._key:
                return host
        return None

    @property
    def name(self) -> str:
        host = self._host()
        label = str((host or {}).get("name") or self._mac)
        suffix = "Daten 7 Tage" if self._period == "week" else "Daten heute"
        return f"{label} {suffix}"

    @property
    def available(self) -> bool:
        host = self._host()
        return super().available and bool(host) and host.get("traffic_week") is not None

    @property
    def native_value(self) -> int | None:
        host = self._host()
        if not host:
            return None
        value = host.get("traffic_week" if self._period == "week" else "traffic_today")
        return int(value) if value is not None else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        host = self._host() or {}
        if self._period != "week":
            return {}
        return {
            "download": host.get("traffic_week_down"),
            "upload": host.get("traffic_week_up"),
            "heute": host.get("traffic_today"),
            "tage": host.get("traffic_days"),
        }


class FritzboxNetzwerkVolumeSensor(FritzboxNetzwerkBase):
    """Download bzw. Upload der Internetverbindung im laufenden Monat (2.3.6, experimentell).

    Mindestwert: Verkehr zwischen dem letzten Abruf und einem Neustart der Box fehlt
    (siehe volume.py). Der Wert beginnt am Monatsersten wieder bei null.
    """

    _attr_device_class = SensorDeviceClass.DATA_SIZE
    _attr_state_class = SensorStateClass.TOTAL
    _attr_native_unit_of_measurement = UnitOfInformation.BYTES
    _attr_suggested_unit_of_measurement = UnitOfInformation.GIGABYTES
    _attr_suggested_display_precision = 2

    def __init__(self, coordinator, entry, direction: str) -> None:
        super().__init__(coordinator, entry)
        self._direction = direction
        self._attr_translation_key = f"volume_month_{direction}"
        self._attr_icon = "mdi:download-network" if direction == "down" else "mdi:upload-network"
        self._attr_unique_id = f"{entry.entry_id}_volume_month_{direction}"

    @property
    def available(self) -> bool:
        return super().available and self.coordinator.volume.known

    @property
    def native_value(self) -> int | None:
        volume = self.coordinator.volume
        if not volume.known:
            return None
        return volume.down if self._direction == "down" else volume.up

    @property
    def last_reset(self):
        volume = self.coordinator.volume
        if not volume.known:
            return None
        start = dt_util.parse_datetime(f"{volume.month}-01T00:00:00")
        if start is None:
            return None
        return dt_util.as_utc(start.replace(tzinfo=dt_util.get_default_time_zone()))

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        volume = self.coordinator.volume
        attrs: dict[str, Any] = {
            "monat": volume.month,
            # False: Erfassung begann erst in diesem Monat, der Wert ist unvollstaendig.
            "vollstaendig": volume.complete,
        }
        previous = volume.previous
        if previous.get("month"):
            attrs["vormonat"] = previous["month"]
            attrs["vormonat_bytes"] = previous["down"] if self._direction == "down" else previous["up"]
            attrs["vormonat_vollstaendig"] = bool(previous.get("complete"))
        return attrs
