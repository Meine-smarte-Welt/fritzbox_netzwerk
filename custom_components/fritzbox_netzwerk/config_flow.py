# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): f53fc905c79a5c76b93cd76690eb748c93ef9d1ca088997a8b286ebdff14a68d
"""Einrichtungsdialog fuer fritzbox_netzwerk."""

from __future__ import annotations

from collections.abc import Mapping
from typing import Any

import voluptuous as vol
from fritzconnection.core.exceptions import (
    FritzAuthorizationError,
    FritzConnectionException,
    FritzSecurityError,
    FritzServiceError,
)
from requests.exceptions import ConnectionError as RequestsConnectionError
from requests.exceptions import RequestException

from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlowWithReload,
)
from homeassistant.const import CONF_HOST, CONF_PASSWORD, CONF_USERNAME
from homeassistant.core import callback
from homeassistant.helpers import selector

from .connection import create_connection
from .nc_catalog import NC_TYPE_ORDER
from .updates import is_newer
from .const import (
    CONF_ADDRESS_SOURCE_INTERVAL,
    CONF_ENABLE_CONTROLS,
    CONF_DEVICE_TRACKER_FILTER,
    CONF_ENABLE_DEVICE_TRACKER,
    CONF_ENABLE_HOST_DEVICES,
    CONF_CHECK_UPDATES,
    CONF_ENABLE_DNS_SETTINGS,
    CONF_ENABLE_CASCADE,
    CONF_ENABLE_WLAN_QUALITY,
    DEFAULT_ENABLE_WLAN_QUALITY,
    FEEDBACK_URL,
    SUPPORT_URL,
    YOUTUBE_SUB_URL,
    VERSION,
    CONF_ENABLE_CLEANUP,
    CONF_ENABLE_STATIC_IP,
    CONF_LOST_AFTER_DAYS,
    DEFAULT_ENABLE_CASCADE,
    DEFAULT_ENABLE_CLEANUP,
    DEFAULT_LOST_AFTER_DAYS,
    MAX_LOST_AFTER_DAYS,
    MIN_LOST_AFTER_DAYS,
    CONF_NC_ENABLED,
    CONF_NC_TYPES,
    DEFAULT_NC_ENABLED,
    CONF_ENABLE_PARENTAL,
    DEFAULT_CHECK_UPDATES,
    CONF_ENABLE_SYSTEM_STATS,
    CONF_ENABLE_TRAFFIC,
    CONF_TRAFFIC_UNIT,
    DEFAULT_ENABLE_TRAFFIC,
    DEFAULT_TRAFFIC_UNIT,
    DEFAULT_ENABLE_DNS_SETTINGS,
    DEFAULT_ENABLE_STATIC_IP,
    DEFAULT_ENABLE_PARENTAL,
    DEFAULT_ENABLE_SYSTEM_STATS,
    CONF_ENABLE_REPEATERS,
    CONF_HOST_DEVICE_FILTER,
    CONF_IP_RANGES,
    CONF_PAIRING_MINUTES,
    CONF_PORT,
    CONF_REMOTE_ACCESS,
    CONF_SCAN_INTERVAL,
    CONF_TRACK_ADDRESS_SOURCE,
    CONF_GUEST_SERVICE,
    CONF_TRACK_WLAN_BAND,
    CONF_USE_TLS,
    DEFAULT_ADDRESS_SOURCE_INTERVAL,
    DEFAULT_ENABLE_CONTROLS,
    DEFAULT_DEVICE_TRACKER_FILTER,
    DEFAULT_ENABLE_DEVICE_TRACKER,
    DEFAULT_ENABLE_HOST_DEVICES,
    DEFAULT_ENABLE_REPEATERS,
    DEFAULT_HOST,
    DEFAULT_HOST_DEVICE_FILTER,
    DEFAULT_IP_RANGES,
    DEFAULT_PAIRING_MINUTES,
    DEFAULT_PORT,
    DEFAULT_REMOTE_ACCESS,
    DEFAULT_SCAN_INTERVAL,
    DEFAULT_TRACK_ADDRESS_SOURCE,
    DEFAULT_GUEST_SERVICE,
    DEFAULT_TRACK_WLAN_BAND,
    DEFAULT_USE_TLS,
    DEFAULT_USERNAME,
    DOMAIN,
    MAX_PAIRING_MINUTES,
    MAX_SCAN_INTERVAL,
    MIN_PAIRING_MINUTES,
    MIN_SCAN_INTERVAL,
)

DATA_SCHEMA_USER = vol.Schema(
    {
        vol.Required(CONF_HOST, default=DEFAULT_HOST): str,
        vol.Required(CONF_USERNAME, default=DEFAULT_USERNAME): str,
        vol.Required(CONF_PASSWORD): str,
        vol.Optional(CONF_USE_TLS, default=DEFAULT_USE_TLS): bool,
        vol.Optional(CONF_PORT, default=DEFAULT_PORT): vol.All(
            vol.Coerce(int), vol.Range(min=0, max=65535)
        ),
        vol.Optional(CONF_REMOTE_ACCESS, default=DEFAULT_REMOTE_ACCESS): bool,
    }
)

RESULT_SUCCESS = "success"
RESULT_INVALID_AUTH = "invalid_auth"
RESULT_INSUFFICIENT_PERMISSIONS = "insufficient_permissions"
RESULT_CANNOT_CONNECT = "cannot_connect"
RESULT_NO_HOSTS_SERVICE = "no_hosts_service"


SUPPORT_PLACEHOLDERS = {"youtube_url": YOUTUBE_SUB_URL, "support_url": SUPPORT_URL}


class FritzboxNetzwerkConfigFlow(ConfigFlow, domain=DOMAIN):
    """Fuehrt durch die Einrichtung."""

    VERSION = 1

    def __init__(self) -> None:
        """Initialisiert den Flow."""
        self._host: str = DEFAULT_HOST
        self._username: str = DEFAULT_USERNAME
        self._password: str = ""
        self._use_tls: bool = DEFAULT_USE_TLS
        self._port: int = 0
        self._remote_access: bool = False
        self._serial_number: str = ""
        self._model: str = "FRITZ!Box"

    def _try_connect(self) -> str:
        """Prueft Erreichbarkeit, Anmeldung und Rechte (blockierend)."""
        try:
            connection = create_connection({
                CONF_HOST: self._host,
                CONF_USERNAME: self._username,
                CONF_PASSWORD: self._password,
                CONF_USE_TLS: self._use_tls,
                CONF_PORT: self._port,
                CONF_REMOTE_ACCESS: self._remote_access,
            })
            # Der Hosts-Dienst ist die eigentliche Datenquelle. Wenn die
            # Rechte fehlen, faellt das genau hier auf - nicht erst
            # Stunden spaeter beim ersten Abruf.
            connection.call_action("Hosts1", "GetHostNumberOfEntries")
        except (FritzSecurityError, FritzAuthorizationError):
            return RESULT_INVALID_AUTH
        except FritzServiceError:
            return RESULT_NO_HOSTS_SERVICE
        except RequestsConnectionError:
            return RESULT_CANNOT_CONNECT
        except FritzConnectionException:
            return RESULT_INSUFFICIENT_PERMISSIONS

        # Die Seriennummer dient nur als interne Kennung (unique_id) und ist
        # fuer den Betrieb der Integration nicht erforderlich - die
        # eigentlichen Daten liefert der Hosts-Dienst, dessen Abfrage oben
        # schon erfolgreich war. Manche Modelle (beobachtet: FRITZ!Box 5690
        # Pro) lehnen DeviceInfo1/GetInfo trotz passender Zugangsdaten mit
        # HTTP 401 ab. Ohne dieses Abfangen fuehrte das zu einer
        # unbehandelten Ausnahme und der Einrichtungsdialog zeigte nur
        # "Unknown error" - obwohl Benutzername, Kennwort und Rechte in
        # Ordnung waren. Schlaegt die Abfrage fehl, wird stattdessen die
        # Host-Adresse als Kennung verwendet; die Einrichtung laeuft normal
        # weiter.
        try:
            self._serial_number = str(
                connection.call_action("DeviceInfo1", "GetInfo").get(
                    "NewSerialNumber", ""
                )
            )
        except (FritzConnectionException, RequestException):
            self._serial_number = ""
        self._model = connection.modelname or "FRITZ!Box"
        return RESULT_SUCCESS

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Erster und einziger Einrichtungsschritt."""
        if user_input is None:
            return self.async_show_form(
                step_id="user",
                data_schema=DATA_SCHEMA_USER,
                description_placeholders=SUPPORT_PLACEHOLDERS,
            )

        self._host = user_input[CONF_HOST].strip()
        self._port = user_input.get(CONF_PORT, DEFAULT_PORT)
        self._remote_access = user_input.get(CONF_REMOTE_ACCESS, DEFAULT_REMOTE_ACCESS)
        self._username = user_input[CONF_USERNAME]
        self._password = user_input[CONF_PASSWORD]
        self._use_tls = self._remote_access or user_input.get(CONF_USE_TLS, DEFAULT_USE_TLS)

        result = await self.hass.async_add_executor_job(self._try_connect)
        if result != RESULT_SUCCESS:
            return self.async_show_form(
                step_id="user",
                data_schema=DATA_SCHEMA_USER,
                errors={"base": result},
                description_placeholders=SUPPORT_PLACEHOLDERS,
            )

        await self.async_set_unique_id(self._serial_number or self._host)
        self._abort_if_unique_id_configured()

        return self.async_create_entry(
            title=f"{self._model} Netzwerk",
            data={
                CONF_HOST: self._host,
                CONF_USERNAME: self._username,
                CONF_PASSWORD: self._password,
                CONF_USE_TLS: self._use_tls,
                CONF_PORT: self._port,
                CONF_REMOTE_ACCESS: self._remote_access,
            },
        )

    async def async_step_reauth(
        self, entry_data: Mapping[str, Any]
    ) -> ConfigFlowResult:
        """Startet die erneute Anmeldung."""
        self._host = entry_data[CONF_HOST]
        self._port = entry_data.get(CONF_PORT, DEFAULT_PORT)
        self._remote_access = entry_data.get(CONF_REMOTE_ACCESS, DEFAULT_REMOTE_ACCESS)
        self._username = entry_data[CONF_USERNAME]
        self._use_tls = entry_data.get(CONF_USE_TLS, DEFAULT_USE_TLS)
        return await self.async_step_reauth_confirm()

    async def async_step_reauth_confirm(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Fragt Benutzername und Passwort erneut ab."""
        schema = vol.Schema(
            {
                vol.Required(CONF_USERNAME, default=self._username): str,
                vol.Required(CONF_PASSWORD): str,
            }
        )
        if user_input is None:
            return self.async_show_form(
                step_id="reauth_confirm",
                data_schema=schema,
                description_placeholders={"host": self._host},
            )

        self._username = user_input[CONF_USERNAME]
        self._password = user_input[CONF_PASSWORD]

        result = await self.hass.async_add_executor_job(self._try_connect)
        if result != RESULT_SUCCESS:
            return self.async_show_form(
                step_id="reauth_confirm",
                data_schema=schema,
                description_placeholders={"host": self._host},
                errors={"base": result},
            )

        return self.async_update_reload_and_abort(
            self._get_reauth_entry(),
            data_updates={
                CONF_USERNAME: self._username,
                CONF_PASSWORD: self._password,
            },
        )

    async def async_step_reconfigure(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Aendert Adresse/Zugangsdaten/Fernzugriff, ohne die Integration neu anzulegen.

        Idee 16 aus feature-ideen.md: seit 1.6.3 gibt es mit Port und
        Fernzugriffsschalter (PR #19, 1.6.2) mehr Einstellungen, die Nutzer
        aendern moechten, ohne die Integration zu loeschen und neu
        einzurichten (und dabei z. B. den Reconfigure-Flow-Dialog ihrer
        Automationen/Dashboards neu verknuepfen zu muessen).

        Das Kennwort wird - wie beim bestehenden Reauth-Flow - immer neu
        abgefragt statt mit dem alten Wert vorausgefuellt, damit es nicht
        im Klartext in einem sichtbaren Formularfeld landet.
        """
        entry = self._get_reconfigure_entry()
        schema = vol.Schema(
            {
                vol.Required(CONF_HOST, default=entry.data[CONF_HOST]): str,
                vol.Required(CONF_USERNAME, default=entry.data[CONF_USERNAME]): str,
                vol.Required(CONF_PASSWORD): str,
                vol.Optional(
                    CONF_USE_TLS, default=entry.data.get(CONF_USE_TLS, DEFAULT_USE_TLS)
                ): bool,
                vol.Optional(
                    CONF_PORT, default=entry.data.get(CONF_PORT, DEFAULT_PORT)
                ): vol.All(vol.Coerce(int), vol.Range(min=0, max=65535)),
                vol.Optional(
                    CONF_REMOTE_ACCESS,
                    default=entry.data.get(CONF_REMOTE_ACCESS, DEFAULT_REMOTE_ACCESS),
                ): bool,
            }
        )

        if user_input is None:
            return self.async_show_form(step_id="reconfigure", data_schema=schema)

        self._host = user_input[CONF_HOST].strip()
        self._port = user_input.get(CONF_PORT, DEFAULT_PORT)
        self._remote_access = user_input.get(CONF_REMOTE_ACCESS, DEFAULT_REMOTE_ACCESS)
        self._username = user_input[CONF_USERNAME]
        self._password = user_input[CONF_PASSWORD]
        self._use_tls = self._remote_access or user_input.get(
            CONF_USE_TLS, DEFAULT_USE_TLS
        )

        result = await self.hass.async_add_executor_job(self._try_connect)
        if result != RESULT_SUCCESS:
            return self.async_show_form(
                step_id="reconfigure", data_schema=schema, errors={"base": result}
            )

        # Verhindert, dass eine geaenderte Adresse versehentlich auf eine
        # ANDERE, bereits vorhandene FRITZ!Box zeigt (erkennbar an einer
        # abweichenden Seriennummer). Wird die Seriennummer nicht geliefert
        # (siehe _try_connect - z. B. FRITZ!Box 5690 Pro), greift dieser
        # Schutz nicht, weil die bestehende Kennung dann ohnehin schon die
        # alte Host-Adresse war - ein bekanntes, bereits vor 1.6.3
        # bestehendes Verhalten der Kennungsvergabe.
        await self.async_set_unique_id(self._serial_number or self._host)
        self._abort_if_unique_id_mismatch()

        return self.async_update_reload_and_abort(
            entry,
            data_updates={
                CONF_HOST: self._host,
                CONF_USERNAME: self._username,
                CONF_PASSWORD: self._password,
                CONF_USE_TLS: self._use_tls,
                CONF_PORT: self._port,
                CONF_REMOTE_ACCESS: self._remote_access,
            },
        )

    @staticmethod
    @callback
    def async_get_options_flow(
        config_entry: ConfigEntry,
    ) -> FritzboxNetzwerkOptionsFlow:
        """Liefert den Options-Flow."""
        return FritzboxNetzwerkOptionsFlow()


class FritzboxNetzwerkOptionsFlow(OptionsFlowWithReload):
    """Einstellungen, die ohne Neuanlage geaendert werden koennen."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Zeigt und speichert die Optionen."""
        if user_input is not None:
            if CONF_GUEST_SERVICE in user_input:
                try:
                    user_input[CONF_GUEST_SERVICE] = int(user_input[CONF_GUEST_SERVICE])
                except (TypeError, ValueError):
                    user_input[CONF_GUEST_SERVICE] = DEFAULT_GUEST_SERVICE
            # Die Bruecke liest die Meldungsarten als {Art: an/aus}; der Dialog
            # liefert eine Liste der angehakten Arten.
            if CONF_NC_TYPES in user_input:
                chosen = set(user_input[CONF_NC_TYPES] or [])
                user_input[CONF_NC_TYPES] = {t: t in chosen for t in NC_TYPE_ORDER}
            return self.async_create_entry(title="", data=user_input)

        options = self.config_entry.options
        nc_stored = options.get(CONF_NC_TYPES)
        nc_stored = nc_stored if isinstance(nc_stored, dict) else {}
        nc_selected = [t for t in NC_TYPE_ORDER if nc_stored.get(t, True)]
        schema = vol.Schema(
            {
                vol.Optional(
                    CONF_SCAN_INTERVAL,
                    default=options.get(CONF_SCAN_INTERVAL, DEFAULT_SCAN_INTERVAL),
                ): vol.All(
                    vol.Coerce(int),
                    vol.Range(min=MIN_SCAN_INTERVAL, max=MAX_SCAN_INTERVAL),
                ),
                vol.Optional(
                    CONF_TRACK_ADDRESS_SOURCE,
                    default=options.get(
                        CONF_TRACK_ADDRESS_SOURCE, DEFAULT_TRACK_ADDRESS_SOURCE
                    ),
                ): bool,
                vol.Optional(
                    CONF_ADDRESS_SOURCE_INTERVAL,
                    default=options.get(
                        CONF_ADDRESS_SOURCE_INTERVAL, DEFAULT_ADDRESS_SOURCE_INTERVAL
                    ),
                ): vol.All(vol.Coerce(int), vol.Range(min=1, max=1440)),
                vol.Optional(
                    CONF_TRACK_WLAN_BAND,
                    default=options.get(CONF_TRACK_WLAN_BAND, DEFAULT_TRACK_WLAN_BAND),
                ): bool,
                vol.Optional(
                    CONF_ENABLE_DEVICE_TRACKER,
                    default=options.get(
                        CONF_ENABLE_DEVICE_TRACKER, DEFAULT_ENABLE_DEVICE_TRACKER
                    ),
                ): bool,
                # Seit 2.2.0 (Issue #42): Tracker nur fuer eine Auswahl von Geraeten.
                vol.Optional(
                    CONF_DEVICE_TRACKER_FILTER,
                    default=options.get(
                        CONF_DEVICE_TRACKER_FILTER, DEFAULT_DEVICE_TRACKER_FILTER
                    ),
                ): selector.TextSelector(),
                vol.Optional(
                    CONF_ENABLE_REPEATERS,
                    default=options.get(
                        CONF_ENABLE_REPEATERS, DEFAULT_ENABLE_REPEATERS
                    ),
                ): bool,
                vol.Optional(
                    CONF_ENABLE_CONTROLS,
                    default=options.get(
                        CONF_ENABLE_CONTROLS, DEFAULT_ENABLE_CONTROLS
                    ),
                ): bool,
                # Issue #20: auf manchen Boxen (z. B. FRITZ!Box 4060) liegt das
                # Gast-WLAN nicht auf Dienst 3. "0" = automatisch erkennen.
                vol.Optional(
                    CONF_GUEST_SERVICE,
                    default="0"
                    if str(options.get(CONF_GUEST_SERVICE, DEFAULT_GUEST_SERVICE)) == "1"
                    else str(options.get(CONF_GUEST_SERVICE, DEFAULT_GUEST_SERVICE)),
                ): selector.SelectSelector(
                    selector.SelectSelectorConfig(
                        options=["0", "2", "3", "4"],
                        mode=selector.SelectSelectorMode.DROPDOWN,
                        translation_key="guest_service",
                    )
                ),
                vol.Optional(
                    CONF_PAIRING_MINUTES,
                    default=options.get(
                        CONF_PAIRING_MINUTES, DEFAULT_PAIRING_MINUTES
                    ),
                ): vol.All(
                    vol.Coerce(int),
                    vol.Range(min=MIN_PAIRING_MINUTES, max=MAX_PAIRING_MINUTES),
                ),
                # Idee 7 aus feature-ideen.md: Zaehler-Sensoren je benanntem
                # IP-Bereich, z. B. "Drucker online: 2 von 3". Eine Zeile je
                # Bereich ("Name=Muster"), siehe hosts.parse_ip_ranges - dieselbe
                # Platzhalter-Syntax wie das Kartenfeld "IP-Filter".
                vol.Optional(
                    CONF_IP_RANGES,
                    default=options.get(CONF_IP_RANGES, DEFAULT_IP_RANGES),
                ): selector.TextSelector(
                    selector.TextSelectorConfig(multiline=True)
                ),
                # Idee 9 aus feature-ideen.md: Netzwerkgeraete als eigene
                # Home-Assistant-Geraete (mit Hersteller aus der OUI-Liste und
                # einem Verbunden-Status), nur fuer die ausgewaehlten Bereiche.
                vol.Optional(
                    CONF_ENABLE_HOST_DEVICES,
                    default=options.get(
                        CONF_ENABLE_HOST_DEVICES, DEFAULT_ENABLE_HOST_DEVICES
                    ),
                ): bool,
                vol.Optional(
                    CONF_ENABLE_SYSTEM_STATS,
                    default=options.get(
                        CONF_ENABLE_SYSTEM_STATS, DEFAULT_ENABLE_SYSTEM_STATS
                    ),
                ): bool,
                # Seit 2.0.0b2: Datenverbrauch je Geraet (Online-Monitor der Box).
                vol.Optional(
                    CONF_ENABLE_TRAFFIC,
                    default=options.get(CONF_ENABLE_TRAFFIC, DEFAULT_ENABLE_TRAFFIC),
                ): bool,
                vol.Optional(
                    CONF_TRAFFIC_UNIT,
                    default=str(options.get(CONF_TRAFFIC_UNIT, DEFAULT_TRAFFIC_UNIT)),
                ): selector.SelectSelector(
                    selector.SelectSelectorConfig(
                        options=["bytes", "bits"],
                        mode=selector.SelectSelectorMode.DROPDOWN,
                        translation_key="traffic_unit",
                    )
                ),
                vol.Optional(
                    CONF_CHECK_UPDATES,
                    default=options.get(CONF_CHECK_UPDATES, DEFAULT_CHECK_UPDATES),
                ): bool,
                vol.Optional(
                    CONF_ENABLE_PARENTAL,
                    default=options.get(CONF_ENABLE_PARENTAL, DEFAULT_ENABLE_PARENTAL),
                ): bool,
                vol.Optional(
                    CONF_ENABLE_DNS_SETTINGS,
                    default=options.get(
                        CONF_ENABLE_DNS_SETTINGS, DEFAULT_ENABLE_DNS_SETTINGS
                    ),
                ): bool,
                vol.Optional(
                    CONF_ENABLE_STATIC_IP,
                    default=options.get(CONF_ENABLE_STATIC_IP, DEFAULT_ENABLE_STATIC_IP),
                ): bool,
                vol.Optional(
                    CONF_ENABLE_CLEANUP,
                    default=options.get(CONF_ENABLE_CLEANUP, DEFAULT_ENABLE_CLEANUP),
                ): bool,
                # Seit 2.1.2: Kaskaden-Erkennung (Issue #41), experimentell, Standard aus.
                vol.Optional(
                    CONF_ENABLE_CASCADE,
                    default=options.get(CONF_ENABLE_CASCADE, DEFAULT_ENABLE_CASCADE),
                ): bool,
                # 2.3.0: WLAN-Qualitaet und Funkkanaele, Standard an.
                vol.Optional(
                    CONF_ENABLE_WLAN_QUALITY,
                    default=options.get(CONF_ENABLE_WLAN_QUALITY, DEFAULT_ENABLE_WLAN_QUALITY),
                ): bool,
                # Seit 2.0.2: "verloren" nach N Tagen offline (0 = aus).
                vol.Optional(
                    CONF_LOST_AFTER_DAYS,
                    default=options.get(CONF_LOST_AFTER_DAYS, DEFAULT_LOST_AFTER_DAYS),
                ): vol.All(
                    vol.Coerce(int),
                    vol.Range(min=MIN_LOST_AFTER_DAYS, max=MAX_LOST_AFTER_DAYS),
                ),
                vol.Optional(
                    CONF_HOST_DEVICE_FILTER,
                    default=options.get(
                        CONF_HOST_DEVICE_FILTER, DEFAULT_HOST_DEVICE_FILTER
                    ),
                ): selector.TextSelector(),
                # Seit 1.9.2b1: Meldungen an das (optionale) Notification Center.
                vol.Optional(
                    CONF_NC_ENABLED,
                    default=options.get(CONF_NC_ENABLED, DEFAULT_NC_ENABLED),
                ): bool,
                vol.Optional(
                    CONF_NC_TYPES, default=nc_selected
                ): selector.SelectSelector(
                    selector.SelectSelectorConfig(
                        options=list(NC_TYPE_ORDER),
                        multiple=True,
                        mode=selector.SelectSelectorMode.LIST,
                        translation_key="nc_types",
                    )
                ),
            }
        )
        # 2.3.0: Version, Update-Hinweis und Rueckmeldeseite oben im Dialog.
        coordinator = getattr(self.config_entry, "runtime_data", None)
        release = getattr(coordinator, "_latest_release", None) or {}
        latest = release.get("version")
        update_info = f" · ⬆ v{latest}" if latest and is_newer(latest, VERSION) else ""
        return self.async_show_form(
            step_id="init",
            data_schema=schema,
            description_placeholders={
                "version": VERSION,
                "update_info": update_info,
                "feedback_url": FEEDBACK_URL,
                **SUPPORT_PLACEHOLDERS,
            },
        )
