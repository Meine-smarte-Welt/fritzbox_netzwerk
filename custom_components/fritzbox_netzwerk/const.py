# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 03654341109414a30a5b3941de57bb5a2bc52b54686e0acd6711ced7d7faf890
"""Konstanten der Integration fritzbox_netzwerk."""

from typing import Final

from homeassistant.const import Platform

DOMAIN: Final = "fritzbox_netzwerk"
MANUFACTURER: Final = "FRITZ!"
VERSION: Final = "2.5.0"

PLATFORMS: Final = [
    Platform.SENSOR,
    Platform.BINARY_SENSOR,
    Platform.DEVICE_TRACKER,
    Platform.SWITCH,
    Platform.BUTTON,
    Platform.EVENT,
]

# --- Konfiguration (Config Entry) ---------------------------------------
CONF_USE_TLS: Final = "use_tls"
CONF_PORT: Final = "port"
CONF_REMOTE_ACCESS: Final = "remote_access"

DEFAULT_HOST: Final = "fritz.box"
DEFAULT_USERNAME: Final = "admin"
DEFAULT_USE_TLS: Final = False
DEFAULT_PORT: Final = 0
DEFAULT_REMOTE_ACCESS: Final = False

# --- Optionen (Options Flow) --------------------------------------------
CONF_SCAN_INTERVAL: Final = "scan_interval"
CONF_TRACK_ADDRESS_SOURCE: Final = "track_address_source"
CONF_ADDRESS_SOURCE_INTERVAL: Final = "address_source_interval"
CONF_TRACK_WLAN_BAND: Final = "track_wlan_band"
CONF_GUEST_SERVICE: Final = "guest_service"
CONF_ENABLE_DEVICE_TRACKER: Final = "enable_device_tracker"
# 2.2.0 (Issue #42): Tracker nur fuer eine Auswahl (IP, MAC oder Name; leer = alle Geraete).
CONF_DEVICE_TRACKER_FILTER: Final = "device_tracker_filter"
CONF_ENABLE_CONTROLS: Final = "enable_controls"
CONF_ENABLE_REPEATERS: Final = "enable_repeaters"
CONF_PAIRING_MINUTES: Final = "pairing_minutes"
# Benannte IP-Bereiche fuer Zaehler-Sensoren (Idee 7 aus feature-ideen.md),
# z. B. "Drucker=192.168.2.*" - eine Zeile je Bereich, siehe hosts.parse_ip_ranges.
CONF_IP_RANGES: Final = "ip_ranges"
# Netzwerkgeraete als eigene HA-Geraete (Idee 9): Schalter + Auswahlmuster
# (gleiche Platzhalter-Syntax wie der Kartenfilter ip_filter). Standardmaessig
# aus und ohne Muster wird nichts angelegt.
CONF_ENABLE_HOST_DEVICES: Final = "enable_host_devices"
CONF_ENABLE_SYSTEM_STATS: Final = "enable_system_stats"
CONF_ENABLE_PARENTAL: Final = "enable_parental_control"
# Datenverbrauch je Geraet ueber 7 Tage (seit 2.0.0b2, experimentell): liest die
# Datenraten des Online-Monitors der Weboberflaeche, siehe traffic.py.
CONF_ENABLE_TRAFFIC: Final = "enable_traffic"
CONF_TRAFFIC_UNIT: Final = "traffic_unit"
CONF_CHECK_UPDATES: Final = "check_updates"
CONF_HOST_DEVICE_FILTER: Final = "host_device_filter"
# DNS-Einstellungen der Box aendern (REST-Schnittstelle der
# Weboberflaeche - siehe dns_settings.py). Lesen ist immer moeglich.
CONF_ENABLE_DNS_SETTINGS: Final = "enable_dns_settings"
# Feste IPv4-Adresse je Geraet setzen (experimentell, siehe static_ip.py).
CONF_ENABLE_STATIC_IP: Final = "enable_static_ip"
# Ungenutzte Verbindungen aus der Geraeteliste der Box entfernen (seit 2.0.2,
# siehe cleanup.py). Standardmaessig aus.
CONF_ENABLE_CLEANUP: Final = "enable_cleanup"
# Seit 2.1.2 (Issue #41): Kaskadierte FRITZ!Boxen als Zwischenstation erkennen (experimentell, Standard aus).
CONF_ENABLE_CASCADE: Final = "enable_cascade_detection"
# "Verloren" (seit 2.0.2): ein Geraet, das offline ist und seit mehr als N Tagen
# nicht mehr gesehen wurde. 0 = Funktion aus.
CONF_LOST_AFTER_DAYS: Final = "lost_after_days"
# Optionale Anbindung an das Notification Center (seit 1.9.2b1): Hauptschalter
# und Auswahl der gesendeten Meldungsarten. Die Namen entsprechen denen der
# Bruecke (notification_bridge.OPT_ENABLED / OPT_TYPES).
CONF_NC_ENABLED: Final = "nc_enabled"
CONF_NC_TYPES: Final = "nc_types"

DEFAULT_SCAN_INTERVAL: Final = 60  # Sekunden
DEFAULT_TRACK_ADDRESS_SOURCE: Final = True
DEFAULT_ADDRESS_SOURCE_INTERVAL: Final = 15  # Minuten
DEFAULT_TRACK_WLAN_BAND: Final = True
DEFAULT_GUEST_SERVICE: Final = 0  # 0 = automatisch erkennen, 1-4 = fest (Issue #20)
DEFAULT_ENABLE_DEVICE_TRACKER: Final = False
DEFAULT_DEVICE_TRACKER_FILTER: Final = ""
DEFAULT_ENABLE_CONTROLS: Final = False
DEFAULT_ENABLE_REPEATERS: Final = True
DEFAULT_PAIRING_MINUTES: Final = 5  # Minuten
DEFAULT_IP_RANGES: Final = ""
DEFAULT_ENABLE_HOST_DEVICES: Final = False
# Idee 21 (inoffizielle Weboberflaeche - siehe webui.py)
DEFAULT_ENABLE_SYSTEM_STATS: Final = False
DEFAULT_ENABLE_TRAFFIC: Final = False
# Einheit der Rohwerte des Online-Monitors: "bytes" (Byte/s, Annahme) oder "bits".
DEFAULT_TRAFFIC_UNIT: Final = "bytes"
# Idee 22: Zugangsprofile der Kindersicherung ueber die Weboberflaeche
DEFAULT_ENABLE_PARENTAL: Final = False
DEFAULT_CHECK_UPDATES: Final = True
DEFAULT_ENABLE_DNS_SETTINGS: Final = False
DEFAULT_ENABLE_STATIC_IP: Final = False
DEFAULT_ENABLE_CLEANUP: Final = False
DEFAULT_ENABLE_CASCADE: Final = False
DEFAULT_LOST_AFTER_DAYS: Final = 7
MIN_LOST_AFTER_DAYS: Final = 0
MAX_LOST_AFTER_DAYS: Final = 365
DEFAULT_NC_ENABLED: Final = True
UPDATE_CHECK_HOURS: Final = 24
# Wer eine Vorabversion (b/rc) installiert hat, fragt die Release-Liste ab, weil
# "releases/latest" Vorabversionen nie liefert.
GITHUB_RELEASES_LIST_URL: Final = (
    "https://api.github.com/repos/Meine-smarte-Welt/fritzbox_netzwerk/releases?per_page=5"
)
GITHUB_LATEST_RELEASE_URL: Final = (
    "https://api.github.com/repos/Meine-smarte-Welt/fritzbox_netzwerk/releases/latest"
)
SERVICE_INSTALL_BLUEPRINTS: Final = "install_blueprints"
ATTR_OVERWRITE: Final = "overwrite"
BLUEPRINTS_DIRNAME: Final = "blueprints"
PROFILE_REVERT_STORAGE_VERSION: Final = 1
SYSTEM_STATS_INTERVAL_MINUTES: Final = 5
TRAFFIC_STORAGE_VERSION: Final = 1
# Abstand der Abrufe des Online-Monitors und der Zuordnung Datenquelle -> Geraet.
TRAFFIC_INTERVAL_SECONDS: Final = 120
TRAFFIC_SOURCES_INTERVAL_SECONDS: Final = 900
INTERNET_BLOCK_STORAGE_VERSION: Final = 1
DEFAULT_HOST_DEVICE_FILTER: Final = ""

MIN_PAIRING_MINUTES: Final = 1
MAX_PAIRING_MINUTES: Final = 120

# Laut AVMs TR-064-Beschreibung des Hosts-Dienstes (X_AVM-DE_GetInfo /
# X_AVM-DE_FriendlynameMaxChars): die FRITZ!Box erlaubt fuer die
# "Bezeichnung" (X_AVM-DE_FriendlyName) 1 bis 64 Zeichen.
MAX_FRIENDLY_NAME_LENGTH: Final = 64
MIN_SCAN_INTERVAL: Final = 30
MAX_SCAN_INTERVAL: Final = 3600

# --- Attribute des Sammelsensors ----------------------------------------
ATTR_HOSTS: Final = "hosts"
ATTR_TOTAL: Final = "gesamt"
ATTR_ACTIVE: Final = "aktiv"
ATTR_INACTIVE: Final = "inaktiv"
ATTR_GUESTS: Final = "gastnetz"
ATTR_BLOCKED: Final = "gesperrt"
ATTR_UPDATES: Final = "updates_verfuegbar"
ATTR_STATIC: Final = "statische_ip"
ATTR_LAST_SCAN: Final = "letzte_abfrage"
ATTR_ADDRESS_SOURCE_SCAN: Final = "letzte_ip_typ_abfrage"
ATTR_ADDRESS_SOURCE_STATE: Final = "ip_typ_erfassung"

# --- Dienste -------------------------------------------------------------
SERVICE_SET_DEVICE_NAME: Final = "set_device_name"
SERVICE_WAKE_ON_LAN: Final = "wake_on_lan"
SERVICE_SET_INTERNET_ACCESS: Final = "set_internet_access"
SERVICE_LIST_ACCESS_PROFILES: Final = "list_access_profiles"
SERVICE_GET_ACCESS_PROFILE: Final = "get_access_profile"
SERVICE_SET_ACCESS_PROFILE: Final = "set_access_profile"
SERVICE_SET_MAC_FILTER: Final = "set_mac_filter"
SERVICE_START_PAIRING: Final = "start_pairing"
SERVICE_REBOOT_MESH: Final = "reboot_mesh"
SERVICE_GAST_WLAN_INFO: Final = "gast_wlan_info"
SERVICE_SET_WLAN_CHANNEL: Final = "set_wlan_channel"
SERVICE_GET_DNS_FILTER: Final = "get_dns_filter"
SERVICE_CHANGE_DNS_FILTER: Final = "change_dns_filter"
SERVICE_GET_WLAN_ENVIRONMENT: Final = "get_wlan_environment"
SERVICE_SCAN_WLAN_ENVIRONMENT: Final = "scan_wlan_environment"
SERVICE_SET_DEVICE_NOTE: Final = "set_device_note"
SERVICE_UPDATE_OUI: Final = "update_oui"
SERVICE_GET_DNS_SETTINGS: Final = "get_dns_settings"
SERVICE_SET_DNS_SETTINGS: Final = "set_dns_settings"
SERVICE_SET_STATIC_IP: Final = "set_static_ip"
SERVICE_MARK_RESERVED: Final = "mark_devices_reserved"
SERVICE_REMOVE_UNUSED: Final = "remove_unused_connections"
# 2.2.0: manuelle Mesh-Zuordnung (Drag und Drop in der Karte), nur fuer Administratoren.
SERVICE_SET_MESH_PARENT: Final = "set_mesh_parent"
SERVICE_SET_MESH_HUB: Final = "set_mesh_hub"
SERVICE_RESET_MESH_TOPOLOGY: Final = "reset_mesh_topology"
ATTR_CHILD: Final = "child"
ATTR_PARENT: Final = "parent"
# 2.4.x: optionale Zusatzangaben zur manuellen Zuordnung (z. B. von einem Access Point gemeldet).
ATTR_BAND: Final = "band"
ATTR_SOURCE: Final = "source"
ATTR_LINK_MBIT: Final = "link_mbit"
ATTR_SIGNAL_DBM: Final = "signal_dbm"
ATTR_IP_FILTER: Final = "ip_filter"
ATTR_SERVICE: Final = "service"
ATTR_DRY_RUN: Final = "dry_run"

# WLANConfiguration-Dienstindex des Gast-WLANs - dieselbe Annahme (Dualband-
# Box: 1 = 2,4 GHz, 2 = 5 GHz, 3 = Gast), die switch.py (WLAN_BANDS) und
# coordinator.py (_wlan_supported) bereits fuer den Gast-WLAN-Schalter
# verwenden. Bewusst NICHT fritzconnections eigene FritzGuestWLAN-
# Autoerkennung (waehlt den hoechsten vorhandenen WLANConfiguration-Index) -
# auf Boxen mit mehr als drei WLAN-Diensten wuerde das vom Schalter abweichen
# und zu widerspruechlichen Angaben zwischen Schalter und Gast-WLAN-Info
# fuehren (Idee 11 aus feature-ideen.md).
GAST_WLAN_SERVICE_INDEX: Final = 3

ATTR_MAC: Final = "mac"
ATTR_NAME: Final = "name"
ATTR_BLOCKED_PARAM: Final = "blocked"
ATTR_PROFILE: Final = "profile"
ATTR_ENABLED: Final = "enabled"
ATTR_MINUTES: Final = "minutes"
ATTR_LABEL: Final = "label"
ATTR_NOTE: Final = "note"
ATTR_RESERVED: Final = "reserved"
ATTR_LOST_IGNORE: Final = "lost_ignore"
ATTR_HIDDEN: Final = "hidden"
# Optionales Feld in allen Diensten (Idee 14 aus feature-ideen.md): ohne
# Angabe wirkt ein Dienst weiterhin auf die zuerst geladene Box (bisheriges
# Verhalten, siehe README "Bekannte Einschränkungen").
ATTR_CONFIG_ENTRY: Final = "config_entry"

# --- Speicher ------------------------------------------------------------
LAST_SEEN_STORAGE_VERSION: Final = 1
FIRST_SEEN_STORAGE_VERSION: Final = 1
PAIRING_STORAGE_VERSION: Final = 1
NOTES_STORAGE_VERSION: Final = 1
TOPOLOGY_STORAGE_VERSION: Final = 1

# Ordner im Home-Assistant-Konfigurationsverzeichnis fuer Dateien, die ein
# HACS-Update NICHT ueberschreibt: heruntergeladene Herstellerliste und die
# eigenen Zuordnungen (Idee 4b/4c aus feature-ideen.md).
USER_DATA_DIRNAME: Final = "fritzbox_netzwerk"
OUI_UPDATE_FILENAME: Final = "oui_update.txt"
OUI_CUSTOM_FILENAME: Final = "oui_custom.txt"
# 2.2.0: hochgeladene Geraetebilder liegen je Eintrag in <user_data>/images/<entry_id>/<mac>.jpg.
IMAGES_DIRNAME: Final = "images"
IMAGE_MAX_UPLOAD_BYTES: Final = 1_500_000
IMAGE_MAX_EDGE: Final = 320
IMAGE_URL_BASE: Final = f"/api/{DOMAIN}/image"

# Filter "Neu (letzte N Tage)" in der Karte (Idee 2 aus feature-ideen.md).
NEW_DEVICE_FILTER_DAYS: Final = 7

# DHCP-Bereich (Idee 8 aus feature-ideen.md): Anfang/Ende aendern sich in der
# Praxis so gut wie nie (nur bei manueller Umstellung der DHCP-Einstellungen
# an der Box) - deshalb reicht ein fester, grosszuegiger Abstand zwischen den
# Abfragen von ``LANHostConfigManagement1.GetInfo``, unabhaengig von der
# (fuer etwas anderes gedachten) IP-Typ-Erfassung.
DHCP_POOL_INTERVAL_MINUTES: Final = 30

# Selten aendernde Angaben (Funkband je Geraet, Mesh-Topologie, externe IP, Leitungs-
# Sync-Raten) werden hoechstens so oft (Sekunden) neu von der Box geholt, statt bei
# jeder Aktualisierung. Spart pro Zyklus rund 10-20 TR-064-Aufrufe (Issue: hohe Last).
SLOW_FETCH_INTERVAL: Final = 300

# --- Dashboard-Karte -----------------------------------------------------
CARD_FILENAME: Final = "fritzbox-netzwerk-card.js"
URL_BASE: Final = f"/{DOMAIN}"
CARD_URL: Final = f"{URL_BASE}/{CARD_FILENAME}"
# Das Symbol der Integration (brand/icon.png) fuer die Titelzeile der Karte.
URL_BRAND: Final = f"/{DOMAIN}_brand"

# --- 2.3.0 -----------------------------------------------------------------

# WLAN-Qualitaet und Funkkanaele (Standard an).
CONF_ENABLE_WLAN_QUALITY: Final = "enable_wlan_quality"
DEFAULT_ENABLE_WLAN_QUALITY: Final = True

FEEDBACK_URL: Final = "https://feedback.meinesmartewelt.de/"
# 2.3.5: Hinweis in Einrichtung und Optionen (nur Links, nichts wird gesendet).
YOUTUBE_SUB_URL: Final = "https://www.youtube.com/@meinesmartewelt?sub_confirmation=1"
SUPPORT_URL: Final = "https://meinesmartewelt.de/linktree"

SERVICE_ADD_MESH_SWITCH: Final = "add_mesh_switch"
SERVICE_REMOVE_MESH_SWITCH: Final = "remove_mesh_switch"
SERVICE_SET_MESH_PORT: Final = "set_mesh_port"
SERVICE_SET_MESH_AP: Final = "set_mesh_ap"
ATTR_PORT: Final = "port"
ATTR_SWITCH_ID: Final = "switch_id"

# Registry der experimentellen Funktionen: Schluessel -> seit welcher Version.
# Die Karte fuehrt dieselben Schluessel in ``EXPERIMENTAL``.
EXPERIMENTAL_FEATURES: Final = {
    "link_signal": "2.5.0",  # Signalstaerke (dBm): auch direkte dBm-Werte der Box (Issue #51)
    "gast_wlan_guard": "2.5.0",  # Gast-WLAN-Zugangsdaten nur fuer das erkannte Gastnetz
    "powerline_mesh": "2.5.0",  # Powerline-Strecke zaehlt wie ein Kabel
    "repeater_sensors": "2.5.0",  # Sensoren "Verbundene Geraete" und "Uplink" je Repeater
    "wlan_set_channel": "2.5.0",  # Dienst set_wlan_channel (Issue #49)
    "mesh_line_speed": "2.5.0",  # Linien der Mesh-Karte nach Tempo faerben
    "scroll_rows": "2.5.0",  # max_visible_rows gilt fuer alle Reiter
    "dns_filter": "2.5.0",  # DNS-Filter der Box lesen und steuern
    "wlan_environment": "2.5.0",  # WLAN-Umgebung und Stoerquellen (Issue #49)
}
