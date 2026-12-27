// SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): b46b418248a5bd6ebfcf9814dfa656d98e70fbea74b9ab2ed0fa9f46cf3f4f91
/**
 * FRITZ!Box Netzwerk - Dashboard-Karte
 * Teil der Integration fritzbox_netzwerk (Meine-smarte-Welt).
 *
 * Bewusste Entwurfsentscheidungen:
 *
 * - Light DOM statt Shadow DOM. Im Shadow DOM loest <ha-icon> seine
 *   Icon-Definitionen unzuverlaessig auf, und ein zweiter Ladeweg der
 *   Moduldatei bricht dort still mit einer DOMException ab. Alle
 *   CSS-Klassen tragen deshalb das Praefix "fbn-", damit nichts in
 *   fremde Karten ausblutet.
 * - Skelett-Rendering: Werkzeugleiste und Tabellenkopf werden genau
 *   einmal gebaut, bei neuen Daten wird nur der <tbody> ersetzt. Damit
 *   verliert das Suchfeld bei jeder Aktualisierung des Sensors weder
 *   Fokus noch Inhalt und die Scrollposition bleibt stehen.
 * - Ein customElements.get()-Waechter verhindert, dass ein doppelt
 *   eingebundenes Modul beim zweiten define() abbricht.
 */

const FBN_VERSION = "2.5.0";
/** Fotos: längste Kante in Pixel (2.2.0), identisch zum Backend (IMAGE_MAX_EDGE). */
const IMAGE_MAX_EDGE = 320;
// Merker, dass der Hinweis auf weitere Bereiche (Tabs/Einstellungen) ausgeblendet wurde.
const MORE_HINT_KEY = "fbn-hint-more-areas";
// Zoom der Mesh-Karte (Faktor; 1 = Originalgröße), wie in der Zigbee2MQTT-Manager-Karte.
const MESH_ZOOM_MIN = 0.15;
const MESH_ZOOM_MAX = 3;
const MESH_ZOOM_KEY = "fritzbox_netzwerk_mesh_zoom";

/* ------------------------------------------------------------------ */
/* Konfiguration                                                       */
/* ------------------------------------------------------------------ */

const CONFIG_DEFAULTS = {
  entity: "",
  title: "FRITZ!Box Netzwerk",
  show_title: true,
  // 2.0.2: Icon der Integration vor dem Titel und aktueller Download/Upload der Box rechts daneben.
  show_icon: true,
  show_rates: true,
  language: "",

  // Spalten
  show_status: true,
  show_name: true,
  show_ip: true,
  show_mac: true,
  show_connection: true,
  show_ha_name: true,
  show_ip_type: true,
  show_wan: true,
  show_update: true,
  show_speed: true,
  show_model: false,
  show_type: false,
  show_last_seen: false,
  // Datenverbrauch der letzten 7 Tage (nur sichtbar, wenn die Integration Werte liefert).
  show_traffic: true,
  // Hersteller zur MAC-Adresse (aus der mitgelieferten OUI-Tabelle).
  show_vendor: false,
  // Funkband (2,4 / 5 / 6 GHz), in dem ein WLAN-Gerät gerade verbunden ist.
  show_band: false,
  // Mesh-Nachbar (FRITZ!Box oder Repeater), über den ein Gerät gerade
  // verbunden ist (Idee 5 aus feature-ideen.md). Nur bei mindestens einem
  // Repeater im Heimnetz überhaupt gefüllt.
  show_connected_via: false,
  // Eigenes Etikett und eigene Notiz je Gerät (Idee 3) - nur in Home
  // Assistant gespeichert, bearbeitbar im Detail-Popup.
  show_label: false,
  show_note: false,
  // Gruppierung der Liste (Idee 18): "", "state", "connection", "vendor",
  // "band", "subnet", "label" oder "mesh" (Mesh-Verbindung).
  group_by: "",
  show_group_select: true,
  // CSV-Export der sichtbaren Liste (Idee 18).
  show_csv_export: true,
  // Filter, Sortierung, Gruppierung und eingeklappte Gruppen pro Browser
  // merken (localStorage; Idee 18).
  remember_view: true,

  // Darstellung
  show_summary: true,
  show_search: true,
  show_filter: true,
  // 2.3.0: Einstellungen und Reiter sind standardmäßig an (Design-Vorgabe).
  show_controls: true,
  // Reiter Online-Monitor (Raten, Verbindungsdetails, Zähler) und Mesh-Karte; je nur mit Daten sichtbar.
  show_online: true,
  show_meshmap: true,
  // 2.5.0: Linien der Mesh-Karte nach Verbindungsrate färben (rot < 50, gelb < 100, sonst grün).
  color_lines_by_speed: true,
  // 2.3.0: Reiter WLAN-Qualität.
  show_wlan: true,
  // Versionsanzeige (Accordion) samt Update-Hinweis in den Einstellungen (nur sichtbar, wenn
  // die Steuerungsleiste an ist).
  show_version: true,
  // Zugangsprofil (Kindersicherung) im Detail-Popup - erscheint nur, wenn die Funktion in
  // den Integrationsoptionen eingeschaltet ist.
  show_parental: true,
  show_static_ip: true,
  show_tabs: true,
  // 2.1.0: Hinweiszeile "Weitere Bereiche verfügbar", solange Tabs/Einstellungen aus sind.
  show_more_hint: true,
  // Einzelne Filter-Buttons an/aus (nur wirksam, wenn show_filter an ist).
  filter_alle: true,
  filter_aktiv: true,
  filter_inaktiv: true,
  filter_gast: true,
  filter_gesperrt: true,
  filter_update: true,
  // Nur Geräte mit fester oder reservierter IP-Adresse (aktiv und inaktiv).
  filter_fest: true,
  filter_vpn: true,
  // Nur Geräte, die innerhalb der letzten 7 Tage zum ersten Mal gesehen
  // wurden (siehe hosts.apply_first_seen()/coordinator._update_first_seen()).
  filter_neu: true,
  // Nur inaktive Geräte, die seit mindestens 30 Tagen nicht mehr gesehen
  // wurden (oder noch nie, seit last_seen erfasst wird) - Arbeitsgrundlage
  // zum Aufräumen alter Einträge.
  filter_lange_offline: true,
  // 2.0.2: nur sichtbar, wenn die Integration "Verloren nach (Tagen)" eingeschaltet hat.
  filter_verloren: true,
  filter_ausgeblendet: true,
  // 2.0.2: Knopf "Ungenutzte IPs freigeben" (braucht die Option der Integration).
  show_cleanup: true,
  // Welcher Filter beim Laden/Neuöffnen aktiv ist. Standardmäßig
  // "aktiv" (vorher "alle"); über den Editor oder default_filter änderbar.
  default_filter: "aktiv",
  hide_inactive: false,
  // IP-Filter mit Platzhaltern: zeigt nur Geräte, deren IP-Adresse passt.
  // Mehrere Muster mit Komma, Semikolon oder Leerzeichen trennen; "*" steht
  // für beliebig viele, "?" für genau ein Zeichen, "!" vor einem Muster
  // schließt Treffer aus. Leer = alle Geräte. Beispiel: "192.168.2.*".
  ip_filter: "",
  // Klick auf die MAC-Adresse in der Tabelle kopiert sie (statt das Popup zu
  // öffnen). Im Popup bleibt der Kopier-Knopf in jedem Fall.
  mac_click_copies: true,
  compact: false,
  max_rows: 0,
  // Höchstzahl gleichzeitig sichtbarer Zeilen; darüber wird der
  // Datenbereich scrollbar, Kopf und Auswahl bleiben stehen. 0 = alle.
  max_visible_rows: 0,
  // Mindestabstand in Sekunden zwischen zwei automatischen Neuzeichnungen der
  // Liste. Waehrend du scrollst oder die Maus darueber bewegst, wird ohnehin
  // gewartet. 0 = sofort bei jeder Aenderung (Verhalten bis 1.8.0).
  refresh_interval: 15,
  show_details_popup: true,
  open_device_on_click: true,
  show_scroll_arrows: true,
  sticky_name: true,
  ip_opens_web: true,
  ip_web_fallback: true,

  // Sortierung
  sort_by: "ip",
  sort_dir: "asc",

  // Farben (leer = Wert des aktiven Themes)
  color_header_bg: "",
  color_header_text: "",
  color_row_text: "",
  color_row_alt_bg: "",
  color_border: "",
  color_active: "",
  color_inactive: "",
  color_guest: "",
  color_blocked: "",
  color_lost: "",
  color_update: "",
  color_static: "",
  color_accent: "",
  // Symbolfarbe je Kategorie-Chip (leer = folgt dem Akzent/Theme).
  color_cat_alle: "",
  color_cat_aktiv: "",
  color_cat_inaktiv: "",
  color_cat_gast: "",
  color_cat_gesperrt: "",
  color_cat_update: "",
  color_cat_fest: "",
  color_cat_vpn: "",
  color_cat_neu: "",
  color_cat_lange_offline: "",
  color_cat_verloren: "",
};

/**
 * Spaltendefinition. "prio" steuert das Verhalten auf schmalen Karten:
 * 3 verschwindet zuerst, dann 2. Spalten mit prio 1 bleiben immer.
 */
const COLUMNS = [
  { key: "status", cfg: "show_status", label: "", short: "", prio: 1, sortable: true, align: "center" },
  { key: "name", cfg: "show_name", label: "Gerät", prio: 1, sortable: true },
  { key: "ip", cfg: "show_ip", label: "IP-Adresse", prio: 1, sortable: true },
  { key: "mac", cfg: "show_mac", label: "MAC-Adresse", prio: 3, sortable: true },
  { key: "vendor", cfg: "show_vendor", label: "Hersteller", prio: 3, sortable: true },
  { key: "connection", cfg: "show_connection", label: "Verbindung", prio: 2, sortable: true },
  { key: "band", cfg: "show_band", label: "Funkband", prio: 3, sortable: true },
  { key: "connected_via", cfg: "show_connected_via", label: "Verbunden über", prio: 3, sortable: true },
  { key: "ha_name", cfg: "show_ha_name", label: "Home Assistant", prio: 2, sortable: true },
  { key: "label", cfg: "show_label", label: "Etikett", prio: 2, sortable: true },
  { key: "note", cfg: "show_note", label: "Notiz", prio: 3, sortable: true },
  { key: "ip_type", cfg: "show_ip_type", label: "IP-Typ", prio: 3, sortable: true },
  { key: "wan", cfg: "show_wan", label: "Internet", prio: 3, sortable: true, align: "center" },
  { key: "update", cfg: "show_update", label: "Update", prio: 3, sortable: true, align: "center" },
  { key: "speed", cfg: "show_speed", label: "Tempo", prio: 3, sortable: true, align: "right" },
  { key: "model", cfg: "show_model", label: "Modell", prio: 3, sortable: true },
  { key: "type", cfg: "show_type", label: "Gerätetyp", prio: 3, sortable: true },
  { key: "last_seen", cfg: "show_last_seen", label: "Zuletzt online", prio: 3, sortable: true },
  { key: "traffic", cfg: "show_traffic", label: "Daten (7 Tage)", prio: 3, sortable: true, align: "right" },
];

// Entspricht NEW_DEVICE_FILTER_DAYS in const.py - duplizieren statt teilen,
// da die Karte unabhängig von den Python-Dateien geladen wird.
const NEW_DEVICE_FILTER_DAYS = 7;

// Standardtitel bis 2.0.1; wird auf CONFIG_DEFAULTS.title abgebildet (siehe withDefaults).
const LEGACY_DEFAULT_TITLE = "Netzwerkgeräte";

// Pfad der Marken-Bilder, die die Integration ausliefert (const.py: URL_BRAND).
const BRAND_URL = "/fritzbox_netzwerk_brand";

// Schwelle fuer den Filter "Lange offline" (Idee 6 aus feature-ideen.md).
const LONG_OFFLINE_FILTER_DAYS = 30;

const FILTERS = [
  { key: "alle", label: "Alle", icon: "mdi:format-list-bulleted" },
  { key: "aktiv", label: "Aktiv", icon: "mdi:lan-connect" },
  { key: "inaktiv", label: "Inaktiv", icon: "mdi:lan-disconnect" },
  { key: "gast", label: "Gast", icon: "mdi:account-question" },
  { key: "gesperrt", label: "Gesperrt", icon: "mdi:web-off" },
  { key: "update", label: "Update", icon: "mdi:package-down" },
  { key: "fest", label: "Feste IP", icon: "mdi:ip-network-outline" },
  { key: "vpn", label: "VPN", icon: "mdi:shield-lock-outline" },
  { key: "neu", label: "Neu (7 Tage)", icon: "mdi:new-box" },
  { key: "lange_offline", label: "Lange offline", icon: "mdi:clock-remove-outline" },
  { key: "verloren", label: "Verloren", icon: "mdi:lan-pending" },
  // 2.4.0: Vom Nutzer ausgeblendete Geräte (Rückmeldung "Geräte löschen"); nur sichtbar, wenn es welche gibt.
  { key: "ausgeblendet", label: "Ausgeblendet", icon: "mdi:eye-off-outline" },
];

// 2.3.6 (experimentell, Wunsch aus den Rückmeldungen): Diese Filter lassen sich mit einem
// zweiten Klick umkehren ("Gast" -> "nicht Gast"). "Alle", "Aktiv"/"Inaktiv" und
// "Lange offline" nicht - dort gibt es schon das Gegenstück oder es ergäbe keinen Sinn.
const INVERTIBLE_FILTERS = new Set(["gast", "gesperrt", "update", "fest", "vpn", "neu", "verloren"]);

/**
 * Übersetzungen der sichtbaren Karten-Beschriftungen. Ausgewählt wird
 * anhand der in Home Assistant eingestellten Sprache (Fallback Deutsch).
 * Fehlt ein Schlüssel in einer Sprache, wird auf Deutsch zurückgefallen,
 * damit nie ein leeres Feld entsteht.
 */
const I18N = {
  de: {
    "tab.wlan": "WLAN",
    "field.quality": "WLAN-Qualität",
    "conn.via_ap": "WLAN (Access Point)", "assign.ap": "Ist ein WLAN-Access-Point", "assign.ap_hint": "Die Geräte dahinter zeigt die Karte als WLAN statt als LAN. Nur in Home Assistant gespeichert.",
    "field.signal_dbm": "Signalstärke", "field.link_rates": "Raten", "field.link_rates_v": "Senden {tx} · Empfangen {rx}",
    "field.port": "Port",
    "wl.intro": "Bewertung je WLAN-Gerät aus Signalstärke und Datenrate (0–100).",
    "wl.q4": "sehr gut",
    "wl.q3": "gut",
    "wl.q2": "mäßig",
    "wl.q1": "schwach",
    "wl.signal": "Signal {v} %",
    "wl.avg": "Ø {v}",
    "wl.channel": "Kanal {v}",
    "wl.bands": "Funkbänder",
    "wl.hints": "Hinweise",
    "wl.h_weak": "Schwach verbunden ({n}): {names}",
    "wl.h_crowded": "{station}: {n} WLAN-Geräte an einer Station",
    "wl.h_uplink": "{name}: WLAN-Uplink nur {v} Mbit/s",
    "wl.h_24": "{n} Geräte funken auf 2,4 GHz. Viele Smart-Home-Geräte können nichts anderes; Handys und Rechner sind auf 5 GHz meist schneller.",
    "wl.h_none": "Keine Auffälligkeiten.",
    "wl.map_hint": "Schema je Station, keine Raumkarte: je weiter außen, desto schwächer. Die Zahl nennt das Band (2, 5, 6), ein Tipp öffnet das Gerät.",
    "wl.nosignal": "Für {n} Geräte meldet die Box keine Signalstärke – dort zählt nur die Datenrate.",
    "assign.port": "Port notieren",
    "assign.port_set": "Port {v} ändern",
    "assign.port_prompt": "Port (z. B. 3 oder LAN2); leer entfernt die Angabe:",
    "sw.title": "Eigene Switches",
    "sw.virtual": "eigener Switch",
    "sw.hint": "Switches ohne IP-Adresse anlegen und Geräte darunter einhängen (Reiter Mesh → „Zuordnung bearbeiten“). Nur in Home Assistant gespeichert, die FRITZ!Box bleibt unverändert.",
    "sw.none": "Noch kein eigener Switch.",
    "sw.add": "Switch anlegen",
    "sw.add_prompt": "Name des Switches:",
    "sw.port": "Port",
    "sw.remove": "Entfernen",
    "sw.remove_confirm": "„{name}“ samt Zuordnungen entfernen?",
    "ctl.wlan_6": "WLAN 6 GHz", "ctl.wlan_6_confirm": "6 GHz wirklich schalten?", "exp.where": "Zu finden: {where}", "exp.w.wlan": "Reiter WLAN", "exp.w.mesh": "Reiter Mesh", "exp.w.settings": "Reiter Einstellungen", "exp.w.popup": "Geräte-Popup", "exp.w.list": "Geräteliste", "exp.w.online": "Reiter Online-Monitor", "exp.w.options": "Integration → Konfigurieren", "exp.w.actions": "Aktionen in Home Assistant", "exp.w.entities": "Sensoren in Home Assistant", "exp.w.background": "läuft im Hintergrund", "exp.g.wlan": "WLAN", "exp.g.mesh": "Mesh", "exp.g.devices": "Geräte", "exp.g.box": "FRITZ!Box und Internet", "exp.ctl": "Steuerung", "mm.notes": "Hinweise zur Karte", "exp.call_title": "Hilf mit: Funktioniert das bei dir?", "exp.call": "{n} Funktionen sind noch experimentell. Fahr mit der Maus über das orange „Experimentell“ (am Handy antippen) und wähle ✓ (funktioniert) oder ✕ (Fehler). Gesendet wird erst nach „Senden“.", "exp.rate": "Bewerten: funktioniert oder Fehler", "exp.given": "Rückmeldung gegeben", "exp.title": "Experimentelle Funktionen",
    
    "fb.title": "Rückmeldung & Wunsch",
    "col.name": "Gerät", "col.ip": "IP-Adresse", "col.mac": "MAC-Adresse",
    "col.connection": "Verbindung", "col.ha_name": "Home Assistant",
    "col.ip_type": "IP-Typ", "col.wan": "Internet", "col.update": "Update",
    "col.speed": "Tempo", "col.model": "Modell", "col.type": "Gerätetyp",
    "col.last_seen": "Zuletzt online", "col.traffic": "Daten (7 Tage)", "col.status": "Status", "col.vendor": "Hersteller", "col.band": "Funkband",
    "col.connected_via": "Verbunden über",
    "col.label": "Etikett",
    "col.note": "Notiz",
    "field.label": "Etikett",
    "field.note": "Notiz",
    "field.reserved": "Reserviert",
    "note.label_placeholder": "Etikett (z. B. Kinderzimmer)",
    "note.text_placeholder": "Notiz (nur in Home Assistant gespeichert)",
    "note.reserved": "In der FRITZ!Box reserviert",
    "note.reserved_yes": "ja (manuell markiert)",
    "note.reserved_hint": "Die FRITZ!Box meldet Reservierungen innerhalb des DHCP-Bereichs nicht. Mit dieser Markierung zählt das Gerät als „fest“.",
    "btn.edit_note": "Etikett und Notiz bearbeiten",
    "btn.csv": "CSV",
    "btn.csv_tip": "Sichtbare Liste als CSV-Datei speichern",
    "csv.copied": "Download nicht möglich – CSV in die Zwischenablage kopiert",
    "csv.failed": "CSV konnte nicht erstellt werden",
    "group.none": "Nicht gruppieren",
    "group.aria": "Gruppieren nach",
    "group.state": "Gruppieren: Status",
    "group.connection": "Gruppieren: Verbindung",
    "group.vendor": "Gruppieren: Hersteller",
    "group.band": "Gruppieren: Funkband",
    "group.subnet": "Gruppieren: IP-Bereich",
    "group.label": "Gruppieren: Etikett",
    "group.mesh": "Gruppieren: Mesh-Verbindung",
    "group.empty.connection": "Ohne Angabe",
    "group.empty.band": "Ohne Funkband",
    "group.empty.vendor": "Hersteller unbekannt",
    "group.empty.subnet": "Ohne IP-Adresse",
    "group.empty.label": "Ohne Etikett",
    "group.empty.mesh": "Ohne Mesh-Angabe",
    "flt.alle": "Alle", "flt.aktiv": "Aktiv", "flt.inaktiv": "Inaktiv",
    "flt.not": "nicht {name}", "flt.invert_hint": "Klicken zum Filtern, nochmal klicken zum Umkehren", "flt.invert_tip": "Nochmal klicken: Filter umkehren", "flt.gast": "Gast", "flt.gesperrt": "Gesperrt", "flt.update": "Update", "flt.fest": "Feste IP", "flt.vpn": "VPN", "flt.neu": "Neu (7 Tage)", "flt.lange_offline": "Lange offline", "flt.verloren": "Verloren",
    "badge.lost": "Verloren", "field.lost": "Verloren", "lost.since": "seit {n} Tagen keine Nachricht",
    "note.lost_ignore": "Offline-Status ignorieren (nie als verloren markieren)",
    "note.hidden": "Gerät in der Liste ausblenden", "note.hidden_hint": "Nur in Home Assistant gespeichert, die FRITZ!Box wird nicht verändert. Zu finden unter dem Filter „Ausgeblendet“.", "note.hidden_yes": "Ausgeblendet", "field.hidden": "Sichtbarkeit", "flt.ausgeblendet": "Ausgeblendet",
    "note.lost_ignore_yes": "Offline-Status wird ignoriert",
    "field.lost_ignore": "Verloren-Prüfung",
    "btn.cleanup": "Ungenutzte IPs freigeben",
    "btn.cleanup_tip": "Entfernt in der FRITZ!Box alle ungenutzten Verbindungen (wie „Alle ungenutzten Verbindungen entfernen“ unter Heimnetz) und gibt deren IP-Adressen wieder frei. Geräte mit fester Zuweisung bleiben erhalten.",
    "btn.cleanup_confirm": "Wirklich freigeben? Nochmal klicken",
    "btn.cleanup_busy": "Gebe frei …",
    "btn.cleanup_done": "{n} Einträge freigegeben",
    "btn.cleanup_none": "Nichts zu entfernen",
    "btn.cleanup_sent": "Freigabe gesendet",
    "search.placeholder": "Name, IP oder MAC", "search.aria": "Geräte durchsuchen",
    "empty.none": "Keine Geräte gefunden.",
    "empty.sensor": "Der Sensor {entity} ist nicht verfügbar.",
    "sum.devices": "{n} Geräte", "sum.active": "{n} aktiv",
    "sum.updates": "{n} mit Update", "sum.blocked": "{n} gesperrt",
    "sum.shown": "{n} angezeigt",
    "state.connected": "Verbunden", "state.disconnected": "Nicht verbunden",
    "state.online_now": "jetzt online", "state.now_online": "gerade online",
    "ls.just_now": "gerade eben", "ls.min": "vor {n} min", "ls.hour": "vor {n} h",
    "ls.yesterday": "gestern", "ls.days": "vor {n} Tagen",
    "iptype.fixed": "fest", "iptype.dynamic": "dynamisch", "iptype.dyn_short": "dyn.", "iptype.noip": "Gerät ohne IP-Adresse", "iptype.static": "statisch", "iptype.dhcp": "DHCP",
    "wan.blocked": "gesperrt", "wan.allowed": "erlaubt",
    "upd.available": "verfügbar", "upd.none": "keines",
    "badge.guest": "Gast", "badge.vpn": "VPN", "badge.priority": "Priorität",
    "badge.mesh": "Mesh-fähig",
    "field.name": "Gerätename", "field.status": "Status", "field.ip_type": "IP-Typ",
    "field.speed": "Tempo", "field.wan": "Internetzugang",
    "field.filter_profile": "Filterprofil", "field.update": "Firmware-Update",
    "field.model": "Modell", "field.type": "Gerätetyp", "field.hostname": "Hostname",
    "field.features": "Merkmale", "field.ha": "Home Assistant",
    "field.last_seen": "Zuletzt online",
    "field.traffic": "Daten (7 Tage)", "field.traffic_today": "Daten heute", "field.traffic_days": "Verlauf (7 Tage)",
    "btn.web": "Weboberfläche öffnen", "btn.ha": "In Home Assistant öffnen",
    "btn.block": "Internet sperren", "btn.unblock": "Internet freigeben",
    "btn.wol": "Aufwecken (WoL)", "btn.close": "Schließen",
    "btn.rename": "Umbenennen", "btn.save": "Speichern", "btn.cancel": "Abbrechen",
    "btn.copy_list": "Namen/MAC-Adressen kopieren",
    "act.blocking": "Sperre …", "act.unblocking": "Gebe frei …",
    "act.blocked": "Gesperrt", "act.unblocked": "Freigegeben",
    "act.failed": "Fehlgeschlagen", "act.wol_sent": "Signal gesendet",
    "mm.edit": "Zuordnung bearbeiten", "mm.edit_done": "Fertig", "mm.reset_all": "Alle zurücksetzen", "mm.reset_confirm": "Alle manuellen Zuordnungen und Zwischenstationen zurücksetzen? Die FRITZ!Box wird dabei nicht verändert.", "mm.reset_done": "Manuelle Zuordnungen zurückgesetzt", "mm.edit_hint": "Ziehe eine Station oder ein Gerät auf eine andere Station, um es dort einzuhängen (am Smartphone: kurz gedrückt halten, dann ziehen). Die Zuordnung wird nur in Home Assistant gespeichert, die FRITZ!Box bleibt unverändert.", "mm.pinned": "manuell", "mm.assigned": "Zuordnung gespeichert",
    "assign.is_hub": "Ist bereits Zwischenstation (laut FRITZ!Box). Geräte in der Mesh-Karte darauf ziehen oder beim Gerät „Hängt an Station“ wählen.", "om.fallback": "Nur Gesamtwerte der Internetverbindung: Diese FRITZ!Box liefert hier keine Werte je Gerät.", "assign.title": "Mesh-Zuordnung", "assign.parent": "Hängt an Station", "assign.auto": "Automatisch (laut FRITZ!Box)", "assign.hub": "Als Zwischenstation behandeln (Switch / kaskadierte FRITZ!Box)", "assign.hub_hint": "Geräte können dann darunter eingehängt werden. Nur in Home Assistant gespeichert.", "assign.auto_hub_hint": "Laut FRITZ!Box ein Switch. Haken entfernen, wenn das Gerät kein Switch ist. Nur in Home Assistant gespeichert.", "assign.not_hub_hint": "Von dir als „kein Switch“ markiert. Haken setzen, um die Erkennung der FRITZ!Box wieder zu nutzen.", "mm.no_switch": "Switch fehlt? Einfache Switches sind für die FRITZ!Box unsichtbar. Lege ihn unter „Eigene Switches“ an und hänge die Geräte über „Zuordnung bearbeiten“ darunter.", "assign.saved": "Gespeichert",
    "photo.title": "Foto", "photo.camera": "Kamera", "photo.upload": "Hochladen", "photo.remove": "Entfernen", "photo.hint": "Wird auf 320 px verkleinert und in Home Assistant gespeichert.", "photo.uploading": "Wird hochgeladen …", "photo.saved": "Foto gespeichert", "photo.removed": "Foto entfernt", "photo.failed": "Foto konnte nicht gespeichert werden", "photo.remove_confirm": "Foto dieses Geräts entfernen?",
    "act.wol_wait": "…", "copy.aria": "{label} kopieren",
    "popup.gone": "Dieses Gerät ist nicht mehr in der Liste.",
    "popup.aria": "Gerätedetails {name}",
    "tip.web": "Weboberfläche öffnen ({url})", "tip.ha": "Zum Home-Assistant-Gerät",
    "tip.blocked": "Internetzugang gesperrt", "tip.update": "Firmware-Update verfügbar",
    "tip.online": "Gerät ist gerade online",
    "tip.traffic": "Geschätzt aus den Online-Monitor-Raten der Box. Download {down}, Upload {up}, heute {today}",
    "tip.traffic_day": "vor {n} Tagen: {v}",
    "tip.ls_unknown": "Seit Installation der Integration nicht als online erfasst",
    "tip.ls_last": "Zuletzt online: {ts}", "tip.sort": "Nach {label} sortieren",
    "arrow.left": "Nach links blättern", "arrow.right": "Nach rechts blättern",
    "ctl.mesh": "Mesh", "ctl.mesh_online": "{online} von {total} online", "ctl.mesh_reboot": "Alle neu starten", "ctl.mesh_reboot_confirm": "Alle wirklich neu starten?", "ctl.mesh_reboot_tip": "FRITZ!Box und alle Repeater neu starten (erst die Repeater, dann die Box)", "ctl.throughput": "Aktueller Durchsatz (Download / Upload)", "ctl.wlan_24": "WLAN 2,4 GHz", "ctl.wlan_5": "WLAN 5 GHz", "ctl.wlan_guest": "Gast-WLAN", "ctl.reconnect": "Neu verbinden", "ctl.reconnect_confirm": "Wirklich neu verbinden?", "ctl.reboot": "Neustart", "ctl.reboot_confirm": "Wirklich neu starten?", "ctl.mac_filter": "MAC-Filter", "ctl.mac_filter_tip": "WLAN-Zugang auf bekannte Geräte beschränken", "ctl.pairing": "Pairing starten", "ctl.pairing_confirm": "Wirklich starten?", "ctl.pairing_tip": "MAC-Filter kurz ausschalten, damit sich ein neues Gerät anmelden kann", "ctl.pairing_until": "Pairing bis {time}", "ctl.pairing_end_tip": "Klicken: Filter sofort wieder einschalten", "ctl.gast_wlan_qr": "QR-Code", "ctl.gast_wlan_qr_tip": "Gast-WLAN: SSID, Passwort und QR-Code zum Verbinden anzeigen", "gwlan.title": "Gast-WLAN", "gwlan.loading": "Lade Zugangsdaten …", "gwlan.ssid": "Netzwerkname (SSID)", "gwlan.password": "Passwort", "gwlan.open_network": "Offenes Netz – kein Passwort nötig", "gwlan.scan_hint": "Mit der Smartphone-Kamera scannen, um sich automatisch mit dem Gast-WLAN zu verbinden.", "gwlan.disabled_hint": "Das Gast-WLAN ist derzeit ausgeschaltet. Der QR-Code funktioniert, sobald es wieder eingeschaltet ist.", "gwlan.error": "Zugangsdaten konnten nicht geladen werden: {error}",
    "ver.title": "Installierte Version der Integration", "ver.update": "Update {version}", "ver.update_tip": "Neue Version {version} verfügbar – klicken für die Release-Notizen", "ver.update_plain_tip": "Neue Version {version} verfügbar", "ver.card_mismatch": "Karte {card} ≠ Integration {integration} – Seite neu laden (Strg+F5)", "ver.checked": "Zuletzt geprüft: {time}",
    "sip.title": "Statische IP", "sip.change": "Ändern", "sip.change_tip": "Die feste IPv4-Adresse dieses Geräts ändern (Box-Weboberfläche)", "sip.current": "Aktuell: {ip}", "sip.open": "Festlegen", "sip.open_tip": "Diesem Gerät immer die gleiche IPv4-Adresse zuweisen (Box-Weboberfläche, experimentell)", "sip.check": "Prüfen", "sip.apply": "Übernehmen", "sip.cancel": "Abbrechen", "sip.placeholder": "z. B. 192.168.178.50", "sip.busy": "Prüfe …", "sip.ok_check": "Adresse {ip} ist frei.", "sip.saved": "Statische IP {ip} gesetzt.", "sip.restart": "Gilt erst nach Neustart bzw. erneutem Verbinden des Geräts.", "sip.error": "Statische IP: {error}", "sip.off": "Zum Übernehmen die Option „Statische IP-Adresse setzen“ in den Integrationsoptionen einschalten.", "sip.warn": "Experimentell – an keiner Box geprüft",
    "prof.title": "Zugangsprofil", "prof.load": "Anzeigen", "prof.load_tip": "Aktuelles Zugangsprofil aus der FRITZ!Box laden (Kindersicherung)", "prof.loading": "Lade …", "prof.current": "Aktuell: {name}", "prof.apply": "Übernehmen", "prof.apply_tip": "Ausgewähltes Zugangsprofil dem Gerät zuweisen", "prof.minutes": "Minuten (optional)", "prof.minutes_hint": "Mit Minuten gilt das Profil nur so lange, danach wird das bisherige Profil wiederhergestellt.", "prof.revert": "Zurück auf {name} um {time}", "prof.error": "Zugangsprofil: {error}", "prof.saved": "Zugangsprofil geändert: {name}", "prof.warn": "Läuft über die Weboberfläche der Box", "prof.unknown": "unbekannt", "prof.retry": "Erneut versuchen",
    "field.tracker": "Anwesenheit", "tracker.home": "zuhause", "tracker.away": "abwesend", "tracker.open": "Tracker öffnen",
    "tracker.unknown": "unbekannt", "tracker.disabled": "Entität deaktiviert",
    "tracker.disabled_hint": "Die Tracker-Entität ist in Home Assistant deaktiviert – hier klicken und im Zahnrad-Dialog aktivieren.",
    "tracker.off": "nicht aktiviert",
    "tracker.off_hint": "Device Tracker einschalten unter: Einstellungen → Geräte & Dienste → FRITZ!Box Netzwerk → Konfigurieren.", "tab.network": "Netzwerk", "hint.more_areas": "Weitere Bereiche sind verfügbar: {areas}. Schalte im Karteneditor „Kategorien als Tabs anzeigen“ und „Einstellungen (Steuerungsleiste) anzeigen“ ein.", "hint.more_hide": "Ausblenden", "hint.more_hide_tip": "Diesen Hinweis in diesem Browser nicht mehr zeigen", "tab.controls": "Einstellungen", "tab.online": "Online-Monitor", "tab.mesh": "Mesh", "ver.accordion": "App-Version", "ver.integration": "Integration", "ver.card": "Karte", "om.monitor": "Online-Monitor", "om.connection": "Verbindungsdetails", "om.counters": "Online-Zähler", "om.categories": "Nach Priorität", "om.top": "Größte Verbraucher (aktuell)", "om.no_rates": "Keine Datenraten verfügbar – ist die Datenverbrauchs-Erfassung in den Optionen an?", "om.no_connection": "Keine Verbindungsdetails gelesen.", "om.no_counters": "Keine Zähler erkannt – der Aufbau der Antwort ist unbekannt. Die Diagnose der Integration zeigt ihn.", "om.experimental": "Werte stammen aus der Weboberfläche der Box.", "om.since": "Online seit", "om.gateway": "Gateway", "om.prefix": "IPv6-Präfix", "om.max_down": "Max. Download", "om.max_up": "Max. Upload", "om.cat.realtime": "Echtzeit", "om.cat.prioritized": "Bevorzugt", "om.cat.normal": "Normal", "om.cat.background": "Hintergrund", "om.cat.guest": "Gast", "om.p.today": "Heute", "om.p.yesterday": "Gestern", "om.p.this_week": "Diese Woche", "om.p.last_week": "Letzte Woche", "om.p.this_month": "Dieser Monat", "om.p.last_month": "Letzter Monat", "om.p.total": "Gesamt", "mm.devices": "{n} Geräte", "mm.zoom_label": "Zoom der Mesh-Karte", "mm.zoom_out": "Verkleinern", "mm.zoom_in": "Vergrößern", "mm.zoom_fit": "Einpassen", "mm.zoom_reset": "Auf 100 % zurücksetzen", "mm.zoom_hint": "Zoom: Regler oder Knöpfe; am Smartphone mit zwei Fingern auseinanderziehen bzw. zusammenschieben, am Desktop Strg + Mausrad. Mit gedrückter Maustaste verschiebst du die Karte in alle Richtungen.", "mm.switch_hint": "Switches sind Knoten mit mehreren Kabelverbindungen in den Mesh-Daten der Box und werden daraus abgeleitet; die Erkennung ist an keiner echten Box geprüft.", "mm.slowest": "langsamstes {v} Mbit/s", "mm.loose": "{n} aktive Geräte ohne eindeutige Mesh-Zuordnung (hier der Box zugeordnet).",
    "field.band": "Funkband", "band.24": "2,4 GHz", "band.5": "5 GHz", "band.6": "6 GHz",
    "field.connected_via": "Verbunden über",
    "field.vendor": "Hersteller", "vendor.random": "Zufällige MAC",
    "vendor.random_tip": "Zufällige (private) MAC-Adresse – meist die „Private WLAN-Adresse“ eines Smartphones oder Tablets. Einen Hersteller kann man daraus nicht ablesen.",
    "tip.copy": "Klicken zum Kopieren", "copy.done": "{value} kopiert",
    "copy.failed": "Kopieren nicht möglich – bitte den Wert markieren und mit Strg+C kopieren.",
    "popup.open_tip": "Gerätedetails öffnen", "mm.hint": "Tippe auf ein Gerät oder einen Repeater, um die Details zu öffnen. „Geräte“ klappt die Liste auf.",
    "mm.show_devices": "Geräteliste öffnen", "mm.cloud_wlan": "{n} WLAN", "mm.cloud_lan": "{n} LAN", "mm.cloud_other": "{n} Sonstige", "mm.min": "min. {v} Mbit/s", "mm.total": "{n} Geräte gesamt", "mm.direct_total": "{d} direkt · {t} gesamt", "mm.hint2": "Die Wolken zeigen die verbundenen Geräte je Station, getrennt nach WLAN und LAN. Geräte an einem Switch stehen in der LAN-Wolke der Station, an der der Switch hängt – die FRITZ!Box meldet Switches nicht einzeln.", "mm.open_tip": "Details von {name} öffnen",
    "box.accordion": "FRITZ!Box", "box.model": "Modell", "box.os": "FRITZ!OS", "box.ip": "IP-Adresse", "box.uptime": "Laufzeit",
    "box.temperature": "Temperatur", "box.cpu": "CPU-Auslastung", "box.ram": "RAM-Auslastung",
    "box.system_off": "Temperatur, CPU und RAM erscheinen, wenn du unter „Konfigurieren“ die Option „CPU und RAM der Box lesen“ einschaltest.",
    "box.system_error": "Temperatur, CPU und RAM konnten nicht gelesen werden (Details im Protokoll von Home Assistant).",
    "box.system_wait": "Temperatur, CPU und RAM sind noch nicht gelesen worden.",
    "dns.title": "DNS-Filter",
    "dns.on": "Ein",
    "dns.off": "Aus",
    "dns.blocked": "{blocked} von {total} Anfragen blockiert",
    "dns.counts": "{lists} Filterlisten, {domains} Domain-Ausnahmen",
    "dns.load": "Listen und Domains anzeigen",
    "dns.toggle_on": "Filter einschalten",
    "dns.toggle_off": "Filter ausschalten",
    "dns.update": "Listen jetzt aktualisieren",
    "dns.lists": "Filterlisten",
    "dns.domains": "Domain-Ausnahmen",
    "dns.none": "Keine Einträge.",
    "dns.entries": "{n} Einträge",
    "dns.url": "Adresse der Filterliste",
    "dns.domain": "Domain, z. B. example.org",
    "dns.add_list": "Liste hinzufügen",
    "dns.deny": "Sperren",
    "dns.allow": "Erlauben",
    "dns.enable": "Einschalten",
    "dns.disable": "Ausschalten",
    "dns.remove": "Entfernen",
    "dns.confirm": "Wirklich?",
    "dns.done": "Gespeichert.",
    "dns.failed": "Nicht geklappt: {error}",
    "env.title": "WLAN-Umgebung und Störquellen",
    "env.load": "Letzte Suche anzeigen",
    "env.scan": "Neu suchen",
    "env.scan_confirm": "WLAN wird kurz getrennt – starten?",
    "env.wait": "Die FRITZ!Box sucht …",
    "env.last": "Stand: {time}",
    "env.band": "{band} GHz, Kanal {channel}: gestörte Kanäle {interference}, Rauschen {noise}",
    "env.none": "keine",
    "env.interferers": "Weitere Funksignale (vermutlich Störquellen)",
    "env.networks": "Netze in der Umgebung",
    "env.net": "Netz",
    "env.channel": "Kanal",
    "env.signal": "Signal",
    "env.hidden": "(ohne Namen)",
    "net.accordion": "Internetverbindung", "net.state": "Status", "net.online": "Online", "net.offline": "Offline",
    "net.external_ip": "Externe IP", "net.external_ipv6": "Externe IPv6", "net.ipv6_prefix": "IPv6-Präfix", "net.online_for": "Online seit", "net.down": "Download", "net.up": "Upload",
    "net.max_down": "Max. Download", "net.max_up": "Max. Upload",
    "home.accordion": "Heimnetz", "home.total": "Geräte gesamt", "home.active": "Aktiv", "home.inactive": "Inaktiv",
    "home.guests": "Gastnetz", "home.blocked": "Gesperrt", "home.mesh": "Mesh", "home.mesh_value": "{online} von {total} online",
  },
  en: {
    "tab.wlan": "Wi-Fi",
    "field.quality": "Wi-Fi quality",
    "conn.via_ap": "Wi-Fi (access point)", "assign.ap": "Is a Wi-Fi access point", "assign.ap_hint": "The card shows the devices behind it as Wi-Fi instead of LAN. Stored in Home Assistant only.",
    "field.signal_dbm": "Signal strength", "field.link_rates": "Rates", "field.link_rates_v": "Send {tx} · Receive {rx}",
    "field.port": "Port",
    "wl.intro": "Rating per Wi-Fi device from signal strength and data rate (0–100).",
    "wl.q4": "very good",
    "wl.q3": "good",
    "wl.q2": "fair",
    "wl.q1": "weak",
    "wl.signal": "Signal {v} %",
    "wl.avg": "avg {v}",
    "wl.channel": "channel {v}",
    "wl.bands": "Bands",
    "wl.hints": "Hints",
    "wl.h_weak": "Weak connection ({n}): {names}",
    "wl.h_crowded": "{station}: {n} Wi-Fi devices on one station",
    "wl.h_uplink": "{name}: Wi-Fi uplink only {v} Mbit/s",
    "wl.h_24": "{n} devices use 2.4 GHz. Many smart home devices support nothing else; phones and computers are usually faster on 5 GHz.",
    "wl.h_none": "Nothing unusual.",
    "wl.map_hint": "Schematic per station, not a floor plan: the further out, the weaker. The number is the band (2, 5, 6); tap to open the device.",
    "wl.nosignal": "The box reports no signal strength for {n} devices – only the data rate counts there.",
    "assign.port": "Note port",
    "assign.port_set": "Change port {v}",
    "assign.port_prompt": "Port (e.g. 3 or LAN2); empty removes the note:",
    "sw.title": "Own switches",
    "sw.virtual": "own switch",
    "sw.hint": "Add switches without an IP address and place devices below them (Mesh tab → “Edit assignment”). Stored in Home Assistant only; the FRITZ!Box stays unchanged.",
    "sw.none": "No own switch yet.",
    "sw.add": "Add switch",
    "sw.add_prompt": "Name of the switch:",
    "sw.port": "Port",
    "sw.remove": "Remove",
    "sw.remove_confirm": "Remove “{name}” and its assignments?",
    "ctl.wlan_6": "Wi-Fi 6 GHz", "ctl.wlan_6_confirm": "Really switch 6 GHz?", "exp.where": "Found in: {where}", "exp.w.wlan": "WLAN tab", "exp.w.mesh": "Mesh tab", "exp.w.settings": "Settings tab", "exp.w.popup": "device popup", "exp.w.list": "device list", "exp.w.online": "Online monitor tab", "exp.w.options": "integration → Configure", "exp.w.actions": "actions in Home Assistant", "exp.w.entities": "sensors in Home Assistant", "exp.w.background": "runs in the background", "exp.g.wlan": "Wi-Fi", "exp.g.mesh": "Mesh", "exp.g.devices": "Devices", "exp.g.box": "FRITZ!Box and internet", "exp.ctl": "Controls", "mm.notes": "Notes on the map", "exp.call_title": "Help out: does it work for you?", "exp.call": "{n} features are still experimental. Hover over the orange “Experimental” (tap on a phone) and choose ✓ (works) or ✕ (problem). Nothing is sent before you press “Send”.", "exp.rate": "Rate: works or problem", "exp.given": "Feedback given", "exp.title": "Experimental features",
    
    "fb.title": "Feedback & wishes",
    "col.name": "Device", "col.ip": "IP address", "col.mac": "MAC address",
    "col.connection": "Connection", "col.ha_name": "Home Assistant",
    "col.ip_type": "IP type", "col.wan": "Internet", "col.update": "Update",
    "col.speed": "Speed", "col.model": "Model", "col.type": "Device type",
    "col.last_seen": "Last seen", "col.traffic": "Data (7 days)", "col.status": "Status", "col.vendor": "Manufacturer", "col.band": "Wi-Fi band",
    "col.connected_via": "Connected via",
    "col.label": "Label",
    "col.note": "Note",
    "field.label": "Label",
    "field.note": "Note",
    "field.reserved": "Reserved",
    "note.label_placeholder": "Label (e.g. Kids room)",
    "note.text_placeholder": "Note (stored in Home Assistant only)",
    "note.reserved": "Reserved in the FRITZ!Box",
    "note.reserved_yes": "yes (marked manually)",
    "note.reserved_hint": "The FRITZ!Box does not report reservations inside the DHCP range. With this mark the device counts as \"fixed\".",
    "btn.edit_note": "Edit label and note",
    "btn.csv": "CSV",
    "btn.csv_tip": "Save the visible list as a CSV file",
    "csv.copied": "Download not possible – CSV copied to the clipboard",
    "csv.failed": "Could not create the CSV",
    "group.none": "No grouping",
    "group.aria": "Group by",
    "group.state": "Group: status",
    "group.connection": "Group: connection",
    "group.vendor": "Group: manufacturer",
    "group.band": "Group: Wi-Fi band",
    "group.subnet": "Group: IP range",
    "group.label": "Group: label",
    "group.mesh": "Group: mesh connection",
    "group.empty.connection": "Not specified",
    "group.empty.band": "No Wi-Fi band",
    "group.empty.vendor": "Manufacturer unknown",
    "group.empty.subnet": "No IP address",
    "group.empty.label": "No label",
    "group.empty.mesh": "No mesh info",
    "flt.alle": "All", "flt.aktiv": "Active", "flt.inaktiv": "Inactive",
    "flt.not": "not {name}", "flt.invert_hint": "Click to filter, click again to invert", "flt.invert_tip": "Click again: invert the filter", "flt.gast": "Guest", "flt.gesperrt": "Blocked", "flt.update": "Update", "flt.fest": "Fixed IP", "flt.vpn": "VPN", "flt.neu": "New (7 days)", "flt.lange_offline": "Long offline", "flt.verloren": "Lost",
    "badge.lost": "Lost", "field.lost": "Lost", "lost.since": "no message for {n} days",
    "note.lost_ignore": "Ignore offline status (never mark as lost)",
    "note.hidden": "Hide device in the list", "note.hidden_hint": "Stored in Home Assistant only, the FRITZ!Box is not changed. Find it under the “Hidden” filter.", "note.hidden_yes": "Hidden", "field.hidden": "Visibility", "flt.ausgeblendet": "Hidden",
    "note.lost_ignore_yes": "Offline status is ignored",
    "field.lost_ignore": "Lost check",
    "btn.cleanup": "Release unused IPs",
    "btn.cleanup_tip": "Removes all unused connections in the FRITZ!Box (like \"Remove all unused connections\" under Home Network) and releases their IP addresses. Devices with a fixed assignment are kept.",
    "btn.cleanup_confirm": "Really release? Click again",
    "btn.cleanup_busy": "Releasing …",
    "btn.cleanup_done": "{n} entries released",
    "btn.cleanup_none": "Nothing to remove",
    "btn.cleanup_sent": "Release sent",
    "search.placeholder": "Name, IP or MAC", "search.aria": "Search devices",
    "empty.none": "No devices found.",
    "empty.sensor": "The sensor {entity} is unavailable.",
    "sum.devices": "{n} devices", "sum.active": "{n} active",
    "sum.updates": "{n} with update", "sum.blocked": "{n} blocked",
    "sum.shown": "{n} shown",
    "state.connected": "Connected", "state.disconnected": "Not connected",
    "state.online_now": "online now", "state.now_online": "online now",
    "ls.just_now": "just now", "ls.min": "{n} min ago", "ls.hour": "{n} h ago",
    "ls.yesterday": "yesterday", "ls.days": "{n} days ago",
    "iptype.fixed": "fixed", "iptype.dynamic": "dynamic", "iptype.dyn_short": "dyn.", "iptype.noip": "Device without IP address", "iptype.static": "static", "iptype.dhcp": "DHCP",
    "wan.blocked": "blocked", "wan.allowed": "allowed",
    "upd.available": "available", "upd.none": "none",
    "badge.guest": "Guest", "badge.vpn": "VPN", "badge.priority": "Priority",
    "badge.mesh": "Mesh-capable",
    "field.name": "Device name", "field.status": "Status", "field.ip_type": "IP type",
    "field.speed": "Speed", "field.wan": "Internet access",
    "field.filter_profile": "Filter profile", "field.update": "Firmware update",
    "field.model": "Model", "field.type": "Device type", "field.hostname": "Hostname",
    "field.features": "Features", "field.ha": "Home Assistant",
    "field.last_seen": "Last seen",
    "field.traffic": "Data (7 days)", "field.traffic_today": "Data today", "field.traffic_days": "Trend (7 days)",
    "btn.web": "Open web interface", "btn.ha": "Open in Home Assistant",
    "btn.block": "Block internet", "btn.unblock": "Allow internet",
    "btn.wol": "Wake (WoL)", "btn.close": "Close",
    "btn.rename": "Rename", "btn.save": "Save", "btn.cancel": "Cancel",
    "btn.copy_list": "Copy names/MAC addresses",
    "act.blocking": "Blocking …", "act.unblocking": "Allowing …",
    "act.blocked": "Blocked", "act.unblocked": "Allowed",
    "act.failed": "Failed", "act.wol_sent": "Signal sent",
    "mm.edit": "Edit assignment", "mm.edit_done": "Done", "mm.reset_all": "Reset all", "mm.reset_confirm": "Reset all manual assignments and intermediate stations? The FRITZ!Box is not changed.", "mm.reset_done": "Manual assignments reset", "mm.edit_hint": "Drag a station or device onto another station to attach it there (on a phone: press and hold briefly, then drag). The assignment is stored in Home Assistant only; the FRITZ!Box stays unchanged.", "mm.pinned": "manual", "mm.assigned": "Assignment saved",
    "assign.is_hub": "Already an intermediate station (as reported by the FRITZ!Box). Drag devices onto it in the mesh map or pick it under “Attached to station” on the device.", "om.fallback": "Totals of the internet connection only: this FRITZ!Box provides no per-device values here.", "assign.title": "Mesh assignment", "assign.parent": "Attached to station", "assign.auto": "Automatic (as reported by the FRITZ!Box)", "assign.hub": "Treat as intermediate station (switch / cascaded FRITZ!Box)", "assign.hub_hint": "Devices can then be attached below it. Stored in Home Assistant only.", "assign.auto_hub_hint": "A switch according to the FRITZ!Box. Untick if the device is not a switch. Stored in Home Assistant only.", "assign.not_hub_hint": "Marked by you as “not a switch”. Tick to use the FRITZ!Box detection again.", "mm.no_switch": "Switch missing? Simple switches are invisible to the FRITZ!Box. Add it under “Own switches” and attach the devices below it via “Edit assignment”.", "assign.saved": "Saved",
    "photo.title": "Photo", "photo.camera": "Camera", "photo.upload": "Upload", "photo.remove": "Remove", "photo.hint": "Scaled down to 320 px and stored in Home Assistant.", "photo.uploading": "Uploading …", "photo.saved": "Photo saved", "photo.removed": "Photo removed", "photo.failed": "Could not save the photo", "photo.remove_confirm": "Remove this device's photo?",
    "act.wol_wait": "…", "copy.aria": "Copy {label}",
    "popup.gone": "This device is no longer in the list.",
    "popup.aria": "Device details {name}",
    "tip.web": "Open web interface ({url})", "tip.ha": "Go to Home Assistant device",
    "tip.blocked": "Internet access blocked", "tip.update": "Firmware update available",
    "tip.online": "Device is currently online",
    "tip.traffic": "Estimated from the box's Online Monitor rates. Download {down}, upload {up}, today {today}",
    "tip.traffic_day": "{n} days ago: {v}",
    "tip.ls_unknown": "Not seen online since the integration was installed",
    "tip.ls_last": "Last seen: {ts}", "tip.sort": "Sort by {label}",
    "arrow.left": "Scroll left", "arrow.right": "Scroll right",
    "ctl.mesh": "Mesh", "ctl.mesh_online": "{online} of {total} online", "ctl.mesh_reboot": "Restart all", "ctl.mesh_reboot_confirm": "Really restart all?", "ctl.mesh_reboot_tip": "Restart the FRITZ!Box and all repeaters (repeaters first, then the box)", "ctl.throughput": "Current throughput (download / upload)", "ctl.wlan_24": "Wi-Fi 2.4 GHz", "ctl.wlan_5": "Wi-Fi 5 GHz", "ctl.wlan_guest": "Guest Wi-Fi", "ctl.reconnect": "Reconnect", "ctl.reconnect_confirm": "Really reconnect?", "ctl.reboot": "Reboot", "ctl.reboot_confirm": "Really reboot?", "ctl.mac_filter": "MAC filter", "ctl.mac_filter_tip": "Restrict Wi-Fi access to known devices", "ctl.pairing": "Start pairing", "ctl.pairing_confirm": "Really start?", "ctl.pairing_tip": "Turn the MAC filter off briefly so a new device can join", "ctl.pairing_until": "Pairing until {time}", "ctl.pairing_end_tip": "Click: turn the filter back on now", "ctl.gast_wlan_qr": "QR code", "ctl.gast_wlan_qr_tip": "Guest Wi-Fi: show SSID, password and a QR code to connect", "gwlan.title": "Guest Wi-Fi", "gwlan.loading": "Loading credentials …", "gwlan.ssid": "Network name (SSID)", "gwlan.password": "Password", "gwlan.open_network": "Open network – no password needed", "gwlan.scan_hint": "Scan with your phone's camera to connect to the guest Wi-Fi automatically.", "gwlan.disabled_hint": "The guest Wi-Fi is currently switched off. The QR code will work again once it's switched back on.", "gwlan.error": "Could not load the guest Wi-Fi credentials: {error}",
    "ver.title": "Installed version of the integration", "ver.update": "Update {version}", "ver.update_tip": "New version {version} available – click for the release notes", "ver.update_plain_tip": "New version {version} available", "ver.card_mismatch": "Card {card} ≠ integration {integration} – reload the page (Ctrl+F5)", "ver.checked": "Last checked: {time}",
    "sip.title": "Static IP", "sip.change": "Change", "sip.change_tip": "Change the fixed IPv4 address of this device (box web interface)", "sip.current": "Current: {ip}", "sip.open": "Set", "sip.open_tip": "Always assign this device the same IPv4 address (box web interface, experimental)", "sip.check": "Check", "sip.apply": "Apply", "sip.cancel": "Cancel", "sip.placeholder": "e.g. 192.168.178.50", "sip.busy": "Checking …", "sip.ok_check": "Address {ip} is free.", "sip.saved": "Static IP {ip} set.", "sip.restart": "Only applies after the device restarts or reconnects.", "sip.error": "Static IP: {error}", "sip.off": "To apply, enable the option “Set static IP address” in the integration options.", "sip.warn": "Experimental – not verified on any box",
    "prof.title": "Access profile", "prof.load": "Show", "prof.load_tip": "Load the current access profile from the FRITZ!Box (parental control)", "prof.loading": "Loading …", "prof.current": "Current: {name}", "prof.apply": "Apply", "prof.apply_tip": "Assign the selected access profile to the device", "prof.minutes": "Minutes (optional)", "prof.minutes_hint": "With minutes the profile only applies that long, then the previous profile is restored.", "prof.revert": "Back to {name} at {time}", "prof.error": "Access profile: {error}", "prof.saved": "Access profile changed: {name}", "prof.warn": "Uses the box web interface", "prof.unknown": "unknown", "prof.retry": "Try again",
    "field.tracker": "Presence", "tracker.home": "home", "tracker.away": "away", "tracker.open": "Open tracker",
    "tracker.unknown": "unknown", "tracker.disabled": "entity disabled",
    "tracker.disabled_hint": "The tracker entity is disabled in Home Assistant – click here and enable it in the settings dialog.",
    "tracker.off": "not enabled",
    "tracker.off_hint": "Enable the device tracker under: Settings → Devices & services → FRITZ!Box Netzwerk → Configure.", "tab.network": "Network", "hint.more_areas": "More areas are available: {areas}. Turn on \"Show categories as tabs\" and \"Show settings (controls bar)\" in the card editor.", "hint.more_hide": "Hide", "hint.more_hide_tip": "Do not show this hint again in this browser", "tab.controls": "Settings", "tab.online": "Online monitor", "tab.mesh": "Mesh", "ver.accordion": "App version", "ver.integration": "Integration", "ver.card": "Card", "om.monitor": "Online monitor", "om.connection": "Connection details", "om.counters": "Online counter", "om.categories": "By priority", "om.top": "Top consumers (now)", "om.no_rates": "No data rates available – is data-usage capture enabled in the options?", "om.no_connection": "No connection details read.", "om.no_counters": "No counters recognised – the response layout is unknown. The integration diagnostics show it.", "om.experimental": "Values come from the box web UI.", "om.since": "Online since", "om.gateway": "gateway", "om.prefix": "IPv6 prefix", "om.max_down": "Max. download", "om.max_up": "Max. upload", "om.cat.realtime": "Real-time", "om.cat.prioritized": "Prioritised", "om.cat.normal": "Normal", "om.cat.background": "Background", "om.cat.guest": "Guest", "om.p.today": "Today", "om.p.yesterday": "Yesterday", "om.p.this_week": "This week", "om.p.last_week": "Last week", "om.p.this_month": "This month", "om.p.last_month": "Last month", "om.p.total": "Total", "mm.devices": "{n} devices", "mm.zoom_label": "Mesh map zoom", "mm.zoom_out": "Zoom out", "mm.zoom_in": "Zoom in", "mm.zoom_fit": "Fit", "mm.zoom_reset": "Reset to 100 %", "mm.zoom_hint": "Zoom: slider or buttons; on a phone pinch with two fingers, on desktop Ctrl + mouse wheel. Hold the mouse button and drag to move the map in any direction.", "mm.switch_hint": "Switches are nodes with several wired connections in the box's mesh data and are derived from it; the detection has not been verified on a real box.", "mm.slowest": "slowest {v} Mbit/s", "mm.loose": "{n} active devices without a clear mesh assignment (shown under the box).",
    "field.band": "Wi-Fi band", "band.24": "2.4 GHz", "band.5": "5 GHz", "band.6": "6 GHz",
    "field.connected_via": "Connected via",
    "field.vendor": "Manufacturer", "vendor.random": "Random MAC",
    "vendor.random_tip": "Random (private) MAC address \u2013 usually the \u201cPrivate Wi-Fi address\u201d of a smartphone or tablet. No manufacturer can be derived from it.",
    "tip.copy": "Click to copy", "copy.done": "{value} copied",
    "copy.failed": "Copying is not possible \u2013 please select the value and copy it with Ctrl+C.",
    "popup.open_tip": "Open device details", "mm.hint": "Tap a device or a repeater to open its details. \"Devices\" expands the list.",
    "mm.show_devices": "Open device list", "mm.cloud_wlan": "{n} Wi-Fi", "mm.cloud_lan": "{n} LAN", "mm.cloud_other": "{n} other", "mm.min": "min. {v} Mbit/s", "mm.total": "{n} devices total", "mm.direct_total": "{d} direct · {t} total", "mm.hint2": "The clouds show the connected devices per station, split into Wi-Fi and LAN. Devices behind a switch appear in the LAN cloud of the station the switch is plugged into – the FRITZ!Box does not report switches individually.", "mm.open_tip": "Open details of {name}",
    "box.accordion": "FRITZ!Box", "box.model": "Model", "box.os": "FRITZ!OS", "box.ip": "IP address", "box.uptime": "Uptime",
    "box.temperature": "Temperature", "box.cpu": "CPU load", "box.ram": "RAM usage",
    "box.system_off": "Temperature, CPU and RAM appear once you enable \"Read CPU and RAM of the box\" under \"Configure\".",
    "box.system_error": "Temperature, CPU and RAM could not be read (details in the Home Assistant log).",
    "box.system_wait": "Temperature, CPU and RAM have not been read yet.",
    "dns.title": "DNS filter",
    "dns.on": "On",
    "dns.off": "Off",
    "dns.blocked": "{blocked} of {total} queries blocked",
    "dns.counts": "{lists} filter lists, {domains} domain exceptions",
    "dns.load": "Show lists and domains",
    "dns.toggle_on": "Turn filter on",
    "dns.toggle_off": "Turn filter off",
    "dns.update": "Update lists now",
    "dns.lists": "Filter lists",
    "dns.domains": "Domain exceptions",
    "dns.none": "No entries.",
    "dns.entries": "{n} entries",
    "dns.url": "Address of the filter list",
    "dns.domain": "Domain, e.g. example.org",
    "dns.add_list": "Add list",
    "dns.deny": "Block",
    "dns.allow": "Allow",
    "dns.enable": "Enable",
    "dns.disable": "Disable",
    "dns.remove": "Remove",
    "dns.confirm": "Really?",
    "dns.done": "Saved.",
    "dns.failed": "Failed: {error}",
    "env.title": "Wi-Fi environment and interference",
    "env.load": "Show last scan",
    "env.scan": "Scan again",
    "env.scan_confirm": "Wi-Fi drops briefly – start?",
    "env.wait": "The FRITZ!Box is scanning …",
    "env.last": "As of: {time}",
    "env.band": "{band} GHz, channel {channel}: channels with interference {interference}, noise {noise}",
    "env.none": "none",
    "env.interferers": "Other radio signals (probably interference)",
    "env.networks": "Nearby networks",
    "env.net": "Network",
    "env.channel": "Channel",
    "env.signal": "Signal",
    "env.hidden": "(no name)",
    "net.accordion": "Internet connection", "net.state": "Status", "net.online": "Online", "net.offline": "Offline",
    "net.external_ip": "External IP", "net.external_ipv6": "External IPv6", "net.ipv6_prefix": "IPv6 prefix", "net.online_for": "Online for", "net.down": "Download", "net.up": "Upload",
    "net.max_down": "Max. download", "net.max_up": "Max. upload",
    "home.accordion": "Home network", "home.total": "Devices in total", "home.active": "Active", "home.inactive": "Inactive",
    "home.guests": "Guest network", "home.blocked": "Blocked", "home.mesh": "Mesh", "home.mesh_value": "{online} of {total} online",
  },
  nl: {
    "tab.wlan": "Wifi",
    "field.quality": "Wifi-kwaliteit",
    "conn.via_ap": "Wifi (toegangspunt)", "assign.ap": "Is een wifi-toegangspunt", "assign.ap_hint": "De kaart toont de apparaten erachter als wifi in plaats van LAN. Alleen opgeslagen in Home Assistant.",
    "field.signal_dbm": "Signaalsterkte", "field.link_rates": "Snelheden", "field.link_rates_v": "Verzenden {tx} · Ontvangen {rx}",
    "field.port": "Poort",
    "wl.intro": "Beoordeling per wifi-apparaat op signaalsterkte en datasnelheid (0–100).",
    "wl.q4": "zeer goed",
    "wl.q3": "goed",
    "wl.q2": "matig",
    "wl.q1": "zwak",
    "wl.signal": "Signaal {v} %",
    "wl.avg": "gem. {v}",
    "wl.channel": "kanaal {v}",
    "wl.bands": "Banden",
    "wl.hints": "Tips",
    "wl.h_weak": "Zwak verbonden ({n}): {names}",
    "wl.h_crowded": "{station}: {n} wifi-apparaten op één station",
    "wl.h_uplink": "{name}: wifi-uplink maar {v} Mbit/s",
    "wl.h_24": "{n} apparaten gebruiken 2,4 GHz. Veel smarthome-apparaten kunnen niets anders; telefoons en computers zijn op 5 GHz meestal sneller.",
    "wl.h_none": "Niets bijzonders.",
    "wl.map_hint": "Schema per station, geen plattegrond: hoe verder naar buiten, hoe zwakker. Het cijfer is de band (2, 5, 6); tik om het apparaat te openen.",
    "wl.nosignal": "Voor {n} apparaten meldt de box geen signaalsterkte – daar telt alleen de datasnelheid.",
    "assign.port": "Poort noteren",
    "assign.port_set": "Poort {v} wijzigen",
    "assign.port_prompt": "Poort (bijv. 3 of LAN2); leeg verwijdert de notitie:",
    "sw.title": "Eigen switches",
    "sw.virtual": "eigen switch",
    "sw.hint": "Voeg switches zonder IP-adres toe en hang er apparaten onder (tab Mesh → „Toewijzing bewerken“). Alleen in Home Assistant opgeslagen; de FRITZ!Box blijft ongewijzigd.",
    "sw.none": "Nog geen eigen switch.",
    "sw.add": "Switch toevoegen",
    "sw.add_prompt": "Naam van de switch:",
    "sw.port": "Poort",
    "sw.remove": "Verwijderen",
    "sw.remove_confirm": "„{name}“ met toewijzingen verwijderen?",
    "ctl.wlan_6": "Wifi 6 GHz", "ctl.wlan_6_confirm": "6 GHz echt schakelen?", "exp.where": "Te vinden: {where}", "exp.w.wlan": "tabblad WLAN", "exp.w.mesh": "tabblad Mesh", "exp.w.settings": "tabblad Instellingen", "exp.w.popup": "apparaatpopup", "exp.w.list": "apparatenlijst", "exp.w.online": "tabblad Online-monitor", "exp.w.options": "integratie → Configureren", "exp.w.actions": "acties in Home Assistant", "exp.w.entities": "sensoren in Home Assistant", "exp.w.background": "draait op de achtergrond", "exp.g.wlan": "Wifi", "exp.g.mesh": "Mesh", "exp.g.devices": "Apparaten", "exp.g.box": "FRITZ!Box en internet", "exp.ctl": "Bediening", "mm.notes": "Toelichting bij de kaart", "exp.call_title": "Help mee: werkt het bij jou?", "exp.call": "{n} functies zijn nog experimenteel. Beweeg over het oranje „Experimenteel” (tik op de telefoon) en kies ✓ (werkt) of ✕ (probleem). Er wordt pas na „Versturen” iets verzonden.", "exp.rate": "Beoordelen: werkt of probleem", "exp.given": "Feedback gegeven", "exp.title": "Experimentele functies",
    
    "fb.title": "Feedback & wensen",
    "col.name": "Apparaat", "col.ip": "IP-adres", "col.mac": "MAC-adres",
    "col.connection": "Verbinding", "col.ha_name": "Home Assistant",
    "col.ip_type": "IP-type", "col.wan": "Internet", "col.update": "Update",
    "col.speed": "Snelheid", "col.model": "Model", "col.type": "Apparaattype",
    "col.last_seen": "Laatst online", "col.traffic": "Data (7 dagen)", "col.status": "Status", "col.vendor": "Fabrikant", "col.band": "Wifi-band",
    "col.connected_via": "Verbonden via",
    "col.label": "Label",
    "col.note": "Notitie",
    "field.label": "Label",
    "field.note": "Notitie",
    "field.reserved": "Gereserveerd",
    "note.label_placeholder": "Label (bijv. Kinderkamer)",
    "note.text_placeholder": "Notitie (alleen in Home Assistant opgeslagen)",
    "note.reserved": "Gereserveerd in de FRITZ!Box",
    "note.reserved_yes": "ja (handmatig gemarkeerd)",
    "note.reserved_hint": "De FRITZ!Box meldt geen reserveringen binnen het DHCP-bereik. Met deze markering telt het apparaat als \"vast\".",
    "btn.edit_note": "Label en notitie bewerken",
    "btn.csv": "CSV",
    "btn.csv_tip": "Zichtbare lijst als CSV-bestand opslaan",
    "csv.copied": "Downloaden niet mogelijk – CSV naar het klembord gekopieerd",
    "csv.failed": "CSV kon niet worden gemaakt",
    "group.none": "Niet groeperen",
    "group.aria": "Groeperen op",
    "group.state": "Groeperen: status",
    "group.connection": "Groeperen: verbinding",
    "group.vendor": "Groeperen: fabrikant",
    "group.band": "Groeperen: wifi-band",
    "group.subnet": "Groeperen: IP-bereik",
    "group.label": "Groeperen: label",
    "group.mesh": "Groeperen: mesh-verbinding",
    "group.empty.connection": "Niet opgegeven",
    "group.empty.band": "Geen wifi-band",
    "group.empty.vendor": "Fabrikant onbekend",
    "group.empty.subnet": "Geen IP-adres",
    "group.empty.label": "Geen label",
    "group.empty.mesh": "Geen mesh-gegevens",
    "flt.alle": "Alle", "flt.aktiv": "Actief", "flt.inaktiv": "Inactief",
    "flt.not": "niet {name}", "flt.invert_hint": "Klik om te filteren, nogmaals klikken om om te keren", "flt.invert_tip": "Nogmaals klikken: filter omkeren", "flt.gast": "Gast", "flt.gesperrt": "Geblokkeerd", "flt.update": "Update", "flt.vpn": "VPN", "flt.fest": "Vast IP", "flt.neu": "Nieuw (7 dagen)", "flt.lange_offline": "Lang offline", "flt.verloren": "Verloren",
    "badge.lost": "Verloren", "field.lost": "Verloren", "lost.since": "{n} dagen geen bericht",
    "note.lost_ignore": "Offline-status negeren (nooit als verloren markeren)",
    "note.hidden": "Apparaat in de lijst verbergen", "note.hidden_hint": "Alleen opgeslagen in Home Assistant, de FRITZ!Box wordt niet gewijzigd. Te vinden onder het filter „Verborgen“.", "note.hidden_yes": "Verborgen", "field.hidden": "Zichtbaarheid", "flt.ausgeblendet": "Verborgen",
    "note.lost_ignore_yes": "Offline-status wordt genegeerd",
    "field.lost_ignore": "Verloren-controle",
    "btn.cleanup": "Ongebruikte IP's vrijgeven",
    "btn.cleanup_tip": "Verwijdert in de FRITZ!Box alle ongebruikte verbindingen (zoals \"Alle ongebruikte verbindingen verwijderen\" onder Thuisnetwerk) en geeft hun IP-adressen vrij. Apparaten met een vaste toewijzing blijven behouden.",
    "btn.cleanup_confirm": "Echt vrijgeven? Klik nogmaals",
    "btn.cleanup_busy": "Vrijgeven …",
    "btn.cleanup_done": "{n} items vrijgegeven",
    "btn.cleanup_none": "Niets te verwijderen",
    "btn.cleanup_sent": "Vrijgave verzonden",
    "search.placeholder": "Naam, IP of MAC", "search.aria": "Apparaten zoeken",
    "empty.none": "Geen apparaten gevonden.",
    "empty.sensor": "De sensor {entity} is niet beschikbaar.",
    "sum.devices": "{n} apparaten", "sum.active": "{n} actief",
    "sum.updates": "{n} met update", "sum.blocked": "{n} geblokkeerd",
    "sum.shown": "{n} weergegeven",
    "state.connected": "Verbonden", "state.disconnected": "Niet verbonden",
    "state.online_now": "nu online", "state.now_online": "nu online",
    "ls.just_now": "zojuist", "ls.min": "{n} min geleden", "ls.hour": "{n} u geleden",
    "ls.yesterday": "gisteren", "ls.days": "{n} dagen geleden",
    "iptype.fixed": "vast", "iptype.dynamic": "dynamisch", "iptype.dyn_short": "dyn.", "iptype.noip": "Apparaat zonder IP-adres", "iptype.static": "statisch", "iptype.dhcp": "DHCP",
    "wan.blocked": "geblokkeerd", "wan.allowed": "toegestaan",
    "upd.available": "beschikbaar", "upd.none": "geen",
    "badge.guest": "Gast", "badge.vpn": "VPN", "badge.priority": "Prioriteit",
    "badge.mesh": "Mesh-geschikt",
    "field.name": "Apparaatnaam", "field.status": "Status", "field.ip_type": "IP-type",
    "field.speed": "Snelheid", "field.wan": "Internettoegang",
    "field.filter_profile": "Filterprofiel", "field.update": "Firmware-update",
    "field.model": "Model", "field.type": "Apparaattype", "field.hostname": "Hostnaam",
    "field.features": "Kenmerken", "field.ha": "Home Assistant",
    "field.last_seen": "Laatst online",
    "field.traffic": "Data (7 dagen)", "field.traffic_today": "Data vandaag", "field.traffic_days": "Verloop (7 dagen)",
    "btn.web": "Webinterface openen", "btn.ha": "In Home Assistant openen",
    "btn.block": "Internet blokkeren", "btn.unblock": "Internet toestaan",
    "btn.wol": "Wekken (WoL)", "btn.close": "Sluiten",
    "btn.rename": "Naam wijzigen", "btn.save": "Opslaan", "btn.cancel": "Annuleren",
    "btn.copy_list": "Namen/MAC-adressen kopiëren",
    "act.blocking": "Blokkeren …", "act.unblocking": "Toestaan …",
    "act.blocked": "Geblokkeerd", "act.unblocked": "Toegestaan",
    "act.failed": "Mislukt", "act.wol_sent": "Signaal verzonden",
    "mm.edit": "Toewijzing bewerken", "mm.edit_done": "Klaar", "mm.reset_all": "Alles resetten", "mm.reset_confirm": "Alle handmatige toewijzingen en tussenstations resetten? De FRITZ!Box wordt niet gewijzigd.", "mm.reset_done": "Handmatige toewijzingen gereset", "mm.edit_hint": "Sleep een station of apparaat naar een ander station om het daar aan te hangen (op een telefoon: kort ingedrukt houden en dan slepen). De toewijzing wordt alleen in Home Assistant opgeslagen; de FRITZ!Box blijft ongewijzigd.", "mm.pinned": "handmatig", "mm.assigned": "Toewijzing opgeslagen",
    "assign.is_hub": "Is al een tussenstation (volgens de FRITZ!Box). Sleep apparaten er in de mesh-kaart op of kies het bij het apparaat onder „Hangt aan station”.", "om.fallback": "Alleen totalen van de internetverbinding: deze FRITZ!Box levert hier geen waarden per apparaat.", "assign.title": "Mesh-toewijzing", "assign.parent": "Hangt aan station", "assign.auto": "Automatisch (volgens de FRITZ!Box)", "assign.hub": "Als tussenstation behandelen (switch / gecascadeerde FRITZ!Box)", "assign.hub_hint": "Apparaten kunnen er dan onder worden gehangen. Alleen in Home Assistant opgeslagen.", "assign.auto_hub_hint": "Volgens de FRITZ!Box een switch. Vinkje weghalen als het apparaat geen switch is. Alleen in Home Assistant opgeslagen.", "assign.not_hub_hint": "Door jou gemarkeerd als „geen switch”. Vinkje zetten om de herkenning van de FRITZ!Box weer te gebruiken.", "mm.no_switch": "Switch ontbreekt? Eenvoudige switches zijn voor de FRITZ!Box onzichtbaar. Voeg hem toe onder „Eigen switches” en hang de apparaten eronder via „Toewijzing bewerken”.", "assign.saved": "Opgeslagen",
    "photo.title": "Foto", "photo.camera": "Camera", "photo.upload": "Uploaden", "photo.remove": "Verwijderen", "photo.hint": "Wordt verkleind tot 320 px en in Home Assistant opgeslagen.", "photo.uploading": "Wordt geüpload …", "photo.saved": "Foto opgeslagen", "photo.removed": "Foto verwijderd", "photo.failed": "Foto kon niet worden opgeslagen", "photo.remove_confirm": "Foto van dit apparaat verwijderen?",
    "act.wol_wait": "…", "copy.aria": "{label} kopiëren",
    "popup.gone": "Dit apparaat staat niet meer in de lijst.",
    "popup.aria": "Apparaatdetails {name}",
    "tip.web": "Webinterface openen ({url})", "tip.ha": "Naar Home Assistant-apparaat",
    "tip.blocked": "Internettoegang geblokkeerd", "tip.update": "Firmware-update beschikbaar",
    "tip.online": "Apparaat is nu online",
    "tip.traffic": "Geschat uit de Online Monitor-snelheden van de box. Download {down}, upload {up}, vandaag {today}",
    "tip.traffic_day": "{n} dagen geleden: {v}",
    "tip.ls_unknown": "Sinds installatie van de integratie niet online gezien",
    "tip.ls_last": "Laatst online: {ts}", "tip.sort": "Sorteren op {label}",
    "arrow.left": "Naar links bladeren", "arrow.right": "Naar rechts bladeren",
    "ctl.mesh": "Mesh", "ctl.mesh_online": "{online} van {total} online", "ctl.mesh_reboot": "Alles herstarten", "ctl.mesh_reboot_confirm": "Echt alles herstarten?", "ctl.mesh_reboot_tip": "FRITZ!Box en alle repeaters herstarten (eerst de repeaters, dan de box)", "ctl.throughput": "Huidige doorvoer (download / upload)", "ctl.wlan_24": "Wifi 2,4 GHz", "ctl.wlan_5": "Wifi 5 GHz", "ctl.wlan_guest": "Gast-wifi", "ctl.reconnect": "Opnieuw verbinden", "ctl.reconnect_confirm": "Echt opnieuw verbinden?", "ctl.reboot": "Herstart", "ctl.reboot_confirm": "Echt herstarten?", "ctl.mac_filter": "MAC-filter", "ctl.mac_filter_tip": "Wifi-toegang beperken tot bekende apparaten", "ctl.pairing": "Koppelen starten", "ctl.pairing_confirm": "Echt starten?", "ctl.pairing_tip": "MAC-filter kort uitschakelen zodat een nieuw apparaat zich kan aanmelden", "ctl.pairing_until": "Koppelen tot {time}", "ctl.pairing_end_tip": "Klik: filter meteen weer inschakelen", "ctl.gast_wlan_qr": "QR-code", "ctl.gast_wlan_qr_tip": "Gast-wifi: SSID, wachtwoord en een QR-code om te verbinden tonen", "gwlan.title": "Gast-wifi", "gwlan.loading": "Gegevens laden …", "gwlan.ssid": "Netwerknaam (SSID)", "gwlan.password": "Wachtwoord", "gwlan.open_network": "Open netwerk – geen wachtwoord nodig", "gwlan.scan_hint": "Scan met de camera van je telefoon om automatisch met het gastennetwerk te verbinden.", "gwlan.disabled_hint": "Het gastennetwerk staat momenteel uit. De QR-code werkt weer zodra het is ingeschakeld.", "gwlan.error": "Gegevens konden niet worden geladen: {error}",
    "ver.title": "Geïnstalleerde versie van de integratie", "ver.update": "Update {version}", "ver.update_tip": "Nieuwe versie {version} beschikbaar – klik voor de release-notities", "ver.update_plain_tip": "Nieuwe versie {version} beschikbaar", "ver.card_mismatch": "Kaart {card} ≠ integratie {integration} – pagina opnieuw laden (Ctrl+F5)", "ver.checked": "Laatst gecontroleerd: {time}",
    "sip.title": "Statisch IP", "sip.change": "Wijzigen", "sip.change_tip": "Het vaste IPv4-adres van dit apparaat wijzigen (webinterface van de box)", "sip.current": "Huidig: {ip}", "sip.open": "Instellen", "sip.open_tip": "Dit apparaat altijd hetzelfde IPv4-adres geven (webinterface van de box, experimenteel)", "sip.check": "Controleren", "sip.apply": "Toepassen", "sip.cancel": "Annuleren", "sip.placeholder": "bijv. 192.168.178.50", "sip.busy": "Controleren …", "sip.ok_check": "Adres {ip} is vrij.", "sip.saved": "Statisch IP {ip} ingesteld.", "sip.restart": "Geldt pas na herstart of opnieuw verbinden van het apparaat.", "sip.error": "Statisch IP: {error}", "sip.off": "Schakel om toe te passen de optie „Statisch IP-adres instellen” in bij de integratieopties.", "sip.warn": "Experimenteel – op geen enkele box getest",
    "prof.title": "Toegangsprofiel", "prof.load": "Tonen", "prof.load_tip": "Huidig toegangsprofiel uit de FRITZ!Box laden (ouderlijk toezicht)", "prof.loading": "Laden …", "prof.current": "Huidig: {name}", "prof.apply": "Toepassen", "prof.apply_tip": "Geselecteerd toegangsprofiel aan het apparaat toewijzen", "prof.minutes": "Minuten (optioneel)", "prof.minutes_hint": "Met minuten geldt het profiel slechts zo lang, daarna wordt het vorige profiel hersteld.", "prof.revert": "Terug naar {name} om {time}", "prof.error": "Toegangsprofiel: {error}", "prof.saved": "Toegangsprofiel gewijzigd: {name}", "prof.warn": "Via de webinterface van de box", "prof.unknown": "onbekend", "prof.retry": "Opnieuw proberen",
    "field.tracker": "Aanwezigheid", "tracker.home": "thuis", "tracker.away": "afwezig", "tracker.open": "Tracker openen",
    "tracker.unknown": "onbekend", "tracker.disabled": "entiteit uitgeschakeld",
    "tracker.disabled_hint": "De trackerentiteit is uitgeschakeld in Home Assistant – klik hier en schakel deze in via het instellingenvenster.",
    "tracker.off": "niet ingeschakeld",
    "tracker.off_hint": "Device tracker inschakelen via: Instellingen → Apparaten & diensten → FRITZ!Box Netzwerk → Configureren.", "tab.network": "Netwerk", "hint.more_areas": "Er zijn meer onderdelen beschikbaar: {areas}. Schakel in de kaarteditor \"Categorieën als tabs tonen\" en \"Instellingen (bedieningsbalk) tonen\" in.", "hint.more_hide": "Verbergen", "hint.more_hide_tip": "Deze tip in deze browser niet meer tonen", "tab.controls": "Instellingen", "tab.online": "Online-monitor", "tab.mesh": "Mesh", "ver.accordion": "App-versie", "ver.integration": "Integratie", "ver.card": "Kaart", "om.monitor": "Online-monitor", "om.connection": "Verbindingsdetails", "om.counters": "Online-teller", "om.categories": "Op prioriteit", "om.top": "Grootste verbruikers (nu)", "om.no_rates": "Geen datasnelheden beschikbaar – staat de gegevensverbruik-registratie aan in de opties?", "om.no_connection": "Geen verbindingsdetails gelezen.", "om.no_counters": "Geen tellers herkend – de opbouw van het antwoord is onbekend. De diagnose van de integratie toont die.", "om.experimental": "Waarden komen uit de webinterface van de box.", "om.since": "Online sinds", "om.gateway": "gateway", "om.prefix": "IPv6-prefix", "om.max_down": "Max. download", "om.max_up": "Max. upload", "om.cat.realtime": "Realtime", "om.cat.prioritized": "Voorrang", "om.cat.normal": "Normaal", "om.cat.background": "Achtergrond", "om.cat.guest": "Gast", "om.p.today": "Vandaag", "om.p.yesterday": "Gisteren", "om.p.this_week": "Deze week", "om.p.last_week": "Vorige week", "om.p.this_month": "Deze maand", "om.p.last_month": "Vorige maand", "om.p.total": "Totaal", "mm.devices": "{n} apparaten", "mm.zoom_label": "Zoom van de meshkaart", "mm.zoom_out": "Uitzoomen", "mm.zoom_in": "Inzoomen", "mm.zoom_fit": "Passend maken", "mm.zoom_reset": "Terugzetten op 100 %", "mm.zoom_hint": "Zoom: schuifregelaar of knoppen; op een smartphone met twee vingers knijpen, op desktop Ctrl + muiswiel. Houd de muisknop ingedrukt en sleep om de kaart in elke richting te verschuiven.", "mm.switch_hint": "Switches zijn knooppunten met meerdere bekabelde verbindingen in de meshgegevens van de box en worden daaruit afgeleid; de herkenning is op geen echte box getest.", "mm.slowest": "traagste {v} Mbit/s", "mm.loose": "{n} actieve apparaten zonder duidelijke mesh-toewijzing (onder de box getoond).",
    "field.band": "Wifi-band", "band.24": "2,4 GHz", "band.5": "5 GHz", "band.6": "6 GHz",
    "field.connected_via": "Verbonden via",
    "field.vendor": "Fabrikant", "vendor.random": "Willekeurig MAC",
    "vendor.random_tip": "Willekeurig (privé) MAC-adres \u2013 meestal het \u201cPrivé wifi-adres\u201d van een smartphone of tablet. Er is geen fabrikant uit af te leiden.",
    "tip.copy": "Klik om te kopiëren", "copy.done": "{value} gekopieerd",
    "copy.failed": "Kopiëren niet mogelijk \u2013 selecteer de waarde en kopieer met Ctrl+C.",
    "popup.open_tip": "Apparaatdetails openen", "mm.hint": "Tik op een apparaat of repeater om de details te openen. „Apparaten” klapt de lijst open.",
    "mm.show_devices": "Apparatenlijst openen", "mm.cloud_wlan": "{n} wifi", "mm.cloud_lan": "{n} LAN", "mm.cloud_other": "{n} overig", "mm.min": "min. {v} Mbit/s", "mm.total": "{n} apparaten totaal", "mm.direct_total": "{d} direct · {t} totaal", "mm.hint2": "De wolken tonen de verbonden apparaten per station, verdeeld in wifi en LAN. Apparaten achter een switch staan in de LAN-wolk van het station waar de switch op is aangesloten – de FRITZ!Box meldt switches niet afzonderlijk.", "mm.open_tip": "Details van {name} openen",
    "box.accordion": "FRITZ!Box", "box.model": "Model", "box.os": "FRITZ!OS", "box.ip": "IP-adres", "box.uptime": "Looptijd",
    "box.temperature": "Temperatuur", "box.cpu": "CPU-belasting", "box.ram": "RAM-gebruik",
    "box.system_off": "Temperatuur, CPU en RAM verschijnen zodra je onder „Configureren” de optie „CPU en RAM van de box lezen” inschakelt.",
    "box.system_error": "Temperatuur, CPU en RAM konden niet worden gelezen (details in het logboek van Home Assistant).",
    "box.system_wait": "Temperatuur, CPU en RAM zijn nog niet gelezen.",
    "dns.title": "DNS-filter",
    "dns.on": "Aan",
    "dns.off": "Uit",
    "dns.blocked": "{blocked} van {total} aanvragen geblokkeerd",
    "dns.counts": "{lists} filterlijsten, {domains} domeinuitzonderingen",
    "dns.load": "Lijsten en domeinen tonen",
    "dns.toggle_on": "Filter inschakelen",
    "dns.toggle_off": "Filter uitschakelen",
    "dns.update": "Lijsten nu bijwerken",
    "dns.lists": "Filterlijsten",
    "dns.domains": "Domeinuitzonderingen",
    "dns.none": "Geen items.",
    "dns.entries": "{n} items",
    "dns.url": "Adres van de filterlijst",
    "dns.domain": "Domein, bijv. example.org",
    "dns.add_list": "Lijst toevoegen",
    "dns.deny": "Blokkeren",
    "dns.allow": "Toestaan",
    "dns.enable": "Inschakelen",
    "dns.disable": "Uitschakelen",
    "dns.remove": "Verwijderen",
    "dns.confirm": "Zeker?",
    "dns.done": "Opgeslagen.",
    "dns.failed": "Mislukt: {error}",
    "env.title": "WLAN-omgeving en storingsbronnen",
    "env.load": "Laatste zoekactie tonen",
    "env.scan": "Opnieuw zoeken",
    "env.scan_confirm": "WLAN valt kort weg – starten?",
    "env.wait": "De FRITZ!Box zoekt …",
    "env.last": "Stand: {time}",
    "env.band": "{band} GHz, kanaal {channel}: gestoorde kanalen {interference}, ruis {noise}",
    "env.none": "geen",
    "env.interferers": "Andere radiosignalen (waarschijnlijk storingsbronnen)",
    "env.networks": "Netwerken in de buurt",
    "env.net": "Netwerk",
    "env.channel": "Kanaal",
    "env.signal": "Signaal",
    "env.hidden": "(zonder naam)",
    "net.accordion": "Internetverbinding", "net.state": "Status", "net.online": "Online", "net.offline": "Offline",
    "net.external_ip": "Extern IP", "net.external_ipv6": "Extern IPv6", "net.ipv6_prefix": "IPv6-prefix", "net.online_for": "Online sinds", "net.down": "Download", "net.up": "Upload",
    "net.max_down": "Max. download", "net.max_up": "Max. upload",
    "home.accordion": "Thuisnetwerk", "home.total": "Apparaten totaal", "home.active": "Actief", "home.inactive": "Inactief",
    "home.guests": "Gastnetwerk", "home.blocked": "Geblokkeerd", "home.mesh": "Mesh", "home.mesh_value": "{online} van {total} online",
  },
};

const SUPPORTED_LANGS = ["de", "en", "nl"];

/** Ermittelt die anzuzeigende Sprache aus Konfig oder HA-Spracheinstellung. */
function resolveLang(config, hass) {
  const wanted = String(
    (config && config.language) ||
      (hass && hass.locale && hass.locale.language) ||
      (hass && hass.language) ||
      "de"
  )
    .slice(0, 2)
    .toLowerCase();
  return SUPPORTED_LANGS.includes(wanted) ? wanted : "de";
}

/** Übersetzt einen Schlüssel und ersetzt {platzhalter}. */
function translate(lang, key, params) {
  const table = I18N[lang] || I18N.de;
  let text = table[key];
  if (text === undefined) text = I18N.de[key];
  if (text === undefined) return key;
  if (params) {
    for (const name of Object.keys(params)) {
      text = text.replace(new RegExp(`\\{${name}\\}`, "g"), String(params[name]));
    }
  }
  return text;
}

/** Standardfarbe je Farbschluessel, wenn der Nutzer nichts gesetzt hat. */
const COLOR_FALLBACKS = {
  color_header_bg: "var(--table-row-alternative-background-color, var(--secondary-background-color))",
  color_header_text: "var(--secondary-text-color)",
  color_row_text: "var(--primary-text-color)",
  color_row_alt_bg: "transparent",
  color_border: "var(--divider-color)",
  color_active: "var(--success-color, #43a047)",
  color_inactive: "var(--disabled-text-color, #9e9e9e)",
  color_guest: "var(--warning-color, #ffa600)",
  color_blocked: "var(--error-color, #db4437)",
  color_lost: "#ef6c00",
  color_update: "var(--info-color, #039be5)",
  color_static: "var(--primary-color)",
  color_accent: "var(--primary-color)",
  // Kategorie-Symbolfarben: standardmäßig "inherit" (= Chip-Textfarbe/Akzent).
  color_cat_alle: "inherit",
  color_cat_aktiv: "inherit",
  color_cat_inaktiv: "inherit",
  color_cat_gast: "inherit",
  color_cat_gesperrt: "inherit",
  color_cat_update: "inherit",
  color_cat_fest: "inherit",
  color_cat_vpn: "inherit",
  color_cat_neu: "inherit",
  color_cat_lange_offline: "inherit",
  color_cat_verloren: "inherit",
};

const COLOR_EDITOR_FIELDS = [
  { key: "color_header_bg", label: "Kopfzeile Hintergrund" },
  { key: "color_header_text", label: "Kopfzeile Schrift" },
  { key: "color_row_text", label: "Zeilen Schrift" },
  { key: "color_row_alt_bg", label: "Jede zweite Zeile" },
  { key: "color_border", label: "Trennlinien" },
  { key: "color_active", label: "Aktiv" },
  { key: "color_inactive", label: "Inaktiv" },
  { key: "color_guest", label: "Gastnetz" },
  { key: "color_blocked", label: "Gesperrt" },
  { key: "color_lost", label: "Verloren" },
  { key: "color_update", label: "Update verfügbar" },
  { key: "color_static", label: "Statische IP" },
  { key: "color_accent", label: "Akzent (Sortierung, Filter)" },
  { key: "color_cat_alle", label: "Symbol Kategorie „Alle“" },
  { key: "color_cat_aktiv", label: "Symbol Kategorie „Aktiv“" },
  { key: "color_cat_inaktiv", label: "Symbol Kategorie „Inaktiv“" },
  { key: "color_cat_gast", label: "Symbol Kategorie „Gast“" },
  { key: "color_cat_gesperrt", label: "Symbol Kategorie „Gesperrt“" },
  { key: "color_cat_update", label: "Symbol Kategorie „Update“" },
  { key: "color_cat_fest", label: "Symbol Kategorie „Feste IP“" },
  { key: "color_cat_vpn", label: "Symbol Kategorie „VPN“" },
  { key: "color_cat_neu", label: "Symbol Kategorie „Neu“" },
  { key: "color_cat_lange_offline", label: "Symbol Kategorie „Lange offline“" },
  { key: "color_cat_verloren", label: "Symbol Kategorie „Verloren“" },
];

/* ------------------------------------------------------------------ */
/* Hilfsfunktionen                                                     */
/* ------------------------------------------------------------------ */

/** Fuellt fehlende Schluessel mit den Standardwerten auf. */
function withDefaults(config) {
  const merged = { ...CONFIG_DEFAULTS, ...(config || {}) };
  // 2.0.2: Der frühere Standardtitel wird auf den neuen abgebildet. Ein bewusst
  // gesetzter anderer Titel (auch ein leerer) bleibt unverändert.
  if (merged.title === LEGACY_DEFAULT_TITLE) merged.title = CONFIG_DEFAULTS.title;
  return merged;
}

/**
 * Laesst nur Farbwerte durch, die sicher in eine CSS-Variable koennen.
 * Alles mit ; < > { } ( ) ausserhalb von rgb/hsl/var oder mit url()
 * wird verworfen - so kann ueber die Kartenkonfiguration kein fremdes
 * CSS eingeschleust werden.
 */
function sanitizeColor(value) {
  if (typeof value !== "string") return "";
  const text = value.trim();
  if (!text) return "";
  if (text.length > 120) return "";
  if (/[;<>{}\\]/.test(text)) return "";
  if (/url\s*\(|expression|@import|javascript:/i.test(text)) return "";
  if (/^#[0-9a-f]{3,8}$/i.test(text)) return text;
  if (/^[a-z][a-z0-9-]*$/i.test(text)) return text;
  if (/^(rgb|rgba|hsl|hsla|var|color-mix)\([^()]*(\([^()]*\))?[^()]*\)$/i.test(text)) {
    return text;
  }
  return "";
}

const HEX_COLOR_RE = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

/** Wandelt Kurzschreibweisen wie #abc in #aabbcc, sonst leer. */
function normalizeHex(value) {
  if (typeof value !== "string" || !HEX_COLOR_RE.test(value.trim())) return "";
  let hex = value.trim().toLowerCase();
  if (hex.length === 4) {
    hex = "#" + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
  }
  return hex;
}

/**
 * Echte MAC-Adresse eines Geräts. VPN-Gegenstellen meldet die FRITZ!Box ohne
 * MAC (Kennung "VPN:<IP>", ``mac_synthetic``, Issue #29): Aktionen, die eine
 * MAC brauchen (Aufwecken, Sperren, Umbenennen, feste IP, Profil), entfallen.
 */
/** MAC ohne Trenner, klein - Kennung eines Geräts für Zuordnung und Foto (wie mac_key im Backend). */
function macKeyOf(mac) {
  return String(mac || "").toLowerCase().replace(/[^0-9a-f]/g, "");
}

/**
 * Kann dieses Gerät die Kamera-App über ein Dateifeld mit ``capture`` öffnen? Das gilt für Android,
 * iPhone und iPad (auch iPadOS, das sich als Mac meldet). Auf dem Desktop ignoriert der Browser
 * ``capture`` - dort gibt es nur den Hochladen-Knopf. Funktioniert unter http und https, weil dabei
 * die App des Systems geöffnet wird und kein Kamerazugriff der Seite (getUserMedia) nötig ist.
 */
function cameraCapable() {
  try {
    const nav = typeof navigator !== "undefined" ? navigator : {};
    const ua = String(nav.userAgent || "");
    if (/Android|iPhone|iPad|iPod/i.test(ua)) return true;
    return /Macintosh/i.test(ua) && Number(nav.maxTouchPoints || 0) > 1;
  } catch (_e) {
    return false;
  }
}

/** Skaliert ein Bild auf höchstens ``maxEdge`` Pixel (längste Kante) und liefert ein JPEG-Blob. */
async function scaleImageFile(file, maxEdge, quality) {
  let source = null;
  let url = "";
  try {
    let w = 0;
    let h = 0;
    if (typeof createImageBitmap === "function") {
      try {
        source = await createImageBitmap(file, { imageOrientation: "from-image" });
      } catch (_e) {
        source = null;
      }
    }
    if (source) {
      w = source.width;
      h = source.height;
    } else {
      url = URL.createObjectURL(file);
      const img = new Image();
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = () => reject(new Error("decode"));
        img.src = url;
      });
      source = img;
      w = img.naturalWidth;
      h = img.naturalHeight;
    }
    if (!w || !h) throw new Error("size");
    const scale = Math.min(1, maxEdge / Math.max(w, h));
    const cw = Math.max(1, Math.round(w * scale));
    const ch = Math.max(1, Math.round(h * scale));
    const canvas = document.createElement("canvas");
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(source, 0, 0, cw, ch);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
    if (!blob) throw new Error("encode");
    return blob;
  } finally {
    if (url) URL.revokeObjectURL(url);
    if (source && typeof source.close === "function") {
      try {
        source.close();
      } catch (_e) {
        /* nichts zu tun */
      }
    }
  }
}

function realMac(host) {
  return host && host.mac && !host.mac_synthetic ? host.mac : "";
}

/** Maskiert Text, der aus der FRITZ!Box stammt, vor der HTML-Ausgabe. */
// Namen der Zugangsprofile: feste Profile der Box + alles, was ein geladener Profilkatalog geliefert hat.
const FBN_PROFILE_NAMES = { filtprof1: "Standard", filtprof2: "Gast", filtprof3: "Unbeschränkt" };

function fbnProfileLabel(id) {
  const key = String(id || "");
  return FBN_PROFILE_NAMES[key] || key;
}

function escapeHtml(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Kopiert Text in die Zwischenablage; liefert ein Promise<boolean>.
 *
 * Die moderne Zwischenablage-API (navigator.clipboard) gibt es nur in
 * "sicheren Kontexten" (HTTPS oder localhost). Wer Home Assistant per
 * http://192.168.x.x:8123 aufruft, hat sie nicht - dort schlug das Kopieren
 * bis 1.6.0b0 stumm fehl. Deshalb der Rueckfall ueber ein verstecktes
 * Textfeld und document.execCommand("copy"). Der Rueckfall laeuft
 * SYNCHRON (ohne vorheriges await), weil Safari ihn nur innerhalb der
 * Klick-Behandlung erlaubt.
 */
async function copyToClipboard(text, container) {
  const value = String(text ?? "");
  if (!value) return false;
  const api = typeof navigator !== "undefined" ? navigator.clipboard : null;
  if (api && typeof api.writeText === "function" && window.isSecureContext !== false) {
    try {
      await api.writeText(value);
      return true;
    } catch (err) {
      // Berechtigung verweigert o. ä. - weiter mit dem Rueckfall.
    }
  }
  return legacyCopy(value, container);
}

/** Rueckfall: Text in ein verstecktes Feld setzen, markieren, "copy". */
function legacyCopy(value, container) {
  const active = document.activeElement;
  const area = document.createElement("textarea");
  area.value = value;
  area.setAttribute("readonly", "");
  area.setAttribute("aria-hidden", "true");
  area.style.cssText =
    "position:fixed;top:0;left:0;width:1px;height:1px;padding:0;border:0;opacity:0;pointer-events:none;";
  (container || document.body).appendChild(area);
  let ok = false;
  try {
    area.focus({ preventScroll: true });
    area.select();
    area.setSelectionRange(0, value.length);
    ok = typeof document.execCommand === "function" && document.execCommand("copy") === true;
  } catch (err) {
    ok = false;
  }
  area.remove();
  try {
    if (active && typeof active.focus === "function") active.focus({ preventScroll: true });
  } catch (err) {
    // Fokus konnte nicht zurueckgegeben werden - unkritisch.
  }
  return ok;
}

/**
 * Wandelt ein Muster mit Platzhaltern in einen regulaeren Ausdruck um:
 * "*" = beliebig viele Zeichen, "?" = genau ein Zeichen. Alles andere wird
 * woertlich genommen (der Punkt einer IP-Adresse ist also KEIN Platzhalter).
 * Mit ``anchored`` muss das Muster den ganzen Text treffen (IP-Filter),
 * sonst genuegt ein Treffer irgendwo im Text (Suchfeld).
 */
function wildcardToRegExp(pattern, anchored) {
  const body = String(pattern)
    .replace(/[.+^${}()|[\]\\]/g, "\\$&")
    .replace(/\*/g, ".*")
    .replace(/\?/g, ".");
  return new RegExp(anchored ? `^${body}$` : body, "i");
}

/**
 * Zerlegt die Angabe ``ip_filter`` (Text oder Liste) in Treffer- und
 * Ausschlussmuster. Getrennt wird an Komma, Semikolon und Leerraum; ein
 * fuehrendes "!" macht aus einem Muster einen Ausschluss. Liefert null,
 * wenn nichts zu filtern ist.
 */
function parseIpFilter(value) {
  const text = Array.isArray(value) ? value.join(",") : String(value ?? "");
  const include = [];
  const exclude = [];
  for (const token of text.split(/[\s,;]+/)) {
    if (!token) continue;
    if (token.startsWith("!")) {
      const rest = token.slice(1);
      if (rest) exclude.push(wildcardToRegExp(rest, true));
    } else {
      include.push(wildcardToRegExp(token, true));
    }
  }
  if (include.length === 0 && exclude.length === 0) return null;
  return { include, exclude };
}

/**
 * Prueft eine IP-Adresse gegen einen geparsten Filter. Ohne Treffermuster
 * (nur Ausschluesse) gilt jede Adresse als Treffer, die nicht ausgeschlossen
 * ist. Geraete ohne IP-Adresse fallen bei jedem Treffermuster heraus.
 */
function ipMatchesFilter(ip, filter) {
  if (!filter) return true;
  const text = String(ip || "").trim();
  if (filter.include.length > 0 && !filter.include.some((re) => re.test(text))) {
    return false;
  }
  return !filter.exclude.some((re) => re.test(text));
}

/** Sortierschluessel, der IPv4-Adressen numerisch ordnet. */
function ipSortKey(ip) {
  const parts = String(ip || "").split(".");
  if (parts.length !== 4) return Number.MAX_SAFE_INTEGER;
  let value = 0;
  for (const part of parts) {
    const octet = Number(part);
    if (!Number.isInteger(octet) || octet < 0 || octet > 255) {
      return Number.MAX_SAFE_INTEGER;
    }
    value = value * 256 + octet;
  }
  return value;
}

/** "1000 Mbit/s" bzw. "—" bei unbekanntem Tempo. */
function formatSpeed(speed) {
  const value = Number(speed) || 0;
  if (value <= 0) return "—";
  if (value >= 1000 && value % 1000 === 0) return `${value / 1000} Gbit/s`;
  return `${value} Mbit/s`;
}

/** Kompakte Tempo-Formatierung: "866 M", "1 G" - passt in eine Zeile. */
function formatSpeedCompact(speed) {
  const value = Number(speed) || 0;
  if (value <= 0) return "—";
  if (value >= 1000 && value % 1000 === 0) return `${value / 1000} G`;
  return `${value} M`;
}

/** Datenmenge in Byte lesbar (Dezimalpraefixe wie bei Providern): "850 MB", "12,3 GB". */
function formatBytes(bytes) {
  const value = Number(bytes);
  if (bytes === null || bytes === undefined || bytes === "" || !Number.isFinite(value) || value < 0) return "—";
  const units = ["B", "kB", "MB", "GB", "TB"];
  let n = value;
  let i = 0;
  while (n >= 1000 && i < units.length - 1) {
    n /= 1000;
    i += 1;
  }
  const text = i <= 1 ? String(Math.round(n)) : n.toFixed(n >= 100 ? 0 : 1).replace(".", ",");
  return `${text} ${units[i]}`;
}

/** Datenrate (kByte/s) lesbar: ab 1000 kB/s in MB/s. */
function formatRate(kbytes) {
  if (kbytes === null || kbytes === undefined || kbytes === "") return "—";
  const value = Number(kbytes);
  if (!Number.isFinite(value) || value < 0) return "—";
  if (value >= 1000) return `${(value / 1000).toFixed(1).replace(".", ",")} MB/s`;
  return `${Math.round(value)} kB/s`;
}

/** Dauer in Sekunden lesbar und sprachneutral: "3 d 4 h", "5 h 12 min", "7 min". */
function formatDuration(seconds) {
  const value = Math.floor(Number(seconds));
  if (seconds === null || seconds === undefined || seconds === "" || !Number.isFinite(value) || value < 0) return "—";
  const d = Math.floor(value / 86400);
  const h = Math.floor((value % 86400) / 3600);
  const m = Math.floor((value % 3600) / 60);
  if (d > 0) return `${d} d ${h} h`;
  if (h > 0) return `${h} h ${m} min`;
  return `${m} min`;
}

/** Restlaufzeit der DHCP-Zuweisung in lesbarer Form. */
function formatLease(seconds) {
  const value = Number(seconds);
  if (!Number.isFinite(value) || value <= 0) return "";
  if (value < 3600) return `noch ${Math.round(value / 60)} min`;
  if (value < 86400) return `noch ${Math.round(value / 3600)} h`;
  return `noch ${Math.round(value / 86400)} Tage`;
}

/**
 * "Zuletzt online" lesbar aufbereiten: relativ bei kurzer Zeit, sonst
 * Datum. Erwartet einen ISO-Zeitstempel; ohne Wert kommt "—".
 */
function formatLastSeen(iso, lang, now) {
  const L = lang || "de";
  if (!iso) return "—";
  const then = Date.parse(iso);
  if (Number.isNaN(then)) return "—";
  const ref = now || Date.now();
  const diff = Math.max(0, ref - then);
  const min = Math.floor(diff / 60000);
  if (min < 1) return translate(L, "ls.just_now");
  if (min < 60) return translate(L, "ls.min", { n: min });
  const hours = Math.floor(min / 60);
  if (hours < 24) return translate(L, "ls.hour", { n: hours });
  const days = Math.floor(hours / 24);
  if (days === 1) return translate(L, "ls.yesterday");
  if (days < 7) return translate(L, "ls.days", { n: days });
  // Ab einer Woche das konkrete Datum.
  const date = new Date(then);
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  return `${dd}.${mm}.${date.getFullYear()}`;
}

/** Icon je Verbindungsart. */
function connectionIcon(host) {
  if (!host.active) return "mdi:lan-disconnect";
  if (host.via_ap || host.connection === "wlan") return "mdi:wifi";
  if (host.connection === "lan") return "mdi:ethernet";
  if (host.connection === "powerline") return "mdi:power-plug";
  return "mdi:help-network-outline";
}

/**
 * Ermittelt die Webadresse eines Geraets fuer den Klick auf die
 * IP-Adresse. Bevorzugt die von der FRITZ!Box gemeldete URL
 * (X_AVM-DE_URL), faellt sonst - falls erlaubt - auf http://<ip> zurueck.
 * Aus Sicherheitsgruenden werden ausschliesslich http/https zugelassen;
 * alles andere (z. B. ein manipuliertes javascript:-Schema) wird
 * verworfen.
 */
function webUrl(host, allowFallback) {
  const raw = String(host.url || "").trim();
  if (/^https?:\/\/\S+$/i.test(raw)) return raw;
  if (allowFallback && host.ip) {
    const ip = String(host.ip).trim();
    // Nur eine plausible IPv4/Hostadresse akzeptieren.
    if (/^[a-z0-9.:_-]+$/i.test(ip)) return `http://${ip}`;
  }
  return "";
}

/** Wert, nach dem eine bestimmte Spalte sortiert wird. */
function sortValue(host, key) {
  switch (key) {
    case "status":
      return host.active ? 0 : 1;
    case "name":
      return String(host.name || "").toLowerCase();
    case "ip":
      return ipSortKey(host.ip);
    case "mac":
      return String(host.mac || "");
    case "vendor":
      // Ohne Hersteller ans Ende; zufällige Adressen vor den ganz unbekannten.
      return host.vendor
        ? `0${String(host.vendor).toLowerCase()}`
        : host.mac_random
        ? "1"
        : "2";
    case "connection":
      return String(host.connection_label || "").toLowerCase();
    case "band":
      // 2,4 vor 5 vor 6 GHz; Geräte ohne Angabe ans Ende.
      return { "2.4": 0, "5": 1, "6": 2 }[host.band] ?? 3;
    case "connected_via":
      // Ohne Mesh-Angabe ans Ende sortieren (wie bei "ha_name").
      return host.connected_via ? `0${String(host.connected_via).toLowerCase()}` : "1";
    case "label":
    case "note": {
      // Ohne Eintrag ans Ende (wie bei "ha_name").
      const text = String(host[key] || "").toLowerCase();
      return text ? `0${text}` : "1";
    }
    case "ha_name":
      // Geraete ohne Home-Assistant-Zuordnung ans Ende sortieren.
      return host.ha_name ? `0${String(host.ha_name).toLowerCase()}` : "1";
    case "ip_type": {
      // fest zuerst, dann dynamisch, dann ohne IP/unbekannt.
      const order = { fixed: 0, dynamic: 1, none: 2 };
      return order[host.ip_class] ?? 3;
    }
    case "wan":
      return host.blocked ? 0 : 1;
    case "update":
      return host.update_available ? 0 : 1;
    case "speed":
      return Number(host.speed) || 0;
    case "model":
      return String(host.model || "").toLowerCase();
    case "type":
      return String(host.device_class_user || host.device_class || "").toLowerCase();
    case "last_seen": {
      // Groesserer Zeitstempel = kuerzlich online. Aufsteigend sortiert
      // stehen damit die am laengsten offline Geraete oben; ohne Wert ganz
      // unten. Negiert, damit "aufsteigend" = "zuletzt online zuerst".
      const ts = Date.parse(host.last_seen || "");
      return Number.isNaN(ts) ? Number.POSITIVE_INFINITY : -ts;
    }
    case "traffic": {
      // Groesster Verbrauch zuerst (aufsteigend = absteigend nach Daten);
      // Geraete ohne Messwert ganz unten.
      const value = Number(host.traffic_week);
      return Number.isFinite(value) ? -value : Number.POSITIVE_INFINITY;
    }
    default:
      return "";
  }
}

/* ------------------------------------------------------------------ */
/* Gruppierung, CSV (Idee 18)                                          */
/* ------------------------------------------------------------------ */

const GROUP_MODES = ["state", "connection", "vendor", "band", "subnet", "label", "mesh"];

/** Dritter-Oktett-Bereich einer IPv4-Adresse ("192.168.2.x") oder "". */
function subnetOf(ip) {
  const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.\d{1,3}$/.exec(String(ip || "").trim());
  return m ? `${m[1]}.${m[2]}.${m[3]}.x` : "";
}

/**
 * Gruppenschlüssel eines Geräts. Rückgabe: { key, empty } - "empty" markiert
 * die Sammelgruppe "ohne Angabe", die ans Ende sortiert wird.
 */
function groupKeyOf(host, mode) {
  switch (mode) {
    case "state":
      return { key: host.active ? "1" : "0", empty: false };
    case "connection": {
      const kind = ["lan", "wlan", "powerline"].includes(host.connection) ? host.connection : "";
      return { key: kind, empty: !kind };
    }
    case "vendor": {
      const v = String(host.vendor || "").trim();
      return { key: v, empty: !v };
    }
    case "band": {
      const b = ["2.4", "5", "6"].includes(host.band) ? host.band : "";
      return { key: b, empty: !b };
    }
    case "subnet": {
      const n = subnetOf(host.ip);
      return { key: n, empty: !n };
    }
    case "label": {
      const l = String(host.label || "").trim();
      return { key: l, empty: !l };
    }
    case "mesh": {
      // Mesh-Nachbar (FRITZ!Box oder Repeater), über den das Gerät verbunden
      // ist (Issue #27) - gefüllt nur bei Repeatern im Heimnetz.
      const m = String(host.connected_via || "").trim();
      return { key: m, empty: !m };
    }
    default:
      return { key: "", empty: true };
  }
}

/**
 * Schützt einen CSV-Wert vor Formel-Einschleusung in Tabellenkalkulationen
 * (Werte, die mit = + - @ oder Tab/CR beginnen, bekommen ein ' vorangestellt)
 * und setzt ihn bei Bedarf in Anführungszeichen.
 */
function csvCell(value, delimiter) {
  let text = value === null || value === undefined ? "" : String(value);
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  if (text.includes(delimiter) || /["\n\r]/.test(text)) {
    text = `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

/** Baut eine CSV-Datei (mit BOM für Excel) aus Kopfzeile und Datenzeilen. */
function buildCsv(header, rows, delimiter) {
  const lines = [header, ...rows].map((row) => row.map((cell) => csvCell(cell, delimiter)).join(delimiter));
  return `\ufeff${lines.join("\r\n")}\r\n`;
}

/* ------------------------------------------------------------------ */
/* Karte                                                               */
/* ------------------------------------------------------------------ */

/* Rückmeldeknöpfe für die Karten von „Meine smarte Welt“ (4.5.1).
   mswMarke({art: 'experimentell'|'neu', projekt, version, funktion, hass}) liefert Badge, grünen Haken und rotes Kreuz.
   mswEinstellungen({projekt, version, hass}) liefert „Rückmeldung“, „Wunsch“ und den Bereich „Meine smarte Welt“.
   Kreuz, Rückmeldung und Wunsch öffnen feedback.meinesmartewelt.de in einem Fenster, mit Bildern und Ticket-Hinweis.
   Die Seite wird erst nach einem Klick geladen, gesendet wird erst mit „Absenden“.
   Aus msw-rueckmeldung.js (4.5.1) übernommen; ergänzt sind nur die niederländischen Texte. */
const MSW_ZIEL = 'https://feedback.meinesmartewelt.de/';
const MSW_TICKETS = 'https://meinesmartewelt.de/meine-tickets';
const MSW_UNTERSTUETZEN = 'https://meinesmartewelt.de/linktree';
// Symbole aus Home Assistant (Material Design Icons). Für TikTok gibt es dort keines, deshalb die Note.
const MSW_KANAELE = [
  ['YouTube', 'mdi:youtube', 'https://www.youtube.com/@meinesmartewelt?sub_confirmation=1'],
  ['Facebook', 'mdi:facebook', 'https://www.facebook.com/meinesmartewelt'],
  ['Instagram', 'mdi:instagram', 'https://www.instagram.com/meinesmartewelt'],
  ['TikTok', 'mdi:music-note', 'https://www.tiktok.com/@meinesmartewelt'],
  ['GitHub', 'mdi:github', 'https://github.com/meine-smarte-welt'],
  ['Blog', 'mdi:web', 'https://meinesmartewelt.de']];
const MSW_TEXTE = {
  de: {neu: 'Neu', experimentell: 'Experimentell', ok: 'Funktioniert bei mir', fehler: 'Fehler melden',
    okTitel: 'Funktion als getestet melden?', fehlerTitel: 'Fehler melden', wunschTitel: 'Dein Wunsch', meldungTitel: 'Deine Rückmeldung',
    gesendet: 'Das wird an meinesmartewelt.de gesendet:',
    senden: 'Senden', abbrechen: 'Abbrechen', schliessen: 'Schließen', danke: 'Danke, angekommen.',
    weg: 'Senden nicht möglich.', formular: 'Im Browser öffnen', rueck: 'Rückmeldung geben', wunsch: 'Wunsch vorschlagen',
    hilfe: 'Individuelle Hilfe: meine Tickets', folgen: 'Folgen unterstützt meine Arbeit.', unterstuetzen: 'Unterstützen'},
  en: {neu: 'New', experimentell: 'Experimental', ok: 'Works for me', fehler: 'Report a problem',
    okTitel: 'Report this feature as tested?', fehlerTitel: 'What happened?', wunschTitel: 'Your wish', meldungTitel: 'Your feedback',
    gesendet: 'This will be sent to meinesmartewelt.de:',
    senden: 'Send', abbrechen: 'Cancel', schliessen: 'Close', danke: 'Thank you, received.',
    weg: 'Could not send.', formular: 'Open in browser', rueck: 'Give feedback', wunsch: 'Request a feature',
    hilfe: 'Individual help: my tickets', folgen: 'Following supports my work.', unterstuetzen: 'Support'},
  nl: {neu: 'Nieuw', experimentell: 'Experimenteel', ok: 'Werkt bij mij', fehler: 'Probleem melden',
    okTitel: 'Functie als getest melden?', fehlerTitel: 'Probleem melden', wunschTitel: 'Jouw wens', meldungTitel: 'Jouw feedback',
    gesendet: 'Dit wordt naar meinesmartewelt.de gestuurd:',
    senden: 'Versturen', abbrechen: 'Annuleren', schliessen: 'Sluiten', danke: 'Bedankt, ontvangen.',
    weg: 'Versturen niet mogelijk.', formular: 'In browser openen', rueck: 'Feedback geven', wunsch: 'Wens voorstellen',
    hilfe: 'Persoonlijke hulp: mijn tickets', folgen: 'Volgen steunt mijn werk.', unterstuetzen: 'Steunen'}};
const mswText = hass => MSW_TEXTE[['de', 'nl'].find(l => String(hass?.language || '').startsWith(l)) || 'en'];

const MSW_STIL = `
.msw-marke{display:inline-flex;align-items:center;gap:4px;white-space:nowrap}
.msw-badge{font-size:11px;font-weight:700;border-radius:99px;padding:1px 8px;background:#ed8c2a;color:#1a231c}
.msw-badge.neu{background:#3b6642;color:#fff}
.msw-knopf{width:24px;height:24px;border-radius:50%;border:1px solid currentColor;background:transparent;cursor:pointer;font-weight:700;line-height:1;padding:0}
.msw-knopf.ja{color:var(--success-color,#2e7d32)}.msw-knopf.nein{color:var(--error-color,#c62828)}
.msw-dialog{border:0;border-radius:12px;padding:20px;width:min(420px,92vw);background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);white-space:normal;font-weight:400}
.msw-dialog::backdrop{background:rgba(0,0,0,.5)}
.msw-fenster{box-sizing:border-box;width:min(660px,96vw);max-width:96vw;padding:12px}
.msw-fenster iframe{display:block;width:100%;height:min(72vh,820px);border:1px solid var(--divider-color,#ccc);border-radius:8px;background:#fff}
.msw-kopf{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;font-weight:700}
.msw-welt{margin-top:12px;border:1px solid var(--divider-color,#ccc);border-radius:8px;padding:8px 12px;flex-basis:100%}
.msw-welt summary{cursor:pointer;font-weight:700}
.msw-welt p{margin:8px 0 0}
.msw-welt a{display:inline-flex;align-items:center;gap:6px}
.msw-welt ha-icon{--mdc-icon-size:20px}
.msw-dialog pre{white-space:pre-wrap;font-size:12px;opacity:.8}
.msw-reihe{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.msw-reihe button,.msw-reihe a{font:inherit;padding:8px 14px;border-radius:8px;border:1px solid var(--divider-color,#ccc);background:transparent;color:inherit;cursor:pointer;text-decoration:none}
.msw-reihe button.haupt{background:#3b6642;border-color:#3b6642;color:#fff}`;

function mswEl(tag, attrs, ...kinder) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) k.startsWith('on') ? el.addEventListener(k.slice(2), v) : el.setAttribute(k, v);
  el.append(...kinder.filter(x => x !== null && x !== undefined && x !== false));
  return el;
}

const mswUmgebung = hass => hass?.config?.version ? 'Home Assistant ' + hass.config.version : '';
const mswLink = (ziel, ...inhalt) => mswEl('a', {href: ziel, target: '_blank', rel: 'noopener noreferrer'}, ...inhalt);
const mswSymbol = name => mswEl('ha-icon', {icon: name, 'aria-hidden': 'true'});

function mswZeigen(huelle, dialog) {
  dialog.addEventListener('cancel', () => setTimeout(() => dialog.remove()));
  // Klicks und Tasten bleiben im Fenster, damit Akkordeons darunter nicht umschalten.
  for (const name of ['click', 'keydown']) dialog.addEventListener(name, e => e.stopPropagation());
  huelle.append(dialog);
  dialog.showModal();
}

/* Adresse der Feedback-Seite mit vorausgefüllten Feldern. */
function mswAdresse(info, art) {
  const de = String(info.hass?.language || '').startsWith('de');
  return MSW_ZIEL + '?' + new URLSearchParams({popup: '1', lang: de ? 'de' : 'en', art, projekt: info.projekt,
    version: info.version || '', funktion: info.funktion || '', umgebung: mswUmgebung(info.hass), quelle: 'karte'});
}

/* Rotes Kreuz, Rückmeldung und Wunsch: die Seite selbst in einem Fenster. */
function mswFenster(huelle, info, art) {
  const t = mswText(info.hass), adresse = mswAdresse(info, art);
  const dialog = mswEl('dialog', {class: 'msw-dialog msw-fenster', 'aria-label': t[art + 'Titel']});
  const zu = () => { dialog.close(); dialog.remove(); };
  // 0.11: Die Seite läuft ohne Skripte; erst das Absenden lädt den Rahmen ein zweites Mal.
  let ladungen = 0;
  dialog.addEventListener('close', () => info.onClosed?.());
  dialog.append(
    mswEl('div', {class: 'msw-kopf'}, mswEl('span', {}, t[art + 'Titel']),
      mswEl('div', {class: 'msw-reihe', style: 'margin:0'}, mswEl('button', {type: 'button', onclick: zu}, t.schliessen))),
    mswEl('iframe', {src: adresse, title: t[art + 'Titel'], referrerpolicy: 'no-referrer',
      sandbox: 'allow-forms allow-same-origin allow-popups allow-popups-to-escape-sandbox'}),
    mswEl('div', {class: 'msw-reihe'}, mswLink(adresse, t.formular), mswLink(MSW_TICKETS, t.hilfe)));
  dialog.querySelector('iframe').addEventListener('load', () => {
    if (art === 'fehler' && ++ladungen === 2) info.onSent?.(info.funktion);
  });
  mswZeigen(huelle, dialog);
}

/* Grüner Haken: kurze Rückfrage, was gesendet wird. */
function mswBestaetigen(huelle, info) {
  const t = mswText(info.hass);
  const daten = {art: 'ok', projekt: info.projekt, version: info.version || '', funktion: info.funktion || '',
    umgebung: mswUmgebung(info.hass), quelle: 'karte'};
  const meldung = mswEl('p', {role: 'status'});
  const dialog = mswEl('dialog', {class: 'msw-dialog'});
  const zu = () => { dialog.close(); dialog.remove(); };
  dialog.addEventListener('close', () => info.onClosed?.());
  const senden = mswEl('button', {type: 'button', class: 'haupt', onclick: async () => {
    senden.disabled = true;
    try {
      const r = await fetch(MSW_ZIEL, {method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({...daten, text: ''}), credentials: 'omit', referrerPolicy: 'no-referrer'});
      if (!r.ok) throw new Error(String(r.status));
      info.onSent?.(info.funktion);
      meldung.textContent = t.danke; senden.remove(); setTimeout(zu, 1500);
    } catch (e) {
      senden.disabled = false;
      meldung.replaceChildren(t.weg + ' ', mswLink(mswAdresse(info, 'ok'), t.formular));
    }
  }}, t.senden);
  const angaben = [daten.projekt, daten.version, daten.funktion, daten.umgebung].filter(Boolean).join('\n');
  dialog.append(mswEl('h3', {}, t.okTitel), mswEl('p', {}, t.gesendet), mswEl('pre', {}, angaben), meldung,
    mswEl('div', {class: 'msw-reihe'}, senden, mswEl('button', {type: 'button', onclick: zu}, t.abbrechen)));
  mswZeigen(huelle, dialog);
}

function mswKnopf(huelle, info, art, klasse, zeichen, titel) {
  return mswEl('button', {type: 'button', class: klasse, title: titel, 'aria-label': titel,
    onclick: e => { e.stopPropagation(); e.preventDefault(); (art === 'ok' ? mswBestaetigen : mswFenster)(huelle, info, art); }}, zeichen);
}

function mswMarke(info) {
  const t = mswText(info.hass), art = info.art === 'neu' ? 'neu' : 'experimentell';
  const huelle = mswEl('span', {class: 'msw-marke'}, mswEl('style', {}, MSW_STIL), mswEl('span', {class: 'msw-badge ' + art}, t[art]));
  huelle.append(mswKnopf(huelle, info, 'ok', 'msw-knopf ja', '✓', t.ok), mswKnopf(huelle, info, 'fehler', 'msw-knopf nein', '✕', t.fehler));
  return huelle;
}

/* Bereich „Meine smarte Welt“ für den Einstellungsbereich. */
function mswKanal(info) {
  const t = mswText(info.hass);
  const bereich = mswEl('details', {class: 'msw-welt', open: ''}, mswEl('summary', {}, 'Meine smarte Welt'),
    mswEl('p', {}, t.folgen),
    mswEl('div', {class: 'msw-reihe'}, ...MSW_KANAELE.map(([name, symbol, ziel]) => mswLink(ziel, mswSymbol(symbol), name))),
    mswEl('div', {class: 'msw-reihe'}, mswLink(MSW_TICKETS, mswSymbol('mdi:lifebuoy'), t.hilfe),
      mswLink(MSW_UNTERSTUETZEN, mswSymbol('mdi:heart-outline'), t.unterstuetzen)));
  bereich.addEventListener('click', e => e.stopPropagation());
  return bereich;
}

function mswEinstellungen(info) {
  const t = mswText(info.hass);
  const huelle = mswEl('div', {class: 'msw-reihe'}, mswEl('style', {}, MSW_STIL));
  huelle.append(mswKnopf(huelle, info, 'meldung', '', t.rueck, t.rueck), mswKnopf(huelle, info, 'wunsch', '', t.wunsch, t.wunsch), mswKanal(info));
  return huelle;
}

/** 0.11: Ablage in den Home-Assistant-Benutzerdaten (je Benutzer, auf allen Geräten). */
const MSW_GEGEBEN_KEY = "fritzbox_netzwerk_feedback";

/** Registry der experimentellen Funktionen - Schlüssel wie ``EXPERIMENTAL_FEATURES`` in const.py. */
const EXPERIMENTAL = [
  {
    key: "link_signal",
    since: "2.5.0",
    icon: "mdi:wifi-strength-3",
    where: "popup actions",
    label: {
      de: "Signalstärke (dBm) hinter Repeatern (Issue #51)",
      en: "Signal strength (dBm) behind repeaters (issue #51)",
      nl: "Signaalsterkte (dBm) achter repeaters (issue #51)",
    },
  },
  {
    key: "gast_wlan_guard",
    since: "2.5.0",
    icon: "mdi:wifi-lock",
    where: "settings actions",
    label: {
      de: "Gast-WLAN-QR-Code nur für das Gastnetz und Administratoren",
      en: "Guest Wi-Fi QR code for the guest network and administrators only",
      nl: "Gast-wifi-QR-code alleen voor het gastnetwerk en beheerders",
    },
  },
  {
    key: "powerline_mesh",
    since: "2.5.0",
    icon: "mdi:power-plug",
    where: "mesh",
    label: {
      de: "Powerline-Strecken in der Mesh-Karte",
      en: "Powerline links in the mesh map",
      nl: "Powerline-verbindingen in de mesh-kaart",
    },
  },
  {
    key: "repeater_sensors",
    since: "2.5.0",
    icon: "mdi:access-point-network",
    where: "mesh entities",
    label: {
      de: "Sensoren „Verbundene Geräte“ und „Uplink“ je Repeater",
      en: "“Connected devices” and “Uplink” sensors per repeater",
      nl: "Sensoren „Verbonden apparaten“ en „Uplink“ per repeater",
    },
  },
  {
    key: "wlan_set_channel",
    since: "2.5.0",
    icon: "mdi:wifi-cog",
    where: "actions",
    label: {
      de: "Funkkanal setzen (Dienst set_wlan_channel, Issue #49)",
      en: "Set Wi-Fi channel (service set_wlan_channel, issue #49)",
      nl: "Wifi-kanaal instellen (dienst set_wlan_channel, issue #49)",
    },
  },
  {
    key: "mesh_line_speed",
    since: "2.5.0",
    icon: "mdi:palette",
    where: "mesh",
    label: {
      de: "Mesh-Linien nach Tempo färben",
      en: "Colour mesh lines by speed",
      nl: "Mesh-lijnen kleuren op snelheid",
    },
  },
  {
    key: "dns_filter",
    since: "2.5.0",
    icon: "mdi:dns",
    where: "settings actions entities",
    label: {
      de: "DNS-Filter der FRITZ!Box anzeigen und steuern",
      en: "Show and control the FRITZ!Box DNS filter",
      nl: "DNS-filter van de FRITZ!Box tonen en bedienen",
    },
  },
  {
    key: "scroll_rows",
    since: "2.5.0",
    icon: "mdi:arrow-expand-vertical",
    where: "options settings",
    label: {
      de: "Sichtbare Zeilen begrenzen: gilt für alle Reiter",
      en: "Limit visible rows: applies to all tabs",
      nl: "Zichtbare rijen beperken: geldt voor alle tabs",
    },
  },
  {
    key: "wlan_environment",
    since: "2.5.0",
    icon: "mdi:access-point-network",
    where: "wlan actions",
    label: {
      de: "WLAN-Umgebung und Störquellen (Issue #49)",
      en: "Wi-Fi environment and interference sources (issue #49)",
      nl: "WLAN-omgeving en storingsbronnen (issue #49)",
    },
  },
];

class FritzboxNetzwerkCard extends HTMLElement {
  constructor() {
    super();
    this._config = withDefaults({});
    this._hass = null;
    this._search = "";
    this._filter = "alle";
    this._filterNot = false;
    this._scopeCache = null;
    this._tab = "network";
    // Ob der Leerzustands-Hinweis inhaltlich faellig waere. Getrennt vom
    // hidden-Attribut gefuehrt, damit der Tab-Wechsel ihn korrekt wieder
    // einblenden kann, ohne die Tabelle neu zu zeichnen.
    this._emptyWanted = false;
    this._hasControls = false;
    this._sortBy = "ip";
    this._sortDir = "asc";
    this._signature = "";
    this._built = false;
    this._renderedOnce = false;
    this._lastStateObj = null;
    this._resizeObserver = null;
    // Popup: der Overlay-Knoten haengt am document.body, nicht in der
    // Karte - so liegt er sicher ueber allem, unabhaengig von den
    // Stapelkontexten des Dashboards. Gemerkt wird die MAC-Adresse des
    // gerade gezeigten Geraets, um den Inhalt bei neuen Sensordaten
    // aktualisieren zu koennen.
    this._popup = null;
    this._popupMac = null;
    this._popupReturnFocus = null;
    this._onPopupKeydown = null;
    // Umbenennen im Popup: waehrend der Bearbeitung wird das Popup nicht
    // neu aufgebaut (siehe _refreshPopup()), sonst ginge die Eingabe bei
    // jedem Hintergrund-Update (Polling) verloren.
    this._popupEditingName = false;
    this._popupNameDraft = "";
    // Bearbeiten von Etikett/Notiz im Popup (Idee 3), gleiches Prinzip.
    this._popupEditingNote = false;
    this._popupNoteDraft = null;
    // Gruppierung (Idee 18): aktueller Modus und eingeklappte Gruppen.
    this._groupBy = "";
    this._collapsed = new Set();
    // Bremse fuer automatische Neuzeichnungen (refresh_interval).
    this._lastRedraw = 0;
    this._lastInteract = 0;
    this._redrawTimer = null;
  }

  /* -- Lovelace-Schnittstelle -------------------------------------- */

  setConfig(config) {
    if (!config || !config.entity) {
      throw new Error("Bitte den Sensor mit der Geräteliste auswählen (entity).");
    }
    this._rawConfig = config || {};
    this._config = withDefaults(config);
    this._sortBy = this._config.sort_by;
    this._sortDir = this._config.sort_dir === "desc" ? "desc" : "asc";
    // Beim Laden/Neuöffnen mit dem konfigurierten Standardfilter starten.
    const wanted = this._config.default_filter;
    this._filter = FILTERS.some((f) => f.key === wanted) ? wanted : "alle";
    this._groupBy = GROUP_MODES.includes(this._config.group_by) ? this._config.group_by : "";
    this._collapsed = new Set();
    this._loadView();
    this._built = false;
    this._signature = "";
    this._renderedOnce = false;
    this._lastStateObj = null;
    if (this._redrawTimer) {
      clearTimeout(this._redrawTimer);
      this._redrawTimer = null;
    }
    this._closePopup();
    this._closeGastWlanPopup();
    this.innerHTML = "";
    if (this._hass) this._update();
  }

  set hass(hass) {
    this._hass = hass;
    this._fbLoad();
    this._update();
  }

  /** Funktionen, zu denen in dieser Version schon eine Rückmeldung gesendet wurde. */
  _fbRead() {
    if (!this._hass || !this._hass.callWS) return Promise.resolve([]);
    return this._hass
      .callWS({ type: "frontend/get_user_data", key: MSW_GEGEBEN_KEY })
      .then((r) => {
        const v = r && r.value;
        return v && v.version === FBN_VERSION && Array.isArray(v.keys) ? v.keys : [];
      });
  }

  _fbLoad() {
    if (this._fbGiven || !this._hass) return;
    this._fbGiven = new Set();
    this._fbRead()
      .then((keys) => {
        keys.forEach((k) => this._fbGiven.add(k));
        this._fbApply(this);
      })
      .catch(() => {});
  }

  _fbSent(key) {
    if (!key) return;
    this._fbGiven = this._fbGiven || new Set();
    this._fbGiven.add(key);
    this._fbRead()
      .catch(() => [])
      .then((keys) => {
        keys.forEach((k) => this._fbGiven.add(k));
        if (!this._hass || !this._hass.callWS) return null;
        return this._hass.callWS({
          type: "frontend/set_user_data",
          key: MSW_GEGEBEN_KEY,
          value: { version: FBN_VERSION, keys: [...this._fbGiven] },
        });
      })
      .catch(() => {});
  }

  /** An der Bedienstelle verschwindet das Zeichen, in der Liste kommt der Vermerk dazu. */
  _fbApply(root) {
    if (!root || !this._fbGiven) return;
    root.querySelectorAll("[data-msw]").forEach((el) => {
      // Ein offenes Fenster hängt im Zeichen: erst nach dem Schließen ausblenden.
      if (!this._fbGiven.has(el.dataset.msw) || el.querySelector("dialog[open]")) return;
      const row = el.closest(".fbn-exp-row");
      if (row) {
        if (row.querySelector(".fbn-exp-given")) return;
        const note = document.createElement("small");
        note.className = "fbn-exp-given";
        note.textContent = this._t("exp.given");
        row.querySelector(".fbn-exp-name").append(" · ", note);
        return;
      }
      el.hidden = true;
      const line = el.closest(".fbn-exp-line");
      if (line) line.hidden = true;
    });
  }

  getCardSize() {
    const rows = this._hosts().length;
    return Math.min(12, 3 + Math.ceil(rows / 3));
  }

  /** Sections-Layout: volle Breite, Hoehe automatisch; bei festen Zeilen scrollt die Liste. */
  getGridOptions() {
    return { columns: 12, rows: "auto", min_columns: 6, min_rows: 4 };
  }

  /** Aktuelle Sprache (Konfig-Override oder HA-Einstellung). */
  _lang() {
    return resolveLang(this._config, this._hass);
  }

  /** Übersetzt einen Schlüssel in der aktuellen Sprache. */
  _t(key, params) {
    return translate(this._lang(), key, params);
  }

  /** Lokalisierte Verbindungsbezeichnung aus Art, Port und Gastflag. */
  _connLabel(host) {
    const kind = host.connection;
    let base;
    // 2.4.0: Geräte hinter einem als Access Point markierten Switch (Wunsch aus #46) zeigen WLAN.
    if (kind === "lan" && host.via_ap) base = this._t("conn.via_ap");
    else if (kind === "lan") base = host.port ? `LAN ${host.port}` : "LAN";
    else if (kind === "wlan") base = "WLAN";
    else if (kind === "powerline") base = "Powerline";
    else base = "—";
    if (host.guest) {
      const g = this._t("badge.guest");
      return base === "—" ? g : `${base} (${g})`;
    }
    return base;
  }

  /** Restlaufzeit der DHCP-Lease grob in Tagen (fuer die kompakte Anzeige). */
  _leaseDays(seconds) {
    const value = Number(seconds);
    if (!Number.isFinite(value) || value <= 0) return 0;
    return Math.max(1, Math.round(value / 86400));
  }

  static getConfigElement() {
    return document.createElement("fritzbox-netzwerk-card-editor");
  }

  static getStubConfig(hass) {
    // Den Sammelsensor erkennt man am Attribut "hosts" (eine Liste) - nicht am
    // Namen: die entity_id hängt von der Sprache ab (…_gerate, …_devices,
    // …_apparaten). Der Namenstreffer bleibt als Rückfall.
    const states = hass && hass.states ? hass.states : {};
    const ids = Object.keys(states).filter((id) => id.startsWith("sensor."));
    const entity =
      ids.find((id) => Array.isArray(states[id].attributes && states[id].attributes.hosts)) ||
      ids.find((id) => /gerate|devices|apparaten/.test(id));
    // 2.1.0 (Issue #39): Neu angelegte Karten zeigen Tabs (Netzwerk, Online-Monitor, Mesh,
    // Einstellungen) und die Steuerungsleiste; bestehende Karten behalten ihre Einstellung.
    return { type: "custom:fritzbox-netzwerk-card", entity: entity || "", show_tabs: true, show_controls: true };
  }

  connectedCallback() {
    this._observeWidth();
  }

  disconnectedCallback() {
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
    if (this._redrawTimer) {
      clearTimeout(this._redrawTimer);
      this._redrawTimer = null;
    }
    // Ein offenes Popup nicht verwaist am body haengen lassen.
    this._closePopup();
    if (this._dnd) this._dndEnd(null, false);
    if (this._imgCache) {
      for (const url of this._imgCache.values()) URL.revokeObjectURL(url);
      this._imgCache = null;
      this._imgLoading = null;
    }
    this._closeGastWlanPopup();
  }

  /* -- Daten -------------------------------------------------------- */

  /* -- Gemerkte Ansicht (Idee 18) ---------------------------------- */

  /** Schlüssel im localStorage: je Sensor und IP-Filter eine eigene Ansicht. */
  _viewKey() {
    const spec = this._config.ip_filter;
    const filter = Array.isArray(spec) ? spec.join(",") : String(spec ?? "");
    return `fbn-view:${this._config.entity}:${filter}`;
  }

  /** Die Konfigurationswerte, aus denen die Startansicht entsteht. */
  _viewSignature() {
    const c = this._config;
    return [c.default_filter, c.sort_by, c.sort_dir, c.group_by].join("|");
  }

  /**
   * Übernimmt die gemerkte Ansicht - aber nur, solange sich die
   * Startwerte der Konfiguration seitdem nicht geändert haben; sonst würde
   * eine im Editor geänderte Vorgabe dauerhaft von einem alten Browserstand
   * überdeckt. Jeder Wert wird geprüft; localStorage kann fehlen oder
   * gesperrt sein.
   */
  _loadView() {
    if (!this._config.remember_view) return;
    let saved = null;
    try {
      saved = JSON.parse(window.localStorage.getItem(this._viewKey()) || "null");
    } catch (err) {
      saved = null;
    }
    if (!saved || typeof saved !== "object" || saved.sig !== this._viewSignature()) return;
    if (FILTERS.some((f) => f.key === saved.filter)) {
      this._filter = saved.filter;
      this._filterNot = saved.filterNot === true && INVERTIBLE_FILTERS.has(saved.filter);
    }
    if (COLUMNS.some((c) => c.key === saved.sortBy)) this._sortBy = saved.sortBy;
    if (saved.sortDir === "asc" || saved.sortDir === "desc") this._sortDir = saved.sortDir;
    if (saved.groupBy === "" || GROUP_MODES.includes(saved.groupBy)) this._groupBy = saved.groupBy;
    if (Array.isArray(saved.collapsed)) {
      this._collapsed = new Set(saved.collapsed.filter((k) => typeof k === "string").slice(0, 200));
    }
  }

  _saveView() {
    if (!this._config.remember_view) return;
    try {
      window.localStorage.setItem(
        this._viewKey(),
        JSON.stringify({
          sig: this._viewSignature(),
          filter: this._filter,
          filterNot: this._filterNot,
          sortBy: this._sortBy,
          sortDir: this._sortDir,
          groupBy: this._groupBy,
          collapsed: Array.from(this._collapsed),
        })
      );
    } catch (err) {
      /* localStorage nicht verfügbar - die Ansicht wird dann nur nicht gemerkt */
    }
  }

  _stateObj() {
    if (!this._hass || !this._config.entity) return null;
    return this._hass.states[this._config.entity] || null;
  }

  /** Alle Geräte des Sensors, unabhängig vom IP-Filter dieser Karte. */
  _allHosts() {
    const state = this._stateObj();
    if (!state || !state.attributes) return [];
    const hosts = state.attributes.hosts;
    return Array.isArray(hosts) ? hosts : [];
  }

  /** Gerät anhand der MAC-Adresse (Schreibweise egal); ``null`` bei unbekannter oder leerer MAC. */
  _hostByMac(mac) {
    const key = String(mac || "").replace(/[^0-9a-f]/gi, "").toUpperCase();
    if (key.length !== 12 || /^0+$/.test(key)) return null;
    return (
      this._allHosts().find((h) => String(h.mac || "").replace(/[^0-9a-f]/gi, "").toUpperCase() === key) || null
    );
  }

  /** Gerät anhand der IP-Adresse (nur echte Geräte, keine VPN-Platzhalter). */
  _hostByIp(ip) {
    if (!ip) return null;
    return this._allHosts().find((h) => h.ip === ip && !h.mac_synthetic) || null;
  }

  /**
   * Klick oder Enter/Leertaste auf ein Element mit ``data-open-mac`` bzw.
   * ``data-open-ip`` öffnet das Detail-Popup des Geräts (Online-Monitor, Mesh).
   * Mit ``data-mesh-open`` wird stattdessen die Geräteliste des Mesh-Knotens aufgeklappt.
   */
  _onLinkActivate(event) {
    if (event.type === "keydown" && event.key !== "Enter" && event.key !== " ") return;
    const target = event.target && event.target.closest ? event.target : null;
    if (!target) return;
    const open = target.closest("[data-mesh-open]");
    if (open) {
      event.preventDefault();
      this._openMeshList(open.getAttribute("data-mesh-open"));
      return;
    }
    const link = target.closest("[data-open-mac], [data-open-ip]");
    if (!link) return;
    event.preventDefault();
    const host = link.hasAttribute("data-open-mac")
      ? this._hostByMac(link.getAttribute("data-open-mac"))
      : this._hostByIp(link.getAttribute("data-open-ip"));
    if (host) this._openPopup(host, link);
  }

  /** Verdrahtet Klick und Tastatur für klickbare Zeilen einmalig. */
  _bindLinks(box) {
    if (!box || box.dataset.linkBound) return;
    box.dataset.linkBound = "1";
    box.addEventListener("click", (event) => this._onLinkActivate(event));
    box.addEventListener("keydown", (event) => this._onLinkActivate(event));
  }

  /** Name des Mesh-Nachbarn, über den ein Gerät verbunden ist (bevorzugt der Name der Station aus der Mesh-Gruppe). */
  _viaName(host) {
    if (!host) return "";
    const state = this._stateObj();
    const attributes = (state && state.attributes) || {};
    const members = attributes.mesh && Array.isArray(attributes.mesh.members) ? attributes.mesh.members : [];
    const hub = host.via_id ? members.find((m) => m.mesh_id && m.mesh_id === host.via_id) : null;
    return (hub && hub.name) || host.connected_via || "";
  }

  /** Klappt die Geräteliste eines Mesh-Knotens auf und blendet sie ein. */
  _openMeshList(name) {
    const box = this.querySelector(".fbn-meshmap");
    if (!box) return;
    const key = `mesh:${name}`;
    const details = Array.from(box.querySelectorAll("details.settings-accordion")).find((d) => d.dataset.k === key);
    if (!details) return;
    details.open = true;
    this._acc = this._acc || {};
    this._acc[key] = true;
    if (details.scrollIntoView) details.scrollIntoView({ block: "nearest", behavior: "smooth" });
    const summary = details.querySelector("summary");
    if (summary && summary.focus) summary.focus({ preventScroll: true });
  }

  /**
   * Die Geräte im Geltungsbereich dieser Karte: alle, oder - bei gesetztem
   * ``ip_filter`` - nur die mit passender IP-Adresse. Filterleiste, Suche,
   * Zusammenfassung und Popup arbeiten alle auf dieser Auswahl. Das Ergebnis
   * wird je Sensorzustand und Filtertext zwischengespeichert, weil die Karte
   * es pro Aktualisierung mehrfach abfragt.
   */
  _hosts() {
    const all = this._allHosts();
    const spec = this._config.ip_filter;
    const key = Array.isArray(spec) ? spec.join(",") : String(spec ?? "");
    const cache = this._scopeCache;
    if (cache && cache.source === all && cache.key === key) return cache.hosts;

    const filter = parseIpFilter(spec);
    const hosts = filter ? all.filter((host) => ipMatchesFilter(host.ip, filter)) : all;
    this._scopeCache = { source: all, key, hosts };
    return hosts;
  }

  /** Erkennt, ob sich an den angezeigten Daten ueberhaupt etwas geaendert hat. */
  _computeSignature(hosts) {
    return hosts
      .map((host) =>
        [
          host.mac,
          host.ip,
          host.vendor,
          host.name,
          host.active ? 1 : 0,
          host.connection_label,
          host.band,
          host.connected_via,
          host.port,
          host.wifi ? this._qualityLevel(host.wifi.score) : 0,
          Math.round(Number(host.link_mbit) / 50) * 50,
          host.link_signal_dbm,
          host.ha_name,
          host.static_ip,
          host.blocked ? 1 : 0,
          host.update_available ? 1 : 0,
          Math.round(Number(host.speed) / 50) * 50,
          host.label,
          host.note,
          host.reserved ? 1 : 0,
          host.lost ? 1 : 0,
          host.lost_ignore ? 1 : 0,
          host.hidden ? 1 : 0,
          host.ip_class,
          Math.round(Number(host.traffic_week) / 1e7), // 10-MB-Schritte, kein Neuzeichnen bei jedem Messwert
        ].join("|")
      )
      .join("~");
  }

  /** Beschriftung des Funkbands ("2,4 GHz" ...) oder leer, wenn unbekannt. */
  _bandLabel(host) {
    const key = { "2.4": "band.24", "5": "band.5", "6": "band.6" }[host && host.band];
    return key ? this._t(key) : "";
  }

  _visibleColumns() {
    const hasTraffic = this._hasTraffic();
    return COLUMNS.filter(
      (column) => this._config[column.cfg] && (column.key !== "traffic" || hasTraffic)
    );
  }

  /** Groesster 7-Tage-Wert aller Geraete (0 = die Integration liefert keine Daten). Pro Host-Liste gemerkt. */
  _trafficMax() {
    const hosts = this._hosts();
    if (this._trafficMaxCache && this._trafficMaxCache.hosts === hosts) return this._trafficMaxCache.max;
    let max = 0;
    for (const host of hosts) {
      const value = Number(host.traffic_week);
      if (Number.isFinite(value) && value > max) max = value;
    }
    this._trafficMaxCache = { hosts, max };
    return max;
  }

  _hasTraffic() {
    return this._trafficMax() > 0;
  }

  _filteredHosts(options) {
    const search = this._search.trim().toLowerCase();
    let hosts = this._hosts();

    // "Nicht verbundene Geräte ausblenden" gilt für die gemischten Ansichten.
    // Wer ausdrücklich "Inaktiv" oder "Lange offline" wählt, will Offline-Geräte
    // sehen - dort würde das Ausblenden die Liste sonst leer lassen (Issue #24).
    const inactiveView =
      this._filter === "inaktiv" ||
      this._filter === "lange_offline" ||
      this._filter === "verloren" ||
      this._filter === "ausgeblendet";
    if (this._config.hide_inactive && !inactiveView && !(options && options.ignoreHideInactive)) {
      hosts = hosts.filter((host) => host.active);
    }

    // 2.4.0: Ausgeblendete Geräte erscheinen nur im Filter "Ausgeblendet".
    hosts = this._filter === "ausgeblendet" ? hosts.filter((host) => host.hidden) : hosts.filter((host) => !host.hidden);

    const beforeFilter = hosts;
    switch (this._filter) {
      case "aktiv":
        hosts = hosts.filter((host) => host.active);
        break;
      case "inaktiv":
        hosts = hosts.filter((host) => !host.active);
        break;
      case "gast":
        hosts = hosts.filter((host) => host.guest);
        break;
      case "gesperrt":
        hosts = hosts.filter((host) => host.blocked);
        break;
      case "update":
        hosts = hosts.filter((host) => host.update_available);
        break;
      case "fest":
        // Fest = am Gerät eingestellt oder von der Box reserviert (siehe
        // ip_class in hosts.py); aktive und inaktive Geräte.
        hosts = hosts.filter((host) => host.ip_class === "fixed");
        break;
      case "vpn":
        // VPN-Gegenstellen: von der Box als VPN gekennzeichnet (host.vpn) oder
        // ohne echte MAC-Adresse unter der Kennung "VPN:<IP>" geführt
        // (mac_synthetic, siehe hosts.py, Issue #29); aktive und inaktive.
        hosts = hosts.filter((host) => host.vpn || host.mac_synthetic);
        break;
      case "verloren":
        // "lost" setzt die Integration (hosts.apply_lost): offline UND länger als
        // "Verloren nach (Tagen)" ohne Nachricht, außer "Offline-Status ignorieren".
        hosts = hosts.filter((host) => host.lost);
        break;
      case "lange_offline": {
        // "last_seen" kommt vom Coordinator (hosts.apply_last_seen) und ist
        // für JEDES je gesehene Gerät gesetzt (anders als "first_seen" bei
        // "neu" oben) - fehlt es trotzdem, wurde das Gerät noch nie als
        // aktiv erfasst, zählt hier also ebenfalls als "lange offline".
        const threshold = Date.now() - LONG_OFFLINE_FILTER_DAYS * 24 * 60 * 60 * 1000;
        hosts = hosts.filter((host) => {
          if (host.active) return false;
          const ts = Date.parse(host.last_seen || "");
          return Number.isNaN(ts) || ts < threshold;
        });
        break;
      }
      case "neu": {
        // "first_seen" kommt vom Coordinator (hosts.apply_first_seen) und
        // ist nur gesetzt, wenn das Gerät seit der Einführung in 1.6.3
        // tatsächlich neu aufgetaucht ist - siehe dortigen Kommentar, warum
        // länger bekannte Geräte hier absichtlich KEINEN Wert haben (sie
        // sollen nach einem Update nicht plötzlich als "neu" erscheinen).
        const threshold = Date.now() - NEW_DEVICE_FILTER_DAYS * 24 * 60 * 60 * 1000;
        hosts = hosts.filter((host) => {
          const ts = Date.parse(host.first_seen || "");
          return !Number.isNaN(ts) && ts >= threshold;
        });
        break;
      }
      default:
        break;
    }
    // 2.3.6: umgekehrter Filter - alle Geräte, die der Filter NICHT treffen würde.
    if (this._filterNot && INVERTIBLE_FILTERS.has(this._filter)) {
      const hit = new Set(hosts);
      hosts = beforeFilter.filter((host) => !hit.has(host));
    }

    if (search) {
      // Enthält die Eingabe "*" oder "?", gilt sie als Muster mit
      // Platzhaltern (z. B. "192.168.2.*" oder "drucker*"); sonst wie bisher
      // als einfacher Textausschnitt.
      const wildcard = /[*?]/.test(search) ? wildcardToRegExp(search, false) : null;
      hosts = hosts.filter((host) =>
        [host.name, host.ip, host.mac, host.vendor, this._bandLabel(host), host.ha_name, host.model, host.host_name, host.label, host.note]
          .map((value) => String(value || "").toLowerCase())
          .some((value) => (wildcard ? wildcard.test(value) : value.includes(search)))
      );
    }

    const direction = this._sortDir === "desc" ? -1 : 1;
    const sorted = hosts.slice().sort((left, right) => {
      const a = sortValue(left, this._sortBy);
      const b = sortValue(right, this._sortBy);
      if (a < b) return -1 * direction;
      if (a > b) return 1 * direction;
      // Stabiler Zweitschluessel, damit die Reihenfolge nicht springt.
      return ipSortKey(left.ip) - ipSortKey(right.ip);
    });

    const limit = Number(this._config.max_rows) || 0;
    if (options && options.ignoreLimit) return sorted;
    return limit > 0 ? sorted.slice(0, limit) : sorted;
  }

  /* -- Aufbau ------------------------------------------------------- */

  _update() {
    if (!this._hass) return;
    if (this._built && this._mswOpen()) return;
    if (!this._built) {
      this._build();
      this._built = true;
    }

    // Home Assistant ruft den hass-Setter bei JEDER Zustandsaenderung im
    // ganzen System auf - viele Male pro Sekunde. Ohne Bremse wuerde die
    // Karte den kompletten Tabellenkoerper jedes Mal neu aufbauen; bei
    // vielen Geraeten (z. B. 160 Zeilen mit je mehreren <ha-icon>) treibt
    // das CPU und Speicher massiv nach oben und laesst den Browser
    // einfrieren.
    //
    // Zwei gestaffelte Bremsen:
    // 1) Solange das Zustandsobjekt des Sensors dieselbe Referenz hat, kann
    //    sich nichts geaendert haben - dann sofort abbrechen (O(1)).
    // 2) Aendert sich die Referenz, entscheidet die inhaltliche Signatur,
    //    ob wirklich neu gezeichnet werden muss.
    const stateObj = this._stateObj();
    if (this._renderedOnce && stateObj === this._lastStateObj) {
      return;
    }
    this._lastStateObj = stateObj;

    // Die Steuerungsleiste (WLAN-Status, Down/Up) ist guenstig und aendert
    // sich unabhaengig von der Geraeteliste - daher bei jedem neuen
    // Zustandsobjekt aktualisieren, ohne die teure Tabelle anzufassen.
    this._renderControls();
    this._renderOnline();
    this._renderMeshMap();
    this._renderWlan();
    this._renderTabs();

    const hosts = this._hosts();
    const signature = this._computeSignature(hosts);
    if (this._renderedOnce && signature === this._signature) {
      // Referenz war neu, Inhalt aber gleich - Popup ggf. auffrischen,
      // aber die Tabelle unangetastet lassen.
      if (this._popup) this._refreshPopup();
      return;
    }
    // Erste Zeichnung sofort; danach bremsen (refresh_interval) und warten,
    // solange gescrollt oder mit der Maus ueber der Liste gearbeitet wird.
    const wait = this._renderedOnce ? this._redrawWait() : 0;
    if (wait > 0) {
      if (!this._redrawTimer) {
        this._redrawTimer = setTimeout(() => {
          this._redrawTimer = null;
          this._redrawIfChanged();
        }, wait);
      }
      return;
    }
    this._redraw(signature, true);
  }

  /**
   * Wie lange (ms) eine automatische Neuzeichnung noch warten soll:
   * mindestens ``refresh_interval`` Sekunden nach der letzten Zeichnung und
   * 4 s Ruhe nach der letzten Bedienung (scrollen, Maus, Touch). Spaetestens
   * nach 60 s wird trotzdem gezeichnet, damit die Anzeige nicht veraltet.
   */
  _redrawWait() {
    const interval = Math.max(0, Number(this._config.refresh_interval) || 0) * 1000;
    if (interval <= 0) return 0;
    const now = Date.now();
    const sinceDraw = now - this._lastRedraw;
    const byInterval = interval - sinceDraw;
    const byIdle = 4000 - (now - this._lastInteract);
    const wait = Math.max(byInterval, sinceDraw < 60000 ? byIdle : 0);
    return wait > 0 ? Math.ceil(wait) : 0;
  }

  /** Vom Timer aufgerufen: zeichnet nur, wenn sich inzwischen etwas geaendert hat. */
  _redrawIfChanged() {
    if (!this._hass || !this._built) return;
    const wait = this._mswOpen() ? 2000 : this._redrawWait();
    if (wait > 0) {
      this._redrawTimer = setTimeout(() => {
        this._redrawTimer = null;
        this._redrawIfChanged();
      }, wait);
      return;
    }
    const signature = this._computeSignature(this._hosts());
    if (signature === this._signature) return;
    this._redraw(signature, true);
  }

  /** Zeichnet Zusammenfassung und Tabelle neu; optional mit erhaltener Scrollposition. */
  _redraw(signature, keepScroll) {
    this._signature = signature;
    this._renderedOnce = true;
    this._lastRedraw = Date.now();
    const scroll = this._scrollEl;
    const top = keepScroll && scroll ? scroll.scrollTop : 0;
    const left = keepScroll && scroll ? scroll.scrollLeft : 0;
    // 2.4.0: Der Filter "Ausgeblendet" erscheint erst, wenn es ausgeblendete Geräte gibt.
    const anyHidden = this._hosts().some((host) => host.hidden);
    if (anyHidden !== this._anyHidden) {
      this._anyHidden = anyHidden;
      this._buildFilters();
    }
    this._renderSummary();
    this._renderBody();
    if (keepScroll && scroll) {
      scroll.scrollTop = top;
      scroll.scrollLeft = left;
    }
    if (this._popup) this._refreshPopup();
  }

  _build() {
    const config = this._config;
    this.innerHTML = "";

    const card = document.createElement("ha-card");
    card.className = "fbn-card";
    card.innerHTML = `
      <style>${this._styles()}</style>
      <div class="fbn-root${config.compact ? " fbn-compact" : ""}${
      config.sticky_name ? " fbn-sticky" : ""
    }">
        <div class="fbn-titlebar" hidden></div>
        <div class="fbn-tabbar" role="tablist" hidden></div>
        <div class="fbn-moretabs" hidden></div>
        <div class="fbn-toolbar" data-tab="network">
          <div class="fbn-filters"></div>
          <div class="fbn-searchwrap"></div>
          <div class="fbn-copywrap"></div>
          <div class="fbn-tools"></div>
        </div>
        <div class="fbn-summary" data-tab="network"></div>
        <div class="fbn-online" data-tab="online" hidden></div>
        <div class="fbn-meshmap" data-tab="mesh" hidden></div>
        <div class="fbn-wlan" data-tab="wlan" hidden></div>
        <div class="fbn-controls" data-tab="controls" hidden></div>
        <div class="fbn-scrollwrap" data-tab="network">
          <button class="fbn-arrow fbn-arrow-left" type="button" hidden
                  aria-label="${escapeHtml(this._t('arrow.left'))}" tabindex="-1">
            <ha-icon icon="mdi:chevron-left"></ha-icon>
          </button>
          <div class="fbn-scroll">
            <table class="fbn-table">
              <thead><tr class="fbn-head"></tr></thead>
              <tbody class="fbn-body"></tbody>
            </table>
          </div>
          <button class="fbn-arrow fbn-arrow-right" type="button" hidden
                  aria-label="${escapeHtml(this._t('arrow.right'))}" tabindex="-1">
            <ha-icon icon="mdi:chevron-right"></ha-icon>
          </button>
        </div>
        <div class="fbn-empty" data-tab="network" hidden></div>
      </div>
    `;
    this.appendChild(card);

    this._root = card.querySelector(".fbn-root");
    this._root.style.cssText = this._colorVars();

    this._buildFilters();
    this._buildSearch();
    this._buildCopyButton();
    this._buildTools();
    this._buildHead();
    this._renderHead();
    this._renderControls();
    this._renderOnline();
    this._renderMeshMap();
    this._renderWlan();
    this._renderTabs();
    this._observeWidth();
    this._bindScrollArrows(card.querySelector(".fbn-scrollwrap"));
    const touch = () => {
      this._lastInteract = Date.now();
    };
    const wrapEl = card.querySelector(".fbn-scrollwrap");
    if (wrapEl) {
      for (const type of ["scroll", "wheel", "pointermove", "pointerdown", "touchmove", "keydown"]) {
        wrapEl.addEventListener(type, touch, { passive: true, capture: true });
      }
    }
  }

  /** Liste der aktuell eingeschalteten Filter-Buttons. */
  _visibleFilters() {
    return FILTERS.filter(
      (filter) =>
        this._config[`filter_${filter.key}`] !== false &&
        (filter.key !== "verloren" || this._lostEnabled()) &&
        (filter.key !== "ausgeblendet" || this._filter === "ausgeblendet" || this._hosts().some((host) => host.hidden))
    );
  }

  _buildFilters() {
    const container = this.querySelector(".fbn-filters");
    if (!container) return;
    const filters = this._visibleFilters();
    if (!this._config.show_filter || filters.length === 0) {
      container.hidden = true;
      return;
    }
    container.hidden = false;

    // Ist der aktive Filter ausgeblendet, auf den ersten sichtbaren
    // zurückfallen (bevorzugt "Alle"), damit nicht heimlich nach einer
    // unsichtbaren Kategorie gefiltert wird.
    if (!filters.some((filter) => filter.key === this._filter)) {
      const fallback = filters.some((f) => f.key === "alle")
        ? "alle"
        : filters[0].key;
      this._filter = fallback;
      this._filterNot = false;
    }

    container.innerHTML =
      filters.map((filter) => this._chipHtml(filter)).join("") +
      (filters.some((f) => INVERTIBLE_FILTERS.has(f.key)) ? `<span data-msw="filter_invert"></span>` : "");
    if (!container.dataset.bound) {
      container.dataset.bound = "1";
      container.addEventListener("click", (event) => {
        const button = event.target.closest(".fbn-chip");
        if (!button) return;
        this._setFilter(button.dataset.filter);
      });
    }
  }

  /** Ein Filter-Button; ein umkehrbarer zeigt im umgekehrten Zustand "nicht …" (2.3.6). */
  _chipHtml(filter) {
    const active = filter.key === this._filter;
    const not = active && this._filterNot && INVERTIBLE_FILTERS.has(filter.key);
    const name = this._t(`flt.${filter.key}`);
    const label = not ? this._t("flt.not", { name }) : name;
    const tip = INVERTIBLE_FILTERS.has(filter.key) ? ` title="${escapeHtml(this._t(active ? "flt.invert_tip" : "flt.invert_hint"))}"` : "";
    return `
        <button class="fbn-chip${not ? " fbn-chip-not" : ""}" data-filter="${filter.key}" type="button"
                aria-pressed="${active}"${tip}>
          <ha-icon class="fbn-chip-icon" icon="${not ? "mdi:filter-remove-outline" : filter.icon}" style="color:var(--fbn-cat-${filter.key})"></ha-icon><span>${escapeHtml(label)}</span>
        </button>`;
  }

  /* -- Waagerechtes Blättern (Smartphone) --------------------------- */

  /**
   * Auf schmalen Karten passen nicht alle Spalten nebeneinander. Statt
   * Spalten zu verstecken, wird die Tabelle waagerecht scrollbar: per
   * Wischgeste (nativer Touch-Scroll) oder ueber die beiden Pfeile am
   * Rand. Der Gerätename bleibt dabei links stehen (siehe fbn-sticky).
   */
  _bindScrollArrows(wrapEl) {
    if (!wrapEl || wrapEl.dataset.arrowsBound) return;
    wrapEl.dataset.arrowsBound = "1";
    const scrollEl = wrapEl.querySelector(".fbn-scroll");
    const left = wrapEl.querySelector(".fbn-arrow-left");
    const right = wrapEl.querySelector(".fbn-arrow-right");
    if (!scrollEl) return;
    this._scrollEl = scrollEl;

    const step = () => Math.max(120, Math.round(scrollEl.clientWidth * 0.66));
    if (left) {
      left.addEventListener("click", () => {
        scrollEl.scrollBy({ left: -step(), behavior: "smooth" });
      });
    }
    if (right) {
      right.addEventListener("click", () => {
        scrollEl.scrollBy({ left: step(), behavior: "smooth" });
      });
    }
    scrollEl.addEventListener("scroll", () => this._updateArrows(), {
      passive: true,
    });
    this._updateArrows();
  }

  /**
   * Blendet die Pfeile passend zur Scrollposition ein oder aus: linker
   * Pfeil nur, wenn nach links scrollbar; rechter nur, wenn nach rechts.
   * Ist die Tabelle komplett sichtbar, bleiben beide verborgen.
   */
  _updateArrows() {
    const scrollEl = this._scrollEl;
    if (!scrollEl) return;
    const wrap = scrollEl.closest(".fbn-scrollwrap");
    if (!wrap) return;
    const left = wrap.querySelector(".fbn-arrow-left");
    const right = wrap.querySelector(".fbn-arrow-right");
    const arrowsOn = this._config.show_scroll_arrows;
    const maxScroll = scrollEl.scrollWidth - scrollEl.clientWidth;
    const pos = scrollEl.scrollLeft;
    // 2px Toleranz gegen Rundungsfehler.
    const canLeft = arrowsOn && pos > 2;
    const canRight = arrowsOn && pos < maxScroll - 2;
    if (left) {
      left.hidden = !canLeft;
      left.tabIndex = canLeft ? 0 : -1;
    }
    if (right) {
      right.hidden = !canRight;
      right.tabIndex = canRight ? 0 : -1;
    }
  }

  /** Setzt den aktiven Filter und aktualisiert Chips, Zusammenfassung, Liste. */
  _setFilter(key) {
    if (!FILTERS.some((filter) => filter.key === key)) return;
    if (key === this._filter) {
      // 2.3.6: zweiter Klick auf einen umkehrbaren Filter kehrt ihn um, der nächste zurück.
      if (!INVERTIBLE_FILTERS.has(key)) return;
      this._filterNot = !this._filterNot;
    } else {
      this._filter = key;
      this._filterNot = false;
    }
    const hadFocus = document.activeElement && document.activeElement.closest && document.activeElement.closest(".fbn-chip");
    this.querySelectorAll(".fbn-chip").forEach((chip) => {
      const filter = FILTERS.find((f) => f.key === chip.dataset.filter);
      if (filter) chip.outerHTML = this._chipHtml(filter).trim();
    });
    if (hadFocus) {
      const again = this.querySelector(`.fbn-chip[data-filter="${key}"]`);
      if (again) again.focus();
    }
    this._buildCopyButton();
    this._renderSummary();
    this._renderBody();
    this._saveView();
  }

  /**
   * Knopf "Namen/MAC-Adressen kopieren" - nur sichtbar beim Filter
   * "Lange offline" (Idee 6 aus feature-ideen.md): Arbeitsgrundlage, um
   * lange nicht mehr gesehene Geräte in der FRITZ!Box aufzuräumen.
   */
  _buildCopyButton() {
    const container = this.querySelector(".fbn-copywrap");
    if (!container) return;
    if (this._filter !== "lange_offline") {
      container.hidden = true;
      container.innerHTML = "";
      return;
    }
    container.hidden = false;
    container.innerHTML = `
      <button class="fbn-copy-list" type="button">
        <ha-icon icon="mdi:content-copy"></ha-icon>
        <span>${escapeHtml(this._t("btn.copy_list"))}</span>
      </button>`;
    const button = container.querySelector(".fbn-copy-list");
    button.addEventListener("click", async () => {
      const lines = this._filteredHosts().map((host) => `${host.name}\t${host.mac}`);
      const ok = await copyToClipboard(lines.join("\n"), this);
      button.classList.remove("fbn-copy-ok", "fbn-copy-fail");
      button.classList.add(ok ? "fbn-copy-ok" : "fbn-copy-fail");
      setTimeout(() => button.classList.remove("fbn-copy-ok", "fbn-copy-fail"), 2000);
    });
  }

  /** Gruppierungs-Auswahl und CSV-Knopf in der Werkzeugleiste (Idee 18). */
  _buildTools() {
    const container = this.querySelector(".fbn-tools");
    if (!container) return;
    const showGroup = this._config.show_group_select !== false;
    const showCsv = this._config.show_csv_export !== false;
    const showCleanup = this._config.show_cleanup !== false;
    if (!showGroup && !showCsv && !showCleanup) {
      container.hidden = true;
      return;
    }
    container.hidden = false;
    const options = ["", ...GROUP_MODES]
      .map(
        (mode) =>
          `<option value="${mode}"${mode === this._groupBy ? " selected" : ""}>${escapeHtml(
            this._t(mode ? `group.${mode}` : "group.none")
          )}</option>`
      )
      .join("");
    container.innerHTML = `
      ${
        showGroup
          ? `<label class="fbn-group-select">
               <ha-icon icon="mdi:format-list-group"></ha-icon>
               <select aria-label="${escapeHtml(this._t("group.aria"))}">${options}</select>
             </label>`
          : ""
      }
      ${
        showCsv
          ? `<button class="fbn-copy-list fbn-csv" type="button" title="${escapeHtml(this._t("btn.csv_tip"))}">
               <ha-icon icon="mdi:file-delimited-outline"></ha-icon>
               <span>${escapeHtml(this._t("btn.csv"))}</span>
             </button>`
          : ""
      }
      ${
        showCleanup
          ? `<button class="fbn-copy-list fbn-cleanup" type="button" hidden>
               <ha-icon icon="mdi:ip-network-outline"></ha-icon>
               <span></span>
             </button><span class="fbn-cleanup-exp" data-msw="remove_unused" hidden></span>`
          : ""
      }`;
    const select = container.querySelector("select");
    if (select) {
      select.addEventListener("change", () => this._setGroup(select.value));
    }
    const csv = container.querySelector(".fbn-csv");
    if (csv) csv.addEventListener("click", () => this._exportCsv(csv));
    const cleanup = container.querySelector(".fbn-cleanup");
    if (cleanup) cleanup.addEventListener("click", () => this._cleanupClick());
    this._renderCleanup();
  }

  /**
   * "Ungenutzte IPs freigeben" (2.0.2): löst in der FRITZ!Box "Alle ungenutzten
   * Verbindungen entfernen" aus (Dienst fritzbox_netzwerk.remove_unused_connections).
   * Sichtbar nur, wenn die Option in der Integration eingeschaltet ist. Gelöscht wird
   * erst beim zweiten Klick innerhalb von 6 Sekunden.
   */
  _cleanupAvailable() {
    const state = this._stateObj();
    return !!(state && state.attributes && state.attributes.cleanup === true) && !!this._hass;
  }

  _renderCleanup() {
    const button = this.querySelector(".fbn-cleanup");
    if (!button) return;
    const available = this._cleanupAvailable();
    button.hidden = !available;
    const mark = this.querySelector(".fbn-cleanup-exp");
    if (mark) {
      mark.hidden = !available;
      this._mountMsw(mark.parentElement);
    }
    if (!available) return;
    const st = this._cleanup || { status: "idle" };
    const labels = {
      idle: this._t("btn.cleanup"),
      confirm: this._t("btn.cleanup_confirm"),
      busy: this._t("btn.cleanup_busy"),
      done: st.text || "",
      error: this._t("act.failed"),
    };
    const span = button.querySelector("span");
    if (span) span.textContent = labels[st.status] || labels.idle;
    button.title = st.status === "error" && st.error ? st.error : this._t("btn.cleanup_tip");
    button.disabled = st.status === "busy";
    button.classList.toggle("fbn-copy-fail", st.status === "error");
    button.classList.toggle("fbn-copy-ok", st.status === "done");
  }

  _cleanupClick() {
    if (!this._cleanupAvailable()) return;
    const st = this._cleanup || { status: "idle" };
    if (st.status === "busy") return;
    if (st.status !== "confirm") {
      clearTimeout(this._cleanupTimer);
      this._cleanup = { status: "confirm" };
      this._cleanupTimer = setTimeout(() => {
        this._cleanup = { status: "idle" };
        this._renderCleanup();
      }, 6000);
      this._renderCleanup();
      return;
    }
    clearTimeout(this._cleanupTimer);
    this._cleanup = { status: "busy" };
    this._renderCleanup();
    const finish = (next) => {
      this._cleanup = next;
      this._renderCleanup();
      clearTimeout(this._cleanupTimer);
      this._cleanupTimer = setTimeout(() => {
        this._cleanup = { status: "idle" };
        this._renderCleanup();
      }, 5000);
    };
    this._hass
      .callService("fritzbox_netzwerk", "remove_unused_connections", { dry_run: false }, undefined, true, true)
      .then((result) => {
        const r = (result && result.response) || {};
        const n = r.entfernt;
        let text = this._t("btn.cleanup_sent");
        if (typeof n === "number") {
          text = n > 0 ? this._t("btn.cleanup_done", { n }) : this._t("btn.cleanup_none");
        }
        finish({ status: "done", text });
      })
      .catch((err) => {
        finish({ status: "error", error: String((err && (err.message || err.error)) || err || "") });
      });
  }

  _setGroup(mode) {
    const next = GROUP_MODES.includes(mode) ? mode : "";
    if (next === this._groupBy) return;
    this._groupBy = next;
    this._renderBody();
    this._saveView();
  }

  /** Beschriftung einer Gruppe; leere Sammelgruppe = "ohne Angabe". */
  _groupLabel(mode, group) {
    switch (mode) {
      case "state":
        return this._t(group.key === "1" ? "flt.aktiv" : "flt.inaktiv");
      case "connection":
        return group.empty
          ? this._t("group.empty.connection")
          : { lan: "LAN", wlan: "WLAN", powerline: "Powerline" }[group.key];
      case "band":
        return group.empty
          ? this._t("group.empty.band")
          : this._t({ "2.4": "band.24", "5": "band.5", "6": "band.6" }[group.key]);
      case "vendor":
        return group.empty ? this._t("group.empty.vendor") : group.key;
      case "subnet":
        return group.empty ? this._t("group.empty.subnet") : group.key;
      case "label":
        return group.empty ? this._t("group.empty.label") : group.key;
      case "mesh":
        return group.empty ? this._t("group.empty.mesh") : group.key;
      default:
        return group.key;
    }
  }

  /** Teilt die (bereits sortierten) Geräte in Gruppen; Reihenfolge innerhalb bleibt. */
  _groupHosts(hosts) {
    const mode = this._groupBy;
    const groups = new Map();
    hosts.forEach((host) => {
      const info = groupKeyOf(host, mode);
      const id = `${mode}:${info.key}`;
      if (!groups.has(id)) groups.set(id, { id, key: info.key, empty: info.empty, hosts: [] });
      groups.get(id).hosts.push(host);
    });
    const list = Array.from(groups.values());
    list.sort((a, b) => {
      if (a.empty !== b.empty) return a.empty ? 1 : -1;
      if (mode === "state") return a.key < b.key ? 1 : -1; // aktiv zuerst
      if (mode === "subnet") return ipSortKey(a.key.replace(/x$/, "0")) - ipSortKey(b.key.replace(/x$/, "0"));
      if (mode === "band") return ({ "2.4": 0, "5": 1, "6": 2 }[a.key] ?? 3) - ({ "2.4": 0, "5": 1, "6": 2 }[b.key] ?? 3);
      return String(this._groupLabel(mode, a)).localeCompare(String(this._groupLabel(mode, b)), this._lang());
    });
    return list;
  }

  /* -- CSV-Export (Idee 18) ------------------------------------------ */

  /** Ein Zellwert für die CSV-Datei (Klartext, ohne HTML). */
  _csvValue(host, key) {
    switch (key) {
      case "status":
        return this._t(host.active ? "state.connected" : "state.disconnected");
      case "connection":
        return this._connLabel(host);
      case "band":
        return this._bandLabel(host);
      case "connected_via":
        return host.connected_via || "";
      case "ip_type":
        return host.ip_class === "fixed"
          ? this._t("iptype.fixed")
          : host.ip_class === "dynamic"
          ? this._t("iptype.dynamic")
          : host.ip_class === "none"
          ? this._t("iptype.noip")
          : "";
      case "wan":
        return this._t(host.blocked ? "wan.blocked" : "wan.allowed");
      case "update":
        return this._t(host.update_available ? "upd.available" : "upd.none");
      case "speed":
        return host.active && host.speed ? host.speed : "";
      case "type":
        return host.device_class_user || host.device_class || "";
      case "vendor":
        return host.vendor || (host.mac_random ? this._t("vendor.random") : "");
      case "traffic":
        // Rohwert in Byte (7 Tage), damit Excel sortieren und rechnen kann.
        return Number.isFinite(Number(host.traffic_week)) && host.traffic_week !== null
          ? host.traffic_week
          : "";
      default:
        return host[key] === undefined || host[key] === null ? "" : host[key];
    }
  }

  /** Baut den CSV-Text der aktuell gefilterten Liste (alle Treffer, ohne Zeilenlimit). */
  _buildCsvText() {
    const columns = this._visibleColumns();
    const header = columns.map((column) => this._t(`col.${column.key}`));
    const rows = this._filteredHosts({ ignoreLimit: true, ignoreHideInactive: true }).map((host) =>
      columns.map((column) => this._csvValue(host, column.key))
    );
    // In Deutschland/den Niederlanden erwartet Excel ";" als Trenner.
    const delimiter = ["de", "nl"].includes(this._lang()) ? ";" : ",";
    return buildCsv(header, rows, delimiter);
  }

  async _exportCsv(button) {
    const text = this._buildCsvText();
    let ok = false;
    try {
      const blob = new Blob([text], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `netzwerkgeraete-${new Date().toISOString().slice(0, 10)}.csv`;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      ok = true;
    } catch (err) {
      ok = false;
    }
    if (!ok) {
      // Manche Umgebungen (z. B. eingebettete Ansichten) blockieren Downloads:
      // dann landet der Text wenigstens in der Zwischenablage.
      ok = await copyToClipboard(text, this);
      this.dispatchEvent(
        new CustomEvent("hass-notification", {
          detail: { message: this._t(ok ? "csv.copied" : "csv.failed") },
          bubbles: true,
          composed: true,
        })
      );
    }
    if (button) {
      button.classList.remove("fbn-copy-ok", "fbn-copy-fail");
      button.classList.add(ok ? "fbn-copy-ok" : "fbn-copy-fail");
      setTimeout(() => button.classList.remove("fbn-copy-ok", "fbn-copy-fail"), 2000);
    }
  }

  _buildSearch() {
    const container = this.querySelector(".fbn-searchwrap");
    if (!container) return;
    if (!this._config.show_search) {
      container.hidden = true;
      return;
    }
    container.innerHTML = `
      <label class="fbn-search">
        <ha-icon icon="mdi:magnify"></ha-icon>
        <input type="search" placeholder="${escapeHtml(this._t('search.placeholder'))}" aria-label="${escapeHtml(this._t('search.aria'))}">
      </label>`;
    const input = container.querySelector("input");
    input.addEventListener("input", () => {
      this._search = input.value;
      this._renderSummary();
      this._renderBody();
    });
  }

  /**
   * Baut den Tabellenkopf genau einmal. Beim Sortieren wird danach nur
   * noch der Zustand der vorhandenen Zellen umgeschaltet - wuerde hier
   * innerHTML neu gesetzt, verloere ein gerade angeklicktes <th> mitten
   * im Klick seinen Platz im Dokument und der Tastaturfokus spraenge.
   */
  _buildHead() {
    const row = this.querySelector(".fbn-head");
    if (!row) return;
    row.innerHTML = this._visibleColumns()
      .map((column) => {
        const header = this._t(`col.${column.key}`);
        // Statusspalte zeigt kein Textlabel, aber Tooltip/aria "Status".
        const cellLabel = column.key === "status" ? "" : header;
        return `
          <th class="fbn-th fbn-col-${column.key} fbn-prio-${column.prio}"
              data-sort="${column.key}" scope="col" tabindex="0" role="columnheader"
              style="text-align:${column.align || "left"}"
              title="${escapeHtml(this._t("tip.sort", { label: header }))}">
            <span class="fbn-th-inner">
              <span class="fbn-th-label">${escapeHtml(cellLabel)}</span>
              <ha-icon class="fbn-sorticon" icon="mdi:arrow-up" hidden></ha-icon>
            </span>
          </th>`;
      })
      .join("");

    const sort = (key) => {
      if (this._sortBy === key) {
        this._sortDir = this._sortDir === "asc" ? "desc" : "asc";
      } else {
        this._sortBy = key;
        this._sortDir = "asc";
      }
      this._renderHead();
      this._renderBody();
      this._saveView();
    };

    row.addEventListener("click", (event) => {
      const header = event.target.closest("th[data-sort]");
      if (header) sort(header.dataset.sort);
    });
    row.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const header = event.target.closest("th[data-sort]");
      if (!header) return;
      event.preventDefault();
      sort(header.dataset.sort);
    });
  }

  /** Schaltet Markierung und Sortierpfeil auf die aktive Spalte um. */
  _renderHead() {
    const row = this.querySelector(".fbn-head");
    if (!row) return;
    if (!row.children.length) this._buildHead();

    row.querySelectorAll("th[data-sort]").forEach((header) => {
      const active = header.dataset.sort === this._sortBy;
      header.classList.toggle("fbn-sorted", active);
      header.setAttribute(
        "aria-sort",
        active ? (this._sortDir === "asc" ? "ascending" : "descending") : "none"
      );
      const icon = header.querySelector(".fbn-sorticon");
      if (!icon) return;
      icon.hidden = !active;
      if (active) {
        icon.setAttribute(
          "icon",
          this._sortDir === "asc" ? "mdi:arrow-up" : "mdi:arrow-down"
        );
      }
    });
  }

  /**
   * Titelzeile (2.0.2): Icon der Integration, Titel und rechts der aktuelle
   * Download/Upload der Box. Alle drei Teile sind einzeln schaltbar
   * (show_icon, show_title, show_rates). Wer vor 2.0.2 nur "show_title: false"
   * gesetzt hatte (Popup/kompakt), behält die ausgeblendete Kopfzeile.
   */
  _titleBarWanted() {
    const config = this._config;
    const raw = this._rawConfig || {};
    const legacyHidden =
      config.show_title === false && !("show_icon" in raw) && !("show_rates" in raw);
    if (legacyHidden) return { icon: false, title: false, rates: false };
    return {
      icon: config.show_icon !== false,
      title: config.show_title !== false && !!config.title,
      rates: config.show_rates !== false,
    };
  }

  _renderTitleBar() {
    const bar = this.querySelector(".fbn-titlebar");
    if (!bar) return;
    const want = this._titleBarWanted();
    const state = this._stateObj();
    const attributes = (state && state.attributes) || {};
    const connection = attributes.connection && typeof attributes.connection === "object" ? attributes.connection : null;
    const hasRates = !!connection && (connection.down_rate != null || connection.up_rate != null);
    const showRates = want.rates && hasRates;
    if (!want.icon && !want.title && !showRates) {
      bar.hidden = true;
      this._titleBarSig = "";
      return;
    }
    const down = showRates ? formatRate(connection.down_rate) : "";
    const up = showRates ? formatRate(connection.up_rate) : "";
    const info = attributes.version && attributes.version.installed ? attributes.version : null;
    const latest = info && info.update_available && info.latest ? String(info.latest) : "";
    const sig = [want.icon, want.title ? this._config.title : "", showRates, down, up, latest].join("|");
    if (sig === this._titleBarSig) return;
    this._titleBarSig = sig;
    bar.hidden = false;
    const icon = want.icon
      ? `<img class="fbn-tb-icon" src="${BRAND_URL}/icon.png" srcset="${BRAND_URL}/icon.png 1x, ${BRAND_URL}/icon@2x.png 2x" width="28" height="28" alt="">`
      : "";
    const title = want.title ? `<span class="fbn-tb-title">${escapeHtml(this._config.title)}</span>` : "";
    const rates = showRates
      ? `<span class="fbn-tb-rates" title="${escapeHtml(this._t("ctl.throughput"))}">
           <span class="fbn-tb-rate fbn-tb-down"><ha-icon icon="mdi:arrow-down"></ha-icon>${escapeHtml(down)}</span>
           <span class="fbn-tb-rate fbn-tb-up"><ha-icon icon="mdi:arrow-up"></ha-icon>${escapeHtml(up)}</span>
         </span>`
      : "";
    const version = want.title
      ? `<span class="fbn-tb-version">v${escapeHtml(FBN_VERSION)}</span>${
          latest ? `<span class="fbn-tb-update">${escapeHtml(this._t("ver.update", { version: latest }))}</span>` : ""
        }`
      : "";
    bar.innerHTML = `${icon}${title}${version}${rates}`;
    const img = bar.querySelector(".fbn-tb-icon");
    if (img) img.addEventListener("error", () => { img.hidden = true; });
  }

  /** Verloren-Funktion der Integration eingeschaltet ("Verloren nach (Tagen)" > 0)? */
  _lostEnabled() {
    const state = this._stateObj();
    const days = Number(state && state.attributes ? state.attributes.lost_after_days : 0);
    return Number.isFinite(days) && days > 0;
  }

  _renderSummary() {
    this._renderTitleBar();
    this._renderCleanup();
    const container = this.querySelector(".fbn-summary");
    if (!container) return;
    if (!this._config.show_summary) {
      container.hidden = true;
      return;
    }
    const state = this._stateObj();
    let attributes = (state && state.attributes) || {};
    // Mit IP-Filter beziehen sich die Zahlen nur auf die Geräte dieser Karte,
    // nicht auf das ganze Netz - sie werden dann aus der Auswahl gezählt.
    if (parseIpFilter(this._config.ip_filter)) {
      const scoped = this._hosts();
      attributes = {
        gesamt: scoped.length,
        aktiv: scoped.filter((host) => host.active).length,
        updates_verfuegbar: scoped.filter((host) => host.update_available).length,
        gesperrt: scoped.filter((host) => host.blocked).length,
      };
    }
    const shown = this._filteredHosts().length;
    const parts = [
      this._t("sum.devices", { n: attributes.gesamt || 0 }),
      this._t("sum.active", { n: attributes.aktiv || 0 }),
    ];
    if (attributes.updates_verfuegbar) {
      parts.push(this._t("sum.updates", { n: attributes.updates_verfuegbar }));
    }
    if (attributes.gesperrt) {
      parts.push(this._t("sum.blocked", { n: attributes.gesperrt }));
    }
    const filtered =
      shown !== (attributes.gesamt || 0)
        ? ` · ${this._t("sum.shown", { n: shown })}`
        : "";
    container.textContent = parts.join(" · ") + filtered;
  }

  /* -- Steuerungsleiste (WLAN / Reconnect / Neustart / Down-Up) ------ */

  /**
   * Zeichnet die optionale Steuerungs-Kategorie: Live-Down/Up, WLAN-Schalter
   * und die Buttons Neuverbinden/Neustart. Die eigentlichen Aktionen laufen
   * ueber generische Dienstaufrufe an die vom Sensor gemeldeten Entitaeten,
   * die Karte selbst bleibt also datengetrieben.
   */
  /**
   * Installierte Version der Integration; bei einer neueren Version bei GitHub zusätzlich
   * ein farblich hervorgehobener Hinweis direkt daneben (Link zu den Release-Notizen). Weicht die
   * Version der Karte von der der Integration ab (alter Browser-Cache), erscheint ein Warnhinweis.
   */
  _versionHtml(info) {
    const t = (key, params) => escapeHtml(this._t(key, params));
    const chips = [
      `<span class="fbn-ctl-version" title="${t("ver.title")}"><ha-icon icon="mdi:tag-outline"></ha-icon>v${escapeHtml(
        String(info.installed)
      )}</span>`,
    ];
    if (info.update_available && info.latest) {
      const params = { version: String(info.latest) };
      const url =
        typeof info.release_url === "string" && info.release_url.startsWith("https://github.com/")
          ? info.release_url
          : "";
      const inner = `<ha-icon icon="mdi:arrow-up-bold-circle-outline"></ha-icon>${t("ver.update", params)}`;
      chips.push(
        url
          ? `<a class="fbn-ctl-update" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"
                title="${t("ver.update_tip", params)}">${inner}</a>`
          : `<span class="fbn-ctl-update" title="${t("ver.update_plain_tip", params)}">${inner}</span>`
      );
    }
    if (String(info.installed) !== FBN_VERSION) {
      chips.push(
        `<span class="fbn-ctl-update fbn-ctl-mismatch"><ha-icon icon="mdi:alert-outline"></ha-icon>${t("ver.card_mismatch", {
          card: FBN_VERSION,
          integration: String(info.installed),
        })}</span>`
      );
    }
    return `<span class="fbn-ctl-verbox">${chips.join("")}</span>`;
  }

  _renderControls() {
    const box = this.querySelector(".fbn-controls");
    if (!box) return;
    const state = this._stateObj();
    const attributes = (state && state.attributes) || {};
    const connection = attributes.connection || null;
    const controls = attributes.controls || null;
    const mesh = attributes.mesh && Array.isArray(attributes.mesh.members) ? attributes.mesh : null;
    const version =
      this._config.show_version !== false && attributes.version && attributes.version.installed
        ? attributes.version
        : null;
    const boxInfo = attributes.box && typeof attributes.box === "object" ? attributes.box : null;

    // Ohne Schalter (Einstellung aus) und ohne Verbindungsdaten: leeren.
    if (!this._config.show_controls || !state) {
      box.innerHTML = "";
      this._hasControls = false;
      this._applyTabs();
      return;
    }
    this._hasControls = true;

    const parts = [];
    if (connection && (connection.down_rate != null || connection.up_rate != null)) {
      parts.push(`
        <span class="fbn-ctl-rate" title="${escapeHtml(this._t("ctl.throughput"))}">
          <ha-icon icon="mdi:download"></ha-icon>${escapeHtml(formatRate(connection.down_rate))}
          <ha-icon icon="mdi:upload"></ha-icon>${escapeHtml(formatRate(connection.up_rate))}
        </span>`);
    }
    if (controls && Array.isArray(controls.wlan)) {
      for (const w of controls.wlan) {
        const on = w.on === true;
        const pressed = w.on === false ? "false" : w.on === true ? "true" : "mixed";
        parts.push(`
          <button class="fbn-ctl-chip fbn-ctl-wlan" type="button"
                  data-entity="${escapeHtml(w.entity_id)}" data-key="${escapeHtml(w.key)}" aria-pressed="${pressed}"${
                    w.key === "wlan_6" && !this._isAdmin() ? " disabled" : ""
                  }>
            <ha-icon icon="${w.key === "wlan_guest" ? "mdi:wifi-lock" : on ? "mdi:wifi" : "mdi:wifi-off"}"></ha-icon>
            <span>${escapeHtml(this._t(`ctl.${w.key}`))}</span>
          </button>`);
      }
      // QR-Code-Knopf (Idee 11): nur, wenn ein Gast-WLAN-Schalter existiert -
      // dieselbe Bedingung, unter der der Dienst gast_wlan_info arbeitet
      // (siehe GAST_WLAN_SERVICE_INDEX in __init__.py).
      if (this._isAdmin() && controls.wlan.some((w) => w.key === "wlan_guest")) {
        parts.push(`
          <button class="fbn-ctl-btn fbn-ctl-gastwlan-qr" type="button"
                  title="${escapeHtml(this._t("ctl.gast_wlan_qr_tip"))}">
            <ha-icon icon="mdi:qrcode"></ha-icon>
            <span>${escapeHtml(this._t("ctl.gast_wlan_qr"))}</span>
          </button>`);
      }
    }
    if (controls && controls.mac_filter) {
      const pairingEnds = controls.pairing_ends || null;
      const filterOn = controls.mac_filter_on === true;
      const pressed = pairingEnds ? "false" : controls.mac_filter_on === false ? "false" : filterOn ? "true" : "mixed";
      const label = pairingEnds
        ? this._t("ctl.pairing_until", { time: this._formatTime(pairingEnds) })
        : this._t("ctl.mac_filter");
      const tip = pairingEnds ? this._t("ctl.pairing_end_tip") : this._t("ctl.mac_filter_tip");
      parts.push(`
        <button class="fbn-ctl-chip fbn-ctl-mac${pairingEnds ? " fbn-ctl-armed" : ""}" type="button"
                data-entity="${escapeHtml(controls.mac_filter)}" aria-pressed="${pressed}"
                title="${escapeHtml(tip)}">
          <ha-icon icon="${filterOn ? "mdi:shield-lock" : pairingEnds ? "mdi:shield-key" : "mdi:shield-off"}"></ha-icon>
          <span>${escapeHtml(label)}</span>
        </button>`);
    }
    // Pairing nur anbieten, solange der Filter an ist und kein Pairing laeuft.
    if (controls && controls.pairing && controls.mac_filter_on === true && !controls.pairing_ends) {
      parts.push(`
        <button class="fbn-ctl-btn fbn-ctl-pairing" type="button" data-armed="0"
                data-entity="${escapeHtml(controls.pairing)}"
                title="${escapeHtml(this._t("ctl.pairing_tip"))}">
          <ha-icon icon="mdi:shield-key"></ha-icon><span>${escapeHtml(this._t("ctl.pairing"))}</span>
        </button>`);
    }
    if (controls && controls.reconnect) {
      parts.push(`
        <button class="fbn-ctl-btn fbn-ctl-reconnect" type="button" data-armed="0"
                data-entity="${escapeHtml(controls.reconnect)}">
          <ha-icon icon="mdi:restart"></ha-icon><span>${escapeHtml(this._t("ctl.reconnect"))}</span>
        </button>`);
    }
    if (controls && controls.reboot) {
      parts.push(`
        <button class="fbn-ctl-btn fbn-ctl-reboot" type="button"
                data-entity="${escapeHtml(controls.reboot)}" data-armed="0">
          <ha-icon icon="mdi:restart-alert"></ha-icon><span>${escapeHtml(this._t("ctl.reboot"))}</span>
        </button>`);
    }
    if (controls && Array.isArray(controls.wlan) && controls.wlan.some((w) => w.key === "wlan_6")) {
      parts.push(this._expLine("wlan_6ghz"));
    }
    if (mesh) parts.push(this._renderMesh(mesh, controls));
    if (version) parts.push(this._versionAccordion(version));
    if (boxInfo) parts.push(this._boxAccordion(boxInfo));
    if (connection) parts.push(this._internetAccordion(connection));
    parts.push(this._homeAccordion(attributes, mesh));
    parts.push(this._switchAccordion(mesh));
    parts.push(this._dnsAccordion(attributes.dns_filter));
    if (Number(this._config.max_visible_rows) > 0) parts.push(this._expLine("scroll_rows"));
    parts.push(this._experimentalAccordion());
    // Unverändertes nicht neu aufbauen (Fokus, offene Knöpfe).
    const html = parts.join("");
    if (box._fbnHtml !== html || !box.firstChild) {
      box._fbnHtml = html;
      box.innerHTML = html;
      this._mountMsw(box);
      for (const input of box.querySelectorAll("[data-draft]")) input.value = (this._drafts || {})[input.dataset.draft] || "";
    }

    if (!box.dataset.bound) {
      box.dataset.bound = "1";
      box.addEventListener("click", (event) => this._onControlClick(event));
      box.addEventListener("input", (event) => {
        const key = event.target.dataset && event.target.dataset.draft;
        if (key) this._drafts = { ...(this._drafts || {}), [key]: event.target.value };
      });
      // "toggle" bubbelt nicht - Capture. Nur den Zustand merken, NICHT neu zeichnen.
      box.addEventListener(
        "toggle",
        (event) => {
          const el = event.target;
          if (el && el.classList && el.classList.contains("settings-accordion")) {
            this._acc = this._acc || {};
            this._acc[el.dataset.k] = el.open;
          }
        },
        true
      );
    }
    this._applyTabs();
  }


  /* -- DNS-Filter und WLAN-Umgebung (experimentell, 2.5.0) -------------- */

  /** Ruft einen Dienst der Integration auf und liefert dessen Antwort. */
  _serviceResponse(service, data) {
    return this._hass
      .callService("fritzbox_netzwerk", service, this._serviceData(data), undefined, false, true)
      .then((result) => (result && result.response) || {});
  }

  _extraButton(action, label, value = "") {
    return `<button class="fbn-ctl-btn" type="button" data-x="${action}" data-v="${escapeHtml(value)}">${escapeHtml(label)}</button>`;
  }

  _dnsAccordion(summary) {
    if (!summary) return "";
    const t = (key, params) => escapeHtml(this._t(key, params));
    const st = this._dns || {};
    const data = st.data;
    const on = data ? data.enabled : summary.enabled;
    let body = `<p class="fbn-om-hint">${t("dns.blocked", { blocked: (data || summary).queries_blocked || 0, total: (data || summary).queries_total || 0 })}<br>${t("dns.counts", { lists: data ? data.lists.length : summary.lists, domains: data ? data.domains.length : summary.domains })}</p>`;
    if (this._isAdmin()) {
      body += `<div class="fbn-sw-row">${this._extraButton("dns-toggle", this._t(on ? "dns.toggle_off" : "dns.toggle_on"), on ? "0" : "1")}
        ${this._extraButton("dns-update", this._t("dns.update"))}${data ? "" : this._extraButton("dns-load", this._t("dns.load"))}</div>`;
      if (data) {
        const row = (name, info, kind, item) => `<div class="fbn-sw-row"><span>${escapeHtml(name)} <small>${escapeHtml(info)}</small></span>
          ${kind === "list" ? this._extraButton(item.enabled ? "dns-list-off" : "dns-list-on", this._t(item.enabled ? "dns.disable" : "dns.enable"), item.id) : ""}
          ${this._extraButton(`dns-rm-${kind}`, this._t("dns.remove"), item.id)}</div>`;
        body += `<h4 class="fbn-exp-head">${t("dns.lists")}</h4>${data.lists.map((l) => row(l.name, l.error || (l.entries != null ? this._t("dns.entries", { n: l.entries }) : ""), "list", l)).join("") || `<p class="fbn-om-hint">${t("dns.none")}</p>`}
          <div class="fbn-sw-row"><input class="fbn-x-input" type="url" data-draft="url" placeholder="${t("dns.url")}">${this._extraButton("dns-add-list", this._t("dns.add_list"))}</div>
          <h4 class="fbn-exp-head">${t("dns.domains")}</h4>${data.domains.map((d) => row(d.domain, this._t(d.action === "allow" ? "dns.allow" : "dns.deny"), "domain", d)).join("") || `<p class="fbn-om-hint">${t("dns.none")}</p>`}
          <div class="fbn-sw-row"><input class="fbn-x-input" type="text" data-draft="domain" placeholder="${t("dns.domain")}">${this._extraButton("dns-add-deny", this._t("dns.deny"))}${this._extraButton("dns-add-allow", this._t("dns.allow"))}</div>`;
      }
    }
    if (st.message) body += `<p class="fbn-om-hint">${escapeHtml(st.message)}</p>`;
    body += this._expLine("dns_filter");
    return this._accordion("dns_filter", "mdi:dns", this._t("dns.title"), this._t(on ? "dns.on" : "dns.off"), body);
  }

  _envAccordion() {
    if (!this._isAdmin()) return "";
    const t = (key, params) => escapeHtml(this._t(key, params));
    const st = this._env || {};
    const data = st.data;
    let body = st.busy
      ? `<p class="fbn-om-hint">${t("env.wait")}</p>`
      : `<div class="fbn-sw-row">${this._extraButton("env-load", this._t("env.load"))}${this._extraButton("env-scan", this._t("env.scan"))}</div>`;
    if (st.message) body += `<p class="fbn-om-hint">${escapeHtml(st.message)}</p>`;
    if (data) {
      const list = (values) => (values && values.length ? values.join(", ") : this._t("env.none"));
      const table = (rows) => `<table class="fbn-om-table"><tr><th>${t("env.net")}</th><th>GHz</th><th>${t("env.channel")}</th><th>${t("env.signal")}</th></tr>${[...rows]
        .sort((a, b) => (b.rssi ?? -999) - (a.rssi ?? -999))
        .map((n) => `<tr><td>${escapeHtml(n.ssid || this._t("env.hidden"))}</td><td>${escapeHtml(n.band || "")}</td><td>${escapeHtml(n.channel)}</td><td>${escapeHtml(n.rssi != null ? `${n.rssi} dBm` : "")}</td></tr>`)
        .join("")}</table>`;
      if (data.last_scan) body += `<p class="fbn-om-hint">${t("env.last", { time: data.last_scan })}</p>`;
      body += Object.entries(data.bands || {})
        .filter(([, b]) => b.channel)
        .map(([band, b]) => `<p class="fbn-wl-hint">${t("env.band", { band, channel: b.channel, interference: list(b.interference), noise: list(b.noise) })}</p>`)
        .join("");
      if ((data.interferers || []).length) body += `<h4 class="fbn-exp-head">${t("env.interferers")}</h4>${table(data.interferers)}`;
      if ((data.networks || []).length) body += `<h4 class="fbn-exp-head">${t("env.networks")}</h4>${table(data.networks)}`;
    }
    body += this._expLine("wlan_environment");
    return this._accordion("wlan_env", "mdi:access-point-network", this._t("env.title"), data ? String((data.networks || []).length) : "", body);
  }

  /** Zweiter Klick innerhalb von 4 Sekunden bestaetigt. */
  _armed(button, label) {
    if (button.dataset.armed === "1") return true;
    const before = button.textContent;
    button.dataset.armed = "1";
    button.classList.add("fbn-ctl-armed");
    button.textContent = label;
    setTimeout(() => {
      button.dataset.armed = "0";
      button.classList.remove("fbn-ctl-armed");
      button.textContent = before;
    }, 4000);
    return false;
  }

  _onExtraClick(event) {
    const button = event.target.closest("[data-x]");
    if (!button) return false;
    const action = button.dataset.x;
    const value = button.dataset.v;
    if (action.startsWith("env-")) {
      if (action === "env-scan" && !this._armed(button, this._t("env.scan_confirm"))) return true;
      const keep = (this._env || {}).data;
      this._env = { data: keep, busy: true };
      this._renderWlan();
      this._serviceResponse(action === "env-scan" ? "scan_wlan_environment" : "get_wlan_environment", action === "env-scan" ? { confirm: true } : {})
        .then((data) => (this._env = { data }))
        .catch((err) => (this._env = { data: keep, message: this._t("dns.failed", { error: (err && err.message) || err }) }))
        .then(() => this._renderWlan());
      return true;
    }
    if (action.startsWith("dns-rm-") && !this._armed(button, this._t("dns.confirm"))) return true;
    const drafts = this._drafts || {};
    const change = (operation, data = {}) => this._serviceResponse("change_dns_filter", { operation, ...data });
    let call;
    if (action === "dns-load") call = this._serviceResponse("get_dns_filter", {});
    else if (action === "dns-toggle") call = change("settings", { enabled: value === "1" });
    else if (action === "dns-update") call = change("update_lists");
    else if (action === "dns-list-on" || action === "dns-list-off") call = change("set_list", { list: value, enabled: action === "dns-list-on" });
    else if (action === "dns-rm-list") call = change("remove_list", { list: value });
    else if (action === "dns-rm-domain") call = change("remove_domain", { domain: value });
    else if (action === "dns-add-list" && drafts.url) call = change("add_list", { url: drafts.url });
    else if ((action === "dns-add-deny" || action === "dns-add-allow") && drafts.domain)
      call = change("add_domain", { domain: drafts.domain, action: action.slice(8) });
    if (!call) return true;
    const keep = (this._dns || {}).data;
    call
      .then((data) => {
        if (action.startsWith("dns-add")) this._drafts = {};
        this._dns = { data, message: action === "dns-load" ? "" : this._t("dns.done") };
      })
      .catch((err) => (this._dns = { data: keep, message: this._t("dns.failed", { error: (err && err.message) || err }) }))
      .then(() => this._renderControls());
    return true;
  }

  /** Ausklappbarer Abschnitt (Design-Master: <details class="settings-accordion">). */
  _accordion(k, icon, title, meta, body, variant = "", openDefault = false) {
    this._acc = this._acc || {};
    const open = this._acc[k] === undefined ? openDefault : this._acc[k];
    return `
      <details class="settings-accordion${variant ? ` ${variant}` : ""}" data-k="${escapeHtml(k)}"${open ? " open" : ""}>
        <summary>
          <ha-icon icon="${escapeHtml(icon)}"></ha-icon>
          <span class="settings-title">${escapeHtml(title)}</span>
          <span class="settings-meta">${escapeHtml(meta || "")}</span>
          <ha-icon class="settings-chevron" icon="mdi:chevron-down"></ha-icon>
        </summary>
        <div class="settings-line">${body}</div>
      </details>`;
  }

  /** App-Version als Accordion: geoeffnet, orange bei neuerer Version. */
  _versionAccordion(info) {
    const update = !!(info.update_available && info.latest);
    const meta = update
      ? this._t("ver.update", { version: String(info.latest) })
      : `v${String(info.installed)}`;
    const lines = [
      `<div class="fbn-kv"><span>${escapeHtml(this._t("ver.integration"))}</span><b>v${escapeHtml(String(info.installed))}</b></div>`,
      `<div class="fbn-kv"><span>${escapeHtml(this._t("ver.card"))}</span><b>v${escapeHtml(FBN_VERSION)}</b></div>`,
      this._versionHtml(info),
    ];
    return this._accordion(
      "version",
      update ? "mdi:arrow-up-bold-circle-outline" : "mdi:tag-outline",
      this._t("ver.accordion"),
      meta,
      lines.join(""),
      update ? "update" : "",
      update
    );
  }

  /** Eine Zeile "Bezeichnung: Wert" im Akkordeon; leere Werte entfallen. */
  _kvLine(label, value) {
    if (value === null || value === undefined || value === "" || value === "—") return "";
    return `<div class="fbn-kv"><span>${escapeHtml(label)}</span><b>${escapeHtml(String(value))}</b></div>`;
  }

  /** Zahl lokalisiert mit hoechstens einer Nachkommastelle, sonst "". */
  _num(value, unit) {
    const n = Number(value);
    if (value === null || value === undefined || value === "" || !Number.isFinite(n)) return "";
    return `${n.toLocaleString(this._lang(), { maximumFractionDigits: 1 })}${unit ? ` ${unit}` : ""}`;
  }

  /** FRITZ!Box als Akkordeon: Modell, FRITZ!OS, IP, Laufzeit und - mit der Option - Temperatur, CPU, RAM. */
  _boxAccordion(info) {
    const bootMs = info.boot_time ? Date.parse(info.boot_time) : NaN;
    const uptime = Number.isFinite(bootMs) ? formatDuration((Date.now() - bootMs) / 1000) : "";
    const temperature = this._num(info.temperature, "°C");
    const cpu = this._num(info.cpu, "%");
    const ram = this._num(info.ram, "%");
    let hint = "";
    if (!info.system_enabled) hint = this._t("box.system_off");
    else if (!temperature && !cpu && !ram) hint = this._t(info.system_error ? "box.system_error" : "box.system_wait");
    const lines = [
      this._kvLine(this._t("box.model"), info.model),
      this._kvLine(this._t("box.os"), info.os),
      this._kvLine(this._t("box.ip"), info.ip),
      this._kvLine(this._t("box.uptime"), uptime),
      this._kvLine(this._t("box.temperature"), temperature),
      this._kvLine(this._t("box.cpu"), cpu),
      this._kvLine(this._t("box.ram"), ram),
      hint ? `<p class="fbn-om-hint fbn-box-hint">${escapeHtml(hint)}</p>` : "",
      this._expLine("system_stats"),
    ];
    return this._accordion("box", "mdi:router-wireless", this._t("box.accordion"), temperature || info.model || "", lines.join(""), "", true);
  }

  /** Internetverbindung als Akkordeon: Status, externe IP, Online-Dauer, Raten und Maximaltempo. */
  _internetAccordion(connection) {
    const state = connection.online === true ? this._t("net.online") : connection.online === false ? this._t("net.offline") : "";
    const mbit = (v) => this._num(v, "Mbit/s");
    const lines = [
      this._kvLine(this._t("net.state"), state),
      this._kvLine(this._t("net.external_ip"), connection.external_ip),
      this._kvLine(this._t("net.external_ipv6"), connection.external_ipv6),
      this._kvLine(this._t("net.ipv6_prefix"), connection.ipv6_prefix ? `${connection.ipv6_prefix}${connection.ipv6_prefix_length ? "/" + connection.ipv6_prefix_length : ""}` : ""),
      this._kvLine(this._t("net.online_for"), connection.uptime != null ? formatDuration(connection.uptime) : ""),
      this._kvLine(this._t("net.down"), connection.down_rate != null ? formatRate(connection.down_rate) : ""),
      this._kvLine(this._t("net.up"), connection.up_rate != null ? formatRate(connection.up_rate) : ""),
      this._kvLine(this._t("net.max_down"), mbit(connection.down_max)),
      this._kvLine(this._t("net.max_up"), mbit(connection.up_max)),
      connection.external_ipv6 ? this._expLine("external_ipv6") : "",
    ];
    return this._accordion("internet", "mdi:web", this._t("net.accordion"), state, lines.join(""));
  }

  /** Heimnetz als Akkordeon: Geraetezahlen und Mesh-Stand. */
  _homeAccordion(attributes, mesh) {
    const count = (key) => (attributes[key] === null || attributes[key] === undefined ? "" : String(attributes[key]));
    const lines = [
      this._kvLine(this._t("home.total"), count("gesamt")),
      this._kvLine(this._t("home.active"), count("aktiv")),
      this._kvLine(this._t("home.inactive"), count("inaktiv")),
      this._kvLine(this._t("home.guests"), count("gastnetz")),
      this._kvLine(this._t("home.blocked"), count("gesperrt")),
      mesh ? this._kvLine(this._t("home.mesh"), this._t("home.mesh_value", { online: mesh.online, total: mesh.total })) : "",
    ];
    const meta = count("aktiv") && count("gesamt") ? `${count("aktiv")} / ${count("gesamt")}` : "";
    return this._accordion("home", "mdi:lan", this._t("home.accordion"), meta, lines.join(""));
  }

  /* -- Reiter Online-Monitor ----------------------------------------- */

  /** Zeichnet Online-Monitor, Verbindungsdetails und Online-Zaehler (nur bei neuem Inhalt). */
  _renderOnline() {
    const box = this.querySelector(".fbn-online");
    if (!box) return;
    const state = this._stateObj();
    const data = (state && state.attributes && state.attributes.online_monitor) || null;
    this._hasOnline = this._config.show_online !== false && !!data;
    if (!this._hasOnline) {
      box.innerHTML = "";
      this._onlineSig = "";
      return;
    }
    const nameOf = (mac) => {
      const host = this._hostByMac(mac);
      return (host && (host.label || host.name)) || mac;
    };
    // Namen und Klickbarkeit der Verbraucher gehoeren zur Signatur: tauchen Geraete spaeter auf
    // oder werden umbenannt, soll die Liste neu gezeichnet werden.
    const topSig = ((data.overview && data.overview.top) || [])
      .map((d) => `${nameOf(d.mac)}|${this._hostByMac(d.mac) ? 1 : 0}`)
      .join(",");
    const sig = JSON.stringify(data) + this._lang() + topSig;
    if (sig === this._onlineSig) return;
    this._onlineSig = sig;
    this._bindLinks(box);

    const rate = (bytesPerSecond) => formatRate(bytesPerSecond == null ? null : bytesPerSecond / 1000);
    const ov = data.overview;
    let live = `<p class="fbn-om-hint">${escapeHtml(this._t("om.no_rates"))}</p>`;
    if (ov) {
      const spark = this._sparkline(ov.series_down || [], ov.series_up || []);
      const maxCat = Math.max(1, ...(ov.categories || []).map((c) => (c.down || 0) + (c.up || 0)));
      const cats = (ov.categories || [])
        .map((c) => {
          const total = (c.down || 0) + (c.up || 0);
          const label = this._t(`om.cat.${c.type}`);
          return `<div class="fbn-om-bar" title="${escapeHtml(rate(c.down))} / ${escapeHtml(rate(c.up))}">
            <span>${escapeHtml(label === `om.cat.${c.type}` ? c.type : label)}</span>
            <i><b style="width:${Math.round((total / maxCat) * 100)}%"></b></i>
            <em>${escapeHtml(rate(total))}</em></div>`;
        })
        .join("");
      // Bekannte Geraete sind klickbar und oeffnen das Detail-Popup; unbekannte Eintraege
      // (z. B. die MAC 00:00:… der Box selbst) bleiben reiner Text.
      const top = (ov.top || [])
        .map((d) => {
          const host = this._hostByMac(d.mac);
          const values = `<b>↓ ${escapeHtml(rate(d.down))} · ↑ ${escapeHtml(rate(d.up))}</b>`;
          if (!host) return `<div class="fbn-kv"><span>${escapeHtml(nameOf(d.mac))}</span>${values}</div>`;
          return `<div class="fbn-kv fbn-link" role="button" tabindex="0" data-open-mac="${escapeHtml(host.mac)}"
              title="${escapeHtml(this._t("popup.open_tip"))}">
            <span>${escapeHtml(nameOf(d.mac))}</span>${values}<ha-icon icon="mdi:chevron-right"></ha-icon></div>`;
        })
        .join("");
      live = `
        <div class="fbn-om-big">
          <span><ha-icon icon="mdi:download"></ha-icon>${escapeHtml(rate(ov.down))}</span>
          <span><ha-icon icon="mdi:upload"></ha-icon>${escapeHtml(rate(ov.up))}</span>
        </div>
        ${data.fallback ? `<p class="fbn-om-hint">${escapeHtml(this._t("om.fallback"))}</p>` : ""}
        ${spark}
        ${cats ? `<h4>${escapeHtml(this._t("om.categories"))}</h4>${cats}` : ""}
        ${top ? `<h4>${escapeHtml(this._t("om.top"))}</h4>${top}` : ""}`;
    }

    const mbit = (kbit) => {
      const n = Number(kbit);
      return Number.isFinite(n) && n > 0 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1).replace(".", ",")} Mbit/s` : "—";
    };
    const conns = (data.connections || [])
      .map((c) => {
        const row = (label, value) =>
          value ? `<div class="fbn-kv"><span>${escapeHtml(label)}</span><b>${escapeHtml(String(value))}</b></div>` : "";
        const since = [c.conn_date, c.conn_time].filter((v) => v && !v.startsWith("--")).join(" ");
        return `<h4>${escapeHtml(c.name || "")}${c.media_type ? ` · ${escapeHtml(c.media_type)}` : ""}</h4>
          ${row(this._t("om.since"), since)}
          ${row("IPv4", c.ip4_masqaddr && c.ip4_masqaddr !== "0.0.0.0" ? c.ip4_masqaddr : "")}
          ${row("IPv4 " + this._t("om.gateway"), c.ip4_gateway && c.ip4_gateway !== "0.0.0.0" ? c.ip4_gateway : "")}
          ${row("DNS", [c.ip4_first_dns, c.ip4_second_dns].filter((v) => v && v !== "0.0.0.0").join(", "))}
          ${row("IPv6", c.ip6_addr)}
          ${row(this._t("om.prefix"), c.ip6_prefix)}
          ${row(this._t("om.max_down"), mbit(c.max_speed_down) !== "—" ? mbit(c.max_speed_down) : "")}
          ${row(this._t("om.max_up"), mbit(c.max_speed_up) !== "—" ? mbit(c.max_speed_up) : "")}`;
      })
      .join("");

    const periods = ["today", "yesterday", "this_week", "last_week", "this_month", "last_month", "total"];
    const counters = data.counters || {};
    const rows = periods
      .filter((p) => counters[p])
      .map((p) => {
        const c = counters[p];
        return `<tr><td>${escapeHtml(this._t(`om.p.${p}`))}</td><td>${escapeHtml(formatBytes(c.down))}</td>
          <td>${escapeHtml(formatBytes(c.up))}</td><td>${escapeHtml(formatBytes((c.down || 0) + (c.up || 0)))}</td></tr>`;
      })
      .join("");
    const counterHtml = rows
      ? `<table class="fbn-om-table"><thead><tr><th></th><th>↓</th><th>↑</th><th>Σ</th></tr></thead><tbody>${rows}</tbody></table>`
      : `<p class="fbn-om-hint">${escapeHtml(this._t("om.no_counters"))}</p>`;
    const errors = (data.errors || []).length
      ? `<p class="fbn-om-hint fbn-om-err"><ha-icon icon="mdi:alert-outline"></ha-icon>${escapeHtml(
          (data.errors || []).join(" · ")
        )}</p>`
      : "";

    box.innerHTML = `
      <div class="fbn-om-grid">
        <section class="fbn-om-card"><h3><ha-icon icon="mdi:speedometer"></ha-icon>${escapeHtml(this._t("om.monitor"))}</h3>${live}</section>
        <section class="fbn-om-card"><h3><ha-icon icon="mdi:lan-connect"></ha-icon>${escapeHtml(this._t("om.connection"))}</h3>${
          conns || `<p class="fbn-om-hint">${escapeHtml(this._t("om.no_connection"))}</p>`
        }</section>
        <section class="fbn-om-card"><h3><ha-icon icon="mdi:counter"></ha-icon>${escapeHtml(this._t("om.counters"))}</h3>${counterHtml}</section>
      </div>
      ${errors}
      <p class="fbn-om-hint">${escapeHtml(this._t("om.experimental"))}</p>
      ${this._expLine("online_monitor")}`;
    this._mountMsw(box);
  }

  /** Kleiner Verlauf (Download/Upload) als SVG. */
  _sparkline(down, up) {
    const all = [...down, ...up];
    if (down.length < 2 || !all.length) return "";
    const max = Math.max(1, ...all);
    const line = (values, cls) => {
      const step = 200 / Math.max(1, values.length - 1);
      const pts = values.map((v, i) => `${(i * step).toFixed(1)},${(38 - (v / max) * 36).toFixed(1)}`).join(" ");
      return `<polyline class="${cls}" points="${pts}" fill="none" stroke-width="1.6" vector-effect="non-scaling-stroke"/>`;
    };
    return `<svg class="fbn-om-spark" viewBox="0 0 200 40" preserveAspectRatio="none" role="img"
        aria-label="${escapeHtml(this._t("om.monitor"))}">${line(down, "fbn-sp-down")}${line(up, "fbn-sp-up")}</svg>`;
  }

  /* -- Reiter Mesh (Karte) --------------------------------------------- */

  /**
   * Zeichnet das Mesh als Baum: FRITZ!Box links, ihre Repeater rechts daneben - auch kaskadiert
   * (Repeater hinter einem Repeater). Unter jeder Station hängen "Wolken" mit den verbundenen
   * Geräten, getrennt nach WLAN und LAN (Geräte an einem Switch stehen in der LAN-Wolke der
   * Station, an der der Switch hängt - die FRITZ!Box meldet Switches nicht einzeln).
   */
  _renderMeshMap() {
    const box = this.querySelector(".fbn-meshmap");
    if (!box) return;
    const state = this._stateObj();
    const attributes = (state && state.attributes) || {};
    const mesh = attributes.mesh && Array.isArray(attributes.mesh.members) ? attributes.mesh : null;
    this._hasMesh = this._config.show_meshmap !== false && !!mesh && mesh.members.length > 1;
    if (!this._hasMesh) {
      box.innerHTML = "";
      this._meshSig = "";
      this._meshModel = null;
      return;
    }
    const hosts = this._allHosts();
    const members = mesh.members;
    const root = members.find((m) => m.role === "box") || members[0];
    const hubs = [root, ...members.filter((m) => m !== root)];
    const hubKey = (h) => String(h.mesh_id || h.mac || h.name || "");
    const byId = new Map();
    const byName = new Map();
    for (const h of hubs) {
      if (h.mesh_id) byId.set(h.mesh_id, h);
      if (h.name && !byName.has(h.name)) byName.set(h.name, h);
    }
    // Uplink eines Repeaters: der Repeater/die Box laut via_id (Kaskade), sonst laut Name des Uplinks
    // (connected_via), erst dann die Box. Ohne den Namens-Rückfall hinge jeder Repeater an der Box,
    // dessen via_id keinem Mitglied zugeordnet werden kann.
    const parents = new Map(
      hubs.map((h) => {
        if (h === root) return [h, null];
        const byIdParent = h.via_id ? byId.get(h.via_id) : null;
        const byNameParent = h.connected_via ? byName.get(h.connected_via) : null;
        const p = byIdParent && byIdParent !== h ? byIdParent : byNameParent && byNameParent !== h ? byNameParent : null;
        return [h, p || root];
      })
    );
    for (const h of hubs) {
      const seen = new Set([h]);
      let p = parents.get(h);
      while (p) {
        if (seen.has(p)) {
          parents.set(h, root);
          break;
        }
        seen.add(p);
        p = parents.get(p);
      }
    }
    const children = new Map(hubs.map((h) => [h, []]));
    for (const h of hubs) if (parents.get(h)) children.get(parents.get(h)).push(h);
    // 2.2.0: Kennung einer Station für die manuelle Zuordnung (Dienst set_mesh_parent).
    const refOf = (h) => String(h.ref || (h === root ? "box" : h.mesh_id || macKeyOf(h.mac) || ""));
    const edit = !!this._meshEdit && this._isAdmin();
    const clientHub = new Map();

    // Geräte den Stationen zuordnen. Die Box selbst und Repeater sind keine "Geräte" in den Wolken.
    const kindOf = (host) => {
      if (host.via_ap) return "WLAN";
      const t = String(host.link_type || "").toUpperCase();
      if (t === "WLAN" || t === "LAN") return t;
      if (host.connection === "wlan") return "WLAN";
      if (host.connection === "lan" || host.connection === "powerline") return "LAN";
      return "OTHER";
    };
    const clients = new Map(hubs.map((h) => [h, []]));
    let loose = 0;
    for (const host of hosts) {
      if (!host.active || host.repeater || host.is_repeater || host.switch || host.mac_synthetic) continue;
      if (host.ip && root.ip && host.ip === root.ip) continue;
      let hub = (host.via_id && byId.get(host.via_id)) || (host.connected_via && byName.get(host.connected_via)) || null;
      if (!hub) {
        hub = root;
        loose += 1;
      }
      clients.get(hub).push(host);
      clientHub.set(macKeyOf(host.mac), refOf(hub));
    }
    // Für das Popup (Auswahl "Hängt an") und das Ziehen: Stationen samt Uplink.
    this._meshModel = {
      rootIp: root.ip || "",
      clientHub,
      hubs: hubs.map((h) => ({
        ref: refOf(h),
        name: h.name || "",
        macKey: macKeyOf(h.mac),
        parentRef: parents.get(h) ? refOf(parents.get(h)) : "",
        manual: !!h.manual,
        ap: !!h.ap,
        isBox: h === root,
        // 2.3.6: automatisch erkannte Switches lassen sich im Popup abwählen.
        autoSwitch: h !== root && h.role === "switch" && !h.manual && !h.virtual,
      })),
    };
    // Während des Ziehens nicht neu zeichnen - sonst verschwindet das gezogene Element.
    if (this._dnd && this._dnd.active) return;
    const total = [...clients.values()].reduce((sum, list) => sum + list.length, 0);
    const groupsOf = (hub) => {
      const parts = { WLAN: [], LAN: [], OTHER: [] };
      for (const h of clients.get(hub)) parts[kindOf(h)].push(h);
      return ["WLAN", "LAN", "OTHER"].filter((k) => parts[k].length).map((k) => ({ kind: k, list: parts[k] }));
    };
    // Das Popup einer Mesh-Station: Repeater über die MAC, die Box über ihre IP-Adresse.
    const hubTarget = (m) => (m.role === "box" ? this._hostByIp(m.ip) : this._hostByMac(m.mac));
    const sig = JSON.stringify([
      hubs.map((h) => [h.name, h.role, h.online, h.model, h.mac, h.ip, h.mesh_id, h.via_id, h.connected_via, h.link_mbit, h.cascade ? 1 : 0, hubTarget(h) ? 1 : 0, h.ref, h.manual ? 1 : 0, h.manual_parent ? 1 : 0, h.port]),
      hubs.map((h) => (clients.get(h) || []).map((x) => [x.mac, x.link_mbit, x.label || x.name, x.band, x.link_type, x.connection, x.manual_parent ? 1 : 0, x.port])),
      total,
      loose,
      this._lang(),
      edit ? 1 : 0,
      this._isAdmin() ? 1 : 0,
    ]);
    if (sig === this._meshSig) return;
    this._meshSig = sig;
    this._bindLinks(box);

    // -- Layout: Spalte je Ebene, Unterbäume untereinander, Wolken unter der Station -----------
    const HUB_W = 208;
    const HUB_H = 64;
    const CL_W = 116;
    const CL_H = 52;
    const ROW = 64;
    const COL = 330;
    const rowsOf = (hub) => Math.ceil(groupsOf(hub).length / 2);
    const blockH = (hub) => HUB_H + (rowsOf(hub) ? 16 + rowsOf(hub) * ROW : 0) + 16;
    const subH = new Map();
    const measure = (hub) => {
      let kids = 0;
      for (const k of children.get(hub)) kids += measure(k);
      const h = Math.max(blockH(hub), kids);
      subH.set(hub, h);
      return h;
    };
    measure(root);
    let maxDepth = 0;
    const depthOf = new Map();
    const walk = (hub, depth) => {
      depthOf.set(hub, depth);
      maxDepth = Math.max(maxDepth, depth);
      for (const k of children.get(hub)) walk(k, depth + 1);
    };
    walk(root, 0);
    // Seitenrand: links die Wolken der Box (bis 120 px neben der Mitte), rechts die der letzten Spalte.
    const width = Math.max(560, 2 * 130 + maxDepth * COL);
    const x0 = (width - maxDepth * COL) / 2;
    const pos = new Map();
    const place = (hub, top) => {
      pos.set(hub, { x: x0 + depthOf.get(hub) * COL, top });
      let t = top;
      for (const k of children.get(hub)) {
        place(k, t);
        t += subH.get(k);
      }
    };
    place(root, 8);
    const height = subH.get(root) + 16;

    // ``attrs``: Klickziel - Popup des Geräts (data-open-*) oder Geräteliste (data-mesh-open).
    const node = (cx, top, w, h, icon, lines, cls, attrs = "", label = "") => {
      const textX = w > 120 ? 38 : 28;
      const avail = w - textX - 6;
      const ys = lines.length > 2 ? [20, 35, 50] : [22, 38];
      // 2.0.2: Passt eine Zeile nicht, wird sie auf die Breite gestaucht (textLength) statt
      // abgeschnitten; erst bei sehr langen Namen kürzt ein "…". Der volle Text steht im Tooltip.
      const text = lines
        .map((line, i) => {
          const full = String(line);
          const charW = i === 0 ? 6.4 : 5.3;
          const fits = full.length * charW <= avail;
          const maxChars = Math.floor((avail * 1.3) / charW);
          const shown = full.length > maxChars ? `${full.slice(0, Math.max(1, maxChars - 1))}…` : full;
          const fit = fits ? "" : ` textLength="${Math.round(Math.min(avail, shown.length * charW))}" lengthAdjust="spacingAndGlyphs"`;
          const tip = shown !== full || !fits ? `<title>${escapeHtml(full)}</title>` : "";
          return `<text x="${textX}" y="${ys[i]}" class="${i === 0 ? "fbn-mm-t" : "fbn-mm-s"}"${fit}>${escapeHtml(shown)}${tip}</text>`;
        })
        .join("");
      const icoSize = w > 120 ? 24 : 18;
      return `
      <g class="fbn-mm-node ${cls}${attrs ? " fbn-mm-link" : ""}" transform="translate(${cx - w / 2} ${top})"${
        attrs ? ` role="button" tabindex="0" ${attrs} aria-label="${escapeHtml(label)}"` : ""
      }>
        <rect width="${w}" height="${h}" rx="12"/>
        <foreignObject x="${w > 120 ? 8 : 6}" y="${(h - icoSize) / 2}" width="${icoSize}" height="${icoSize}"><ha-icon icon="${icon}" xmlns="http://www.w3.org/1999/xhtml"></ha-icon></foreignObject>
        ${text}
      </g>`;
    };
    // Klickbar nur, wenn es zur Station ein Gerät in der Liste gibt (sonst gäbe das Popup nichts her).
    const targetAttrs = (m) => {
      const host = hubTarget(m);
      if (!host) return "";
      return m.role === "box" ? `data-open-ip="${escapeHtml(m.ip)}"` : `data-open-mac="${escapeHtml(host.mac)}"`;
    };
    // Bearbeiten-Modus: Stationen sind Ablageziel, Repeater/Switches zusätzlich ziehbar.
    const dropAttr = (h) => (edit ? ` data-droppref="${escapeHtml(refOf(h))}"` : "");
    const dndAttrs = (h) =>
      edit
        ? `${dropAttr(h)}${h === root ? "" : ` data-dragref="${escapeHtml(refOf(h))}" data-dragname="${escapeHtml(h.name || "")}"`}`
        : "";
    const rateText = (v) => `${String(v).replace(".", ",")} Mbit/s`;
    const byspeed = this._config.color_lines_by_speed !== false;
    let colored = false;
    const speedClass = (v) => {
      if (!byspeed || typeof v !== "number" || !(v > 0)) return "";
      colored = true;
      return v < 50 ? " fbn-mm-slow" : v < 100 ? " fbn-mm-mid" : " fbn-mm-fast";
    };
    const cloudMeta = {
      WLAN: { icon: "mdi:wifi", key: "mm.cloud_wlan" },
      LAN: { icon: "mdi:ethernet", key: "mm.cloud_lan" },
      OTHER: { icon: "mdi:devices", key: "mm.cloud_other" },
    };

    let edges = "";
    let nodes = "";
    for (const hub of hubs) {
      const { x, top } = pos.get(hub);
      const cy = top + HUB_H / 2;
      const off = hub.online === false;
      for (const kid of children.get(hub)) {
        const k = pos.get(kid);
        const ky = k.top + HUB_H / 2;
        const x1 = x + HUB_W / 2;
        const x2 = k.x - HUB_W / 2;
        const mid = (x1 + x2) / 2;
        // Rechtwinklig statt geschwungen, damit die Linie nicht durch die Wolken der Station läuft.
        edges += `<path class="fbn-mm-edge${kid.online === false ? " fbn-mm-off" : speedClass(kid.link_mbit)}" d="M${x1} ${cy} H ${mid} V ${ky} H ${x2}"/>`;
        if (typeof kid.link_mbit === "number" && kid.link_mbit > 0) {
          edges += `<text class="fbn-mm-lbl" x="${x2 - 4}" y="${ky - 5}" text-anchor="end">${escapeHtml(rateText(kid.link_mbit))}</text>`;
        }
      }
      const groups = groupsOf(hub);
      groups.forEach((g, i) => {
        const row = Math.floor(i / 2);
        const inRow = groups.length - row * 2 >= 2 ? 2 : 1;
        const cx = x + (inRow === 2 ? (i % 2 ? 62 : -62) : 0);
        const cTop = top + HUB_H + 16 + row * ROW;
        const speeds = g.list.map((h) => h.link_mbit).filter((v) => typeof v === "number" && v > 0);
        const slow = speeds.length ? Math.min(...speeds) : null;
        const n = g.list.length;
        let title = this._t(cloudMeta[g.kind].key, { n });
        if (g.kind === "OTHER" && groups.length === 1) title = this._t("mm.devices", { n });
        edges += `<path class="fbn-mm-edge fbn-mm-dash${speedClass(slow)}" d="M${x} ${top + HUB_H} L ${cx} ${cTop}"/>`;
        nodes += node(
          cx,
          cTop,
          CL_W,
          CL_H,
          cloudMeta[g.kind].icon,
          [title, slow != null ? this._t("mm.min", { v: String(slow).replace(".", ",") }) : ""],
          "fbn-mm-cl",
          `data-mesh-open="${escapeHtml(hubKey(hub))}"${dropAttr(hub)}`,
          `${this._t("mm.show_devices")}: ${hub.name || ""}`
        );
      });
      const isBox = hub === root;
      const isSwitch = !isBox && hub.role === "switch";
      // 2.1.1 (#41): eine kaskadierte FRITZ!Box bekommt das Router-Symbol statt des Switch-Symbols.
      // 2.1.2: nur, wenn das Backend sie als Kaskade meldet (experimentelle Option, Standard aus).
      const isCascade = isSwitch && hub.cascade === true;
      const kindName = isBox ? "FRITZ!Box" : isSwitch ? (hub.virtual ? this._t("sw.virtual") : "Switch") : "Repeater";
      const sub = hub.model && hub.model !== hub.name ? hub.model : kindName;
      const countBase = isBox ? this._t("mm.total", { n: total }) : this._t("mm.devices", { n: (clients.get(hub) || []).length });
      const pinned = hub.manual_parent ? `${countBase} · ${this._t("mm.pinned")}` : countBase;
      const count = hub.port ? `${pinned} · Port ${hub.port}` : pinned;
      nodes += node(
        x,
        top,
        HUB_W,
        HUB_H,
        isBox ? "mdi:router-wireless" : isCascade ? "mdi:router-network" : isSwitch ? "mdi:switch" : off ? "mdi:access-point-network-off" : "mdi:access-point-network",
        [hub.name || kindName, sub, count],
        off ? "fbn-mm-off" : isBox ? "fbn-mm-box" : isSwitch ? "fbn-mm-sw" : "fbn-mm-rep",
        `${targetAttrs(hub)}${dndAttrs(hub)}`,
        this._t("mm.open_tip", { name: hub.name || kindName })
      );
    }

    // -- Tabellarische Ansicht: je Station ein Akkordeon mit Repeatern und Geräten ---------------
    const valueOf = (h) => {
      const parts = [];
      if (kindOf(h) === "LAN") parts.push("LAN");
      if (h.band) parts.push(`${h.band} GHz`);
      parts.push(h.link_mbit != null && Number(h.link_mbit) > 0 ? rateText(h.link_mbit) : "—");
      // Hat der Nutzer eine Quelle angegeben (set_mesh_parent: source), steht sie statt "manuell" da.
      if (h.manual_parent) parts.push(h.manual_source || this._t("mm.pinned"));
      if (h.port) parts.push(`Port ${h.port}`);
      return parts.join(" · ");
    };
    const row = (mac, name, value, icon = "", ref = "") => `<div class="fbn-kv fbn-link" role="button" tabindex="0" data-open-mac="${escapeHtml(mac)}"${
      edit && ref ? ` data-dragref="${escapeHtml(ref)}" data-dragname="${escapeHtml(name)}"` : ""
    }
          title="${escapeHtml(this._t("popup.open_tip"))}"><span>${icon ? `${escapeHtml(icon)} ` : ""}${escapeHtml(name)}</span>
          <b>${escapeHtml(value)}</b><ha-icon icon="mdi:chevron-right"></ha-icon></div>`;
    const detail = hubs
      .map((hub, idx) => {
        const list = (clients.get(hub) || []).slice().sort((a, b) => String(a.name).localeCompare(String(b.name)));
        const kids = children.get(hub);
        if (!list.length && !kids.length) return "";
        const kidRows = kids
          .filter((k) => k.mac || k.virtual)
          .map((k) => {
            const value = typeof k.link_mbit === "number" && k.link_mbit > 0 ? rateText(k.link_mbit) : "—";
            const shown = k.port ? `${value} · Port ${k.port}` : value;
            if (k.mac) return row(k.mac, k.name || k.mac, shown, "↳", refOf(k));
            // Eigener Switch ohne Adresse: kein Popup, aber im Bearbeiten-Modus ziehbar.
            return `<div class="fbn-kv"${edit ? ` data-dragref="${escapeHtml(refOf(k))}" data-dragname="${escapeHtml(k.name)}"` : ""}><span>↳ ${escapeHtml(k.name)}</span><b>${escapeHtml(shown)}</b></div>`;
          })
          .join("");
        const body = `<div class="fbn-mm-list">${kidRows}${list.map((h) => row(h.mac, h.label || h.name || h.mac, valueOf(h), "", macKeyOf(h.mac))).join("")}</div>`;
        const meta = hub === root ? this._t("mm.direct_total", { d: list.length, t: total }) : this._t("mm.devices", { n: list.length });
        const accHtml = this._accordion(`mesh:${hubKey(hub)}`, hub === root ? "mdi:router-wireless" : hub.role === "switch" ? (hub.cascade === true ? "mdi:router-network" : "mdi:switch") : "mdi:access-point-network", hub.name || "", meta, body, "", idx === 0);
        return edit ? accHtml.replace("<details ", `<details data-droppref="${escapeHtml(refOf(hub))}" `) : accHtml;
      })
      .join("");
    // 2.1.0: Zoom und Verschieben wie in der Zigbee2MQTT-Manager-Karte. Die Breite der Zeichnung
    // kommt aus dem Zoomfaktor (Pixel); ohne gemerkten Zoom wird nach dem Zeichnen eingepasst.
    const zoom = this._meshZoomValue();
    const svgStyle = zoom ? `width:${Math.round(width * zoom)}px` : `width:${width}px`;
    const switchCount = hubs.filter((h) => h.role === "switch").length;
    const oldWrap = box.querySelector(".fbn-mm-wrap");
    const keepLeft = oldWrap ? oldWrap.scrollLeft : 0;
    const keepTop = oldWrap ? oldWrap.scrollTop : 0;
    box.classList.toggle("fbn-mm-editing", edit);
    box.innerHTML = `
      ${this._meshEditBar(edit)}
      ${this._meshZoomBar(zoom)}
      <div class="fbn-mm-wrap">
        <svg class="fbn-mm-svg" style="${svgStyle}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(this._t("tab.mesh"))}">${edges}${nodes}</svg>
      </div>
      ${hubs.some((h) => h.role === "switch" && !h.virtual && h.cascade !== true) ? this._expLine("switch_detection") : ""}
      ${hubs.some((h) => h.role === "switch" && !h.virtual) ? this._expLine("powerline_mesh") : ""}
      ${hubs.some((h) => h.cascade === true) ? this._expLine("cascade") : ""}
      ${hubs.some((h) => h !== root && h.role !== "switch") ? this._expLine("repeater_rate") : ""}
      ${hubs.some((h) => h !== root && h.role !== "switch") ? this._expLine("repeater_sensors") : ""}
      ${colored ? this._expLine("mesh_line_speed") : ""}
      <details class="fbn-exp-fold fbn-mm-notes"${this._acc && this._acc["fold:notes"] ? " open" : ""}>
        <summary>${escapeHtml(this._t("mm.notes"))}</summary>
        <p class="fbn-om-hint fbn-mm-zoomhint">${escapeHtml(this._t("mm.zoom_hint"))}</p>
        <p class="fbn-om-hint">${escapeHtml(this._t("mm.hint"))}</p>
        <p class="fbn-om-hint">${escapeHtml(this._t("mm.hint2"))}</p>
        ${switchCount ? `<p class="fbn-om-hint">${escapeHtml(this._t("mm.switch_hint"))}</p>` : ""}
      </details>
      ${loose ? `<p class="fbn-om-hint">${escapeHtml(this._t("mm.loose", { n: loose }))}</p>` : ""}
      ${this._isAdmin() && !hubs.some((h) => h.role === "switch") ? `<p class="fbn-om-hint">${escapeHtml(this._t("mm.no_switch"))}</p>` : ""}
      ${detail}`;
    this._mountMsw(box);
    const notes = box.querySelector(".fbn-mm-notes");
    if (notes) notes.addEventListener("toggle", () => ((this._acc = this._acc || {})["fold:notes"] = notes.open));
    const newWrap = box.querySelector(".fbn-mm-wrap");
    if (newWrap && oldWrap) {
      newWrap.scrollLeft = keepLeft;
      newWrap.scrollTop = keepTop;
    }
    this._bindMeshZoom(box);
    this._bindMeshDnd(box);
    if (!zoom) {
      // Noch kein gemerkter Zoom: auf die Kartenbreite einpassen (ohne zu speichern).
      this._meshZoomFit(false);
      if (typeof requestAnimationFrame === "function") requestAnimationFrame(() => this._meshZoomFit(false));
    }
    if (!box.dataset.bound) {
      box.dataset.bound = "1";
      box.addEventListener(
        "toggle",
        (event) => {
          const el = event.target;
          if (el && el.classList && el.classList.contains("settings-accordion")) {
            this._acc = this._acc || {};
            this._acc[el.dataset.k] = el.open;
          }
        },
        true
      );
    }
  }

  /* -- Zoom und Verschieben der Mesh-Karte (2.1.0) ----------------------- */

  /** Gemerkter Zoomfaktor oder ``null`` (dann wird auf die Kartenbreite eingepasst). */
  _meshZoomValue() {
    if (this._meshZoom === undefined) {
      let z = null;
      try {
        const stored = parseFloat(window.localStorage.getItem(MESH_ZOOM_KEY));
        if (Number.isFinite(stored)) z = Math.min(MESH_ZOOM_MAX, Math.max(MESH_ZOOM_MIN, stored));
      } catch (_e) {
        /* Speicher nicht verfügbar */
      }
      this._meshZoom = z;
    }
    return this._meshZoom;
  }

  _meshZoomBar(zoom) {
    const t = (k) => escapeHtml(this._t(k));
    const shown = Math.round((zoom || 1) * 100);
    return `<div class="fbn-mm-zoom" role="group" aria-label="${t("mm.zoom_label")}">
      <button class="fbn-ctl-btn fbn-mm-zbtn" type="button" data-mz="out" title="${t("mm.zoom_out")}" aria-label="${t("mm.zoom_out")}"><ha-icon icon="mdi:magnify-minus-outline"></ha-icon></button>
      <input type="range" data-mzoom min="${Math.round(MESH_ZOOM_MIN * 100)}" max="${Math.round(MESH_ZOOM_MAX * 100)}" step="5" value="${shown}" aria-label="${t("mm.zoom_label")}">
      <button class="fbn-ctl-btn fbn-mm-zbtn" type="button" data-mz="in" title="${t("mm.zoom_in")}" aria-label="${t("mm.zoom_in")}"><ha-icon icon="mdi:magnify-plus-outline"></ha-icon></button>
      <span class="fbn-mm-zoomval" data-mzoomval>${shown} %</span>
      <button class="fbn-ctl-btn fbn-mm-zbtn" type="button" data-mz="fit" title="${t("mm.zoom_fit")}"><ha-icon icon="mdi:fit-to-page-outline"></ha-icon>${t("mm.zoom_fit")}</button>
      <button class="fbn-ctl-btn fbn-mm-zbtn" type="button" data-mz="reset" title="${t("mm.zoom_reset")}">100 %</button>
    </div>`;
  }

  /** Breite des viewBox der Zeichnung (aus dem Attribut, unabhängig vom Browser). */
  _meshViewWidth(svg) {
    const parts = String(svg.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number);
    return parts.length === 4 && parts[2] > 0 ? parts[2] : 0;
  }

  /**
   * Zoom setzen, ohne neu zu zeichnen (flüssig). ``anchorX/anchorY`` = Bildschirmposition
   * (clientX/clientY), die beim Zoomen an derselben Stelle bleibt.
   */
  _setMeshZoom(value, anchorX, anchorY, persist = true) {
    const z = Math.min(MESH_ZOOM_MAX, Math.max(MESH_ZOOM_MIN, Number(value) || 1));
    const box = this.querySelector(".fbn-meshmap");
    if (!box) return;
    const svg = box.querySelector(".fbn-mm-svg");
    const wrap = box.querySelector(".fbn-mm-wrap");
    const old = this._meshZoomValue() || (svg && wrap && this._meshViewWidth(svg) ? (parseFloat(svg.style.width) || 0) / this._meshViewWidth(svg) : 1) || 1;
    this._meshZoom = z;
    if (svg) {
      const vbw = this._meshViewWidth(svg);
      let focus = null;
      if (wrap && vbw) {
        const rect = wrap.getBoundingClientRect();
        const ax = anchorX === undefined ? rect.left + wrap.clientWidth / 2 : anchorX;
        const ay = anchorY === undefined ? rect.top + wrap.clientHeight / 2 : anchorY;
        focus = {
          off: ax - rect.left,
          content: (wrap.scrollLeft + ax - rect.left) / old,
          offY: ay - rect.top,
          contentY: (wrap.scrollTop + ay - rect.top) / old,
        };
      }
      if (vbw) svg.style.width = `${Math.round(vbw * z)}px`;
      if (wrap && focus) {
        wrap.scrollLeft = Math.max(0, focus.content * z - focus.off);
        wrap.scrollTop = Math.max(0, focus.contentY * z - focus.offY);
      }
    }
    const slider = box.querySelector("[data-mzoom]");
    if (slider) slider.value = String(Math.round(z * 100));
    const label = box.querySelector("[data-mzoomval]");
    if (label) label.textContent = `${Math.round(z * 100)} %`;
    if (persist) {
      try {
        window.localStorage.setItem(MESH_ZOOM_KEY, String(z));
      } catch (_e) {
        /* Speicher nicht verfügbar */
      }
    }
  }

  /** Auf die Breite des Kartenbereichs einpassen (höchstens Originalgröße). */
  _meshZoomFit(persist = true) {
    const box = this.querySelector(".fbn-meshmap");
    const svg = box && box.querySelector(".fbn-mm-svg");
    const wrap = box && box.querySelector(".fbn-mm-wrap");
    if (!svg || !wrap) return;
    const vbw = this._meshViewWidth(svg);
    const avail = wrap.clientWidth - 32;
    if (!vbw || avail <= 0) return;
    const fit = Math.min(1, Math.max(MESH_ZOOM_MIN, avail / vbw));
    this._setMeshZoom(fit, wrap.getBoundingClientRect().left, undefined, persist);
    wrap.scrollLeft = 0;
    wrap.scrollTop = 0;
  }

  /**
   * Bedienung: Knöpfe und Regler, Strg + Mausrad, Zwei-Finger-Geste (Smartphone) und Ziehen mit
   * gedrückter Maustaste in alle Richtungen. Einmalig je Karte verkabelt.
   */
  _bindMeshZoom(box) {
    if (box.dataset.zoomBound) return;
    box.dataset.zoomBound = "1";
    box.addEventListener("click", (event) => {
      const button = event.target.closest && event.target.closest("[data-mz]");
      if (!button) return;
      const act = button.getAttribute("data-mz");
      const cur = this._meshZoomValue() || 1;
      if (act === "out") this._setMeshZoom(cur / 1.2);
      else if (act === "in") this._setMeshZoom(cur * 1.2);
      else if (act === "fit") this._meshZoomFit(true);
      else if (act === "reset") this._setMeshZoom(1);
    });
    box.addEventListener("input", (event) => {
      const slider = event.target.closest && event.target.closest("[data-mzoom]");
      if (slider) this._setMeshZoom(Number(slider.value) / 100);
    });
    const inWrap = (event) => event.target.closest && event.target.closest(".fbn-mm-wrap");
    box.addEventListener(
      "wheel",
      (event) => {
        if (!(event.ctrlKey || event.metaKey) || !inWrap(event)) return;
        event.preventDefault();
        this._setMeshZoom((this._meshZoomValue() || 1) * (event.deltaY < 0 ? 1.1 : 1 / 1.1), event.clientX, event.clientY);
      },
      { passive: false }
    );
    let pinch = null;
    const dist = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    box.addEventListener(
      "touchstart",
      (event) => {
        if (event.touches.length !== 2 || !inWrap(event)) return;
        pinch = { d0: dist(event.touches[0], event.touches[1]), z0: this._meshZoomValue() || 1 };
      },
      { passive: true }
    );
    box.addEventListener(
      "touchmove",
      (event) => {
        if (!pinch || event.touches.length !== 2) return;
        event.preventDefault();
        const d = dist(event.touches[0], event.touches[1]);
        if (pinch.d0 > 0) {
          this._setMeshZoom(
            pinch.z0 * (d / pinch.d0),
            (event.touches[0].clientX + event.touches[1].clientX) / 2,
            (event.touches[0].clientY + event.touches[1].clientY) / 2
          );
        }
      },
      { passive: false }
    );
    const endPinch = (event) => {
      if (pinch && event.touches.length < 2) pinch = null;
    };
    box.addEventListener("touchend", endPinch, { passive: true });
    box.addEventListener("touchcancel", endPinch, { passive: true });

    // Ziehen mit der Maus (Touch scrollt nativ). Erst ab 4 px Bewegung gilt es als Ziehen, ein
    // einfacher Klick auf eine Station öffnet weiter ihr Popup; nach dem Ziehen entfällt der Klick.
    let drag = null;
    const endDrag = (event) => {
      if (!drag || (event && event.pointerId !== undefined && event.pointerId !== drag.id)) return;
      if (drag.moved) {
        this._meshDragEndedAt = Date.now();
        drag.wrap.classList.remove("fbn-mm-dragging");
        try {
          drag.wrap.releasePointerCapture(drag.id);
        } catch (_e) {
          /* schon freigegeben */
        }
      }
      drag = null;
    };
    box.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      const wrap = inWrap(event);
      if (!wrap) return;
      drag = { wrap, id: event.pointerId, x: event.clientX, y: event.clientY, sl: wrap.scrollLeft, st: wrap.scrollTop, moved: false };
    });
    box.addEventListener("pointermove", (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      if (event.buttons === 0) return endDrag(event);
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!drag.moved) {
        if (Math.hypot(dx, dy) < 4) return;
        drag.moved = true;
        drag.wrap.classList.add("fbn-mm-dragging");
        try {
          drag.wrap.setPointerCapture(drag.id);
        } catch (_e) {
          /* ohne Pointer-Capture: Ziehen geht weiter, solange die Maus über der Karte bleibt */
        }
      }
      drag.wrap.scrollLeft = drag.sl - dx;
      drag.wrap.scrollTop = drag.st - dy;
      event.preventDefault();
    });
    box.addEventListener("pointerup", endDrag);
    box.addEventListener("pointercancel", endDrag);
    box.addEventListener(
      "click",
      (event) => {
        if (Date.now() - (this._meshDragEndedAt || 0) < 80) {
          event.stopPropagation();
          event.preventDefault();
        }
      },
      true
    );
  }

  /**
   * Mesh-Gruppe: die FRITZ!Box und ihre Repeater als eine Einheit, mit
   * Online-Zaehler, den einzelnen Mitgliedern und - wenn die Steuerung
   * aktiv ist - dem Button "Alle neu starten".
   */
  _renderMesh(mesh, controls) {
    const members = mesh.members
      .filter((m) => m.role !== "switch")
      .map((m) => {
        const box = m.role === "box";
        const on = m.online !== false;
        const icon = box ? "mdi:router-wireless" : on ? "mdi:access-point-network" : "mdi:access-point-network-off";
        const tip = [m.model, m.ip].filter(Boolean).join(" \u00b7 ");
        return `
          <span class="fbn-mesh-member ${on ? "fbn-mesh-on" : "fbn-mesh-off"}"
                title="${escapeHtml(tip)}">
            <ha-icon icon="${icon}"></ha-icon><span>${escapeHtml(m.name || "")}</span>
          </span>`;
      })
      .join("");
    const rebootAll = mesh.reboot_all || (controls && controls.reboot_mesh) || null;
    const button = rebootAll
      ? `<button class="fbn-ctl-btn fbn-ctl-reboot-mesh" type="button"
                 data-entity="${escapeHtml(rebootAll)}" data-armed="0"
                 title="${escapeHtml(this._t("ctl.mesh_reboot_tip"))}">
           <ha-icon icon="mdi:router-network"></ha-icon><span>${escapeHtml(this._t("ctl.mesh_reboot"))}</span>
         </button>`
      : "";
    const complete = mesh.online === mesh.total;
    return `
      <div class="fbn-mesh${complete ? "" : " fbn-mesh-incomplete"}" role="group"
           aria-label="${escapeHtml(this._t("ctl.mesh"))}">
        <span class="fbn-mesh-title">
          <ha-icon icon="mdi:router-network"></ha-icon>
          <strong>${escapeHtml(this._t("ctl.mesh"))}</strong>
          <span>${escapeHtml(this._t("ctl.mesh_online", { online: mesh.online, total: mesh.total }))}</span>
        </span>
        <span class="fbn-mesh-members">${members}</span>
        ${button}${button ? '<span data-msw="reboot_mesh"></span>' : ""}
      </div>`;
  }

  /* -- Tabs (Kategorien) -------------------------------------------- */

  /** Welche Tabs es aktuell gibt: Netzwerk immer, Online-Monitor/Mesh/Einstellungen wenn vorhanden. */
  _tabList() {
    const tabs = [{ key: "network", icon: "mdi:lan" }];
    if (this._hasOnline) tabs.push({ key: "online", icon: "mdi:chart-areaspline" });
    if (this._hasMesh) tabs.push({ key: "mesh", icon: "mdi:router-network" });
    if (this._hasWlan) tabs.push({ key: "wlan", icon: "mdi:wifi-star" });
    // Einstellungen (frueher "Steuerung") ist immer der letzte Reiter.
    if (this._hasControls) tabs.push({ key: "controls", icon: "mdi:cog" });
    return tabs;
  }

  /**
   * 2.1.0 (Issue #39): Ohne Tabs und ohne Steuerungsleiste (beides standardmaessig aus) bleiben
   * Online-Monitor, Mesh und Einstellungen unsichtbar - wer die Karte neu anlegt, sieht nur die
   * Geraeteliste und vermutet die Funktionen fehlten. Diese Zeile nennt die vorhandenen
   * Bereiche und was im Karteneditor einzuschalten ist; sie laesst sich ausblenden.
   */
  _renderMoreHint() {
    const box = this.querySelector(".fbn-moretabs");
    if (!box) return;
    const hide = () => {
      box.hidden = true;
      box.innerHTML = "";
    };
    if (this._config.show_tabs || this._config.show_more_hint === false) return hide();
    const state = this._stateObj();
    const attributes = (state && state.attributes) || {};
    const hasSettings =
      !this._config.show_controls &&
      !!(attributes.connection || attributes.controls || attributes.box || (attributes.version && attributes.version.installed));
    const areas = [];
    if (this._hasOnline) areas.push(this._t("tab.online"));
    if (this._hasMesh) areas.push(this._t("tab.mesh"));
    if (this._hasWlan) areas.push(this._t("tab.wlan"));
    if (hasSettings) areas.push(this._t("tab.controls"));
    if (!areas.length) return hide();
    try {
      if (window.localStorage.getItem(MORE_HINT_KEY) === "1") return hide();
    } catch (_e) {
      /* Speicher nicht verfügbar: Hinweis bleibt sichtbar */
    }
    const text = this._t("hint.more_areas", { areas: areas.join(", ") });
    const sig = `${text}|${this._lang()}`;
    box.hidden = false;
    if (box.dataset.sig === sig) return;
    box.dataset.sig = sig;
    box.innerHTML = `<ha-icon icon="mdi:information-outline"></ha-icon><span class="fbn-moretabs-text">${escapeHtml(text)}</span>
      <button class="fbn-ctl-btn fbn-moretabs-close" type="button" title="${escapeHtml(this._t("hint.more_hide_tip"))}">${escapeHtml(this._t("hint.more_hide"))}</button>`;
    const close = box.querySelector(".fbn-moretabs-close");
    if (close) {
      close.addEventListener("click", () => {
        try {
          window.localStorage.setItem(MORE_HINT_KEY, "1");
        } catch (_e) {
          /* Speicher nicht verfügbar */
        }
        hide();
      });
    }
  }

  /** Baut die Tab-Leiste (einmalig verkabelt). */
  _renderTabs() {
    const bar = this.querySelector(".fbn-tabbar");
    if (!bar) return;
    this._renderMoreHint();
    const tabs = this._tabList();
    // Nur zeigen, wenn Tabs eingeschaltet UND mehr als eine Kategorie da ist.
    if (!this._config.show_tabs || tabs.length < 2) {
      bar.hidden = true;
      bar.innerHTML = "";
      this._applyTabs();
      return;
    }
    bar.hidden = false;
    if (!tabs.some((t) => t.key === this._tab)) this._tab = tabs[0].key;
    bar.innerHTML = tabs
      .map(
        (t) => `
        <button class="fbn-tab" type="button" role="tab" data-tab="${t.key}"
                aria-selected="${t.key === this._tab}">
          <ha-icon icon="${t.icon}"></ha-icon><span>${escapeHtml(this._t(`tab.${t.key}`))}</span>
        </button>`
      )
      .join("");
    if (!bar.dataset.bound) {
      bar.dataset.bound = "1";
      bar.addEventListener("click", (event) => {
        const button = event.target.closest(".fbn-tab");
        if (!button) return;
        this._tab = button.dataset.tab;
        this._renderTabs();
        // Die Mesh-Karte ließ sich im verborgenen Reiter nicht einpassen - jetzt nachholen.
        if (this._tab === "mesh") {
          let saved = null;
          try {
            saved = window.localStorage.getItem(MESH_ZOOM_KEY);
          } catch (_e) {
            /* Speicher nicht verfügbar */
          }
          if (!saved) {
            this._meshZoom = undefined;
            this._meshZoomFit(false);
          }
        }
      });
    }
    this._applyTabs();
  }

  /**
   * Ist die Netzwerk-Kategorie gerade sichtbar? Ohne Tabs immer, mit Tabs
   * nur im Reiter "Netzwerk". Wird auch vom Leerzustand ausgewertet.
   */
  _networkVisible() {
    const tabs = this._tabList();
    if (!this._config.show_tabs || tabs.length < 2) return true;
    return this._tab === "network";
  }

  /**
   * Steuert die Sichtbarkeit der Sektionen anhand des aktiven Tabs.
   *
   * Sind die Kategorien als Tabs eingeschaltet, gehoert jede Sektion genau
   * EINER Kategorie: Netzwerk = Filterleiste, Suche, Zusammenfassung,
   * Tabelle, Leerhinweis; Steuerung = Down/Up, WLAN-Schalter,
   * Neuverbinden/Neustart. Es wird nichts doppelt gezeigt. Ohne Tabs
   * erscheinen wie bisher beide Bereiche untereinander.
   */
  _applyTabs() {
    this._limitTabs(Number(this._config.max_visible_rows) || 0);
    const root = this._root;
    if (!root) return;
    const tabs = this._tabList();
    const tabbed = this._config.show_tabs && tabs.length > 1;
    const controls = root.querySelector(".fbn-controls");
    const empty = root.querySelector(".fbn-empty");

    // WICHTIG: nur die direkten Sektionen von .fbn-root, nicht die
    // Tab-Schaltflaechen in der Leiste - die tragen selbst ein data-tab.
    const sections = Array.from(root.children).filter((el) =>
      el.hasAttribute("data-tab")
    );

    if (!tabbed) {
      // Ohne Tabs: Netzwerk-Sektionen sichtbar, Steuerung nur bei Inhalt.
      sections.forEach((el) => {
        if (el.getAttribute("data-tab") !== "network") return;
        if (!el.classList.contains("fbn-empty")) el.hidden = false;
      });
      if (empty) empty.hidden = !this._emptyWanted;
      if (controls) controls.hidden = !this._hasControls;
      const online0 = root.querySelector(".fbn-online");
      const mesh0 = root.querySelector(".fbn-meshmap");
      if (online0) online0.hidden = !this._hasOnline;
      if (mesh0) mesh0.hidden = !this._hasMesh;
      const wlan0 = root.querySelector(".fbn-wlan");
      if (wlan0) wlan0.hidden = !this._hasWlan;
      return;
    }
    // Mit Tabs: ausschliesslich die Sektionen des aktiven Tabs zeigen.
    if (!tabs.some((t) => t.key === this._tab)) this._tab = tabs[0].key;
    sections.forEach((el) => {
      const belongs = el.getAttribute("data-tab") === this._tab;
      // Der Leerhinweis erscheint nur, wenn er inhaltlich faellig ist.
      if (el.classList.contains("fbn-empty")) {
        el.hidden = !belongs || !this._emptyWanted;
        return;
      }
      el.hidden = !belongs;
    });
    if (controls && this._tab === "controls") controls.hidden = !this._hasControls;
    const online = root.querySelector(".fbn-online");
    const meshmap = root.querySelector(".fbn-meshmap");
    if (online && !this._hasOnline) online.hidden = true;
    if (meshmap && !this._hasMesh) meshmap.hidden = true;
    const wlan = root.querySelector(".fbn-wlan");
    if (wlan && !this._hasWlan) wlan.hidden = true;
  }

  /** Reagiert auf Klicks in der Steuerungsleiste. */
  _onControlClick(event) {
    if (this._onExtraClick(event)) return;
    if (!this._hass) return;
    const own = event.target.closest("[data-sw]");
    if (own) {
      this._onSwitchClick(own);
      return;
    }
    const wlan = event.target.closest(".fbn-ctl-wlan");
    if (wlan) {
      // 2.3.1: 6 GHz (experimentell) nur für Administratoren und erst beim zweiten Klick.
      if (wlan.dataset.key === "wlan_6") {
        if (!this._isAdmin()) return;
        const span = wlan.querySelector("span");
        clearTimeout(wlan._fbnTimer);
        const reset = () => {
          wlan.dataset.armed = "0";
          wlan.classList.remove("fbn-ctl-armed");
          span.textContent = this._t("ctl.wlan_6");
        };
        if (wlan.dataset.armed !== "1") {
          wlan.dataset.armed = "1";
          wlan.classList.add("fbn-ctl-armed");
          span.textContent = this._t("ctl.wlan_6_confirm");
          wlan._fbnTimer = setTimeout(reset, 4000);
          return;
        }
        reset();
      }
      this._hass.callService("switch", "toggle", { entity_id: wlan.dataset.entity });
      return;
    }
    const mac = event.target.closest(".fbn-ctl-mac");
    if (mac) {
      this._hass.callService("switch", "toggle", { entity_id: mac.dataset.entity });
      return;
    }
    const qrButton = event.target.closest(".fbn-ctl-gastwlan-qr");
    if (qrButton) {
      this._openGastWlanPopup();
      return;
    }
    // Pairing, Neu verbinden, Neustart (Box) und Neustart (Mesh) greifen tief in
    // die Netzwerkverbindung ein - ein versehentlicher Klick (Finger, Katze,
    // Touchscreen) darf sie nicht sofort auslösen. Alle vier verlangen deshalb
    // dieselbe Zwei-Klick-Bestaetigung: der erste Klick "schaerft" den Button
    // (Beschriftung wechselt zur Rueckfrage, 4 s Zeitfenster), erst der zweite
    // Klick loest die Aktion aus.
    const armable = event.target.closest(
      ".fbn-ctl-pairing, .fbn-ctl-reconnect, .fbn-ctl-reboot, .fbn-ctl-reboot-mesh"
    );
    if (armable) {
      const key = armable.classList.contains("fbn-ctl-reboot-mesh")
        ? "mesh_reboot"
        : armable.classList.contains("fbn-ctl-reboot")
        ? "reboot"
        : armable.classList.contains("fbn-ctl-reconnect")
        ? "reconnect"
        : "pairing";
      const label = `ctl.${key}`;
      const confirm = `ctl.${key}_confirm`;
      if (armable.dataset.armed !== "1") {
        armable.dataset.armed = "1";
        armable.classList.add("fbn-ctl-armed");
        armable.querySelector("span").textContent = this._t(confirm);
        clearTimeout(armable._fbnTimer);
        armable._fbnTimer = setTimeout(() => {
          armable.dataset.armed = "0";
          armable.classList.remove("fbn-ctl-armed");
          const span = armable.querySelector("span");
          if (span) span.textContent = this._t(label);
        }, 4000);
        return;
      }
      clearTimeout(armable._fbnTimer);
      armable.dataset.armed = "0";
      armable.classList.remove("fbn-ctl-armed");
      this._pressButton(armable);
    }
  }

  /** Uhrzeit (HH:MM, in der Sprache der Karte) aus einem ISO-Zeitstempel. */
  _formatTime(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    try {
      return date.toLocaleTimeString(this._lang() || undefined, { hour: "2-digit", minute: "2-digit" });
    } catch (err) {
      return date.toTimeString().slice(0, 5);
    }
  }

  /** Loest einen Button-Entity aus und gibt kurze Rueckmeldung. */
  _pressButton(el) {
    const entity = el.dataset.entity;
    if (!entity) return;
    el.disabled = true;
    this._hass
      .callService("button", "press", { entity_id: entity })
      .then(() => {
        const span = el.querySelector("span");
        if (span) span.textContent = this._t("act.wol_sent");
        setTimeout(() => {
          el.disabled = false;
        }, 1500);
      })
      .catch(() => {
        el.disabled = false;
        const span = el.querySelector("span");
        if (span) span.textContent = this._t("act.failed");
      });
  }

  _renderBody() {
    const body = this.querySelector(".fbn-body");
    const empty = this.querySelector(".fbn-empty");
    if (!body) return;

    const state = this._stateObj();
    if (!state) {
      body.innerHTML = "";
      this._emptyWanted = true;
      if (empty) {
        empty.hidden = !this._networkVisible();
        empty.textContent = this._t("empty.sensor", { entity: this._config.entity });
      }
      return;
    }

    const hosts = this._filteredHosts();
    this._emptyWanted = hosts.length === 0;
    if (empty) {
      empty.hidden = !this._emptyWanted || !this._networkVisible();
      empty.textContent = this._t("empty.none");
    }

    const columns = this._visibleColumns();
    if (this._groupBy && hosts.length) {
      body.innerHTML = this._groupHosts(hosts)
        .map((group) => {
          const collapsed = this._collapsed.has(group.id);
          const label = String(this._groupLabel(this._groupBy, group) ?? "");
          const header = `<tr class="fbn-group-row" data-group="${escapeHtml(group.id)}"
              tabindex="0" role="button" aria-expanded="${collapsed ? "false" : "true"}">
              <td class="fbn-group-cell" colspan="${Math.max(columns.length, 1)}">
                <ha-icon icon="${collapsed ? "mdi:chevron-right" : "mdi:chevron-down"}"></ha-icon>
                <span class="fbn-group-name">${escapeHtml(label)}</span>
                <span class="fbn-group-count">${group.hosts.length}</span>
              </td></tr>`;
          return collapsed
            ? header
            : header + group.hosts.map((host) => this._renderRow(host, columns)).join("");
        })
        .join("");
    } else {
      body.innerHTML = hosts.map((host) => this._renderRow(host, columns)).join("");
    }
    this._hydrateImages(body);

    if (!body.dataset.bound) {
      body.dataset.bound = "1";
      body.addEventListener("click", (event) => {
        // Klick auf den HA-Namen führt zum Home-Assistant-Gerät (SPA-Nav),
        // nicht ins Popup.
        const haLink = event.target.closest("a.fbn-halink");
        if (haLink) {
          event.preventDefault();
          this._openDevice(haLink.dataset.device);
          return;
        }
        // Klick auf die MAC-Adresse kopiert sie, oeffnet aber kein Popup.
        const macCell = event.target.closest(".fbn-maccopy");
        if (macCell) {
          event.stopPropagation();
          this._copyFromCell(macCell);
          return;
        }
        // Klick auf eine Gruppenüberschrift klappt die Gruppe auf/zu.
        const groupRow = event.target.closest("tr.fbn-group-row");
        if (groupRow) {
          this._toggleGroup(groupRow.dataset.group);
          return;
        }
        // Klick auf den IP-Link oeffnet die Weboberflaeche, nicht das Popup.
        if (event.target.closest("a")) return;
        const row = event.target.closest("tr[data-mac]");
        if (row) this._activateRow(row.dataset.mac, row);
      });
      body.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        const haLink = event.target.closest("a.fbn-halink");
        if (haLink) {
          event.preventDefault();
          this._openDevice(haLink.dataset.device);
          return;
        }
        // Enter/Leertaste auf der fokussierten MAC-Adresse kopiert sie.
        const macCell = event.target.closest(".fbn-maccopy");
        if (macCell) {
          event.preventDefault();
          event.stopPropagation();
          this._copyFromCell(macCell);
          return;
        }
        const groupRow = event.target.closest("tr.fbn-group-row");
        if (groupRow) {
          event.preventDefault();
          this._toggleGroup(groupRow.dataset.group);
          return;
        }
        // Enter auf dem fokussierten IP-Link folgt dem Link.
        if (event.target.closest("a")) return;
        const row = event.target.closest("tr[data-mac]");
        if (!row) return;
        event.preventDefault();
        this._activateRow(row.dataset.mac, row);
      });
    }

    // Nach jedem Neuaufbau kann sich die Gesamtbreite geaendert haben.
    this._updateArrows();
    this._applyMaxRows();
  }

  _toggleGroup(id) {
    if (!id) return;
    if (this._collapsed.has(id)) this._collapsed.delete(id);
    else this._collapsed.add(id);
    this._renderBody();
    this._saveView();
    // Fokus bleibt auf der Überschrift, damit die Tastatur weiter funktioniert.
    const again = Array.from(this.querySelectorAll("tr.fbn-group-row")).find((r) => r.dataset.group === id);
    if (again && again.focus) again.focus();
  }

  /**
   * Begrenzt die Höhe des Datenbereichs auf eine feste Zeilenzahl. Kopf,
   * Auswahl und Tabellenüberschrift bleiben stehen (die Überschrift ist
   * position:sticky), der Rest wird senkrecht scrollbar. Gemessen wird
   * die tatsächliche Höhe von Überschrift plus den ersten N Zeilen, damit
   * kompakte und normale Zeilen gleichermaßen passen.
   */
  _applyMaxRows() {
    const scroll = this._scrollEl;
    if (!scroll) return;
    const n = Number(this._config.max_visible_rows) || 0;
    this._limitTabs(n);
    if (n <= 0) {
      scroll.style.maxHeight = "";
      scroll.style.overflowY = "";
      return;
    }
    // Sobald begrenzt wird, ist senkrechtes Scrollen erlaubt.
    scroll.style.overflowY = "auto";
    const rows = scroll.querySelectorAll("tbody tr");
    if (!rows.length) {
      scroll.style.maxHeight = "";
      return;
    }
    const thead = scroll.querySelector("thead");
    let height = thead ? thead.offsetHeight : 0;
    const count = Math.min(n, rows.length);
    for (let i = 0; i < count; i += 1) height += rows[i].offsetHeight;
    if (rows[0].offsetHeight > 0 && this._rowHeight !== rows[0].offsetHeight) {
      this._rowHeight = rows[0].offsetHeight;
      this._limitTabs(n);
    }
    // Nur setzen, wenn tatsächlich messbar (Karte sichtbar). Sonst später
    // beim nächsten Render/Resize erneut versuchen.
    if (height > 0) scroll.style.maxHeight = `${height}px`;
  }

  /**
   * 2.5.0: Die Reiter ohne Geräteliste (Online-Monitor, Mesh, WLAN, Einstellungen) bekommen
   * dieselbe Höhe wie N Zeilen der Liste und scrollen darüber hinaus. Mindestens 240 px,
   * damit sie auch bei sehr wenigen Zeilen bedienbar bleiben.
   */
  _limitTabs(n) {
    const height = n > 0 ? `${Math.max(240, n * (this._rowHeight || 41))}px` : "";
    for (const box of this.querySelectorAll(".fbn-online, .fbn-meshmap, .fbn-wlan, .fbn-controls")) {
      box.style.maxHeight = height;
      box.style.overflowY = height ? "auto" : "";
    }
  }

  /**
   * Reagiert auf Klick oder Tastendruck einer Zeile. Vorrang hat das
   * Detail-Popup (dort steht auch die MAC-Adresse, die in der schmalen
   * Tabelle ausgeblendet sein kann). Ist das Popup abgeschaltet, gilt
   * das bisherige Verhalten: sofort das Home-Assistant-Geraet oeffnen.
   */
  _activateRow(mac, rowEl) {
    if (this._config.show_details_popup) {
      const host = this._hosts().find((item) => item.mac === mac);
      if (host) this._openPopup(host, rowEl);
      return;
    }
    if (this._config.open_device_on_click) {
      const host = this._hosts().find((item) => item.mac === mac);
      if (host && host.ha_device_id) this._openDevice(host.ha_device_id);
    }
  }

  /** Ob ein Zeilenklick ueberhaupt etwas ausloest. */
  _rowInteractive(host) {
    if (this._config.show_details_popup) return true;
    return this._config.open_device_on_click && !!host.ha_device_id;
  }

  _renderRow(host, columns) {
    const macAttr = ` data-mac="${escapeHtml(host.mac)}"`;
    const interactive = this._rowInteractive(host);
    const classes = ["fbn-tr"];
    if (!host.active) classes.push("fbn-inactive");
    let extra = "";
    if (interactive) {
      classes.push("fbn-clickable");
      extra = ' tabindex="0" role="button"';
    }
    const cells = columns
      .map(
        (column) =>
          `<td class="fbn-td fbn-col-${column.key} fbn-prio-${column.prio}" style="text-align:${
            column.align || "left"
          }">${this._renderCell(host, column.key)}</td>`
      )
      .join("");
    return `<tr class="${classes.join(" ")}"${macAttr}${extra}>${cells}</tr>`;
  }

  _renderCell(host, key) {
    switch (key) {
      case "status":
        return `<span class="fbn-dot ${
          host.active ? "fbn-dot-on" : "fbn-dot-off"
        }" title="${host.active ? this._t("state.connected") : this._t("state.disconnected")}"></span>`;

      case "name": {
        const badges = [];
        if (host.guest) badges.push(`<span class="fbn-badge fbn-badge-guest">${escapeHtml(this._t("badge.guest"))}</span>`);
        if (host.vpn) badges.push(`<span class="fbn-badge">${escapeHtml(this._t("badge.vpn"))}</span>`);
        if (host.priority) badges.push(`<span class="fbn-badge">${escapeHtml(this._t("badge.priority"))}</span>`);
        if (host.lost) badges.push(`<span class="fbn-badge fbn-badge-lost">${escapeHtml(this._t("badge.lost"))}</span>`);
        return `
          <div class="fbn-namecell">
            ${
              host.image && realMac(host)
                ? `<img class="fbn-rowimg" data-fbn-img="${escapeHtml(macKeyOf(host.mac))}" data-fbn-ver="${escapeHtml(String(host.image))}" alt="" loading="lazy">`
                : ""
            }<ha-icon class="fbn-rowicon" icon="${connectionIcon(host)}"></ha-icon>
            <span class="fbn-name">${escapeHtml(host.name)}</span>
            ${badges.join("")}
          </div>`;
      }

      case "ip": {
        const plain = `<span class="fbn-mono">${escapeHtml(host.ip || "—")}</span>`;
        if (!host.ip || !this._config.ip_opens_web) return plain;
        const url = webUrl(host, this._config.ip_web_fallback);
        if (!url) return plain;
        // Der Link oeffnet die Weboberflaeche in einem neuen Tab. Der
        // Klick darauf darf NICHT zusaetzlich das Zeilen-Popup oeffnen -
        // das faengt der Zeilen-Handler ueber "closest('a')" ab.
        return `<a class="fbn-iplink fbn-mono" href="${escapeHtml(url)}"
                   target="_blank" rel="noopener noreferrer"
                   title="${escapeHtml(this._t('tip.web', { url }))}"
                   aria-label="${escapeHtml(this._t('btn.web'))}"
                >${escapeHtml(host.ip)}<ha-icon class="fbn-iplink-icon" icon="mdi:open-in-new"></ha-icon></a>`;
      }

      case "mac": {
        if (!realMac(host)) return '<span class="fbn-mono fbn-dim">—</span>';
        if (!this._config.mac_click_copies) {
          return `<span class="fbn-mono fbn-dim">${escapeHtml(host.mac)}</span>`;
        }
        // Klick kopiert die Adresse; der Zeilen-Handler öffnet dann NICHT
        // zusätzlich das Popup (siehe "fbn-maccopy" in _renderBody).
        return `<span class="fbn-mono fbn-dim fbn-maccopy" role="button" tabindex="0"
                      data-copy="${escapeHtml(host.mac)}"
                      title="${escapeHtml(this._t("tip.copy"))}">${escapeHtml(host.mac)}</span>`;
      }

      case "band": {
        const label = this._bandLabel(host);
        return label ? `<span>${escapeHtml(label)}</span>` : '<span class="fbn-dim">—</span>';
      }

      case "connected_via": {
        const via = this._viaName(host);
        if (!via) return '<span class="fbn-dim">—</span>';
        const rate = host.link_mbit ? ` (${formatSpeed(host.link_mbit)})` : "";
        return `<span title="${escapeHtml(via + rate)}">${escapeHtml(via)}</span>`;
      }

      case "vendor":
        if (host.vendor) return `<span class="fbn-vendor">${escapeHtml(host.vendor)}</span>`;
        if (host.mac_random) {
          return `<span class="fbn-dim" title="${escapeHtml(
            this._t("vendor.random_tip")
          )}">${escapeHtml(this._t("vendor.random"))}</span>`;
        }
        return '<span class="fbn-dim">—</span>';

      case "label":
        return host.label
          ? `<span class="fbn-label-chip">${escapeHtml(host.label)}</span>`
          : '<span class="fbn-dim">—</span>';

      case "note": {
        if (!host.note) return '<span class="fbn-dim">—</span>';
        const short = host.note.length > 60 ? `${host.note.slice(0, 57)}…` : host.note;
        return `<span class="fbn-note-text" title="${escapeHtml(host.note)}">${escapeHtml(
          short.replace(/\s*\n\s*/g, " ")
        )}</span>`;
      }

      case "connection":
        return escapeHtml(this._connLabel(host));

      case "ha_name": {
        if (!host.ha_name) return '<span class="fbn-dim">—</span>';
        if (host.ha_device_id) {
          // Link zur Home-Assistant-Geräteseite. Wie beim IP-Link fängt
          // der Zeilen-Handler den Klick ab, sodass NICHT zusätzlich das
          // Popup aufgeht; die SPA-Navigation macht _openDevice per JS.
          return `<a class="fbn-halink" href="/config/devices/device/${escapeHtml(
            host.ha_device_id
          )}" data-device="${escapeHtml(host.ha_device_id)}"
                    title="${escapeHtml(this._t('tip.ha'))}">${escapeHtml(host.ha_name)}</a>`;
        }
        return `<span class="fbn-ha">${escapeHtml(host.ha_name)}</span>`;
      }

      case "ip_type": {
        const compact = this._config.compact;
        const days = this._leaseDays(host.lease_time_remaining);
        if (host.ip_class === "fixed") {
          return `<span class="fbn-badge fbn-badge-static">${escapeHtml(this._t("iptype.fixed"))}</span>`;
        }
        if (host.ip_class === "dynamic") {
          // Kompakt: "dyn. 10" (Tage); normal: "dynamisch (noch 10 Tage)".
          const lease = formatLease(host.lease_time_remaining);
          const label = compact ? this._t("iptype.dyn_short") : this._t("iptype.dynamic");
          if (compact) {
            return `<span class="fbn-dim" title="${escapeHtml(
              lease || this._t("iptype.dynamic")
            )}">${escapeHtml(label)}${days ? ` ${days}` : ""}</span>`;
          }
          return `<span class="fbn-dim">${escapeHtml(label)}${
            lease ? ` <span class="fbn-lease">(${escapeHtml(lease)})</span>` : ""
          }</span>`;
        }
        if (host.ip_class === "none") {
          return `<span class="fbn-dim" title="${escapeHtml(this._t("iptype.noip"))}">—</span>`;
        }
        return '<span class="fbn-dim">—</span>';
      }

      case "wan":
        return host.blocked
          ? `<ha-icon class="fbn-icon-blocked" icon="mdi:web-off" title="${escapeHtml(this._t("tip.blocked"))}"></ha-icon>`
          : '<span class="fbn-dim">—</span>';

      case "update":
        return host.update_available
          ? `<ha-icon class="fbn-icon-update" icon="mdi:package-down" title="${escapeHtml(this._t("tip.update"))}"></ha-icon>`
          : '<span class="fbn-dim">—</span>';

      case "speed": {
        const text = this._config.compact
          ? formatSpeedCompact(host.speed)
          : formatSpeed(host.speed);
        const title =
          this._config.compact && host.speed
            ? ` title="${escapeHtml(formatSpeed(host.speed))}"`
            : "";
        return `<span class="fbn-mono fbn-dim"${title}>${escapeHtml(text)}</span>`;
      }

      case "model":
        return escapeHtml(host.model || "—");

      case "type":
        return escapeHtml(host.device_class_user || host.device_class || "—");

      case "traffic": {
        const total = Number(host.traffic_week);
        if (host.traffic_week === undefined || host.traffic_week === null || !Number.isFinite(total)) {
          return '<span class="fbn-dim">—</span>';
        }
        const max = this._trafficMax();
        const pct = max > 0 ? Math.max(total > 0 ? 3 : 0, Math.round((total / max) * 100)) : 0;
        const title = this._t("tip.traffic", {
          down: formatBytes(host.traffic_week_down),
          up: formatBytes(host.traffic_week_up),
          today: formatBytes(host.traffic_today),
        });
        return `<span class="fbn-traffic" title="${escapeHtml(title)}"><span class="fbn-traffic-val">${escapeHtml(formatBytes(total))}</span><span class="fbn-traffic-bar"><i style="width:${pct}%"></i></span></span>`;
      }

      case "last_seen": {
        if (host.active) {
          return `<span class="fbn-ls-now" title="${escapeHtml(this._t("tip.online"))}">${escapeHtml(this._t("state.online_now"))}</span>`;
        }
        const text = formatLastSeen(host.last_seen, this._lang());
        const title = host.last_seen
          ? this._t("tip.ls_last", { ts: host.last_seen })
          : this._t("tip.ls_unknown");
        return `<span class="fbn-dim" title="${escapeHtml(title)}">${escapeHtml(text)}</span>`;
      }

      default:
        return "";
    }
  }

  /** Oeffnet die Geraeteseite in Home Assistant. */
  _openDevice(deviceId) {
    if (!deviceId) return;
    const path = `/config/devices/device/${deviceId}`;
    history.pushState(null, "", path);
    window.dispatchEvent(new Event("location-changed"));
  }

  /* -- Detail-Popup ------------------------------------------------- */

  /**
   * Oeffnet das Detail-Popup fuer ein Geraet. Der Overlay-Knoten wird
   * bewusst an document.body gehaengt (nicht in die Karte), damit er
   * ueber allem liegt, egal in welchem Stapelkontext die Karte steckt.
   */
  _openPopup(host, returnFocusEl) {
    this._closePopup();
    this._popupMac = host.mac;
    this._popupReturnFocus = returnFocusEl || null;
    this._popupEditingName = false;
    this._popupNameDraft = "";
    this._popupEditingNote = false;
    this._popupNoteDraft = null;
    this._parental = null;
    this._staticIp = null;

    const overlay = document.createElement("div");
    overlay.className = "fbn-overlay";
    overlay.innerHTML = `
      <style>${this._popupStyles()}</style>
      <div class="fbn-modal" role="dialog" aria-modal="true"
           aria-label="${escapeHtml(this._t('popup.aria', { name: host.name }))}">
        <div class="fbn-modal-head">
          <ha-icon class="fbn-modal-icon" icon="${connectionIcon(host)}"></ha-icon>
          <div class="fbn-modal-titles">
            <div class="fbn-modal-title"></div>
            <div class="fbn-modal-sub"></div>
          </div>
          <button class="fbn-modal-close" type="button" aria-label="${escapeHtml(this._t('btn.close'))}">
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        <div class="fbn-modal-body"></div>
        <div class="fbn-modal-foot"></div>
      </div>
      ${
        this._isAdmin()
          ? `<input type="file" class="fbn-img-pick" accept="image/*" tabindex="-1" aria-hidden="true" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none">${
              cameraCapable()
                ? `<input type="file" class="fbn-img-cam" accept="image/*" capture="environment" tabindex="-1" aria-hidden="true" style="position:absolute;width:1px;height:1px;opacity:0;pointer-events:none">`
                : ""
            }`
          : ""
      }`;
    document.body.appendChild(overlay);
    this._popup = overlay;

    // Schliessen ueber Klick auf den Hintergrund, aber nicht auf den
    // Dialog selbst.
    overlay.addEventListener("mousedown", (event) => {
      if (event.target === overlay) this._closePopup();
    });

    this._onPopupKeydown = (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        // Waehrend der Namensbearbeitung soll Escape nur die Eingabe
        // verwerfen (auch wenn der Fokus auf Speichern/Abbrechen steht,
        // nicht im Eingabefeld selbst) - nicht das ganze Popup schliessen.
        if (this._popupEditingName) {
          const host = this._popupHost();
          if (host) this._cancelNameEdit(host);
          return;
        }
        if (this._popupEditingNote) {
          const host = this._popupHost();
          if (host) this._cancelNoteEdit(host);
          return;
        }
        this._closePopup();
      }
    };
    overlay.addEventListener("keydown", this._onPopupKeydown);

    overlay
      .querySelector(".fbn-modal-close")
      .addEventListener("click", () => this._closePopup());

    this._refreshPopup();

    const close = overlay.querySelector(".fbn-modal-close");
    if (close && close.focus) close.focus();
  }

  /** Gerät des offenen Popups: erst im Kartenbereich, sonst unter allen Geräten (Online-Monitor, Mesh). */
  _popupHost() {
    const find = (list) => list.find((item) => item.mac === this._popupMac) || null;
    return find(this._hosts()) || find(this._allHosts());
  }

  /** Baut den Inhalt des Popups aus den jeweils aktuellen Daten neu auf. */
  _refreshPopup() {
    if (!this._popup || this._mswOpen()) return;
    const host = this._popupHost();
    if (!host) {
      // Geraet ist aus der Liste verschwunden - Popup mit Hinweis lassen,
      // aber nicht abrupt schliessen.
      const body = this._popup.querySelector(".fbn-modal-body");
      if (body && !body.dataset.gone) {
        body.dataset.gone = "1";
        const note = document.createElement("div");
        note.className = "fbn-modal-note";
        note.textContent = this._t("popup.gone");
        body.prepend(note);
      }
      return;
    }
    // Waehrend der Nutzer einen neuen Namen eingibt, wird das Popup NICHT
    // neu aufgebaut - sonst ginge die Eingabe bei jedem Hintergrund-Update
    // (Polling, i. d. R. alle paar Sekunden bis Minuten) verloren. Speichern
    // und Abbrechen bauen danach ausdruecklich ueber _renderPopupContent()
    // neu auf, an dieser Bremse vorbei.
    if (this._popupEditingName || this._popupEditingNote) return;
    this._renderPopupContent(host);
  }

  /** Baut Titel, Zeilen und Fusszeile des Popups fuer ein Geraet neu auf. */
  _renderPopupContent(host) {
    const title = this._popup.querySelector(".fbn-modal-title");
    const sub = this._popup.querySelector(".fbn-modal-sub");
    title.textContent = host.name;
    sub.innerHTML = `
      <span class="fbn-dot ${host.active ? "fbn-dot-on" : "fbn-dot-off"}"></span>
      ${host.active ? escapeHtml(this._t("state.connected")) : escapeHtml(this._t("state.disconnected"))} · ${escapeHtml(
      this._connLabel(host)
    )}`;

    this._popup.querySelector(".fbn-modal-body").innerHTML =
      this._popupRows(host);
    this._popup.querySelector(".fbn-modal-foot").innerHTML =
      this._popupButtons(host);
    this._bindAssign(host);
    this._bindPhoto(host);
    this._mountMsw(this._popup);
    this._hydrateImages(this._popup);

    // Kopier-Knoepfe verkabeln.
    this._popup.querySelectorAll(".fbn-copy").forEach((button) => {
      button.addEventListener("click", () => this._copy(button.dataset.copy, button));
    });

    // Device-Tracker-Link: oeffnet den Info-Dialog der Entitaet.
    const trackerLink = this._popup.querySelector(".fbn-tracker-link");
    if (trackerLink) {
      trackerLink.addEventListener("click", (event) => {
        event.preventDefault();
        this.dispatchEvent(
          new CustomEvent("hass-more-info", {
            detail: { entityId: trackerLink.dataset.entity },
            bubbles: true,
            composed: true,
          })
        );
        this._closePopup();
      });
    }

    // Home Assistant oeffnen.
    const haButton = this._popup.querySelector(".fbn-act-ha");
    if (haButton) {
      haButton.addEventListener("click", () => {
        this._closePopup();
        this._openDevice(host.ha_device_id);
      });
    }

    // Wake-on-LAN.
    const wolButton = this._popup.querySelector(".fbn-act-wol");
    if (wolButton) {
      wolButton.addEventListener("click", () => this._wakeDevice(host, wolButton));
    }

    // Internetzugang sperren/freigeben.
    const inetButton = this._popup.querySelector(".fbn-act-inet");
    if (inetButton) {
      inetButton.addEventListener("click", () =>
        this._setInternet(host, inetButton)
      );
    }

    // Umbenennen: Stift startet die Bearbeitung, das Eingabefeld merkt sich
    // den Entwurf laufend, Haken/Enter speichert, Kreuz/Escape verwirft.
    const nameEditBtn = this._popup.querySelector(".fbn-name-edit-btn");
    if (nameEditBtn) {
      nameEditBtn.addEventListener("click", () => {
        this._popupEditingName = true;
        this._popupNameDraft = host.name;
        this._renderPopupContent(host);
        const input = this._popup.querySelector(".fbn-name-input");
        if (input) {
          input.focus();
          input.select();
        }
      });
    }
    const nameInput = this._popup.querySelector(".fbn-name-input");
    if (nameInput) {
      nameInput.addEventListener("input", () => {
        this._popupNameDraft = nameInput.value;
      });
      nameInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          this._saveDeviceName(host);
        } else if (event.key === "Escape") {
          // Nicht das ganze Popup schliessen (das macht der Handler am
          // Overlay) - nur die Bearbeitung verwerfen.
          event.stopPropagation();
          this._cancelNameEdit(host);
        }
      });
    }
    const nameSaveBtn = this._popup.querySelector(".fbn-name-save");
    if (nameSaveBtn) {
      nameSaveBtn.addEventListener("click", () => this._saveDeviceName(host));
    }
    const nameCancelBtn = this._popup.querySelector(".fbn-name-cancel");
    if (nameCancelBtn) {
      nameCancelBtn.addEventListener("click", () => this._cancelNameEdit(host));
    }

    // Etikett/Notiz bearbeiten (Idee 3): Stift startet, Haken speichert,
    // Kreuz/Escape verwirft; der Entwurf bleibt bei Hintergrund-Updates erhalten.
    const noteEditBtn = this._popup.querySelector(".fbn-note-edit-btn");
    if (noteEditBtn) {
      noteEditBtn.addEventListener("click", () => {
        this._popupEditingNote = true;
        this._popupNoteDraft = {
          label: host.label || "",
          note: host.note || "",
          reserved: !!host.reserved,
          lost_ignore: !!host.lost_ignore,
          hidden: !!host.hidden,
        };
        this._renderPopupContent(host);
        const input = this._popup.querySelector(".fbn-note-label-input");
        if (input) input.focus();
      });
    }
    const noteLabelInput = this._popup.querySelector(".fbn-note-label-input");
    const noteTextInput = this._popup.querySelector(".fbn-note-text-input");
    const noteReservedInput = this._popup.querySelector(".fbn-note-reserved-input");
    if (noteLabelInput) {
      noteLabelInput.addEventListener("input", () => {
        this._popupNoteDraft.label = noteLabelInput.value;
      });
    }
    if (noteTextInput) {
      noteTextInput.addEventListener("input", () => {
        this._popupNoteDraft.note = noteTextInput.value;
      });
    }
    if (noteReservedInput) {
      noteReservedInput.addEventListener("change", () => {
        this._popupNoteDraft.reserved = noteReservedInput.checked;
      });
    }
    const noteHiddenInput = this._popup.querySelector(".fbn-note-hidden-input");
    if (noteHiddenInput) {
      noteHiddenInput.addEventListener("change", () => {
        this._popupNoteDraft.hidden = noteHiddenInput.checked;
      });
    }
    const noteLostInput = this._popup.querySelector(".fbn-note-lost-input");
    if (noteLostInput) {
      noteLostInput.addEventListener("change", () => {
        this._popupNoteDraft.lost_ignore = noteLostInput.checked;
      });
    }
    const noteSaveBtn = this._popup.querySelector(".fbn-note-save");
    if (noteSaveBtn) noteSaveBtn.addEventListener("click", () => this._saveNote(host));
    const noteCancelBtn = this._popup.querySelector(".fbn-note-cancel");
    if (noteCancelBtn) noteCancelBtn.addEventListener("click", () => this._cancelNoteEdit(host));

    // Zugangsprofil (Kindersicherung): Laden, Auswahl, Übernehmen.
    const profLoad = this._popup.querySelector(".fbn-prof-load");
    if (profLoad) profLoad.addEventListener("click", () => this._loadProfiles(host));
    const profSelect = this._popup.querySelector(".fbn-prof-select");
    if (profSelect) {
      profSelect.addEventListener("change", () => {
        if (this._parental) this._parental.draftProfile = profSelect.value;
      });
    }
    const profMinutes = this._popup.querySelector(".fbn-prof-minutes");
    if (profMinutes) {
      profMinutes.addEventListener("input", () => {
        if (this._parental) this._parental.draftMinutes = profMinutes.value;
      });
    }
    const profApply = this._popup.querySelector(".fbn-prof-apply");
    if (profApply) profApply.addEventListener("click", () => this._applyProfile(host));

    // Statische IP: Eingabe, Pruefen, Uebernehmen.
    const sipOpen = this._popup.querySelector(".fbn-sip-open");
    if (sipOpen) sipOpen.addEventListener("click", () => this._staticIpOpen(host));
    const sipInput = this._popup.querySelector(".fbn-sip-input");
    if (sipInput) {
      sipInput.addEventListener("input", () => {
        if (this._staticIp) this._staticIp.draft = sipInput.value;
      });
    }
    const sipCheck = this._popup.querySelector(".fbn-sip-check");
    if (sipCheck) sipCheck.addEventListener("click", () => this._staticIpRun(host, true));
    const sipApply = this._popup.querySelector(".fbn-sip-apply");
    if (sipApply) sipApply.addEventListener("click", () => this._staticIpRun(host, false));
    const sipCancel = this._popup.querySelector(".fbn-sip-cancel");
    if (sipCancel) {
      sipCancel.addEventListener("click", () => {
        this._staticIp = null;
        this._renderPopupContent(host);
      });
    }

    // Schliessen in der Fusszeile.
    const footClose = this._popup.querySelector(".fbn-modal-close2");
    if (footClose) footClose.addEventListener("click", () => this._closePopup());
  }

  /** Bricht die Namensbearbeitung im Popup ab, ohne zu speichern. */
  _cancelNameEdit(host) {
    this._popupEditingName = false;
    this._popupNameDraft = "";
    this._renderPopupContent(host);
  }

  /**
   * Speichert den im Popup eingegebenen neuen Geraetenamen ueber den Dienst
   * ``fritzbox_netzwerk.set_device_name``. Der Coordinator fragt danach
   * selbst neu ab (siehe __init__.py); bis die Antwort da ist, zeigt das
   * Popup den eingegebenen Namen schon an, ohne die Kartendaten selbst zu
   * aendern - das naechste reguläre Update bringt den bestaetigten Stand.
   */
  _saveDeviceName(host) {
    if (!this._hass || !host.mac) return;
    const input = this._popup && this._popup.querySelector(".fbn-name-input");
    const value = (input ? input.value : this._popupNameDraft || "").trim();
    if (!value || value === host.name) {
      // Nichts zu speichern (leer oder unveraendert) - nur die Eingabe
      // schliessen, ohne die FRITZ!Box anzusprechen.
      this._cancelNameEdit(host);
      return;
    }
    if (input) input.disabled = true;
    const saveBtn = this._popup.querySelector(".fbn-name-save");
    const cancelBtn = this._popup.querySelector(".fbn-name-cancel");
    if (saveBtn) saveBtn.disabled = true;
    if (cancelBtn) cancelBtn.disabled = true;
    this._hass
      .callService("fritzbox_netzwerk", "set_device_name", {
        mac: host.mac,
        name: value,
      })
      .then(() => {
        this._popupEditingName = false;
        this._popupNameDraft = "";
        const wrap = this._popup && this._popup.querySelector(".fbn-name-edit");
        if (wrap) {
          wrap.outerHTML = `${escapeHtml(value)}<span class="fbn-namebtn fbn-name-saved" aria-hidden="true"><ha-icon icon="mdi:check"></ha-icon></span>`;
        }
        const title = this._popup && this._popup.querySelector(".fbn-modal-title");
        if (title) title.textContent = value;
      })
      .catch(() => {
        if (input) input.disabled = false;
        if (saveBtn) saveBtn.disabled = false;
        if (cancelBtn) cancelBtn.disabled = false;
        this.dispatchEvent(
          new CustomEvent("hass-notification", {
            detail: { message: this._t("act.failed") },
            bubbles: true,
            composed: true,
          })
        );
      });
  }

  _cancelNoteEdit(host) {
    this._popupEditingNote = false;
    this._popupNoteDraft = null;
    this._renderPopupContent(host);
  }

  /**
   * Speichert Etikett, Notiz und "reserviert" über den Dienst
   * ``fritzbox_netzwerk.set_device_note``. Gespeichert wird nur in Home
   * Assistant, die FRITZ!Box wird nicht angesprochen. Der Coordinator
   * aktualisiert die Hostliste sofort; bis dahin zeigt das Popup den Entwurf.
   */
  _saveNote(host) {
    if (!this._hass || !host.mac || !this._popupNoteDraft) return;
    const draft = this._popupNoteDraft;
    const buttons = this._popup.querySelectorAll(
      ".fbn-note-save, .fbn-note-cancel, .fbn-note-form input, .fbn-note-form textarea"
    );
    buttons.forEach((el) => {
      el.disabled = true;
    });
    this._hass
      .callService("fritzbox_netzwerk", "set_device_note", {
        mac: host.mac,
        label: draft.label,
        note: draft.note,
        reserved: !!draft.reserved,
        lost_ignore: !!draft.lost_ignore,
        hidden: !!draft.hidden,
      })
      .then(() => {
        this._popupEditingNote = false;
        this._popupNoteDraft = null;
        // Lokal sofort übernehmen; das nächste Sensor-Update bestätigt es.
        host.label = String(draft.label || "").trim();
        host.note = String(draft.note || "").trim();
        host.reserved = !!draft.reserved;
        host.lost_ignore = !!draft.lost_ignore;
        host.hidden = !!draft.hidden;
        if (host.lost_ignore) host.lost = false;
        this._renderPopupContent(host);
      })
      .catch(() => {
        buttons.forEach((el) => {
          el.disabled = false;
        });
        this.dispatchEvent(
          new CustomEvent("hass-notification", {
            detail: { message: this._t("act.failed") },
            bubbles: true,
            composed: true,
          })
        );
      });
  }

  /* -- Kindersicherung im Popup (Zugangsprofile) -------------------------
   *
   * Nutzt die Dienste fritzbox_netzwerk.get_access_profile / set_access_profile (Antwort per
   * ``callService(..., returnResponse)``). Nichts wird automatisch geladen: jede Abfrage meldet
   * sich an der Weboberfläche der Box an, deshalb erst auf Klick. Geschrieben wird nur über
   * „Übernehmen"; mit Minuten stellt die Integration das bisherige Profil selbst wieder her.
   */
  _parentalEnabled() {
    const state = this._stateObj();
    const attributes = (state && state.attributes) || {};
    return this._config.show_parental !== false && attributes.parental === true;
  }

  _profileName(profile) {
    return (profile && (profile.name || profile.id)) || this._t("prof.unknown");
  }

  _parentalRowsHtml(host) {
    if (!this._isAdmin() || !realMac(host) || !this._parentalEnabled()) return "";
    const t = (key, params) => escapeHtml(this._t(key, params));
    const st = this._parental && this._parental.mac === host.mac ? this._parental : null;
    const row = (inner) =>
      `<div class="fbn-drow fbn-prof-row"><div class="fbn-dt">${t("prof.title")}<br><span data-msw="parental"></span></div><div class="fbn-dd fbn-prof-box">${inner}</div></div>`;
    const warn = `<div class="fbn-prof-hint">${t("prof.warn")}</div>`;
    const loadBtn = (label) =>
      `<button class="fbn-prof-btn fbn-prof-load" type="button" title="${t("prof.load_tip")}">
         <ha-icon icon="mdi:shield-account-outline"></ha-icon>${escapeHtml(label)}</button>`;
    if (!st || st.status === "idle") return row(`${loadBtn(this._t("prof.load"))}${warn}`);
    if (st.status === "loading") return row(`<span>${t("prof.loading")}</span>`);
    if (st.status === "error") {
      return row(
        `<span class="fbn-prof-err">${t("prof.error", { error: String(st.error || "") })}</span>${loadBtn(
          this._t("prof.retry")
        )}`
      );
    }
    const saving = st.status === "saving";
    // Gleiche Namen (z. B. zwei Profile "Kinder") bekommen die ID in Klammern, damit sie unterscheidbar bleiben.
    const nameCount = {};
    (st.profiles || []).forEach((p) => {
      const n = p.name || p.id;
      nameCount[n] = (nameCount[n] || 0) + 1;
    });
    const options = (st.profiles || [])
      .map((p) => {
        const n = p.name || p.id;
        const label = nameCount[n] > 1 && p.name ? `${n} (${p.id})` : n;
        return `<option value="${escapeHtml(p.id)}"${p.id === st.draftProfile ? " selected" : ""}>${escapeHtml(
          label
        )}</option>`;
      })
      .join("");
    const current = (st.profiles || []).find((p) => p.id === st.current);
    const revert = st.revertTo
      ? `<div class="fbn-prof-hint">${t("prof.revert", {
          name: this._profileName((st.profiles || []).find((p) => p.id === st.revertTo) || { id: st.revertTo }),
          time: this._formatTime(st.revertAt),
        })}</div>`
      : "";
    return row(`
      <span class="fbn-prof-current">${t("prof.current", { name: this._profileName(current || { name: st.currentName }) })}</span>
      <div class="fbn-prof-line">
        <select class="fbn-prof-select" aria-label="${t("prof.title")}"${saving ? " disabled" : ""}>${options}</select>
        <input class="fbn-prof-minutes" type="number" min="1" max="10080" inputmode="numeric"
               placeholder="${t("prof.minutes")}" aria-label="${t("prof.minutes")}"
               value="${escapeHtml(st.draftMinutes || "")}"${saving ? " disabled" : ""}>
        <button class="fbn-prof-btn fbn-prof-apply" type="button" title="${t("prof.apply_tip")}"${saving ? " disabled" : ""}>
          <ha-icon icon="mdi:check"></ha-icon>${t("prof.apply")}</button>
      </div>
      <div class="fbn-prof-hint">${t("prof.minutes_hint")}</div>${revert}${warn}`);
  }

  _parentalNotify(message) {
    this.dispatchEvent(
      new CustomEvent("hass-notification", { detail: { message }, bubbles: true, composed: true })
    );
  }

  /** Lädt aktuelles Profil und Profilliste des Geräts (eine Anmeldung an der Box). */
  _loadProfiles(host) {
    if (!this._hass || !host.mac) return;
    const previous = this._parental && this._parental.mac === host.mac ? this._parental : {};
    this._parental = { ...previous, mac: host.mac, status: "loading" };
    this._renderPopupContent(host);
    this._hass
      .callService("fritzbox_netzwerk", "get_access_profile", { mac: host.mac }, undefined, true, true)
      .then((result) => {
        if (this._popupMac !== host.mac || !this._parental) return;
        const r = (result && result.response) || {};
        const profiles = Array.isArray(r.profile_liste) ? r.profile_liste : [];
        profiles.forEach((p) => {
          if (p && p.id && p.name) FBN_PROFILE_NAMES[p.id] = p.name;
        });
        this._parental = {
          mac: host.mac,
          status: "ready",
          profiles,
          current: r.profile || "",
          currentName: r.name || "",
          revertTo: r.zurueck_auf || "",
          revertAt: r.zurueck_um || "",
          draftProfile: r.profile || (profiles[0] && profiles[0].id) || "",
          draftMinutes: "",
        };
        this._renderPopupContent(host);
      })
      .catch((err) => this._parentalFailed(host, err));
  }

  _parentalFailed(host, err) {
    if (this._popupMac !== host.mac) return;
    this._parental = {
      ...(this._parental || {}),
      mac: host.mac,
      status: "error",
      error: String((err && (err.message || err.error)) || err || ""),
    };
    this._renderPopupContent(host);
  }

  /** Weist das gewählte Profil zu (optional nur für N Minuten) und lädt den Stand neu. */
  _applyProfile(host) {
    const st = this._parental;
    if (!this._hass || !st || st.mac !== host.mac || !st.draftProfile) return;
    const data = { mac: host.mac, profile: st.draftProfile };
    const minutes = parseInt(st.draftMinutes, 10);
    if (Number.isFinite(minutes) && minutes > 0) data.minutes = Math.min(minutes, 10080);
    const chosen = (st.profiles || []).find((p) => p.id === st.draftProfile);
    this._parental = { ...st, status: "saving" };
    this._renderPopupContent(host);
    this._hass
      .callService("fritzbox_netzwerk", "set_access_profile", data, undefined, true, true)
      .then(() => {
        this._parentalNotify(this._t("prof.saved", { name: this._profileName(chosen) }));
        if (this._popupMac === host.mac) this._loadProfiles(host);
      })
      .catch((err) => {
        if (this._popupMac !== host.mac) return;
        this._parental = { ...st, status: "ready" };
        this._parentalFailed(host, err);
      });
  }

  /* -- Statische IP im Popup (experimentell) -----------------------------
   *
   * Nutzt fritzbox_netzwerk.set_static_ip. "Pruefen" ruft den Dienst mit dry_run auf (prueft
   * Doppelvergabe, schreibt nichts); "Uebernehmen" schreibt und braucht die Option der Integration.
   */
  _staticIpRowsHtml(host) {
    if (!this._hass || !this._isAdmin() || !realMac(host) || this._config.show_static_ip === false) return "";
    const t = (key, params) => escapeHtml(this._t(key, params));
    const st = this._staticIp && this._staticIp.mac === host.mac ? this._staticIp : null;
    // 2.1.0 (Issue #38): Die Zeile erscheint wieder für JEDES Gerät. In 2.0.2 war sie bei
    // Geräten mit fester IP ausgeblendet worden - dann ließ sich eine bereits festgelegte
    // Adresse nicht mehr ändern. Hat das Gerät schon eine feste IP (Box-Angabe), heißt der
    // Knopf "Ändern", sonst "Festlegen"; der Dienst selbst behandelt beides gleich.
    const alreadyFixed = host.ip_class === "fixed" && !host.reserved;
    const row = (inner) =>
      `<div class="fbn-drow fbn-prof-row"><div class="fbn-dt">${t("sip.title")}<br><span data-msw="${alreadyFixed ? "change_ip" : "static_ip"}"></span></div><div class="fbn-dd fbn-prof-box">${inner}</div></div>`;
    const warn = alreadyFixed ? "" : `<div class="fbn-prof-hint">${t("sip.warn")}</div>`;
    if (!st) {
      const current = alreadyFixed && host.ip
        ? `<div class="fbn-prof-current">${t("sip.current", { ip: host.ip })}</div>`
        : "";
      return row(
        `${current}<button class="fbn-prof-btn fbn-sip-open" type="button" title="${t(alreadyFixed ? "sip.change_tip" : "sip.open_tip")}">
           <ha-icon icon="mdi:ip-network-outline"></ha-icon>${t(alreadyFixed ? "sip.change" : "sip.open")}</button>${warn}`
      );
    }
    const busy = st.status === "busy";
    const stateObj = this._stateObj();
    const enabled = !!(stateObj && stateObj.attributes && stateObj.attributes.static_ip === true);
    let msg = "";
    if (busy) msg = `<div class="fbn-prof-hint">${t("sip.busy")}</div>`;
    else if (st.status === "error") msg = `<div class="fbn-prof-err">${t("sip.error", { error: String(st.error || "") })}</div>`;
    else if (st.status === "checked" || st.status === "saved") {
      const text = st.status === "saved" ? t("sip.saved", { ip: st.ip }) : t("sip.ok_check", { ip: st.ip });
      const warns = (st.warnings || []).map((w) => `<div class="fbn-prof-hint">${escapeHtml(w)}</div>`).join("");
      msg = `<div class="fbn-prof-current">${text}</div>${warns}<div class="fbn-prof-hint">${t("sip.restart")}</div>`;
    }
    const off = enabled ? "" : `<div class="fbn-prof-hint">${t("sip.off")}</div>`;
    const dis = busy ? " disabled" : "";
    return row(`
      <div class="fbn-prof-line">
        <input class="fbn-sip-input fbn-prof-minutes" type="text" inputmode="decimal" maxlength="15"
               placeholder="${t("sip.placeholder")}" aria-label="${t("sip.title")}"
               value="${escapeHtml(st.draft || "")}"${dis}>
        <button class="fbn-prof-btn fbn-sip-check" type="button"${dis}>
          <ha-icon icon="mdi:shield-search"></ha-icon>${t("sip.check")}</button>
        <button class="fbn-prof-btn fbn-sip-apply" type="button"${busy || !enabled ? " disabled" : ""}>
          <ha-icon icon="mdi:check"></ha-icon>${t("sip.apply")}</button>
        <button class="fbn-prof-btn fbn-sip-cancel" type="button"${dis}>
          <ha-icon icon="mdi:close"></ha-icon>${t("sip.cancel")}</button>
      </div>${msg}${off}${warn}`);
  }

  _staticIpOpen(host) {
    this._staticIp = { mac: host.mac, status: "edit", draft: host.ip || "" };
    this._renderPopupContent(host);
  }

  _staticIpRun(host, dryRun) {
    const st = this._staticIp;
    const ip = ((st && st.draft) || "").trim();
    if (!this._hass || !st || st.mac !== host.mac || !ip) return;
    this._staticIp = { ...st, status: "busy" };
    this._renderPopupContent(host);
    this._hass
      .callService("fritzbox_netzwerk", "set_static_ip", { mac: host.mac, ip, dry_run: dryRun }, undefined, true, true)
      .then((result) => {
        if (this._popupMac !== host.mac) return;
        const r = (result && result.response) || {};
        this._staticIp = {
          mac: host.mac,
          draft: ip,
          ip: r.ip || ip,
          warnings: Array.isArray(r.warnings) ? r.warnings : [],
          status: dryRun ? "checked" : "saved",
        };
        this._renderPopupContent(host);
      })
      .catch((err) => {
        if (this._popupMac !== host.mac) return;
        this._staticIp = {
          mac: host.mac,
          draft: ip,
          status: "error",
          error: String((err && (err.message || err.error)) || err || ""),
        };
        this._renderPopupContent(host);
      });
  }

  /** Etikett-, Notiz- und Reserviert-Zeilen des Popups (Idee 3). */
  _noteRowsHtml(host) {
    if (!this._hass) return "";
    const t = (key) => escapeHtml(this._t(key));
    if (this._popupEditingNote && this._popupNoteDraft) {
      const d = this._popupNoteDraft;
      return `
        <div class="fbn-drow fbn-note-form">
          <div class="fbn-dt">${t("field.label")} / ${t("field.note")}</div>
          <div class="fbn-dd fbn-note-fields">
            <input class="fbn-note-label-input" type="text" maxlength="40"
                   value="${escapeHtml(d.label)}" placeholder="${t("note.label_placeholder")}"
                   aria-label="${t("field.label")}">
            <textarea class="fbn-note-text-input" rows="3" maxlength="500"
                      placeholder="${t("note.text_placeholder")}"
                      aria-label="${t("field.note")}">${escapeHtml(d.note)}</textarea>
            <label class="fbn-note-reserved">
              <input class="fbn-note-reserved-input" type="checkbox"${d.reserved ? " checked" : ""}>
              <span>${t("note.reserved")}</span>
            </label>
            <div class="fbn-note-hint">${t("note.reserved_hint")}</div>
            ${
              this._lostEnabled()
                ? `<label class="fbn-note-reserved">
              <input class="fbn-note-lost-input" type="checkbox"${d.lost_ignore ? " checked" : ""}>
              <span>${t("note.lost_ignore")}</span>
            </label>`
                : ""
            }
            <label class="fbn-note-reserved">
              <input class="fbn-note-hidden-input" type="checkbox"${d.hidden ? " checked" : ""}>
              <span>${t("note.hidden")}</span>
            </label>
            <div class="fbn-note-hint">${t("note.hidden_hint")}</div>
            <div class="fbn-note-actions">
              <button class="fbn-namebtn fbn-note-save" type="button"
                      title="${t("btn.save")}" aria-label="${t("btn.save")}">
                <ha-icon icon="mdi:check"></ha-icon></button>
              <button class="fbn-namebtn fbn-note-cancel" type="button"
                      title="${t("btn.cancel")}" aria-label="${t("btn.cancel")}">
                <ha-icon icon="mdi:close"></ha-icon></button>
            </div>
          </div>
        </div>`;
    }
    const edit = this._isAdmin()
      ? `<button class="fbn-namebtn fbn-note-edit-btn" type="button"
        title="${t("btn.edit_note")}" aria-label="${t("btn.edit_note")}">
        <ha-icon icon="mdi:pencil"></ha-icon></button>`
      : "";
    const label = host.label
      ? `<span class="fbn-label-chip">${escapeHtml(host.label)}</span>`
      : "—";
    const note = host.note
      ? `<span class="fbn-note-full">${escapeHtml(host.note)}</span>`
      : "—";
    const reserved = host.reserved
      ? `<div class="fbn-drow"><div class="fbn-dt">${t("field.reserved")}</div><div class="fbn-dd">${t(
          "note.reserved_yes"
        )}</div></div>`
      : "";
    const lostIgnore = host.lost_ignore
      ? `<div class="fbn-drow"><div class="fbn-dt">${t("field.lost_ignore")}</div><div class="fbn-dd">${t(
          "note.lost_ignore_yes"
        )}</div></div>`
      : "";
    const hiddenRow = host.hidden
      ? `<div class="fbn-drow"><div class="fbn-dt">${t("field.hidden")}</div><div class="fbn-dd">${t(
          "note.hidden_yes"
        )}</div></div>`
      : "";
    return `
      <div class="fbn-drow"><div class="fbn-dt">${t("field.label")}</div><div class="fbn-dd">${label}${edit}</div></div>
      <div class="fbn-drow"><div class="fbn-dt">${t("field.note")}</div><div class="fbn-dd">${note}</div></div>
      ${reserved}${lostIgnore}${hiddenRow}`;
  }

  /**
   * HTML fuer die Namenszeile im Popup: reiner Text, wenn die FRITZ!Box den
   * Namen nicht ueber TR-064 aendern laesst (``name_writeable``); sonst Text
   * mit Stift-Knopf, bzw. - waehrend der Bearbeitung - ein Eingabefeld mit
   * Speichern/Abbrechen.
   */
  _nameFieldHtml(host) {
    if (!host.name_writeable || host.mac_synthetic || !this._isAdmin()) return escapeHtml(host.name);
    if (this._popupEditingName) {
      return `
        <span class="fbn-name-edit">
          <input class="fbn-name-input" type="text"
                 value="${escapeHtml(this._popupNameDraft)}" maxlength="64"
                 aria-label="${escapeHtml(this._t("field.name"))}">
          <button class="fbn-namebtn fbn-name-save" type="button"
                  title="${escapeHtml(this._t("btn.save"))}"
                  aria-label="${escapeHtml(this._t("btn.save"))}">
            <ha-icon icon="mdi:check"></ha-icon>
          </button>
          <button class="fbn-namebtn fbn-name-cancel" type="button"
                  title="${escapeHtml(this._t("btn.cancel"))}"
                  aria-label="${escapeHtml(this._t("btn.cancel"))}">
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </span>`;
    }
    return `${escapeHtml(host.name)}<button class="fbn-namebtn fbn-name-edit-btn" type="button"
              title="${escapeHtml(this._t("btn.rename"))}"
              aria-label="${escapeHtml(this._t("btn.rename"))}">
              <ha-icon icon="mdi:pencil"></ha-icon></button>`;
  }

  /** Definitionsliste aller Felder eines Geraets. */
  _popupRows(host) {
    const rows = [];
    const add = (label, value, options) => {
      const opts = options || {};
      const shown =
        value === null || value === undefined || value === "" ? "—" : value;
      const copy =
        opts.copy && shown !== "—"
          ? `<button class="fbn-copy" type="button" data-copy="${escapeHtml(
              opts.copy
            )}" aria-label="${escapeHtml(this._t('copy.aria', { label }))}"><ha-icon icon="mdi:content-copy"></ha-icon></button>`
          : "";
      rows.push(`
        <div class="fbn-drow">
          <div class="fbn-dt">${escapeHtml(label)}</div>
          <div class="fbn-dd${opts.mono ? " fbn-mono" : ""}">${shown}${copy}</div>
        </div>`);
    };

    add(this._t("field.name"), this._nameFieldHtml(host));
    const noteRows = this._noteRowsHtml(host);
    if (noteRows) rows.push(noteRows);
    const photoRow = this._photoRowHtml(host);
    if (photoRow) rows.push(photoRow);
    const parentalRows = this._parentalRowsHtml(host);
    if (parentalRows) rows.push(parentalRows);
    const staticIpRows = this._staticIpRowsHtml(host);
    if (staticIpRows) rows.push(staticIpRows);
    add(this._t("col.ip"), escapeHtml(host.ip), { mono: true, copy: host.ip });
    if (realMac(host)) {
      add(this._t("col.mac"), escapeHtml(host.mac), { mono: true, copy: host.mac });
    } else {
      add(this._t("col.mac"), "—", {});
    }
    add(
      this._t("field.vendor"),
      host.vendor
        ? escapeHtml(host.vendor)
        : host.mac_random
        ? `<span title="${escapeHtml(this._t("vendor.random_tip"))}">${escapeHtml(
            this._t("vendor.random")
          )}</span>`
        : ""
    );
    add(this._t("col.connection"), escapeHtml(this._connLabel(host)));
    if (host.band) add(this._t("field.band"), escapeHtml(this._bandLabel(host)));
    if (host.connected_via || host.via_id) {
      const rate = host.link_mbit ? ` (${formatSpeed(host.link_mbit)})` : "";
      add(this._t("field.connected_via"), escapeHtml(this._viaName(host) + rate));
    }
    if (host.wifi) add(this._t("field.quality"), escapeHtml(this._qualityText(host.wifi)));
    // 2.4.0 (Issue #51): Signalstärke und getrennte Raten aus der Mesh-Liste, auch hinter Repeatern.
    if (host.link_signal_dbm != null) {
      add(this._t("field.signal_dbm"), `${escapeHtml(`${host.link_signal_dbm} dBm`)}${this._expLine("link_signal")}`);
    }
    if (host.link_tx_mbit || host.link_rx_mbit) {
      const fmt = (v) => (v ? formatSpeed(v) : "–");
      add(this._t("field.link_rates"), escapeHtml(this._t("field.link_rates_v", { tx: fmt(host.link_tx_mbit), rx: fmt(host.link_rx_mbit) })));
    }
    if (host.port) add(this._t("field.port"), escapeHtml(host.port));
    const assignRows = this._assignRowsHtml(host);
    if (assignRows) rows.push(assignRows);
    add(
      this._t("field.status"),
      host.active ? this._t("state.connected") : this._t("state.disconnected")
    );

    let ipType = "—";
    if (host.ip_class === "fixed") {
      ipType = this._t("iptype.fixed");
    } else if (host.ip_class === "dynamic") {
      const lease = formatLease(host.lease_time_remaining);
      const dyn = this._t("iptype.dynamic");
      ipType = lease ? `${dyn} (${escapeHtml(lease)})` : dyn;
    } else if (host.ip_class === "none") {
      ipType = this._t("iptype.noip");
    }
    add(this._t("field.ip_type"), ipType);

    add(this._t("field.speed"), host.active ? escapeHtml(formatSpeed(host.speed)) : "—");
    add(this._t("field.wan"), host.blocked ? this._t("wan.blocked") : this._t("wan.allowed"));
    if (host.filter_profile) add(this._t("field.filter_profile"), escapeHtml(fbnProfileLabel(host.filter_profile)));
    add(this._t("field.update"), host.update_available ? this._t("upd.available") : this._t("upd.none"));
    if (host.model) add(this._t("field.model"), escapeHtml(host.model));
    add(
      this._t("field.type"),
      escapeHtml(host.device_class_user || host.device_class || "")
    );
    if (host.host_name && host.host_name !== host.name) {
      add(this._t("field.hostname"), escapeHtml(host.host_name));
    }

    const flags = [];
    if (host.guest) flags.push(this._t("badge.guest"));
    if (host.vpn) flags.push(this._t("badge.vpn"));
    if (host.priority) flags.push(this._t("badge.priority"));
    if (host.meshable) flags.push(this._t("badge.mesh"));
    if (flags.length) add(this._t("field.features"), escapeHtml(flags.join(", ")) + (host.vpn || host.mac_synthetic ? this._expLine("vpn_peers") : ""));

    add(
      this._t("field.ha"),
      host.ha_name ? escapeHtml(host.ha_name) : ""
    );

    add(
      this._t("field.last_seen"),
      host.active ? this._t("state.now_online") : escapeHtml(formatLastSeen(host.last_seen, this._lang()))
    );
    if (host.lost) {
      add(
        this._t("field.lost"),
        escapeHtml(
          host.lost_days != null ? this._t("lost.since", { n: host.lost_days }) : this._t("badge.lost")
        )
      );
    }

    if (host.traffic_week !== undefined && host.traffic_week !== null) {
      add(
        this._t("field.traffic"),
        `${escapeHtml(formatBytes(host.traffic_week))} (↓ ${escapeHtml(formatBytes(host.traffic_week_down))} · ↑ ${escapeHtml(formatBytes(host.traffic_week_up))})`
      );
      add(this._t("field.traffic_today"), escapeHtml(formatBytes(host.traffic_today)) + this._expLine("data_usage"));
      const days = Array.isArray(host.traffic_days) ? host.traffic_days.map((v) => Number(v) || 0) : [];
      const top = Math.max(0, ...days);
      if (days.length && top > 0) {
        const bars = days
          .map(
            (v, i) =>
              `<i style="height:${Math.max(v > 0 ? 6 : 0, Math.round((v / top) * 100))}%" title="${escapeHtml(this._t("tip.traffic_day", { n: days.length - 1 - i, v: formatBytes(v) }))}"></i>`
          )
          .join("");
        add(this._t("field.traffic_days"), `<span class="fbn-traffic-days">${bars}</span>`);
      }
    }

    // Device Tracker: immer als eigene Zeile - mit dem echten
    // Zustand der Tracker-Entitaet und einem Hinweis, falls es (noch) keinen
    // gibt. Vorher fehlte die Zeile kommentarlos, wenn die Entitaet nicht
    // gefunden wurde - und gefunden wurde bis 1.5.1 nie eine (siehe
    // sensor.py:_trackers_attribute).
    const tracker = this._trackerInfo(host);
    let trackerValue;
    if (tracker.mode === "off") {
      trackerValue = `<span class="fbn-tracker-off" title="${escapeHtml(
        this._t("tracker.off_hint")
      )}">${escapeHtml(this._t("tracker.off"))}</span>`;
    } else if (tracker.mode === "none") {
      trackerValue = "—";
    } else {
      const labels = {
        home: "tracker.home",
        away: "tracker.away",
        disabled: "tracker.disabled",
        unknown: "tracker.unknown",
      };
      const title =
        tracker.mode === "disabled"
          ? this._t("tracker.disabled_hint")
          : this._t("tracker.open");
      trackerValue = `<a class="fbn-tracker-link" href="#" data-entity="${escapeHtml(
        tracker.entity
      )}" title="${escapeHtml(title)}">${escapeHtml(
        this._t(labels[tracker.mode])
      )}</a>`;
    }
    add(this._t("field.tracker"), trackerValue + (tracker.mode !== "off" ? this._expLine("tracker_filter") : ""));

    return rows.join("");
  }

  /**
   * Ermittelt Entity und Zustand des Anwesenheits-Trackers eines Geraets.
   *
   * Rueckgabe: { mode, entity }, wobei mode einen der folgenden Faelle
   * beschreibt:
   *   "off"      - Device Tracker in den Integrationseinstellungen aus
   *                (die Integration liefert dann gar keine Zuordnung),
   *   "none"     - Tracker aktiv, aber fuer dieses Geraet keine Entity,
   *   "disabled" - Entity vorhanden, aber ohne Zustand (in Home Assistant
   *                deaktiviert),
   *   "home" / "away" / "unknown" - Zustand der Entity.
   */
  _trackerInfo(host) {
    const state = this._stateObj();
    const trackers =
      state && state.attributes ? state.attributes.trackers : null;
    if (!trackers) return { mode: "off", entity: null };
    const key = String(host.mac || "").replace(/[^a-z0-9]/gi, "").toLowerCase();
    const entity = trackers[key] || null;
    if (!entity) return { mode: "none", entity: null };
    const obj =
      this._hass && this._hass.states ? this._hass.states[entity] : null;
    // Deaktivierte Entitaeten stehen in der Registry (und damit in der
    // Zuordnung), haben aber kein Zustandsobjekt.
    if (!obj) return { mode: "disabled", entity };
    if (obj.state === "home") return { mode: "home", entity };
    if (obj.state === "not_home") return { mode: "away", entity };
    return { mode: "unknown", entity };
  }

  /** Fusszeile des Popups mit den moeglichen Aktionen. */
  _popupButtons(host) {
    const buttons = [];
    const url = this._config.ip_opens_web
      ? webUrl(host, this._config.ip_web_fallback)
      : "";
    if (url) {
      buttons.push(
        `<a class="fbn-btn fbn-act-web" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"><ha-icon icon="mdi:open-in-new"></ha-icon>${escapeHtml(this._t("btn.web"))}</a>`
      );
    }
    if (host.ha_device_id) {
      buttons.push(
        `<button class="fbn-btn fbn-act-ha" type="button"><ha-icon icon="mdi:open-in-new"></ha-icon>${escapeHtml(this._t("btn.ha"))}</button>`
      );
    }
    // Internetzugang sperren/freigeben - nur mit Home Assistant (Dienstaufruf)
    // und bekannter MAC. Beschriftung richtet sich nach dem aktuellen Zustand.
    if (this._isAdmin() && realMac(host)) {
      const label = host.blocked ? this._t("btn.unblock") : this._t("btn.block");
      const icon = host.blocked ? "mdi:web" : "mdi:web-off";
      buttons.push(
        `<button class="fbn-btn fbn-act-inet" type="button" data-blocked="${
          host.blocked ? "1" : "0"
        }"><ha-icon icon="${icon}"></ha-icon>${escapeHtml(label)}</button>`
      );
    }
    // Aufwecken nur anbieten, wenn das Geraet gerade nicht verbunden ist
    // und Home Assistant fuer den Dienstaufruf bereitsteht.
    if (!host.active && this._isAdmin() && realMac(host)) {
      buttons.push(
        `<button class="fbn-btn fbn-act-wol" type="button"><ha-icon icon="mdi:power"></ha-icon>${escapeHtml(this._t("btn.wol"))}</button>`
      );
    }
    buttons.push(
      `<button class="fbn-btn fbn-btn-primary fbn-modal-close2" type="button">${escapeHtml(this._t("btn.close"))}</button>`
    );
    return buttons.join("");
  }

  /**
   * Kopiert einen Wert in die Zwischenablage und meldet das Ergebnis mit
   * einer Einblendung von Home Assistant ("hass-notification").
   * Liefert ein Promise<boolean>.
   */
  async _copyValue(value) {
    // Ein offenes Popup ist modal: der Hilfsknoten muss darin liegen, damit
    // der Fokus dort bleibt.
    const ok = await copyToClipboard(value, this._popup || document.body);
    this.dispatchEvent(
      new CustomEvent("hass-notification", {
        detail: { message: ok ? this._t("copy.done", { value }) : this._t("copy.failed") },
        bubbles: true,
        composed: true,
      })
    );
    return ok;
  }

  /** Kopier-Knopf im Popup: Symbol wechselt kurz auf Haken bzw. Kreuz. */
  async _copy(value, button) {
    const ok = await this._copyValue(value);
    const icon = button.querySelector("ha-icon");
    if (!icon) return;
    icon.setAttribute("icon", ok ? "mdi:check" : "mdi:close");
    setTimeout(() => icon.setAttribute("icon", "mdi:content-copy"), 1200);
  }

  /** Klick auf eine MAC-Adresse in der Tabelle: kopieren, kurz markieren. */
  async _copyFromCell(cell) {
    const ok = await this._copyValue(cell.dataset.copy || "");
    const cls = ok ? "fbn-copy-ok" : "fbn-copy-fail";
    cell.classList.add(cls);
    setTimeout(() => cell.classList.remove(cls), 1200);
  }

  /** Ruft den Wake-on-LAN-Dienst der Integration auf. */
  _wakeDevice(host, button) {
    if (!this._hass || !realMac(host)) return;
    button.disabled = true;
    const label = button;
    this._hass
      .callService("fritzbox_netzwerk", "wake_on_lan", { mac: host.mac })
      .then(() => {
        label.innerHTML = `<ha-icon icon="mdi:check"></ha-icon>${escapeHtml(this._t("act.wol_sent"))}`;
      })
      .catch(() => {
        label.disabled = false;
        label.innerHTML = `<ha-icon icon="mdi:alert"></ha-icon>${escapeHtml(this._t("act.failed"))}`;
      });
  }

  /** Ruft den Internet-Sperr-Dienst auf und dreht den Zustand um. */
  _setInternet(host, button) {
    if (!this._hass || !realMac(host)) return;
    const willBlock = button.dataset.blocked !== "1";
    button.disabled = true;
    button.innerHTML =
      '<ha-icon icon="mdi:progress-clock"></ha-icon>' +
      escapeHtml(willBlock ? this._t("act.blocking") : this._t("act.unblocking"));
    this._hass
      .callService("fritzbox_netzwerk", "set_internet_access", {
        mac: host.mac,
        blocked: willBlock,
      })
      .then(() => {
        button.innerHTML =
          '<ha-icon icon="mdi:check"></ha-icon>' +
          escapeHtml(willBlock ? this._t("act.blocked") : this._t("act.unblocked"));
        // Der Coordinator aktualisiert danach; beim nächsten Datenupdate
        // baut _refreshPopup() den Knopf mit dem neuen Zustand neu.
      })
      .catch(() => {
        button.disabled = false;
        button.innerHTML = `<ha-icon icon="mdi:alert"></ha-icon>${escapeHtml(this._t("act.failed"))}`;
      });
  }

  /** Schliesst das Popup und raeumt Listener und Fokus auf. */
  /* -- Mesh-Zuordnung per Drag & Drop, Geräte-Fotos (2.2.0) --------------------------- */

  _isAdmin() {
    const user = this._hass && this._hass.user;
    return !!(user && user.is_admin);
  }

  _entryId() {
    const state = this._stateObj();
    return String((state && state.attributes && state.attributes.entry_id) || "");
  }

  _notify(message) {
    this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message }, bubbles: true, composed: true }));
  }

  _errText(err) {
    const text = err && (err.message || (typeof err === "string" ? err : ""));
    return text ? `${this._t("act.failed")}: ${text}` : this._t("act.failed");
  }

  _serviceData(data) {
    const entry = this._entryId();
    return entry ? { ...data, config_entry: entry } : data;
  }

  /** Die Station selbst und alles, was unter ihr hängt (diese Ziele sind beim Ziehen gesperrt). */
  _meshDescendants(ref) {
    const out = new Set([ref]);
    const model = this._meshModel;
    if (!model) return out;
    let grew = true;
    while (grew) {
      grew = false;
      for (const hub of model.hubs) {
        if (!out.has(hub.ref) && hub.parentRef && out.has(hub.parentRef)) {
          out.add(hub.ref);
          grew = true;
        }
      }
    }
    return out;
  }

  /** Hängt ein Gerät unter eine Station; leeres ``parentRef`` = wieder automatisch. */
  _meshAssign(childRef, parentRef) {
    if (!this._hass || !childRef) return Promise.resolve(false);
    return this._hass
      .callService("fritzbox_netzwerk", "set_mesh_parent", this._serviceData({ child: childRef, parent: parentRef || "" }))
      .then(() => {
        this._notify(this._t("mm.assigned"));
        this._meshSig = "";
        return true;
      })
      .catch((err) => {
        this._notify(this._errText(err));
        return false;
      });
  }

  _meshResetAll() {
    if (!this._hass) return;
    if (typeof confirm === "function" && !confirm(this._t("mm.reset_confirm"))) return;
    this._hass
      .callService("fritzbox_netzwerk", "reset_mesh_topology", this._serviceData({}))
      .then(() => {
        this._notify(this._t("mm.reset_done"));
        this._meshSig = "";
      })
      .catch((err) => this._notify(this._errText(err)));
  }

  _meshEditBar(edit) {
    if (!this._isAdmin()) return "";
    const t = (key) => escapeHtml(this._t(key));
    return `<div class="fbn-mm-edit">
      <button class="fbn-ctl-btn${edit ? " fbn-mm-edit-on" : ""}" type="button" data-mme="toggle" aria-pressed="${edit ? "true" : "false"}"><ha-icon icon="${edit ? "mdi:check" : "mdi:cursor-move"}"></ha-icon>${t(edit ? "mm.edit_done" : "mm.edit")}</button>
      ${edit ? `<button class="fbn-ctl-btn" type="button" data-mme="reset"><ha-icon icon="mdi:restore"></ha-icon>${t("mm.reset_all")}</button>` : ""}
      <span data-msw="mesh_assign"></span>
    </div>${edit ? `<p class="fbn-om-hint">${t("mm.edit_hint")}</p>` : ""}`;
  }

  /**
   * Bearbeiten-Modus: Stationen und Geräte mit gedrückter Maustaste auf eine andere Station ziehen
   * (Touch: kurz halten, dann ziehen). Einmalig je Karte verkabelt.
   */
  _bindMeshDnd(box) {
    if (box.dataset.dndBound) return;
    box.dataset.dndBound = "1";
    box.addEventListener("click", (event) => {
      const button = event.target.closest && event.target.closest("[data-mme]");
      if (!button) return;
      if (button.getAttribute("data-mme") === "toggle") {
        this._meshEdit = !this._meshEdit;
        this._meshSig = "";
        this._renderMeshMap();
      } else if (button.getAttribute("data-mme") === "reset") {
        this._meshResetAll();
      }
    });
    // Capture: noch vor dem Verschieben der Karte (Maus), das sonst gleichzeitig starten würde.
    box.addEventListener("pointerdown", (event) => this._dndStart(event, box), true);
    box.addEventListener("contextmenu", (event) => {
      if (this._dnd) event.preventDefault();
    });
  }

  _dndStart(event, box) {
    if (!this._meshEdit || !this._isAdmin() || this._dnd) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const src = event.target.closest && event.target.closest("[data-dragref]");
    if (!src || !box.contains(src)) return;
    const touch = event.pointerType !== "mouse";
    const dnd = {
      id: event.pointerId,
      box,
      src,
      ref: src.getAttribute("data-dragref"),
      name: src.getAttribute("data-dragname") || "",
      x: event.clientX,
      y: event.clientY,
      x0: event.clientX,
      y0: event.clientY,
      touch,
      active: false,
      timer: null,
      ghost: null,
      cands: [],
      over: null,
    };
    this._dnd = dnd;
    if (!touch) event.stopImmediatePropagation();
    dnd.onMove = (e) => this._dndMove(e);
    dnd.onUp = (e) => this._dndEnd(e, true);
    dnd.onCancel = (e) => this._dndEnd(e, false);
    dnd.onKey = (e) => {
      if (e.key === "Escape") this._dndEnd(e, false);
    };
    dnd.onTouch = (e) => {
      if (dnd.active && e.cancelable) e.preventDefault();
    };
    window.addEventListener("pointermove", dnd.onMove);
    window.addEventListener("pointerup", dnd.onUp);
    window.addEventListener("pointercancel", dnd.onCancel);
    window.addEventListener("keydown", dnd.onKey, true);
    window.addEventListener("touchmove", dnd.onTouch, { passive: false });
    if (touch) {
      dnd.timer = setTimeout(() => {
        if (this._dnd === dnd && !dnd.active) this._dndActivate();
      }, 350);
    }
  }

  _dndActivate() {
    const dnd = this._dnd;
    if (!dnd || dnd.active) return;
    dnd.active = true;
    const blocked = this._meshDescendants(dnd.ref);
    dnd.cands = [...dnd.box.querySelectorAll("[data-droppref]")].filter((el) => !blocked.has(el.getAttribute("data-droppref")));
    for (const el of dnd.cands) el.classList.add("fbn-mm-drop-cand");
    dnd.src.classList.add("fbn-mm-dragsrc");
    const ghost = document.createElement("div");
    ghost.className = "fbn-mm-ghost";
    ghost.textContent = dnd.name || dnd.ref;
    ghost.style.cssText =
      "position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;padding:6px 12px;border-radius:12px;" +
      "background:var(--primary-color,#03a9f4);color:#fff;font:600 13px/1.2 sans-serif;max-width:240px;" +
      "white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 4px 14px rgba(0,0,0,.35);opacity:.92";
    document.body.appendChild(ghost);
    dnd.ghost = ghost;
    this._dndUpdate();
    if (dnd.touch && typeof navigator !== "undefined" && navigator.vibrate) {
      try {
        navigator.vibrate(15);
      } catch (_e) {
        /* ohne Vibration */
      }
    }
  }

  /** Geisterbild nachführen und die Station unter dem Zeiger hervorheben. */
  _dndUpdate() {
    const dnd = this._dnd;
    if (!dnd || !dnd.active) return;
    if (dnd.ghost) dnd.ghost.style.transform = `translate(${Math.round(dnd.x + 14)}px, ${Math.round(dnd.y + 14)}px)`;
    let best = null;
    let bestArea = Infinity;
    for (const el of dnd.cands) {
      const r = el.getBoundingClientRect();
      if (dnd.x >= r.left && dnd.x <= r.right && dnd.y >= r.top && dnd.y <= r.bottom) {
        const area = Math.max(1, r.width * r.height);
        if (area < bestArea) {
          best = el;
          bestArea = area;
        }
      }
    }
    if (best !== dnd.over) {
      if (dnd.over) dnd.over.classList.remove("fbn-mm-drop-ok");
      if (best) best.classList.add("fbn-mm-drop-ok");
      dnd.over = best;
    }
  }

  _dndMove(event) {
    const dnd = this._dnd;
    if (!dnd || event.pointerId !== dnd.id) return;
    dnd.x = event.clientX;
    dnd.y = event.clientY;
    const dist = Math.hypot(dnd.x - dnd.x0, dnd.y - dnd.y0);
    if (!dnd.active) {
      if (dnd.touch) {
        // Vor Ablauf des langen Drückens bewegt: der Finger will scrollen, nicht ziehen.
        if (dist > 8) this._dndEnd(event, false);
        return;
      }
      if (dist < 4) return;
      this._dndActivate();
    }
    this._dndUpdate();
    if (event.cancelable) event.preventDefault();
  }

  _dndEnd(event, drop) {
    const dnd = this._dnd;
    if (!dnd) return;
    if (event && event.pointerId !== undefined && event.pointerId !== dnd.id && event.type && event.type.startsWith("pointer")) return;
    this._dnd = null;
    if (dnd.timer) clearTimeout(dnd.timer);
    window.removeEventListener("pointermove", dnd.onMove);
    window.removeEventListener("pointerup", dnd.onUp);
    window.removeEventListener("pointercancel", dnd.onCancel);
    window.removeEventListener("keydown", dnd.onKey, true);
    window.removeEventListener("touchmove", dnd.onTouch, { passive: false });
    if (!dnd.active) return;
    this._meshDragEndedAt = Date.now();
    const target = drop ? dnd.over : null;
    const targetRef = target ? target.getAttribute("data-droppref") : "";
    for (const el of dnd.cands) el.classList.remove("fbn-mm-drop-cand", "fbn-mm-drop-ok");
    dnd.src.classList.remove("fbn-mm-dragsrc");
    if (dnd.ghost && dnd.ghost.parentNode) dnd.ghost.parentNode.removeChild(dnd.ghost);
    this._meshSig = "";
    if (targetRef) this._meshAssign(dnd.ref, targetRef).then(() => this._renderMeshMap());
    else this._renderMeshMap();
  }

  /** Popup: Zuordnung zu einer Station (Alternative zum Ziehen) und "als Zwischenstation behandeln". */
  _assignInfo(host) {
    // 2.3.3 (#46): auch ohne Mesh-Karte (noch keine Station) muss sich die erste anlegen lassen.
    const model = this._meshModel || {
      rootIp: "",
      clientHub: new Map(),
      hubs: [{ ref: "box", name: "FRITZ!Box", macKey: "", parentRef: "", manual: false, isBox: true }],
    };
    if (!this._isAdmin() || !realMac(host)) return null;
    if (!this._meshModel && (host.repeater || host.is_repeater)) return null;
    if (host.ip && model.rootIp && host.ip === model.rootIp) return null;
    const key = macKeyOf(host.mac);
    const own = model.hubs.find((h) => h.macKey && h.macKey === key) || null;
    const childRef = own ? own.ref : key;
    const blocked = this._meshDescendants(own ? own.ref : "\u0000");
    const options = model.hubs.filter((h) => !blocked.has(h.ref));
    const current = host.manual_parent ? (own ? own.parentRef : model.clientHub.get(key)) || "" : "";
    return { key, own, childRef, options, current };
  }

  _assignRowsHtml(host) {
    const info = this._assignInfo(host);
    if (!info) return "";
    const t = (key) => escapeHtml(this._t(key));
    const opts = info.options
      .map(
        (h) =>
          `<option value="${escapeHtml(h.ref)}"${h.ref === info.current ? " selected" : ""}>${escapeHtml(h.name || h.ref)}</option>`
      )
      .join("");
    // 2.3.6: Auch ein laut FRITZ!Box erkannter Switch hat den Haken - abwählen heißt "kein Switch".
    const auto = !!(info.own && info.own.autoSwitch);
    const checked = !!(info.own && (info.own.manual || auto));
    const hubHint = auto ? t("assign.auto_hub_hint") : host.not_hub ? t("assign.not_hub_hint") : t("assign.hub_hint");
    const hubBox =
      !info.own || info.own.manual || auto
        ? `<label class="fbn-note-reserved"><input class="fbn-assign-hub" type="checkbox"${checked ? " checked" : ""}><span>${t("assign.hub")}</span></label>
           <div class="fbn-hint">${hubHint}</div>${auto || host.not_hub ? `<span data-msw="switch_detection"></span>` : ""}`
        : `<div class="fbn-hint">${t("assign.is_hub")}</div>`;
    // 2.4.0: Eine Station lässt sich zum WLAN-Access-Point erklären (z. B. OpenWrt).
    const apBox = info.own
      ? `<label class="fbn-note-reserved"><input class="fbn-assign-ap" type="checkbox"${info.own.ap ? " checked" : ""}><span>${t("assign.ap")}</span></label>
         <div class="fbn-hint">${t("assign.ap_hint")}</div>`
      : "";
    return `<div class="fbn-drow fbn-assign"><div class="fbn-dt">${t("assign.title")}</div>
      <div class="fbn-dd fbn-assign-box">
        <select class="fbn-assign-select" aria-label="${t("assign.parent")}">
          <option value=""${info.current ? "" : " selected"}>${t("assign.auto")}</option>${opts}
        </select>
        ${host.manual_parent ? `<div class="fbn-hint">${escapeHtml(host.manual_source || t("mm.pinned"))}</div>` : ""}
        ${hubBox}
        ${apBox}
        <span data-msw="mesh_assign"></span>
        <button class="fbn-btn fbn-assign-port" type="button"><ha-icon icon="mdi:ethernet"></ha-icon>${escapeHtml(
          host.port ? this._t("assign.port_set", { v: host.port }) : this._t("assign.port")
        )}</button>
        <span data-msw="mesh_switches_ports"></span>
      </div></div>`;
  }

  _bindAssign(host) {
    const info = this._assignInfo(host);
    if (!info || !this._popup) return;
    const select = this._popup.querySelector(".fbn-assign-select");
    if (select) {
      select.addEventListener("change", () => {
        select.disabled = true;
        this._meshAssign(info.childRef, select.value).then(() => {
          select.disabled = false;
        });
      });
    }
    const port = this._popup.querySelector(".fbn-assign-port");
    if (port) port.addEventListener("click", () => this._askPort(info.childRef, host.port));
    const ap = this._popup.querySelector(".fbn-assign-ap");
    if (ap) {
      ap.addEventListener("change", () => {
        ap.disabled = true;
        this._hass
          .callService("fritzbox_netzwerk", "set_mesh_ap", this._serviceData({ child: info.childRef, enabled: ap.checked }))
          .then(() => this._notify(this._t("assign.saved")))
          .catch((err) => {
            ap.checked = !ap.checked;
            this._notify(this._errText(err));
          })
          .then(() => {
            ap.disabled = false;
            this._meshSig = "";
          });
      });
    }
    const hub = this._popup.querySelector(".fbn-assign-hub");
    if (hub) {
      hub.addEventListener("change", () => {
        hub.disabled = true;
        this._hass
          .callService("fritzbox_netzwerk", "set_mesh_hub", this._serviceData({ mac: host.mac, enabled: hub.checked }))
          .then(() => this._notify(this._t("assign.saved")))
          .catch((err) => {
            hub.checked = !hub.checked;
            this._notify(this._errText(err));
          })
          .then(() => {
            hub.disabled = false;
            this._meshSig = "";
          });
      });
    }
  }

  /* -- Experimentell und Rückmeldung (2.3.0) ------------------------- */

  /** Ob gerade ein Rückmeldefenster offen ist - dann nichts neu zeichnen, sonst ginge der Text verloren. */
  _mswOpen() {
    const sel = "dialog.msw-dialog[open]";
    return !!(this.querySelector(sel) || (this._popup && this._popup.querySelector(sel)));
  }

  /**
   * Füllt die Platzhalter ``data-msw``: sichtbar ist das orange Zeichen, beim Darüberfahren
   * (am Handy beim Antippen, mit der Tastatur beim Fokus) wird daraus ✓ und ✕.
   */
  _mountMsw(root) {
    if (!root) return;
    const base = {
      projekt: "fritzbox_netzwerk",
      version: FBN_VERSION,
      hass: this._hass,
      onSent: (key) => this._fbSent(key),
      onClosed: () => {
        this._fbApply(this);
        if (this._popup && !this.contains(this._popup)) this._fbApply(this._popup);
      },
    };
    root.querySelectorAll("[data-msw]").forEach((el) => {
      if (el.firstChild) return;
      // 2.3.2: geprüfte Funktionen stehen nicht mehr in der Registry - kein Zeichen, kein Platzhalter.
      if (!EXPERIMENTAL.some((f) => f.key === el.dataset.msw)) {
        el.remove();
        return;
      }
      el.classList.add("fbn-exp-hover");
      el.append(mswMarke({ ...base, art: "experimentell", funktion: el.dataset.msw }));
      const badge = el.querySelector(".msw-badge");
      badge.setAttribute("role", "button");
      badge.setAttribute("tabindex", "0");
      badge.setAttribute("title", this._t("exp.rate"));
      const open = (event) => {
        event.preventDefault();
        event.stopPropagation();
        this.querySelectorAll(".fbn-exp-hover.open").forEach((other) => other.classList.remove("open"));
        el.classList.add("open");
      };
      // Am ganzen Zeichen lauschen: Meldet ein Handy "hover", liegt der Klick sonst neben dem Etikett.
      el.addEventListener("click", (event) => {
        if (!event.target.closest(".msw-knopf, dialog")) open(event);
      });
      badge.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") open(event);
      });
      // Nur die Maus schließt beim Verlassen; beim Antippen bleibt ✓/✕ stehen.
      el.addEventListener("pointerleave", (event) => {
        if (event.pointerType === "mouse") el.classList.remove("open");
      });
    });
    this._fbApply(root);
    root.querySelectorAll("[data-msw-settings]").forEach((el) => {
      if (el.firstChild) return;
      const buttons = mswEinstellungen(base);
      // "Meine smarte Welt" steht als eigene Kategorie unter der Liste.
      const welt = buttons.querySelector(".msw-welt");
      const slot = root.querySelector("[data-msw-welt]");
      el.append(buttons);
      if (welt && slot) slot.replaceChildren(welt);
    });
  }

  _expRow(f) {
    return `<div class="fbn-exp-row" title="${escapeHtml(
      this._t("exp.where", { where: f.where.split(" ").map((w) => this._t(`exp.w.${w}`)).join(", ") })
    )}"><ha-icon icon="${f.icon}"></ha-icon>
      <span class="fbn-exp-name">${escapeHtml(f.label[this._lang()] || f.label.de)} <small>${escapeHtml(f.since)}</small></span>
      <span data-msw="${f.key}"></span></div>`;
  }

  /** Zeile "Name der Funktion + Experimentell-Zeichen" direkt dort, wo die Funktion auftaucht. */
  _expLine(key) {
    const f = EXPERIMENTAL.find((e) => e.key === key);
    if (!f) return "";
    return `<div class="fbn-exp-line"><small>${escapeHtml(f.label[this._lang()] || f.label.de)}</small><span data-msw="${key}"></span></div>`;
  }

  /** Aufruf zur Rückmeldung (immer sichtbar) und darunter die Liste aller experimentellen Funktionen. */
  _experimentalAccordion() {
    const groups = {
      wlan: ["wlan_6ghz", "wlan_quality", "wlan_channel", "wlan_set_channel", "gast_wlan_guard", "wlan_environment"],
      mesh: ["mesh_switches_ports", "mesh_assign", "switch_detection", "cascade", "repeater_rate", "link_signal", "powerline_mesh", "repeater_sensors", "mesh_line_speed"],
      devices: ["filter_invert", "device_photos", "tracker_filter", "vpn_peers", "data_usage", "parental", "internet_access", "static_ip", "change_ip", "remove_unused"],
      box: ["controls", "mac_filter", "reboot_mesh", "system_stats", "online_monitor", "volume_month", "external_ipv6", "dns_settings", "dns_filter", "scroll_rows", "web_session"],
    };
    const grouped = new Set(Object.values(groups).flat());
    // Neue Schlüssel ohne Gruppe dürfen nicht unsichtbar werden.
    groups.box.push(...EXPERIMENTAL.filter((f) => !grouped.has(f.key)).map((f) => f.key));
    const body = Object.entries(groups)
      .map(
        ([group, keys]) =>
          `<h4 class="fbn-exp-head">${escapeHtml(this._t(`exp.g.${group}`))}</h4>${EXPERIMENTAL.filter((f) => keys.includes(f.key))
            .map((f) => this._expRow(f))
            .join("")}`
      )
      .join("");
    const call = `<div class="fbn-exp-call">
        <strong><ha-icon icon="mdi:message-text-outline"></ha-icon>${escapeHtml(this._t("exp.call_title"))}</strong>
        <p class="fbn-om-hint">${escapeHtml(this._t("exp.call", { n: EXPERIMENTAL.length }))}</p>
        <div data-msw-settings></div>
      </div>`;
    // Ohne experimentelle Funktionen entfällt die Liste; Rückmeldung und „Meine smarte Welt“ bleiben.
    const list = EXPERIMENTAL.length
      ? this._accordion("experimental", "mdi:flask-outline", this._t("exp.title"), String(EXPERIMENTAL.length), body, "", true)
      : "";
    return `${EXPERIMENTAL.length ? call : `<div data-msw-settings></div>`}${list}<div class="fbn-msw-welt" data-msw-welt></div>`;
  }

  _switchAccordion(mesh) {
    if (!this._isAdmin()) return "";
    const t = (key) => escapeHtml(this._t(key));
    const own = ((mesh && mesh.members) || []).filter((m) => m.virtual);
    const rows = own
      .map(
        (m) => `<div class="fbn-sw-row"><span>${escapeHtml(m.name)}${m.port ? ` <small>Port ${escapeHtml(m.port)}</small>` : ""}</span>
          <button class="fbn-ctl-btn" type="button" data-sw="port" data-ref="${escapeHtml(m.ref)}" data-port="${escapeHtml(m.port || "")}">${t("sw.port")}</button>
          <button class="fbn-ctl-btn" type="button" data-sw="remove" data-ref="${escapeHtml(m.ref)}" data-name="${escapeHtml(m.name)}">${t("sw.remove")}</button></div>`
      )
      .join("");
    return this._accordion(
      "switches",
      "mdi:switch",
      this._t("sw.title"),
      String(own.length),
      `<p class="fbn-om-hint">${t("sw.hint")}</p><span data-msw="mesh_switches_ports"></span>
       ${rows || `<p class="fbn-om-hint">${t("sw.none")}</p>`}
       <button class="fbn-ctl-btn" type="button" data-sw="add"><ha-icon icon="mdi:plus"></ha-icon>${t("sw.add")}</button>`
    );
  }

  _callMesh(service, data) {
    return this._hass
      .callService("fritzbox_netzwerk", service, this._serviceData(data))
      .then(() => {
        this._notify(this._t("assign.saved"));
        this._meshSig = "";
      })
      .catch((err) => this._notify(this._errText(err)));
  }

  _askPort(ref, current) {
    const answer = prompt(this._t("assign.port_prompt"), current || "");
    if (answer === null) return;
    this._callMesh("set_mesh_port", { child: ref, port: answer.trim() });
  }

  _onSwitchClick(button) {
    const action = button.dataset.sw;
    if (action === "add") {
      const name = prompt(this._t("sw.add_prompt"), "Switch");
      if (name && name.trim()) this._callMesh("add_mesh_switch", { name: name.trim() });
    } else if (action === "remove") {
      if (confirm(this._t("sw.remove_confirm", { name: button.dataset.name }))) {
        this._callMesh("remove_mesh_switch", { switch_id: button.dataset.ref });
      }
    } else if (action === "port") {
      this._askPort(button.dataset.ref, button.dataset.port);
    }
  }

  /* -- WLAN-Qualität (2.3.0) ----------------------------------------- */

  /** Stufe 4 (sehr gut) bis 1 (schwach). */
  _qualityLevel(score) {
    return score >= 80 ? 4 : score >= 60 ? 3 : score >= 40 ? 2 : 1;
  }

  _qualityText(wifi) {
    const parts = [`${this._t(`wl.q${this._qualityLevel(wifi.score)}`)} (${wifi.score})`];
    if (wifi.signal != null) parts.push(this._t("wl.signal", { v: wifi.signal }));
    if (wifi.signal_dbm != null) parts.push(`${wifi.signal_dbm} dBm`);
    if (wifi.mbit) parts.push(`${String(wifi.mbit).replace(".", ",")} Mbit/s`);
    return parts.join(" · ");
  }

  _renderWlan() {
    const box = this.querySelector(".fbn-wlan");
    if (!box) return;
    const state = this._stateObj();
    const attributes = (state && state.attributes) || {};
    const quality = attributes.wlan_quality;
    const hosts = this._allHosts();
    const devices = hosts.filter((h) => h.active && h.wifi && !h.repeater);
    const channels = (quality && quality.channels) || {};
    const channelLists = (quality && quality.channel_lists) || {};
    this._hasWlan = this._config.show_wlan !== false && !!quality && (devices.length > 0 || Object.keys(channels).length > 0);
    if (!this._hasWlan) {
      box.innerHTML = "";
      this._wlanSig = "";
      return;
    }
    const model = this._meshModel;
    const hubName = new Map(((model && model.hubs) || []).map((h) => [h.ref, h.name]));
    const stationOf = (h) =>
      (model && hubName.get(model.clientHub.get(macKeyOf(h.mac)))) || (h.connected_via ? this._viaName(h) : "FRITZ!Box");
    const stations = new Map();
    for (const h of devices) {
      const name = stationOf(h);
      if (!stations.has(name)) stations.set(name, []);
      stations.get(name).push(h);
    }
    const repeaterLinks = hosts
      .filter((h) => h.active && h.repeater && String(h.link_type || "").toUpperCase() === "WLAN" && h.link_mbit > 0 && h.link_mbit < 200)
      .map((h) => [h.name, h.link_mbit]);
    const sig = JSON.stringify([
      [...stations].map(([name, list]) => [name, list.map((h) => [h.mac, h.label || h.name, h.wifi.score, h.wifi.band, h.wifi.signal])]),
      channels,
      channelLists,
      repeaterLinks,
      this._lang(),
      this._env || null,
      this._isAdmin(),
    ]);
    if (sig === this._wlanSig) return;
    this._wlanSig = sig;
    this._bindLinks(box);
    const t = (key, params) => escapeHtml(this._t(key, params));
    const nameOf = (h) => String(h.label || h.name || h.mac || "");
    const ghz = (band) => `${String(band).replace(".", this._lang() === "en" ? "." : ",")} GHz`;

    const bands = ["2.4", "5", "6"]
      .map((band) => {
        const list = devices.filter((h) => h.wifi.band === band);
        if (!list.length && channels[band] == null) return "";
        const avg = list.length ? Math.round(list.reduce((s, h) => s + h.wifi.score, 0) / list.length) : null;
        const parts = [t("mm.devices", { n: list.length })];
        if (avg != null) parts.push(t("wl.avg", { v: avg }));
        if (channels[band] != null) parts.push(t("wl.channel", { v: (channelLists[band] || [channels[band]]).join(", ") }));
        return `<div class="fbn-kv"><span>${escapeHtml(ghz(band))}</span><b>${parts.join(" · ")}</b></div>`;
      })
      .join("");

    const counts = [4, 3, 2, 1]
      .map(
        (level) =>
          `<span class="fbn-wl-chip fbn-wl-q${level}"><b>${devices.filter((h) => this._qualityLevel(h.wifi.score) === level).length}</b> ${t(`wl.q${level}`)}</span>`
      )
      .join("");

    const hints = [];
    const weak = devices.filter((h) => this._qualityLevel(h.wifi.score) === 1);
    if (weak.length) {
      const names = weak.slice(0, 5).map(nameOf).join(", ") + (weak.length > 5 ? " …" : "");
      hints.push(t("wl.h_weak", { n: weak.length, names }));
    }
    for (const [station, list] of stations) if (list.length >= 20) hints.push(t("wl.h_crowded", { station, n: list.length }));
    for (const [name, mbit] of repeaterLinks) hints.push(t("wl.h_uplink", { name, v: mbit }));
    const slow24 = devices.filter((h) => h.wifi.band === "2.4").length;
    if (slow24 && (channels["5"] != null || devices.some((h) => h.wifi.band === "5"))) hints.push(t("wl.h_24", { n: slow24 }));

    const maps = [...stations]
      .sort((a, b) => b[1].length - a[1].length)
      .map(([station, list], index) => {
        const sorted = list.slice().sort((a, b) => b.wifi.score - a.wifi.score);
        const shown = sorted.slice(0, 40);
        const radius = { 4: 42, 3: 70, 2: 98, 1: 126 };
        const rings = Object.values(radius).map((r) => `<circle class="fbn-wl-ring" cx="140" cy="140" r="${r}"/>`).join("");
        const dots = shown
          .map((h, i) => {
            const angle = (i / shown.length) * 2 * Math.PI - Math.PI / 2;
            const level = this._qualityLevel(h.wifi.score);
            const x = Math.round(140 + radius[level] * Math.cos(angle));
            const y = Math.round(140 + radius[level] * Math.sin(angle));
            const label = `${nameOf(h)}: ${this._qualityText(h.wifi)}`;
            return `<g class="fbn-wl-dot fbn-wl-q${level}" role="button" tabindex="0" data-open-mac="${escapeHtml(h.mac)}" aria-label="${escapeHtml(label)}">
              <circle cx="${x}" cy="${y}" r="12"/><text x="${x}" y="${y + 4}">${escapeHtml(h.wifi.band ? h.wifi.band.charAt(0) : "?")}</text><title>${escapeHtml(label)}</title></g>`;
          })
          .join("");
        const rows = sorted
          .map(
            (h) => `<div class="fbn-kv fbn-link" role="button" tabindex="0" data-open-mac="${escapeHtml(h.mac)}" title="${t("popup.open_tip")}">
              <span>${escapeHtml(nameOf(h))}</span><b class="fbn-wl-q${this._qualityLevel(h.wifi.score)}">${escapeHtml(
              `${h.wifi.band ? `${ghz(h.wifi.band)} · ` : ""}${this._qualityText(h.wifi)}`
            )}</b><ha-icon icon="mdi:chevron-right"></ha-icon></div>`
          )
          .join("");
        const body = `<svg class="fbn-wl-svg" viewBox="0 0 280 280" role="group" aria-label="${escapeHtml(station)}">${rings}
            <circle class="fbn-wl-center" cx="140" cy="140" r="18"/><foreignObject x="128" y="128" width="24" height="24"><ha-icon icon="mdi:access-point" xmlns="http://www.w3.org/1999/xhtml"></ha-icon></foreignObject>${dots}</svg>
          <div class="fbn-mm-list">${rows}</div>`;
        return this._accordion(`wlan:${station}`, "mdi:access-point-network", station, this._t("mm.devices", { n: list.length }), body, "", index === 0);
      })
      .join("");

    const noSignal = devices.filter((h) => h.wifi.signal == null).length;
    box.innerHTML = `
      <div class="fbn-wl-head"><p class="fbn-om-hint">${t("wl.intro")}</p><span data-msw="wlan_quality"></span></div>
      <div class="fbn-wl-chips">${counts}</div>
      ${this._accordion("wlan_bands", "mdi:wifi", this._t("wl.bands"), "", `${bands}<span data-msw="wlan_channel"></span>`, "", true)}
      ${this._accordion(
        "wlan_hints",
        "mdi:lightbulb-outline",
        this._t("wl.hints"),
        String(hints.length),
        hints.length ? hints.map((h) => `<p class="fbn-wl-hint">${h}</p>`).join("") : `<p class="fbn-om-hint">${t("wl.h_none")}</p>`,
        "",
        hints.length > 0
      )}
      ${this._envAccordion()}
      <p class="fbn-om-hint">${t("wl.map_hint")}</p>
      ${maps}
      ${noSignal ? `<p class="fbn-om-hint">${t("wl.nosignal", { n: noSignal })}</p>` : ""}`;
    this._mountMsw(box);
    if (!box.dataset.bound) {
      box.dataset.bound = "1";
      box.addEventListener("click", (event) => this._onExtraClick(event));
      box.addEventListener(
        "toggle",
        (event) => {
          const el = event.target;
          if (el && el.classList && el.classList.contains("settings-accordion")) {
            this._acc = this._acc || {};
            this._acc[el.dataset.k] = el.open;
          }
        },
        true
      );
    }
  }

  /* -- Geräte-Fotos ---------------------------------------------------- */

  _imgPut(key, ver, blob) {
    this._imgCache = this._imgCache || new Map();
    const ck = `${key}:${ver}`;
    for (const [other, url] of [...this._imgCache]) {
      if (other.startsWith(`${key}:`)) {
        URL.revokeObjectURL(url);
        this._imgCache.delete(other);
      }
    }
    this._imgCache.set(ck, URL.createObjectURL(blob));
  }

  _imgDrop(key) {
    if (!this._imgCache) return;
    for (const [other, url] of [...this._imgCache]) {
      if (other.startsWith(`${key}:`)) {
        URL.revokeObjectURL(url);
        this._imgCache.delete(other);
      }
    }
  }

  /** Füllt <img data-fbn-img> aus dem Zwischenspeicher; fehlende Bilder werden einmalig geladen. */
  _hydrateImages(root) {
    if (!root || !this._hass || typeof this._hass.fetchWithAuth !== "function") return;
    const entry = this._entryId();
    if (!entry) return;
    this._imgCache = this._imgCache || new Map();
    this._imgLoading = this._imgLoading || new Set();
    for (const img of root.querySelectorAll("img[data-fbn-img]")) {
      const key = img.getAttribute("data-fbn-img");
      const ver = img.getAttribute("data-fbn-ver") || "";
      const ck = `${key}:${ver}`;
      const cached = this._imgCache.get(ck);
      if (cached) {
        if (img.getAttribute("src") !== cached) img.setAttribute("src", cached);
        continue;
      }
      if (this._imgLoading.has(ck)) continue;
      this._imgLoading.add(ck);
      this._hass
        .fetchWithAuth(`/api/fritzbox_netzwerk/image/${encodeURIComponent(entry)}/${key}?v=${encodeURIComponent(ver)}`)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.blob();
        })
        .then((blob) => {
          this._imgPut(key, ver, blob);
          this._imgLoading.delete(ck);
          this._hydrateImages(this);
          if (this._popup) this._hydrateImages(this._popup);
        })
        .catch(() => {
          // Nach einer Minute erneut versuchen, nicht bei jedem Zeichnen.
          setTimeout(() => this._imgLoading && this._imgLoading.delete(ck), 60000);
        });
    }
  }

  _photoRowHtml(host) {
    if (!realMac(host)) return "";
    const admin = this._isAdmin();
    if (!host.image && !admin) return "";
    const t = (key) => escapeHtml(this._t(key));
    const thumb = host.image
      ? `<img class="fbn-photo-img" data-fbn-img="${escapeHtml(macKeyOf(host.mac))}" data-fbn-ver="${escapeHtml(String(host.image))}" alt="${escapeHtml(host.name)}">`
      : `<div class="fbn-photo-ph"><ha-icon icon="mdi:image-outline"></ha-icon></div>`;
    const buttons = admin
      ? `${
          cameraCapable()
            ? `<button class="fbn-btn fbn-photo-cam" type="button"><ha-icon icon="mdi:camera"></ha-icon>${t("photo.camera")}</button>`
            : ""
        }<button class="fbn-btn fbn-photo-up" type="button"><ha-icon icon="mdi:upload"></ha-icon>${t("photo.upload")}</button>${
          host.image
            ? `<button class="fbn-btn fbn-photo-del" type="button"><ha-icon icon="mdi:delete-outline"></ha-icon>${t("photo.remove")}</button>`
            : ""
        }`
      : "";
    return `<div class="fbn-drow fbn-photo"><div class="fbn-dt">${t("photo.title")}<br><span data-msw="device_photos"></span></div>
      <div class="fbn-dd fbn-photo-box">${thumb}<div class="fbn-photo-actions">${buttons}</div>${
        admin ? `<div class="fbn-hint fbn-photo-status" aria-live="polite">${t("photo.hint")}</div>` : ""
      }</div></div>`;
  }

  _photoStatus(text) {
    const el = this._popup && this._popup.querySelector(".fbn-photo-status");
    if (el) el.textContent = text;
  }

  _bindPhoto(host) {
    if (!this._popup || !this._isAdmin()) return;
    const cam = this._popup.querySelector(".fbn-photo-cam");
    const up = this._popup.querySelector(".fbn-photo-up");
    const del = this._popup.querySelector(".fbn-photo-del");
    const camInput = this._popup.querySelector(".fbn-img-cam");
    const pickInput = this._popup.querySelector(".fbn-img-pick");
    if (cam && camInput) {
      cam.addEventListener("click", () => {
        camInput.value = "";
        camInput.click();
      });
    }
    if (up && pickInput) {
      up.addEventListener("click", () => {
        pickInput.value = "";
        pickInput.click();
      });
    }
    for (const input of [camInput, pickInput]) {
      if (!input || input.dataset.bound) continue;
      input.dataset.bound = "1";
      input.addEventListener("change", () => {
        const file = input.files && input.files[0];
        const target = this._popupHost();
        if (file && target) this._uploadPhoto(target, file);
      });
    }
    if (del) del.addEventListener("click", () => this._deletePhoto(host));
  }

  _photoUrl(host) {
    const entry = this._entryId();
    const key = macKeyOf(host.mac);
    return entry && key.length === 12 ? `/api/fritzbox_netzwerk/image/${encodeURIComponent(entry)}/${key}` : "";
  }

  async _uploadPhoto(host, file) {
    const url = this._photoUrl(host);
    if (!url || !this._hass || typeof this._hass.fetchWithAuth !== "function") {
      this._photoStatus(this._t("photo.failed"));
      return;
    }
    this._photoStatus(this._t("photo.uploading"));
    try {
      const blob = await scaleImageFile(file, IMAGE_MAX_EDGE, 0.85);
      const res = await this._hass.fetchWithAuth(url, {
        method: "POST",
        headers: { "Content-Type": "image/jpeg" },
        body: blob,
      });
      if (!res.ok) {
        // 2.3.2: Grund des Servers mit anzeigen, sonst bleibt nur die Zahl.
        const why = typeof res.text === "function" ? (await res.text().catch(() => "")).trim().slice(0, 120) : "";
        throw new Error(why ? `HTTP ${res.status}: ${why}` : `HTTP ${res.status}`);
      }
      let data = {};
      try {
        data = await res.json();
      } catch (_e) {
        data = {};
      }
      const ver = String(data.image || Date.now());
      const key = macKeyOf(host.mac);
      this._imgPut(key, ver, blob);
      host.image = ver;
      if (this._popup) this._renderPopupContent(host);
      this._photoStatus(this._t("photo.saved"));
      this._renderBody();
    } catch (err) {
      this._photoStatus(`${this._t("photo.failed")}${err && err.message ? ` (${err.message})` : ""}`);
    }
  }

  async _deletePhoto(host) {
    const url = this._photoUrl(host);
    if (!url || !this._hass) return;
    if (typeof confirm === "function" && !confirm(this._t("photo.remove_confirm"))) return;
    try {
      const res = await this._hass.fetchWithAuth(url, { method: "DELETE" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this._imgDrop(macKeyOf(host.mac));
      host.image = "";
      if (this._popup) this._renderPopupContent(host);
      this._photoStatus(this._t("photo.removed"));
    } catch (err) {
      this._photoStatus(`${this._t("photo.failed")}${err && err.message ? ` (${err.message})` : ""}`);
    }
  }

  _closePopup() {
    if (!this._popup) return;
    if (this._onPopupKeydown) {
      this._popup.removeEventListener("keydown", this._onPopupKeydown);
      this._onPopupKeydown = null;
    }
    if (this._popup.parentNode) this._popup.parentNode.removeChild(this._popup);
    this._popup = null;
    this._popupMac = null;
    this._parental = null;
    this._staticIp = null;
    this._popupEditingName = false;
    this._popupNameDraft = "";
    const returnTo = this._popupReturnFocus;
    this._popupReturnFocus = null;
    if (returnTo && returnTo.focus && document.contains(returnTo)) {
      returnTo.focus();
    }
  }

  /* -- Gast-WLAN-Popup (Idee 11) -------------------------------------
   *
   * Eigenstaendiges Popup fuer SSID, Passwort und QR-Code des Gast-WLANs -
   * unabhaengig vom Geraete-Detail-Popup oben (eigener Overlay-Knoten,
   * eigener Zustand ``_gastWlanPopup``), weil es sich nicht auf ein
   * bestimmtes Geraet bezieht. Die Zugangsdaten kommen AUSSCHLIESSLICH aus
   * der Rueckgabe des Dienstes fritzbox_netzwerk.gast_wlan_info
   * (SupportsResponse.ONLY) - nie aus einem Sensor-Attribut, siehe
   * __init__.py. Sie werden hier nirgends zwischengespeichert und
   * verschwinden mit dem Schliessen des Popups wieder.
   */

  /** Oeffnet das Gast-WLAN-Popup und stoesst das Laden der Daten an. */
  _openGastWlanPopup() {
    if (!this._hass) return;
    this._closeGastWlanPopup();

    const overlay = document.createElement("div");
    overlay.className = "fbn-overlay";
    overlay.innerHTML = `
      <style>${this._popupStyles()}</style>
      <div class="fbn-modal" role="dialog" aria-modal="true"
           aria-label="${escapeHtml(this._t("gwlan.title"))}">
        <div class="fbn-modal-head">
          <ha-icon class="fbn-modal-icon" icon="mdi:qrcode"></ha-icon>
          <div class="fbn-modal-titles">
            <div class="fbn-modal-title">${escapeHtml(this._t("gwlan.title"))}</div>
            <div class="fbn-modal-sub"></div>
          </div>
          <button class="fbn-modal-close" type="button" aria-label="${escapeHtml(this._t('btn.close'))}">
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        <div class="fbn-modal-body">
          <div class="fbn-gwlan-loading">${escapeHtml(this._t("gwlan.loading"))}</div>
        </div>
        <div class="fbn-modal-foot">
          <button class="fbn-btn fbn-btn-primary fbn-modal-close2" type="button">${escapeHtml(
            this._t("btn.close")
          )}</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    this._gastWlanPopup = overlay;

    overlay.addEventListener("mousedown", (event) => {
      if (event.target === overlay) this._closeGastWlanPopup();
    });
    this._onGastWlanKeydown = (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        this._closeGastWlanPopup();
      }
    };
    overlay.addEventListener("keydown", this._onGastWlanKeydown);
    overlay
      .querySelector(".fbn-modal-close")
      .addEventListener("click", () => this._closeGastWlanPopup());
    overlay
      .querySelector(".fbn-modal-close2")
      .addEventListener("click", () => this._closeGastWlanPopup());

    const close = overlay.querySelector(".fbn-modal-close");
    if (close && close.focus) close.focus();

    this._fetchGastWlanInfo();
  }

  /** Ruft gast_wlan_info auf und baut den Popup-Inhalt mit dem Ergebnis neu auf. */
  _fetchGastWlanInfo() {
    // 2.5.0: Welcher Dienst das Gast-WLAN ist, entscheidet allein die Integration.
    this._hass
      .callService("fritzbox_netzwerk", "gast_wlan_info", {}, undefined, true, true)
      .then((result) => {
        if (!this._gastWlanPopup) return;
        this._renderGastWlanPopupContent((result && result.response) || {});
      })
      .catch((err) => {
        if (!this._gastWlanPopup) return;
        this._renderGastWlanPopupError(err);
      });
  }

  /** Baut den Popup-Inhalt (SSID, Passwort, QR-Code) aus der Dienst-Antwort. */
  _renderGastWlanPopupContent(data) {
    const body = this._gastWlanPopup.querySelector(".fbn-modal-body");
    if (!body) return;

    const rows = [];
    const add = (label, valueHtml, copyValue) => {
      const copy =
        copyValue
          ? `<button class="fbn-copy" type="button" data-copy="${escapeHtml(
              copyValue
            )}" aria-label="${escapeHtml(
              this._t("copy.aria", { label })
            )}"><ha-icon icon="mdi:content-copy"></ha-icon></button>`
          : "";
      rows.push(`
        <div class="fbn-drow">
          <div class="fbn-dt">${escapeHtml(label)}</div>
          <div class="fbn-dd">${valueHtml}${copy}</div>
        </div>`);
    };

    const qr = data.qr_code_svg_base64
      ? `<div class="fbn-gwlan-qr"><img alt="${escapeHtml(
          this._t("gwlan.title")
        )}" src="data:image/svg+xml;base64,${data.qr_code_svg_base64}"></div>`
      : "";

    add(this._t("gwlan.ssid"), escapeHtml(data.ssid || ""), data.ssid || "");
    if (data.offen) {
      add(this._t("gwlan.password"), escapeHtml(this._t("gwlan.open_network")));
    } else if (data.passwort) {
      add(this._t("gwlan.password"), escapeHtml(data.passwort), data.passwort);
    }

    const hint =
      data.eingeschaltet === false
        ? `<div class="fbn-modal-note">${escapeHtml(this._t("gwlan.disabled_hint"))}</div>`
        : `<div class="fbn-modal-note">${escapeHtml(this._t("gwlan.scan_hint"))}</div>`;

    body.innerHTML = `${qr}${rows.join("")}${hint}${this._expLine("gast_wlan_guard")}`;
    body.querySelectorAll(".fbn-copy").forEach((button) => {
      button.addEventListener("click", () => this._copy(button.dataset.copy, button));
    });
    this._mountMsw(body);
  }

  /** Zeigt eine Fehlermeldung im Gast-WLAN-Popup (z. B. kein Gast-WLAN). */
  _renderGastWlanPopupError(err) {
    const body = this._gastWlanPopup.querySelector(".fbn-modal-body");
    if (!body) return;
    const message = (err && err.message) || String(err || "");
    body.innerHTML = `<div class="fbn-modal-note fbn-gwlan-error">${escapeHtml(
      this._t("gwlan.error", { error: message })
    )}</div>`;
  }

  /** Schliesst das Gast-WLAN-Popup und raeumt Listener/Fokus auf. */
  _closeGastWlanPopup() {
    if (!this._gastWlanPopup) return;
    if (this._onGastWlanKeydown) {
      this._gastWlanPopup.removeEventListener("keydown", this._onGastWlanKeydown);
      this._onGastWlanKeydown = null;
    }
    if (this._gastWlanPopup.parentNode) {
      this._gastWlanPopup.parentNode.removeChild(this._gastWlanPopup);
    }
    this._gastWlanPopup = null;
  }

  /* -- Breite ------------------------------------------------------- */

  /**
   * Aktualisiert die Blätter-Pfeile, wenn sich die Kartenbreite aendert.
   * Spalten werden bewusst NICHT mehr versteckt - auf schmalen Karten
   * wird die Tabelle stattdessen waagerecht scrollbar, damit auch die
   * hinteren Spalten (z. B. Home Assistant) erreichbar bleiben.
   */
  _observeWidth() {
    if (this._resizeObserver || typeof ResizeObserver === "undefined") return;
    if (!this._root) return;
    this._resizeObserver = new ResizeObserver(() => {
      this._updateArrows();
      this._applyMaxRows();
    });
    this._resizeObserver.observe(this._root);
  }

  /* -- Farben und CSS ----------------------------------------------- */

  /** Baut die Inline-CSS-Variablen aus den konfigurierten Farben. */
  _colorVars() {
    return Object.keys(COLOR_FALLBACKS)
      .map((key) => {
        const value = sanitizeColor(this._config[key]);
        const variable = `--fbn-${key.replace("color_", "").replace(/_/g, "-")}`;
        return `${variable}: ${value || COLOR_FALLBACKS[key]};`;
      })
      .join("");
  }

  _styles() {
    return `
      .fbn-root { padding: 0 0 8px; color: var(--fbn-row-text); }
      .fbn-titlebar {
        display: flex; align-items: center; flex-wrap: wrap; gap: 4px 12px;
        padding: 16px 16px 8px;
        font-family: var(--ha-card-header-font-family, inherit);
        font-size: var(--ha-card-header-font-size, 24px);
        color: var(--ha-card-header-color, var(--primary-text-color));
      }
      .fbn-titlebar[hidden] { display: none; }
      .fbn-tb-icon { width: 28px; height: 28px; object-fit: contain; flex: 0 0 auto; }
      .fbn-tb-title { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .fbn-tb-rates {
        margin-left: auto; display: inline-flex; gap: 14px; white-space: nowrap;
        font-size: 14px; color: var(--secondary-text-color);
      }
      .fbn-tb-rate { display: inline-flex; align-items: center; gap: 2px; }
      .fbn-tb-rate ha-icon { --mdc-icon-size: 18px; width: 18px; height: 18px; }
      .fbn-tb-down ha-icon { color: var(--fbn-active); }
      .fbn-tb-up ha-icon { color: var(--fbn-accent); }
      /* Das hidden-Attribut muss staerker sein als die display-Regeln
         weiter unten (.fbn-toolbar/.fbn-controls/... setzen display:flex,
         was die Browser-Regel [hidden]{display:none} ueberstimmt). Ohne
         diese Zeile blieben Filter/Suche und die Steuerungsleiste beim
         Umschalten der Kategorien in BEIDEN Reitern sichtbar. */
      .fbn-root [hidden] { display: none !important; }
      .fbn-tabbar {
        display: flex; gap: 4px; padding: 8px 16px 4px; flex-wrap: wrap;
      }
      .fbn-tab {
        display: inline-flex; align-items: center; gap: 6px;
        border: none; border-bottom: 2px solid transparent; background: none;
        color: var(--fbn-header-text); cursor: pointer; font: inherit;
        font-size: 0.9em; padding: 6px 12px 8px;
      }
      .fbn-tab ha-icon { --mdc-icon-size: 18px; width: 18px; height: 18px; }
      .fbn-tab[aria-selected="true"] {
        color: var(--fbn-accent); border-bottom-color: var(--fbn-accent);
      }
      .fbn-tab:focus-visible { outline: 2px solid var(--fbn-accent); outline-offset: 2px; }
      .fbn-tracker-link { color: var(--fbn-accent); text-decoration: none; }
      .fbn-tracker-off { opacity: 0.7; cursor: help; }
      .fbn-tracker-link:hover { text-decoration: underline; }
      .fbn-toolbar {
        display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
        justify-content: space-between; padding: 8px 16px 4px;
      }
      .fbn-filters { display: flex; flex-wrap: wrap; gap: 6px; }
      .fbn-chip {
        display: inline-flex; align-items: center; gap: 4px;
        border: 1px solid var(--fbn-border); border-radius: 16px;
        background: none; color: inherit; cursor: pointer;
        padding: 4px 10px; font: inherit; font-size: 0.85em; line-height: 1.4;
      }
      .fbn-chip ha-icon { --mdc-icon-size: 16px; width: 16px; height: 16px; }
      .fbn-chip[aria-pressed="true"] {
        border-color: var(--fbn-accent); color: var(--fbn-accent);
      }
      .fbn-chip-not { border-style: dashed; }
      .fbn-chip:focus-visible { outline: 2px solid var(--fbn-accent); outline-offset: 2px; }
      .fbn-search {
        display: inline-flex; align-items: center; gap: 6px;
        border: 1px solid var(--fbn-border); border-radius: 16px; padding: 3px 10px;
      }
      .fbn-search ha-icon { --mdc-icon-size: 18px; width: 18px; height: 18px; opacity: 0.7; }
      .fbn-search input {
        border: none; background: none; color: inherit; font: inherit;
        font-size: 0.9em; min-width: 120px; padding: 2px 0; outline: none;
      }
      .fbn-tools { display: inline-flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .fbn-tools[hidden] { display: none; }
      .fbn-group-select {
        display: inline-flex; align-items: center; gap: 5px;
        border: 1px solid var(--fbn-border); border-radius: 16px; padding: 2px 8px;
        font-size: 0.85em;
      }
      .fbn-group-select ha-icon { --mdc-icon-size: 16px; width: 16px; height: 16px; opacity: 0.7; }
      .fbn-group-select select {
        border: none; background: none; color: inherit; font: inherit; outline: none;
        cursor: pointer; max-width: 160px;
      }
      .fbn-group-select select option { color: initial; }
      .fbn-group-row { cursor: pointer; }
      .fbn-group-cell {
        padding: 6px 10px; font-weight: 600; font-size: 0.9em;
        background: var(--fbn-row-alt, rgba(127,127,127,0.12));
        border-bottom: 1px solid var(--fbn-border);
      }
      .fbn-group-cell ha-icon { --mdc-icon-size: 18px; width: 18px; height: 18px; vertical-align: middle; }
      .fbn-group-count {
        margin-left: 6px; font-weight: 400; opacity: 0.7;
        border: 1px solid var(--fbn-border); border-radius: 10px; padding: 0 7px; font-size: 0.85em;
      }
      .fbn-group-row:focus-visible { outline: 2px solid var(--fbn-accent); outline-offset: -2px; }
      .fbn-label-chip {
        display: inline-block; border: 1px solid var(--fbn-border); border-radius: 10px;
        padding: 0 8px; font-size: 0.85em; background: var(--fbn-row-alt, rgba(127,127,127,0.1));
      }
      .fbn-note-text { opacity: 0.85; }
      .fbn-copywrap[hidden] { display: none; }
      .fbn-copy-list {
        display: inline-flex; align-items: center; gap: 5px;
        border: 1px solid var(--fbn-border); border-radius: 16px;
        background: none; color: inherit; cursor: pointer;
        padding: 4px 12px; font: inherit; font-size: 0.85em; line-height: 1.4;
      }
      .fbn-copy-list ha-icon { --mdc-icon-size: 16px; width: 16px; height: 16px; }
      .fbn-copy-list:hover { color: var(--primary-color, #03a9f4); }
      .fbn-copy-list:focus-visible { outline: 2px solid var(--fbn-accent); outline-offset: 2px; }
      .fbn-copy-list.fbn-copy-ok { border-color: var(--fbn-active); color: var(--fbn-active); }
      .fbn-copy-list.fbn-copy-fail { border-color: var(--fbn-blocked); color: var(--fbn-blocked); }
      .fbn-summary {
        padding: 2px 16px 8px; font-size: 0.82em; color: var(--fbn-header-text);
      }
      .fbn-controls {
        display: flex; flex-wrap: wrap; align-items: center; gap: 8px;
        padding: 4px 16px 10px;
      }
      .fbn-ctl-rate {
        display: inline-flex; align-items: center; gap: 4px;
        font-size: 0.85em; color: var(--fbn-header-text);
      }
      .fbn-ctl-rate ha-icon { --mdc-icon-size: 16px; width: 16px; height: 16px; }
      .fbn-controls .settings-accordion { flex: 1 1 100%; }
      .settings-accordion {
        border: 1px solid var(--divider-color, rgba(127,127,127,.3)); border-radius: 12px;
        margin: 6px 16px; overflow: hidden;
      }
      .fbn-controls .settings-accordion { margin: 0; }
      .settings-accordion > summary {
        display: flex; align-items: center; gap: 8px; padding: 10px 12px; cursor: pointer;
        list-style: none; font-size: 0.92em;
      }
      .settings-accordion > summary::-webkit-details-marker { display: none; }
      .settings-accordion > summary ha-icon { --mdc-icon-size: 20px; width: 20px; height: 20px; color: var(--fbn-accent); }
      .settings-title { font-weight: 600; }
      .settings-meta { margin-left: auto; font-size: 0.85em; color: var(--fbn-header-text); }
      .settings-accordion .settings-chevron { color: var(--fbn-header-text); transition: transform .15s; }
      .settings-accordion[open] .settings-chevron { transform: rotate(180deg); }
      .settings-accordion > summary:focus-visible { outline: 2px solid var(--fbn-accent); outline-offset: -2px; }
      .settings-line { padding: 4px 12px 12px; display: flex; flex-direction: column; gap: 6px; }
      .settings-accordion.update { border-color: var(--warning-color, #ff9800); }
      .settings-accordion.update > summary ha-icon:first-child, .settings-accordion.update .settings-meta {
        color: var(--warning-color, #ff9800); font-weight: 600;
      }
      .fbn-kv { display: flex; justify-content: space-between; gap: 12px; font-size: 0.88em; }
      .fbn-kv span { color: var(--fbn-header-text); }
      .fbn-kv b { font-weight: 500; text-align: right; word-break: break-word; }
      .fbn-kv.fbn-link {
        align-items: center; cursor: pointer; border-radius: 6px; padding: 3px 6px; margin: 0 -6px;
      }
      .fbn-kv.fbn-link span { flex: 1 1 auto; color: var(--primary-text-color); }
      .fbn-kv.fbn-link ha-icon { --mdc-icon-size: 18px; width: 18px; height: 18px; color: var(--fbn-header-text); flex: 0 0 auto; margin-left: -6px; }
      .fbn-kv.fbn-link:hover, .fbn-kv.fbn-link:focus-visible { background: rgba(127,127,127,.12); outline: none; }
      .fbn-kv.fbn-link:focus-visible { box-shadow: inset 0 0 0 2px var(--fbn-accent); }
      /* 2.3.2: Lange Namen ohne Trennstelle drueckten die Werte zu einer senkrechten Buchstabensaeule. */
      .fbn-mm-list .fbn-kv span { flex: 1 1 0; min-width: 0; overflow-wrap: anywhere; }
      .fbn-mm-list .fbn-kv b { flex: 0 1 auto; max-width: 62%; }
      .fbn-mm-list { display: flex; flex-direction: column; gap: 2px; max-height: 320px; overflow-y: auto; }
      .fbn-box-hint { margin: 6px 0 0 !important; }
      .fbn-online, .fbn-meshmap { padding: 4px 0 10px; }
      .fbn-moretabs {
        display: flex; align-items: center; gap: 8px; margin: 6px 16px;
        padding: 8px 12px; border: 1px solid var(--fbn-border); border-radius: 10px;
        font-size: 0.85em; color: var(--fbn-header-text);
      }
      .fbn-moretabs[hidden] { display: none; }
      .fbn-moretabs ha-icon { --mdc-icon-size: 20px; width: 20px; height: 20px; color: var(--fbn-accent); flex: none; }
      .fbn-moretabs-text { flex: 1 1 auto; }
      .fbn-om-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; padding: 0 16px; }
      .fbn-om-card { border: 1px solid var(--divider-color, rgba(127,127,127,.3)); border-radius: 12px; padding: 10px 12px; }
      .fbn-om-card h3 { display: flex; align-items: center; gap: 6px; margin: 0 0 8px; font-size: 0.95em; }
      .fbn-om-card h3 ha-icon { --mdc-icon-size: 20px; width: 20px; height: 20px; color: var(--fbn-accent); }
      .fbn-om-card h4 { margin: 10px 0 4px; font-size: 0.82em; color: var(--fbn-header-text); font-weight: 600; }
      .fbn-om-big { display: flex; gap: 16px; font-size: 1.25em; font-weight: 600; }
      .fbn-om-big ha-icon { --mdc-icon-size: 18px; width: 18px; height: 18px; margin-right: 4px; color: var(--fbn-accent); }
      .fbn-om-spark { width: 100%; height: 44px; margin-top: 6px; }
      .fbn-sp-down { stroke: var(--fbn-accent); } .fbn-sp-up { stroke: var(--fbn-active, #43a047); }
      .fbn-om-bar { display: grid; grid-template-columns: 90px 1fr auto; align-items: center; gap: 8px; font-size: 0.85em; margin: 3px 0; }
      .fbn-om-bar i { height: 8px; border-radius: 4px; background: rgba(127,127,127,.2); overflow: hidden; display: block; }
      .fbn-om-bar b { display: block; height: 100%; background: var(--fbn-accent); }
      .fbn-om-bar em { font-style: normal; color: var(--fbn-header-text); }
      .fbn-x-input { flex: 1 1 180px; min-width: 0; padding: 6px 8px; border: 1px solid var(--divider-color); border-radius: 6px; background: transparent; color: inherit; font: inherit; }
      .fbn-om-table { width: 100%; border-collapse: collapse; font-size: 0.88em; }
      .fbn-om-table th, .fbn-om-table td { text-align: right; padding: 3px 4px; }
      .fbn-om-table th:first-child, .fbn-om-table td:first-child { text-align: left; }
      .fbn-om-hint { margin: 8px 16px 0; font-size: 0.8em; color: var(--fbn-header-text); }
      .fbn-om-card .fbn-om-hint { margin: 0; }
      .fbn-om-err { color: var(--error-color, #db4437); display: flex; gap: 4px; align-items: center; }
      .fbn-mm-wrap { padding: 0 16px; overflow: auto; max-height: 75vh; touch-action: pan-x pan-y; cursor: grab; }
      .fbn-mm-wrap.fbn-mm-dragging { cursor: grabbing; user-select: none; }
      .fbn-mm-svg { max-width: none; height: auto; display: block; margin: 0; }
      .fbn-mm-zoom { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 4px 16px 2px; }
      .fbn-mm-zoom input[type=range] { flex: 1 1 120px; min-width: 90px; max-width: 320px; accent-color: var(--fbn-accent); }
      .fbn-mm-zoomval { min-width: 3.2em; text-align: center; font-variant-numeric: tabular-nums; }
      .fbn-mm-zbtn ha-icon { --mdc-icon-size: 18px; width: 18px; height: 18px; }
      .fbn-mm-zoomhint { margin: 2px 16px 6px; }
      .fbn-mm-node.fbn-mm-sw rect { stroke: var(--fbn-accent); stroke-dasharray: 6 2; }
      .fbn-mm-node rect { fill: var(--card-background-color, #fff); stroke: var(--fbn-accent); stroke-width: 1.5; }
      .fbn-mm-node.fbn-mm-cl rect { stroke: var(--divider-color, #999); stroke-dasharray: 4 3; }
      .fbn-mm-node.fbn-mm-off rect { stroke: var(--fbn-blocked, #db4437); opacity: .6; }
      .fbn-mm-node.fbn-mm-link { cursor: pointer; }
      .fbn-mm-node.fbn-mm-link:hover rect, .fbn-mm-node.fbn-mm-link:focus-visible rect { stroke-width: 3; }
      .fbn-mm-node.fbn-mm-link:focus-visible { outline: none; }
      .fbn-mm-node ha-icon { --mdc-icon-size: 24px; width: 24px; height: 24px; color: var(--fbn-accent); }
      .fbn-mm-node.fbn-mm-cl ha-icon { --mdc-icon-size: 18px; width: 18px; height: 18px; }
      .fbn-mm-lbl { font-size: 9px; fill: var(--fbn-header-text, #777); }
      .fbn-mm-t { font-size: 12px; font-weight: 600; fill: var(--primary-text-color, #222); }
      .fbn-mm-s { font-size: 10px; fill: var(--fbn-header-text, #777); }
      .fbn-mm-edge { fill: none; stroke: var(--fbn-accent); stroke-width: 2; }
      .fbn-mm-dash { stroke: var(--divider-color, #999); stroke-dasharray: 4 3; stroke-width: 1.5; }
      .fbn-mm-edge.fbn-mm-slow { stroke: var(--error-color, #db4437); }
      .fbn-mm-edge.fbn-mm-mid { stroke: var(--warning-color, #ffa600); }
      .fbn-mm-edge.fbn-mm-fast { stroke: var(--success-color, #43a047); }
      .fbn-mm-off.fbn-mm-edge { stroke: var(--fbn-blocked, #db4437); opacity: .5; }
      .fbn-meshmap .settings-accordion { margin: 8px 16px 0; }
      .fbn-tb-version { font-size: 12px; opacity: .7; }
      .fbn-tb-update { font-size: 11px; font-weight: 700; border-radius: 99px; padding: 1px 8px; background: #ed8c2a; color: #1a231c; }
      .fbn-exp-row, .fbn-sw-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 4px 0; width: 100%; }
      .fbn-exp-name, .fbn-sw-row > span:first-child { flex: 1 1 140px; min-width: 0; }
      .fbn-exp-name small { opacity: .6; }
      .fbn-exp-line { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; width: 100%; padding: 2px 0; }
      .fbn-exp-line small { opacity: .75; }
      .fbn-exp-line[hidden], .fbn-exp-hover[hidden] { display: none !important; }
      .fbn-exp-given { opacity: .75; }
      .fbn-exp-fold { width: 100%; margin: 8px 0; }
      .fbn-exp-fold > summary { cursor: pointer; opacity: .85; }
      .fbn-exp-hover { display: inline-block; vertical-align: middle; }
      .fbn-exp-hover .msw-marke { position: relative; justify-content: center; min-width: 96px; min-height: 24px; }
      .fbn-exp-hover .msw-badge { cursor: pointer; }
      .fbn-exp-hover .msw-knopf { position: absolute; top: 0; visibility: hidden; }
      .fbn-exp-hover .msw-knopf.ja { left: calc(50% - 28px); }
      .fbn-exp-hover .msw-knopf.nein { left: calc(50% + 4px); }
      .fbn-exp-hover.open .msw-knopf, .fbn-exp-hover:has(:focus-visible) .msw-knopf { visibility: visible; }
      .fbn-exp-hover.open .msw-badge, .fbn-exp-hover:has(:focus-visible) .msw-badge { opacity: 0; pointer-events: none; }
      @media (hover: hover) and (pointer: fine) {
        .fbn-exp-hover:hover .msw-knopf { visibility: visible; }
        .fbn-exp-hover:hover .msw-badge { opacity: 0; pointer-events: none; }
      }
      .fbn-exp-call { width: 100%; box-sizing: border-box; border: 2px solid #ed8c2a; border-radius: 12px; padding: 12px; margin: 8px 0; }
      .fbn-exp-call strong { display: flex; align-items: center; gap: 8px; }
      .fbn-exp-call .msw-reihe { margin-top: 4px; }
      .fbn-exp-head { width: 100%; margin: 10px 0 2px; }
      .fbn-msw-welt { width: 100%; }
      .fbn-ctl-wlan:disabled { opacity: .6; cursor: default; }
      .fbn-wlan { padding-bottom: 8px; }
      .fbn-wl-head, .fbn-wl-chips { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 6px 16px; }
      .fbn-wl-head p { margin: 0; flex: 1 1 200px; }
      .fbn-wl-chip { border: 1px solid currentColor; border-radius: 99px; padding: 2px 10px; font-size: 12px; }
      .fbn-wl-q4 { color: var(--success-color, #2e7d32); }
      .fbn-wl-q3 { color: #6a8f2f; }
      .fbn-wl-q2 { color: var(--warning-color, #b26a00); }
      .fbn-wl-q1 { color: var(--error-color, #c62828); }
      .fbn-wl-hint { margin: 4px 0; width: 100%; }
      .fbn-wl-svg { display: block; width: 100%; max-width: 320px; margin: 0 auto; }
      .fbn-wl-ring { fill: none; stroke: var(--divider-color, #ccc); stroke-width: 1; }
      .fbn-wl-center { fill: var(--card-background-color, #fff); stroke: var(--primary-text-color, #212121); }
      .fbn-wl-dot { cursor: pointer; }
      .fbn-wl-dot circle { fill: var(--card-background-color, #fff); stroke: currentColor; stroke-width: 3; }
      .fbn-wl-dot text { fill: var(--primary-text-color, #212121); font-size: 11px; font-weight: 700; text-anchor: middle; }
      .fbn-mm-edit { display: flex; flex-wrap: wrap; gap: 6px; margin: 4px 16px 2px; }
      .fbn-mm-edit-on { background: var(--fbn-accent); color: var(--text-primary-color, #fff); }
      .fbn-mm-editing [data-dragref] { cursor: move; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
      .fbn-mm-editing .fbn-mm-wrap { cursor: default; }
      .fbn-mm-node.fbn-mm-drop-cand rect { stroke-dasharray: 3 3; stroke-width: 2.5; }
      .fbn-mm-node.fbn-mm-drop-ok rect { stroke: var(--success-color, #43a047); stroke-width: 4; stroke-dasharray: none; }
      details.fbn-mm-drop-cand > summary { outline: 2px dashed var(--fbn-accent); outline-offset: -2px; }
      details.fbn-mm-drop-ok > summary { outline: 3px solid var(--success-color, #43a047); outline-offset: -3px; }
      .fbn-mm-dragsrc { opacity: .4; }
      .fbn-rowimg { width: 22px; height: 22px; border-radius: 50%; object-fit: cover; flex: 0 0 auto; display: none; }
      .fbn-rowimg[src] { display: block; }
      .fbn-rowimg[src] + .fbn-rowicon { display: none; }
      .fbn-ctl-verbox {
        display: inline-flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-left: auto;
      }
      .fbn-ctl-version {
        display: inline-flex; align-items: center; gap: 4px;
        font-size: 0.8em; color: var(--fbn-header-text); opacity: 0.85;
      }
      .fbn-ctl-version ha-icon, .fbn-ctl-update ha-icon { --mdc-icon-size: 15px; width: 15px; height: 15px; }
      .fbn-ctl-update {
        display: inline-flex; align-items: center; gap: 4px; text-decoration: none;
        font-size: 0.8em; font-weight: 600; line-height: 1.4; padding: 2px 10px; border-radius: 12px;
        background: var(--fbn-update-bg, var(--warning-color, #ff9800)); color: #fff;
      }
      a.fbn-ctl-update:hover { filter: brightness(1.1); }
      a.fbn-ctl-update:focus-visible { outline: 2px solid var(--fbn-accent); outline-offset: 2px; }
      .fbn-ctl-mismatch { background: var(--error-color, #db4437); font-weight: 500; }
      .fbn-ctl-chip, .fbn-ctl-btn {
        display: inline-flex; align-items: center; gap: 5px;
        border: 1px solid var(--fbn-border); border-radius: 16px;
        background: none; color: inherit; cursor: pointer;
        padding: 4px 12px; font: inherit; font-size: 0.85em; line-height: 1.4;
      }
      .fbn-ctl-chip ha-icon, .fbn-ctl-btn ha-icon {
        --mdc-icon-size: 16px; width: 16px; height: 16px;
      }
      .fbn-ctl-wlan[aria-pressed="true"], .fbn-ctl-mac[aria-pressed="true"] {
        border-color: var(--fbn-active); color: var(--fbn-active);
      }
      .fbn-ctl-wlan[aria-pressed="false"], .fbn-ctl-mac[aria-pressed="false"]:not(.fbn-ctl-armed) { opacity: 0.6; }
      .fbn-ctl-btn:hover, .fbn-ctl-chip:hover { background: var(--fbn-header-bg); }
      .fbn-ctl-btn[disabled] { opacity: 0.6; cursor: default; }
      .fbn-ctl-armed {
        border-color: var(--fbn-blocked); color: var(--fbn-blocked);
        font-weight: 600;
      }
      .fbn-mesh {
        flex: 1 1 100%; display: flex; flex-wrap: wrap; align-items: center;
        gap: 6px 10px; border: 1px solid var(--fbn-border); border-radius: 12px;
        padding: 6px 12px;
      }
      .fbn-mesh-incomplete { border-color: var(--fbn-blocked); }
      .fbn-mesh-title {
        display: inline-flex; align-items: center; gap: 5px; font-size: 0.85em;
      }
      .fbn-mesh-title ha-icon { --mdc-icon-size: 18px; width: 18px; height: 18px; }
      .fbn-mesh-title > span { color: var(--fbn-header-text); }
      .fbn-mesh-members { display: inline-flex; flex-wrap: wrap; gap: 4px 12px; flex: 1 1 auto; }
      .fbn-mesh-member {
        display: inline-flex; align-items: center; gap: 4px; font-size: 0.85em;
      }
      .fbn-mesh-member ha-icon { --mdc-icon-size: 16px; width: 16px; height: 16px; }
      .fbn-mesh-on ha-icon { color: var(--fbn-active); }
      .fbn-mesh-off { opacity: 0.6; }
      .fbn-mesh-off ha-icon { color: var(--fbn-blocked); }
      .fbn-ctl-chip:focus-visible, .fbn-ctl-btn:focus-visible {
        outline: 2px solid var(--fbn-accent); outline-offset: 2px;
      }
      /* 2.4.0: Ist die Kartenhoehe begrenzt (Raster-Zeilen im Abschnitte-Layout, Panel,
         feste Hoehe), fuellt die Karte den Platz und die Geraeteliste scrollt senkrecht
         mit einem Balken am rechten Rand. Ohne Begrenzung aendert sich nichts. */
      fritzbox-netzwerk-card { display: block; height: 100%; }
      .fbn-card { height: 100%; box-sizing: border-box; display: flex; flex-direction: column; }
      .fbn-card > .fbn-root { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column; }
      .fbn-root > * { flex: 0 0 auto; }
      .fbn-root > .fbn-scrollwrap { flex: 0 1 auto; min-height: 0; display: flex; flex-direction: column; }
      .fbn-root > .fbn-online, .fbn-root > .fbn-meshmap, .fbn-root > .fbn-wlan, .fbn-root > .fbn-controls {
        flex: 0 1 auto; min-height: 0; overflow-y: auto; -webkit-overflow-scrolling: touch;
      }
      .fbn-scrollwrap { position: relative; }
      .fbn-scroll {
        overflow-x: auto; overflow-y: auto; -webkit-overflow-scrolling: touch;
        flex: 0 1 auto; min-height: 0; scrollbar-width: thin; scrollbar-gutter: auto;
      }
      .fbn-scroll::-webkit-scrollbar { width: 8px; height: 8px; }
      .fbn-scroll::-webkit-scrollbar-thumb { background: rgba(127, 127, 127, .45); border-radius: 4px; }
      .fbn-arrow {
        position: absolute; top: 0; bottom: 0; width: 34px; z-index: 5;
        border: none; cursor: pointer; display: flex; align-items: center;
        justify-content: center; color: var(--fbn-accent);
        background: linear-gradient(
          to var(--fbn-arrow-dir, right),
          var(--card-background-color, rgba(255,255,255,0.96)),
          rgba(0, 0, 0, 0)
        );
      }
      .fbn-arrow[hidden] { display: none; }
      .fbn-arrow ha-icon { --mdc-icon-size: 26px; width: 26px; height: 26px;
        background: var(--card-background-color, #fff); border-radius: 50%;
        box-shadow: 0 1px 4px rgba(0,0,0,0.25); }
      .fbn-arrow-left { left: 0; --fbn-arrow-dir: right; }
      .fbn-arrow-right { right: 0; --fbn-arrow-dir: left; }
      .fbn-arrow:focus-visible { outline: 2px solid var(--fbn-accent); outline-offset: -2px; }
      .fbn-table { width: 100%; border-collapse: collapse; font-size: 0.92em; }
      .fbn-th {
        position: sticky; top: 0; z-index: 1;
        background: var(--fbn-header-bg); color: var(--fbn-header-text);
        font-weight: 500; font-size: 0.85em; white-space: nowrap;
        padding: 8px 12px; cursor: pointer; user-select: none;
        border-bottom: 1px solid var(--fbn-border);
      }
      .fbn-th-inner { display: inline-flex; align-items: center; gap: 4px; }
      .fbn-th.fbn-sorted { color: var(--fbn-accent); }
      .fbn-sorticon { --mdc-icon-size: 14px; width: 14px; height: 14px; }
      .fbn-td {
        padding: 8px 12px; border-bottom: 1px solid var(--fbn-border);
        vertical-align: middle;
      }
      .fbn-compact .fbn-td, .fbn-compact .fbn-th { padding: 4px 8px; }
      .fbn-tr:nth-child(even) { background: var(--fbn-row-alt-bg); }
      .fbn-tr:last-child .fbn-td { border-bottom: none; }
      .fbn-inactive { opacity: 0.55; }
      .fbn-clickable { cursor: pointer; }
      .fbn-clickable:hover { background: var(--fbn-header-bg); }
      /* Sticky: Status und Gerätename bleiben beim Blättern links stehen. */
      .fbn-sticky .fbn-col-status {
        position: sticky; left: 0; z-index: 2; box-sizing: border-box;
        width: 40px; min-width: 40px;
        background: var(--card-background-color, #fff);
      }
      .fbn-sticky .fbn-col-name {
        position: sticky; left: 40px; z-index: 2; box-sizing: border-box;
        background: var(--card-background-color, #fff);
      }
      .fbn-sticky .fbn-th.fbn-col-status,
      .fbn-sticky .fbn-th.fbn-col-name {
        z-index: 3; background: var(--fbn-header-bg);
      }
      .fbn-namecell { display: flex; align-items: center; gap: 6px; min-width: 0; }
      .fbn-rowicon { --mdc-icon-size: 18px; width: 18px; height: 18px; flex: 0 0 auto; }
      .fbn-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
        max-width: 40vw; }
      .fbn-mono { font-family: var(--code-font-family, monospace); font-size: 0.95em; }
      .fbn-maccopy { cursor: copy; border-bottom: 1px dotted currentColor; }
      .fbn-maccopy:hover { color: var(--fbn-accent); }
      .fbn-maccopy:focus-visible { outline: 2px solid var(--fbn-accent); outline-offset: 1px; }
      .fbn-maccopy.fbn-copy-ok { color: var(--fbn-active); }
      .fbn-maccopy.fbn-copy-ok::after { content: " \\2713"; }
      .fbn-maccopy.fbn-copy-fail { color: var(--fbn-blocked); }
      .fbn-maccopy.fbn-copy-fail::after { content: " \\2715"; }
      .fbn-iplink {
        color: var(--fbn-accent); text-decoration: none;
        display: inline-flex; align-items: center; gap: 3px;
      }
      .fbn-iplink:hover { text-decoration: underline; }
      .fbn-iplink-icon {
        --mdc-icon-size: 13px; width: 13px; height: 13px; opacity: 0;
        transition: opacity 120ms ease;
      }
      .fbn-iplink:hover .fbn-iplink-icon,
      .fbn-iplink:focus-visible .fbn-iplink-icon { opacity: 0.7; }
      .fbn-halink { color: var(--fbn-accent); text-decoration: none; }
      .fbn-halink:hover { text-decoration: underline; }
      .fbn-halink:focus-visible { outline: 2px solid var(--fbn-accent); outline-offset: 2px; border-radius: 2px; }
      .fbn-dim { color: var(--fbn-inactive); }
      .fbn-ls-now { color: var(--fbn-active); }
      .fbn-traffic { display: inline-flex; flex-direction: column; align-items: flex-end; gap: 2px; min-width: 64px; }
      .fbn-traffic-bar { display: block; width: 100%; height: 3px; border-radius: 2px; background: var(--fbn-border, rgba(127,127,127,.25)); overflow: hidden; }
      .fbn-traffic-bar i { display: block; height: 100%; background: var(--fbn-accent); }
      .fbn-traffic-days { display: inline-flex; align-items: flex-end; gap: 3px; height: 32px; }
      .fbn-traffic-days i { display: block; width: 10px; background: var(--fbn-accent); border-radius: 2px 2px 0 0; }
      .fbn-lease { font-size: 0.85em; }
      .fbn-dot {
        display: inline-block; width: 10px; height: 10px; border-radius: 50%;
      }
      .fbn-dot-on { background: var(--fbn-active); }
      .fbn-dot-off { background: var(--fbn-inactive); }
      .fbn-badge {
        display: inline-block; border-radius: 4px; padding: 1px 6px;
        font-size: 0.72em; border: 1px solid var(--fbn-border); white-space: nowrap;
      }
      .fbn-badge-guest { color: var(--fbn-guest); border-color: var(--fbn-guest); }
      .fbn-badge-lost { color: var(--fbn-lost); border-color: var(--fbn-lost); }
      .fbn-badge-static { color: var(--fbn-static); border-color: var(--fbn-static); }
      .fbn-icon-blocked { color: var(--fbn-blocked); --mdc-icon-size: 18px; width: 18px; height: 18px; }
      .fbn-icon-update { color: var(--fbn-update); --mdc-icon-size: 18px; width: 18px; height: 18px; }
      .fbn-empty { padding: 16px; text-align: center; color: var(--fbn-inactive); }
      .fbn-clickable:focus-visible { outline: 2px solid var(--fbn-accent); outline-offset: -2px; }
      @media (prefers-reduced-motion: no-preference) {
        .fbn-chip, .fbn-tr { transition: color 120ms ease, background 120ms ease; }
      }
    `;
  }

  /**
   * Styles des Detail-Popups. Getrennt von _styles(), weil der Overlay-
   * Knoten am document.body haengt und dort sein eigenes <style> braucht.
   */
  _popupStyles() {
    return `
      .fbn-overlay {
        position: fixed; inset: 0; z-index: 9999;
        background: rgba(0, 0, 0, 0.45);
        display: flex; align-items: center; justify-content: center;
        padding: 16px;
      }
      .fbn-modal {
        background: var(--card-background-color, var(--ha-card-background, #fff));
        color: var(--primary-text-color, #212121);
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.35);
        width: min(460px, 100%); max-height: min(80vh, 640px);
        display: flex; flex-direction: column; overflow: hidden;
        font-family: var(--primary-font-family, inherit);
      }
      .fbn-modal-head {
        display: flex; align-items: center; gap: 12px;
        padding: 16px 16px 12px; border-bottom: 1px solid var(--divider-color, #e0e0e0);
      }
      .fbn-modal-icon { --mdc-icon-size: 26px; width: 26px; height: 26px; flex: 0 0 auto; }
      .fbn-modal-titles { flex: 1; min-width: 0; }
      .fbn-modal-title {
        font-size: 1.15em; font-weight: 500;
        overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      }
      .fbn-modal-sub {
        font-size: 0.82em; color: var(--secondary-text-color, #727272);
        display: flex; align-items: center; gap: 6px; margin-top: 2px;
      }
      .fbn-modal-close {
        border: none; background: none; cursor: pointer; padding: 4px;
        color: var(--secondary-text-color, #727272); border-radius: 50%;
        display: inline-flex; flex: 0 0 auto;
      }
      .fbn-modal-close:hover { background: var(--divider-color, #e0e0e0); }
      .fbn-modal-body { padding: 8px 16px; overflow-y: auto; }
      .fbn-modal-note {
        background: var(--warning-color, #ffa600); color: #000;
        border-radius: 6px; padding: 6px 10px; margin: 8px 0; font-size: 0.85em;
      }
      .fbn-gwlan-loading {
        padding: 24px 0; text-align: center; color: var(--secondary-text-color, #727272);
      }
      .fbn-gwlan-error {
        background: var(--error-color, #db4437); color: #fff;
      }
      .fbn-gwlan-qr {
        display: flex; justify-content: center; padding: 8px 0 16px;
      }
      .fbn-gwlan-qr img {
        width: 200px; height: 200px; background: #fff; padding: 8px;
        border-radius: 8px; box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
      }
      .fbn-drow {
        display: flex; justify-content: space-between; gap: 16px;
        padding: 7px 0; border-bottom: 1px solid var(--divider-color, #ededed);
      }
      .fbn-drow:last-child { border-bottom: none; }
      .fbn-photo-box { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
      .fbn-photo-img, .fbn-photo-ph { width: 96px; height: 96px; border-radius: 12px; object-fit: cover; background: rgba(127,127,127,.15); display: flex; align-items: center; justify-content: center; }
      .fbn-photo-img:not([src]) { visibility: hidden; }
      .fbn-photo-actions { display: flex; flex-wrap: wrap; gap: 6px; }
      .fbn-photo-status { flex-basis: 100%; }
      .fbn-assign { flex-direction: column; gap: 6px; }
      .fbn-assign .fbn-assign-box {
        display: flex; flex-direction: column; align-items: stretch; justify-content: flex-start;
        gap: 6px; text-align: left; width: 100%; min-width: 0; word-break: normal; overflow-wrap: anywhere;
      }
      .fbn-assign .fbn-assign-box .fbn-note-reserved { align-items: flex-start; text-align: left; }
      .fbn-assign-box .fbn-btn { align-self: flex-start; white-space: normal; }
      .fbn-assign-select { width: 100%; max-width: 100%; padding: 6px 8px; border-radius: 8px; box-sizing: border-box; }
      .fbn-hint { font-size: 0.8em; opacity: .75; margin-top: 4px; }
      .fbn-dt { color: var(--secondary-text-color, #727272); font-size: 0.9em; flex: 0 0 auto; }
      .fbn-dd {
        text-align: right; word-break: break-word;
        display: inline-flex; align-items: center; gap: 6px; justify-content: flex-end;
      }
      .fbn-dd.fbn-mono { font-family: var(--code-font-family, monospace); }
      .fbn-copy {
        border: none; background: none; cursor: pointer; padding: 2px;
        color: var(--secondary-text-color, #727272); display: inline-flex;
        border-radius: 4px;
      }
      .fbn-copy:hover { color: var(--primary-color, #03a9f4); }
      .fbn-copy ha-icon { --mdc-icon-size: 16px; width: 16px; height: 16px; }
      .fbn-namebtn {
        border: none; background: none; cursor: pointer; padding: 2px;
        color: var(--secondary-text-color, #727272); display: inline-flex;
        border-radius: 4px; flex: 0 0 auto;
      }
      .fbn-namebtn:hover { color: var(--primary-color, #03a9f4); }
      .fbn-namebtn ha-icon { --mdc-icon-size: 16px; width: 16px; height: 16px; }
      .fbn-namebtn[disabled] { opacity: 0.5; cursor: default; }
      .fbn-name-save { color: var(--success-color, #43a047); }
      .fbn-name-save:hover { color: var(--success-color, #43a047); }
      .fbn-name-cancel { color: var(--error-color, #db4437); }
      .fbn-name-cancel:hover { color: var(--error-color, #db4437); }
      .fbn-name-saved { color: var(--success-color, #43a047); cursor: default; }
      .fbn-name-edit {
        display: inline-flex; align-items: center; gap: 2px;
        flex: 1 1 auto; min-width: 0; justify-content: flex-end;
      }
      .fbn-name-input {
        flex: 1 1 auto; min-width: 0; max-width: 200px;
        border: 1px solid var(--divider-color, #e0e0e0); border-radius: 6px;
        background: var(--card-background-color, var(--ha-card-background, #fff));
        color: inherit; font: inherit; font-size: 0.95em; padding: 3px 6px;
      }
      .fbn-name-input[disabled] { opacity: 0.6; }
      .fbn-note-full { white-space: pre-wrap; word-break: break-word; }
      .fbn-label-chip {
        display: inline-block; border: 1px solid var(--divider-color, #e0e0e0); border-radius: 10px;
        padding: 0 8px; font-size: 0.9em;
      }
      .fbn-note-fields { display: flex; flex-direction: column; gap: 6px; align-items: stretch; flex: 1 1 auto; min-width: 0; }
      .fbn-note-fields input[type="text"], .fbn-note-fields textarea {
        border: 1px solid var(--divider-color, #e0e0e0); border-radius: 6px;
        background: var(--card-background-color, var(--ha-card-background, #fff));
        color: inherit; font: inherit; font-size: 0.95em; padding: 4px 6px;
        width: 100%; box-sizing: border-box; resize: vertical;
      }
      .fbn-note-reserved { display: flex; gap: 6px; align-items: center; font-size: 0.9em; }
      .fbn-note-hint { font-size: 0.8em; opacity: 0.7; }
      .fbn-prof-box { display: flex; flex-direction: column; gap: 6px; align-items: flex-start; }
      .fbn-prof-line { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
      .fbn-prof-select, .fbn-prof-minutes {
        font: inherit; color: inherit; background: var(--fbn-bg, transparent);
        border: 1px solid var(--fbn-border); border-radius: 6px; padding: 4px 8px; max-width: 100%;
      }
      .fbn-prof-minutes { width: 9em; }
      .fbn-prof-btn {
        display: inline-flex; align-items: center; gap: 4px; font: inherit; font-size: 0.9em;
        cursor: pointer; color: inherit; background: none; border: 1px solid var(--fbn-border);
        border-radius: 14px; padding: 3px 12px;
      }
      .fbn-prof-btn[disabled] { opacity: 0.5; cursor: default; }
      .fbn-prof-err { color: var(--fbn-blocked); font-size: 0.85em; }
      .fbn-prof-hint { font-size: 0.8em; opacity: 0.7; }
      .fbn-note-actions { display: flex; gap: 4px; justify-content: flex-end; }
      .fbn-note-form input[disabled], .fbn-note-form textarea[disabled] { opacity: 0.6; }
      .fbn-modal-foot {
        display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end;
        padding: 12px 16px 16px; border-top: 1px solid var(--divider-color, #e0e0e0);
      }
      .fbn-btn {
        display: inline-flex; align-items: center; gap: 6px;
        border: 1px solid var(--divider-color, #e0e0e0); border-radius: 8px;
        background: none; color: inherit; font: inherit; font-size: 0.9em;
        padding: 8px 14px; cursor: pointer;
      }
      .fbn-btn ha-icon { --mdc-icon-size: 18px; width: 18px; height: 18px; }
      a.fbn-btn { text-decoration: none; color: inherit; }
      .fbn-btn:hover { background: var(--divider-color, #f0f0f0); }
      .fbn-btn[disabled] { opacity: 0.6; cursor: default; }
      .fbn-btn-primary {
        border-color: var(--primary-color, #03a9f4); color: var(--primary-color, #03a9f4);
      }
      .fbn-dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; }
      .fbn-dot-on { background: var(--success-color, #43a047); }
      .fbn-dot-off { background: var(--disabled-text-color, #9e9e9e); }
    `;
  }
}

/* ------------------------------------------------------------------ */
/* Editor                                                              */
/* ------------------------------------------------------------------ */

const EDITOR_SCHEMA = [
  { name: "entity", required: true, selector: { entity: { domain: "sensor" } } },
  { name: "title", selector: { text: {} } },
  { name: "show_title", selector: { boolean: {} } },
  { name: "show_icon", selector: { boolean: {} } },
  { name: "show_rates", selector: { boolean: {} } },
  { name: "ip_filter", selector: { text: {} } },
  {
    name: "language",
    selector: {
      select: {
        mode: "dropdown",
        options: [
          { value: "", label: "Automatisch (Home Assistant)" },
          { value: "de", label: "Deutsch" },
          { value: "en", label: "English" },
          { value: "nl", label: "Nederlands" },
        ],
      },
    },
  },
  {
    type: "expandable",
    name: "spalten",
    title: "Spalten",
    flatten: true,
    icon: "mdi:table-column",
    schema: COLUMNS.map((column) => ({
      name: column.cfg,
      selector: { boolean: {} },
    })),
  },
  {
    type: "expandable",
    name: "darstellung",
    title: "Darstellung",
    flatten: true,
    icon: "mdi:tune",
    schema: [
      { name: "show_summary", selector: { boolean: {} } },
      { name: "show_search", selector: { boolean: {} } },
      { name: "show_filter", selector: { boolean: {} } },
      { name: "show_controls", selector: { boolean: {} } },
      { name: "show_cleanup", selector: { boolean: {} } },
      { name: "show_version", selector: { boolean: {} } },
      { name: "show_parental", selector: { boolean: {} } },
      { name: "show_static_ip", selector: { boolean: {} } },
      { name: "show_tabs", selector: { boolean: {} } },
      { name: "show_online", selector: { boolean: {} } },
      { name: "show_meshmap", selector: { boolean: {} } },
      { name: "color_lines_by_speed", selector: { boolean: {} } },
      { name: "show_wlan", selector: { boolean: {} } },
      {
        name: "group_by",
        selector: {
          select: {
            mode: "dropdown",
            options: [{ value: "", label: "Nicht gruppieren" }].concat(
              GROUP_MODES.map((mode) => ({ value: mode, label: mode }))
            ),
          },
        },
      },
      { name: "show_group_select", selector: { boolean: {} } },
      { name: "show_csv_export", selector: { boolean: {} } },
      { name: "remember_view", selector: { boolean: {} } },
      { name: "hide_inactive", selector: { boolean: {} } },
      { name: "compact", selector: { boolean: {} } },
      { name: "mac_click_copies", selector: { boolean: {} } },
      { name: "show_details_popup", selector: { boolean: {} } },
      { name: "open_device_on_click", selector: { boolean: {} } },
      { name: "show_scroll_arrows", selector: { boolean: {} } },
      { name: "sticky_name", selector: { boolean: {} } },
      { name: "ip_opens_web", selector: { boolean: {} } },
      { name: "ip_web_fallback", selector: { boolean: {} } },
      {
        name: "max_rows",
        selector: { number: { min: 0, max: 500, mode: "box" } },
      },
      {
        name: "max_visible_rows",
        selector: { number: { min: 0, max: 100, mode: "box" } },
      },
      {
        name: "refresh_interval",
        selector: { number: { min: 0, max: 600, mode: "box", unit_of_measurement: "s" } },
      },
    ],
  },
  {
    type: "expandable",
    name: "filter_buttons",
    title: "Filter-Buttons",
    flatten: true,
    icon: "mdi:filter-variant",
    schema: [
      { name: "filter_alle", selector: { boolean: {} } },
      { name: "filter_aktiv", selector: { boolean: {} } },
      { name: "filter_inaktiv", selector: { boolean: {} } },
      { name: "filter_gast", selector: { boolean: {} } },
      { name: "filter_gesperrt", selector: { boolean: {} } },
      { name: "filter_update", selector: { boolean: {} } },
      { name: "filter_fest", selector: { boolean: {} } },
      { name: "filter_vpn", selector: { boolean: {} } },
      { name: "filter_neu", selector: { boolean: {} } },
      { name: "filter_lange_offline", selector: { boolean: {} } },
      { name: "filter_verloren", selector: { boolean: {} } },
      { name: "filter_ausgeblendet", selector: { boolean: {} } },
      {
        name: "default_filter",
        selector: {
          select: {
            mode: "dropdown",
            options: FILTERS.map((filter) => ({ value: filter.key, label: filter.label })),
          },
        },
      },
    ],
  },
  {
    type: "expandable",
    name: "sortierung",
    title: "Sortierung",
    flatten: true,
    icon: "mdi:sort",
    schema: [
      {
        name: "sort_by",
        selector: {
          select: {
            mode: "dropdown",
            options: COLUMNS.map((column) => ({
              value: column.key,
              label: column.key === "status" ? "Status" : column.label,
            })),
          },
        },
      },
      {
        name: "sort_dir",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              { value: "asc", label: "Aufsteigend" },
              { value: "desc", label: "Absteigend" },
            ],
          },
        },
      },
    ],
  },
];

const EDITOR_LABELS = {
  entity: "Sensor mit der Geräteliste",
  title: "Titel",
  show_title: "Titel anzeigen",
  show_icon: "Icon vor dem Titel anzeigen",
  show_rates: "Down-/Upload der FRITZ!Box anzeigen",
  show_cleanup: "Knopf „Ungenutzte IPs freigeben“",
  ip_filter: "IP-Filter (Platzhalter erlaubt)",
  language: "Sprache der Karte",
  show_status: "Status",
  show_name: "Gerät",
  show_ip: "IP-Adresse",
  show_mac: "MAC-Adresse",
  show_connection: "Verbindung",
  show_ha_name: "Home-Assistant-Gerätename (verlinkt)",
  show_ip_type: "IP-Typ (DHCP oder statisch)",
  show_wan: "Internetzugang",
  show_update: "Firmware-Update",
  show_speed: "Tempo",
  show_model: "Modell",
  show_type: "Gerätetyp",
  show_last_seen: "Zuletzt online",
  show_traffic: "Datenverbrauch (7 Tage)",
  show_vendor: "Hersteller (aus der MAC-Adresse)",
  show_band: "Funkband (2,4 / 5 / 6 GHz)",
  show_connected_via: "Verbunden über (Mesh)",
  show_label: "Etikett",
  show_note: "Notiz",
  group_by: "Gruppierung",
  show_group_select: "Gruppierungs-Auswahl anzeigen",
  show_csv_export: "CSV-Export-Knopf anzeigen",
  remember_view: "Filter, Sortierung und Gruppierung merken",
  mac_click_copies: "Klick auf die MAC-Adresse kopiert sie",
  show_summary: "Zusammenfassung anzeigen",
  show_search: "Suchfeld anzeigen",
  show_filter: "Filterleiste anzeigen",
  show_controls: "Einstellungen (Steuerungsleiste) anzeigen",
  show_version: "Version (Accordion) und Update-Hinweis anzeigen",
  show_parental: "Zugangsprofil (Kindersicherung) im Popup anzeigen",
  show_static_ip: "Statische IP (experimentell) im Popup anzeigen",
  show_tabs: "Kategorien als Tabs anzeigen",
  show_online: "Reiter Online-Monitor anzeigen",
  show_meshmap: "Reiter Mesh (Karte) anzeigen",
  color_lines_by_speed: "Mesh-Linien nach Tempo färben",
  show_wlan: "Reiter WLAN-Qualität anzeigen",
  filter_alle: "Button „Alle“",
  filter_aktiv: "Button „Aktiv“",
  filter_inaktiv: "Button „Inaktiv“",
  filter_gast: "Button „Gast“",
  filter_gesperrt: "Button „Gesperrt“",
  filter_update: "Button „Update“",
  filter_fest: "Button „Feste IP“",
  filter_vpn: "Button „VPN“",
  filter_neu: "Button „Neu (7 Tage)“",
  filter_lange_offline: "Button „Lange offline“",
  filter_verloren: "Button „Verloren“",
  filter_ausgeblendet: "Button „Ausgeblendet“",
  hide_inactive: "Nicht verbundene Geräte ausblenden",
  compact: "Kompakte Zeilen",
  show_details_popup: "Klick öffnet ein Detail-Popup",
  open_device_on_click: "Klick öffnet das Home-Assistant-Gerät",
  show_scroll_arrows: "Blätter-Pfeile bei breiter Tabelle",
  sticky_name: "Gerätename beim Blättern festhalten",
  ip_opens_web: "Klick auf die IP öffnet die Weboberfläche",
  ip_web_fallback: "Notfalls http://IP verwenden",
  max_rows: "Höchstzahl Zeilen (0 = alle)",
  max_visible_rows: "Maximale Höhe in Zeilen, dann scrollen (0 = alle)",
  refresh_interval: "Liste höchstens alle … Sekunden neu zeichnen (0 = sofort)",
  sort_by: "Sortieren nach",
  sort_dir: "Richtung",
  default_filter: "Standardfilter beim Laden",
};

const EDITOR_HELPERS = {
  show_wlan: "Bewertet jedes WLAN-Gerät aus Signalstärke und Datenrate. Braucht die Integrationsoption „WLAN-Qualität und Funkkanäle“.",
  show_tabs: "Zeigt oben Reiter für die Kategorien Netzwerk, Online-Monitor, Mesh und Einstellungen. Jeder Reiter zeigt ausschließlich seine eigenen Elemente: Netzwerk die Filter, die Suche und die Geräteliste, Online-Monitor die Raten, Verbindungsdetails und Online-Zähler, Mesh die Karte, Einstellungen die Down/Up-Anzeige, die WLAN-Schalter, Neuverbinden/Neustart und die App-Version. Online-Monitor und Mesh erscheinen nur, wenn Daten da sind (Online-Monitor: Datenverbrauchs-Erfassung in den Integrationsoptionen an; Mesh: mindestens ein Repeater), Einstellungen nur, wenn die Steuerungsleiste aktiviert ist. Ohne Reiter erscheinen beide Bereiche wie bisher untereinander.",
  show_controls: "Zeigt in der Karte eine Leiste mit Live-Down/Up sowie – wenn die FRITZ!Box-Steuerung in den Integrationseinstellungen aktiviert ist – WLAN-Schaltern, MAC-Filter/Pairing und den Buttons Neuverbinden/Neustart. Gibt es Repeater, erscheint zusätzlich die Mesh-Gruppe (FRITZ!Box + Repeater) mit „Alle neu starten“.",
  show_version: "Zeigt in den Einstellungen die Version der Integration als ausklappbaren Bereich. Gibt es eine neuere Version, wird sie farblich hervorgehoben.",
  show_static_ip: "Zeigt im Geräte-Popup die Zeile „Statische IP“ (feste IPv4-Adresse zuweisen, mit Prüfung gegen doppelte Adressen). Schreiben nur mit eingeschalteter Integrationsoption.",
  show_parental: "Zeigt im Geräte-Popup die Auswahl des Zugangsprofils (Kindersicherung). Erscheint nur, wenn die Funktion in den Integrationsoptionen eingeschaltet ist.",
  hide_inactive: "Blendet Geräte aus, die gerade nicht verbunden sind. Die Ansichten „Inaktiv“ und „Lange offline“ zeigen sie trotzdem. Fehlen Offline-Geräte in der Liste, zuerst prüfen, ob dieser Schalter an ist und welcher Filter („Aktiv“, „Alle“) beim Laden gewählt wird.",
  default_filter: "Welcher Filter aktiv ist, wenn die Karte geladen oder neu geöffnet wird (z. B. „Aktiv“). Nach einem Refresh wird nicht mehr auf „Alle“ zurückgesetzt.",
  language: "Sprache der Beschriftungen in der Karte. „Automatisch“ folgt der in Home Assistant eingestellten Sprache (Deutsch, Englisch, Niederländisch).",
  show_title: "Zeigt den Titel in der Kopfzeile der Karte. Standard: „FRITZ!Box Netzwerk“. Ist auch Icon und Down-/Upload aus, entfällt die Kopfzeile (z. B. für ein Popup oder eine kompakte Ansicht).",
  show_icon: "Zeigt das Icon der Integration (256 × 256 px, wird mit 28 px dargestellt) vor dem Titel.",
  show_rates: "Zeigt rechts neben dem Titel den aktuellen Download (Pfeil nach unten) und Upload (Pfeil nach oben) der FRITZ!Box. Braucht die Verbindungsdaten der Integration.",
  show_cleanup: "Zeigt in der Werkzeugleiste den Knopf „Ungenutzte IPs freigeben“. Er erscheint nur, wenn „Ungenutzte Verbindungen entfernen erlauben“ in den Integrationsoptionen eingeschaltet ist, und fragt vor dem Ausführen nach.",
  filter_ausgeblendet: "Zeigt die Geräte, die du im Geräte-Popup ausgeblendet hast. Der Button erscheint nur, wenn es solche Geräte gibt.",
  filter_verloren: "Zeigt Geräte, die offline sind und länger als „Verloren nach (Tagen)“ in den Integrationsoptionen keine Nachricht gesendet haben. Der Button erscheint nur, wenn dort ein Wert über 0 steht.",
  ip_filter: "Zeigt nur Geräte, deren IP-Adresse passt – so lässt sich das Netz auf mehrere Karten verteilen (z. B. eine Karte „192.168.2.*“ für Drucker, eine „192.168.3.*“ für Lichter). „*“ steht für beliebig viele, „?“ für genau ein Zeichen. Mehrere Muster mit Komma oder Leerzeichen trennen; ein „!“ davor schließt aus (z. B. „192.168.1.* !192.168.1.1“). Leer = alle Geräte. Geräte ohne IP-Adresse werden bei gesetztem Filter nicht angezeigt. Die Zusammenfassung zählt dann nur diese Geräte.",
  show_ip_type: "Braucht die eingeschaltete IP-Typ-Erfassung in den Einstellungen der Integration.",
  show_ha_name: "Zeigt den Gerätenamen aus Home Assistant, sofern das Gerät dort eine MAC-Adresse hinterlegt hat. Ein Klick auf den Namen führt direkt zum Gerät.",
  show_band: "Zeigt, in welchem WLAN-Band ein Gerät gerade verbunden ist (2,4, 5 oder 6 GHz). Die Integration liest dazu die WLAN-Geräteliste der FRITZ!Box (Einstellung „WLAN-Band je Gerät erfassen“ der Integration). Geräte ohne WLAN-Verbindung zur Box – LAN, offline oder an einem Repeater, den die Box nicht selbst versorgt – zeigen „—“. Nur Anzeige: Ein Gerät einem Band zuzuweisen kann die FRITZ!Box nicht.",
  show_label: "Zeigt das eigene Etikett (z. B. „Kinderzimmer“). Etiketten und Notizen werden im Detail-Popup über den Stift bearbeitet und nur in Home Assistant gespeichert – die FRITZ!Box wird nicht verändert.",
  remember_view: "Merkt Filter, Sortierung, Gruppierung und eingeklappte Gruppen pro Browser (localStorage). Ändert man die Startwerte in dieser Konfiguration, gilt wieder die neue Vorgabe.",
  show_connected_via: "Zeigt den Mesh-Nachbarn (FRITZ!Box oder Repeater), über den ein Gerät gerade verbunden ist, mit der aktuellen Verbindungsrate als Tooltip. Braucht mindestens einen FRITZ!-Mesh-Repeater im Heimnetz; bei nur einer FRITZ!Box bleibt die Spalte leer. Die genaue Mesh-Datenstruktur der FRITZ!Box ist nicht an jeder Hardware/FRITZ!OS-Version geprüft – fehlt die Angabe bei einem Gerät, zeigt die Box dafür vermutlich keine eindeutige Verbindung.",
  filter_fest: "Zeigt nur Geräte mit fester IP-Adresse – am Gerät eingestellt oder von der FRITZ!Box reserviert – aktive und inaktive. Braucht die IP-Typ-Erfassung in den Einstellungen der Integration. Eine Reservierung innerhalb des DHCP-Bereichs meldet die FRITZ!Box nicht; solche Geräte gelten als „dynamisch“.",
  filter_vpn: "Zeigt nur VPN-Geräte: Gegenstellen, die die FRITZ!Box als VPN kennzeichnet, und Einträge ohne MAC-Adresse unter der Kennung „VPN:<IP>“ (seit 2.0.0). Ob die Box WireGuard-Gegenstellen so meldet, ist an keiner Box geprüft.",
  filter_neu: "Zeigt nur Geräte, die in den letzten 7 Tagen zum ersten Mal im Heimnetz aufgetaucht sind. Bereits vor der Installation dieser Funktion bekannte Geräte gelten nicht als „neu“.",
  filter_lange_offline: "Zeigt nur inaktive Geräte, die seit mindestens 30 Tagen nicht mehr gesehen wurden (oder noch nie, seit die Integration das erfasst). Daneben erscheint ein Knopf, um Namen und MAC-Adressen dieser Geräte zum Aufräumen zu kopieren.",
  show_vendor: "Zeigt den Hersteller, der zum Anfang der MAC-Adresse gehört (aus einer mitgelieferten Liste des IEEE, ohne Internetzugriff). Hilft, ein Gerät mit unklarem Namen zu erkennen. Smartphones mit „Privater WLAN-Adresse“ nutzen zufällige Adressen – dort steht „Zufällige MAC“.",
  mac_click_copies: "Ein Klick auf die MAC-Adresse in der Tabelle kopiert sie in die Zwischenablage, statt das Detail-Popup zu öffnen. Ohne HTTPS nutzt die Karte eine Ausweichmethode; klappt auch die nicht, erscheint ein Hinweis. Im Popup bleibt der Kopier-Knopf.",
  show_traffic: "Geschätzte Datenmenge je Gerät der letzten 7 Tage. Erscheint nur, wenn in den Integrationsoptionen „Datenverbrauch je Gerät erfassen“ aktiv ist und die Box Werte liefert. Klick auf die Spaltenüberschrift sortiert nach dem größten Verbraucher.",
  show_last_seen: "Wann ein Gerät zuletzt online war. Die FRITZ!Box liefert das nicht – die Integration schreibt es ab Installation selbst mit und speichert es dauerhaft.",
  show_details_popup: "Zeigt beim Antippen alle Felder eines Geräts, auch die auf schmalen Karten ausgeblendeten wie die MAC-Adresse.",
  open_device_on_click: "Wirkt nur, wenn das Detail-Popup ausgeschaltet ist.",
  show_scroll_arrows: "Passen nicht alle Spalten nebeneinander (z. B. auf dem Smartphone), wird die Tabelle waagerecht scrollbar. Diese Pfeile blättern zusätzlich per Klick; wischen geht auch direkt.",
  sticky_name: "Beim waagerechten Blättern bleiben Statuspunkt und Gerätename links stehen.",
  ip_opens_web: "Öffnet die von der FRITZ!Box gemeldete Geräteseite in einem neuen Browser-Tab.",
  ip_web_fallback: "Meldet die FRITZ!Box keine Adresse, wird http://<IP> versucht. Kann bei Geräten ohne Weboberfläche ins Leere laufen.",
  max_rows: "Begrenzt die Tabelle, zum Beispiel für eine Übersichtskarte.",
  max_visible_rows: "Begrenzt die Höhe der Karte: Die Geräteliste zeigt so viele Zeilen, die anderen Reiter werden ebenso hoch (mindestens 240 px). Darüber erscheint ein Scrollbalken. 0 zeigt alles.",
  refresh_interval: "Mindestabstand zwischen zwei automatischen Aktualisierungen der Liste. Beim Scrollen oder Bedienen wird zusätzlich gewartet, die Scrollposition bleibt erhalten. 0 aktualisiert sofort bei jeder Änderung.",
};

const EDITOR_TX = {
  de: {
    group_columns: "Spalten", group_display: "Darstellung",
    group_filter: "Filter-Buttons", group_sort: "Sortierung",
    colors_title: "Farben", reset: "Alle Farben zurücksetzen",
    note_theme: "aktuell: Standard des Themes ({v})", note_current: "aktuell: {v}",
    invalid: "Wert nicht gültig", asc: "Aufsteigend", desc: "Absteigend",
    lang_auto: "Automatisch (Home Assistant)",
  },
  en: {
    entity: "Sensor with the device list", title: "Title", show_title: "Show title", show_icon: "Show icon before the title", show_rates: "Show FRITZ!Box download/upload", show_cleanup: "\"Release unused IPs\" button", filter_verloren: '"Lost" button', filter_ausgeblendet: '"Hidden" button',
    language: "Card language",
    ip_filter: "IP filter (wildcards allowed)",
    help_ip_filter: "Shows only devices whose IP address matches, so the network can be split across several cards (e.g. one card \"192.168.2.*\" for printers, one \"192.168.3.*\" for lights). \"*\" stands for any number of characters, \"?\" for exactly one. Separate several patterns with a comma or space; a leading \"!\" excludes (e.g. \"192.168.1.* !192.168.1.1\"). Empty = all devices. With a filter set, devices without an IP address are not shown. The summary then counts only these devices.",
    show_status: "Status", show_name: "Device", show_ip: "IP address",
    show_mac: "MAC address", show_connection: "Connection",
    show_ha_name: "Home Assistant device name (linked)",
    show_ip_type: "IP type (DHCP or static)", show_wan: "Internet access",
    show_update: "Firmware update", show_speed: "Speed", show_model: "Model",
    show_type: "Device type", show_last_seen: "Last seen", show_traffic: "Data usage (7 days)",
    show_vendor: "Manufacturer (from the MAC address)",
    show_band: "Wi-Fi band (2.4 / 5 / 6 GHz)",
    show_connected_via: "Connected via (mesh)",
    show_label: "Label",
    show_note: "Note",
    group_by: "Grouping",
    show_group_select: "Show grouping selector",
    show_csv_export: "Show CSV export button",
    remember_view: "Remember filter, sorting and grouping",
    mac_click_copies: "Clicking the MAC address copies it",
    help_show_band: "Shows which Wi-Fi band a device is currently connected on (2.4, 5 or 6 GHz). The integration reads the FRITZ!Box Wi-Fi device list for this (integration setting \"Track Wi-Fi band per device\"). Devices without a Wi-Fi connection to the box - wired, offline, or behind a repeater the box does not serve itself - show \"\u2014\". Display only: the FRITZ!Box cannot assign a device to a band.",
    help_show_connected_via: "Shows the mesh neighbor (FRITZ!Box or repeater) a device is currently connected through, with the current link rate as a tooltip. Needs at least one FRITZ! mesh repeater on the network; with a single FRITZ!Box the column stays empty. The FRITZ!Box's exact mesh data structure has not been verified on every hardware/FRITZ!OS version \u2013 if a device is missing this value, the box likely does not report one clear connection for it.",
    help_filter_fest: "Shows only devices with a fixed IP address - set on the device or reserved by the FRITZ!Box - active and inactive. Needs IP type tracking in the integration settings. The FRITZ!Box does not report a reservation inside the DHCP range; such devices count as \"dynamic\".",
    help_filter_vpn: "Shows only VPN devices: peers the FRITZ!Box flags as VPN and entries without a MAC address kept as \"VPN:<IP>\" (since 2.0.0). Whether the box reports WireGuard peers this way is untested.",
    help_filter_neu: "Shows only devices that first appeared on the network within the last 7 days. Devices already known before this feature was installed do not count as \"new\".",
    help_filter_lange_offline: "Shows only inactive devices not seen for at least 30 days (or never, since the integration started tracking this). Also shows a button to copy these devices' names and MAC addresses for cleanup.",
    help_show_vendor: "Shows the manufacturer that belongs to the start of the MAC address (from a bundled IEEE list, no internet access needed). Helps to recognize a device with an unclear name. Smartphones with a \u201cPrivate Wi-Fi address\u201d use random addresses \u2013 those show \u201cRandom MAC\u201d.",
    help_mac_click_copies: "A click on the MAC address in the table copies it to the clipboard instead of opening the detail popup. Without HTTPS the card uses a fallback method; if that fails too, a notice appears. The popup keeps its copy button.",
    show_summary: "Show summary", show_search: "Show search field",
    show_filter: "Show filter bar",
    show_controls: "Show settings (controls bar)",
    show_version: "Show version and update notice",
    show_parental: "Show access profile (parental control) in the popup",
    show_static_ip: "Show static IP (experimental) in the popup",
    show_tabs: "Show categories as tabs",
    show_online: "Show Online monitor tab",
    help_show_online: "Shows the Online monitor tab (rates, connection details, online counter). Needs data-usage capture to be enabled in the integration options.",
    show_meshmap: "Show Mesh (map) tab",
    color_lines_by_speed: "Colour mesh lines by speed",
    show_wlan: "Show Wi-Fi quality tab",
    help_show_wlan: "Rates every Wi-Fi device from signal strength and data rate. Needs the integration option \"Wi-Fi quality and radio channels\".",
    help_show_meshmap: "Shows the mesh network as a map, like Home network → Mesh in the FRITZ!Box. Only appears if at least one repeater exists.",
    help_show_tabs: "Shows tabs for the Network, Online monitor, Mesh and Settings categories at the top. Each tab shows only its own elements: Network the filters, search and device list, Online monitor rates, connection details and counters, Mesh the map, Settings the download/upload display, Wi-Fi switches, reconnect/reboot and the app version. Online monitor and Mesh only appear when data exists; Settings only when the controls bar is enabled. Without tabs, both areas appear below each other as before.",
    help_show_controls: "Shows a bar with live download/upload and \u2013 if FRITZ!Box controls are enabled in the integration settings \u2013 Wi-Fi switches, MAC filter/pairing and reconnect/reboot buttons. If there are repeaters, a mesh group (FRITZ!Box + repeaters) with \u201cRestart all\u201d is shown as well.",
    help_show_version: "Shows the integration version as an accordion in the settings. If a newer version exists it is highlighted in colour.",
    help_show_static_ip: "Shows the “Static IP” row in the device popup (assign a fixed IPv4 address, checked against duplicates). Writing only with the integration option enabled.",
    help_show_parental: "Shows the access profile selection (parental control) in the device popup. Only appears if the feature is enabled in the integration options.",
    filter_alle: '"All" button', filter_aktiv: '"Active" button',
    filter_inaktiv: '"Inactive" button', filter_gast: '"Guest" button',
    filter_gesperrt: '"Blocked" button', filter_update: '"Update" button', filter_fest: '"Fixed IP" button', filter_vpn: '"VPN" button', filter_neu: '"New (7 days)" button', filter_lange_offline: '"Long offline" button',
    hide_inactive: "Hide disconnected devices", compact: "Compact rows",
    show_details_popup: "Click opens a detail popup",
    open_device_on_click: "Click opens the Home Assistant device",
    show_scroll_arrows: "Scroll arrows on wide tables",
    sticky_name: "Keep device name while scrolling",
    ip_opens_web: "Click on the IP opens the web interface",
    ip_web_fallback: "Fall back to http://IP",
    max_rows: "Maximum rows (0 = all)",
    max_visible_rows: "Maximum height in rows, then scroll (0 = all)",
    refresh_interval: "Redraw the list at most every … seconds (0 = immediately)",
    sort_by: "Sort by", sort_dir: "Direction",
    default_filter: "Default filter on load",
    help_hide_inactive: "Hides devices that are not connected right now. The \"Inactive\" and \"Long offline\" views still show them. If offline devices are missing from the list, first check whether this switch is on and which filter (\"Active\", \"All\") is selected on load.",
    help_default_filter: "Which filter is active when the card loads or is reopened (e.g. \"Active\"). After a refresh it no longer resets to \"All\".",
    help_language: 'Language of the card labels. "Automatic" follows the language configured in Home Assistant (German, English, Dutch).',
    help_show_title: "Shows the title in the card header. Default: \"FRITZ!Box Netzwerk\". If icon and download/upload are off too, the header disappears (e.g. for a popup or a compact view).",
    help_show_icon: "Shows the integration icon (256 × 256 px, displayed at 28 px) before the title.",
    help_show_rates: "Shows the FRITZ!Box's current download (arrow down) and upload (arrow up) to the right of the title. Needs the integration's connection data.",
    help_show_cleanup: "Shows the \"Release unused IPs\" button in the toolbar. It only appears when \"Allow removing unused connections\" is enabled in the integration options, and asks for confirmation before running.",
    help_filter_ausgeblendet: "Shows the devices you hid in the device popup. The button only appears when there are such devices.",
    help_filter_verloren: "Shows devices that are offline and have not sent a message for longer than \"Lost after (days)\" in the integration options. The button only appears when that value is above 0.",
    help_show_ip_type: "Requires IP type tracking enabled in the integration settings.",
    help_show_ha_name: "Shows the device name from Home Assistant if the device has a MAC address there. Clicking the name goes straight to the device.",
    help_show_traffic: "Estimated data volume per device over the last 7 days. Only shown when \"Record data usage per device\" is enabled in the integration options and the box delivers values. Click the column header to sort by the biggest consumer.",
    help_show_last_seen: "When a device was last online. The FRITZ!Box does not provide this – the integration records it from installation onward and stores it permanently.",
    help_show_details_popup: "Shows all fields of a device on tap, including those hidden on narrow cards such as the MAC address.",
    help_open_device_on_click: "Only applies when the detail popup is disabled.",
    help_show_scroll_arrows: "If not all columns fit side by side (e.g. on a phone), the table scrolls horizontally. These arrows page on click; swiping works too.",
    help_sticky_name: "While scrolling horizontally, the status dot and device name stay on the left.",
    help_ip_opens_web: "Opens the device page reported by the FRITZ!Box in a new browser tab.",
    help_ip_web_fallback: "If the FRITZ!Box reports no address, http://<IP> is tried. May lead nowhere for devices without a web interface.",
    help_max_rows: "Limits the table, for example for an overview card.",
    help_max_visible_rows: "Limits the card height: the device list shows this many rows, the other tabs get the same height (at least 240 px). Beyond that a scrollbar appears. 0 shows everything.",
    help_refresh_interval: "Minimum gap between two automatic list updates. While you scroll or interact, it waits additionally and the scroll position is kept. 0 updates immediately on every change.",
    group_columns: "Columns", group_display: "Appearance",
    group_filter: "Filter buttons", group_sort: "Sorting",
    colors_title: "Colors", reset: "Reset all colors",
    note_theme: "current: theme default ({v})", note_current: "current: {v}",
    invalid: "invalid value", asc: "Ascending", desc: "Descending",
    lang_auto: "Automatic (Home Assistant)",
    color_header_bg: "Header background", color_header_text: "Header text",
    color_row_text: "Row text", color_row_alt_bg: "Every other row",
    color_border: "Divider lines", color_active: "Active",
    color_inactive: "Inactive", color_guest: "Guest network",
    color_blocked: "Blocked", color_lost: "Lost", color_update: "Update available",
    color_static: "Static IP", color_accent: "Accent (sorting, filter)",
    color_cat_alle: "Icon category \"All\"", color_cat_aktiv: "Icon category \"Active\"", color_cat_inaktiv: "Icon category \"Inactive\"", color_cat_gast: "Icon category \"Guest\"", color_cat_gesperrt: "Icon category \"Blocked\"", color_cat_update: "Icon category \"Update\"", color_cat_fest: "Icon category \"Fixed IP\"", color_cat_vpn: "Icon category \"VPN\"",
  },
  nl: {
    entity: "Sensor met de apparaatlijst", title: "Titel", show_title: "Titel tonen", show_icon: "Pictogram voor de titel tonen", show_rates: "Download/upload van de FRITZ!Box tonen", show_cleanup: "Knop \"Ongebruikte IP's vrijgeven\"", filter_verloren: 'Knop "Verloren"', filter_ausgeblendet: 'Knop "Verborgen"',
    language: "Taal van de kaart",
    ip_filter: "IP-filter (jokertekens toegestaan)",
    help_ip_filter: "Toont alleen apparaten waarvan het IP-adres overeenkomt, zodat het netwerk over meerdere kaarten kan worden verdeeld (bijv. een kaart \"192.168.2.*\" voor printers, een kaart \"192.168.3.*\" voor lampen). \"*\" staat voor een willekeurig aantal tekens, \"?\" voor precies één teken. Scheid meerdere patronen met een komma of spatie; een \"!\" ervoor sluit uit (bijv. \"192.168.1.* !192.168.1.1\"). Leeg = alle apparaten. Bij een ingesteld filter worden apparaten zonder IP-adres niet getoond. De samenvatting telt dan alleen deze apparaten.",
    show_status: "Status", show_name: "Apparaat", show_ip: "IP-adres",
    show_mac: "MAC-adres", show_connection: "Verbinding",
    show_ha_name: "Home Assistant-apparaatnaam (gelinkt)",
    show_ip_type: "IP-type (DHCP of statisch)", show_wan: "Internettoegang",
    show_update: "Firmware-update", show_speed: "Snelheid", show_model: "Model",
    show_type: "Apparaattype", show_last_seen: "Laatst online", show_traffic: "Dataverbruik (7 dagen)",
    show_vendor: "Fabrikant (uit het MAC-adres)",
    show_band: "Wifi-band (2,4 / 5 / 6 GHz)",
    show_connected_via: "Verbonden via (mesh)",
    show_label: "Label",
    show_note: "Notitie",
    group_by: "Groepering",
    show_group_select: "Groeperingskeuze tonen",
    show_csv_export: "CSV-exportknop tonen",
    remember_view: "Filter, sortering en groepering onthouden",
    mac_click_copies: "Klik op het MAC-adres kopieert het",
    help_show_band: "Toont op welke wifi-band een apparaat nu verbonden is (2,4, 5 of 6 GHz). De integratie leest hiervoor de wifi-apparatenlijst van de FRITZ!Box (instelling \"Wifi-band per apparaat bijhouden\"). Apparaten zonder wifi-verbinding met de box - bekabeld, offline of achter een repeater die de box niet zelf bedient - tonen \"\u2014\". Alleen weergave: de FRITZ!Box kan een apparaat niet aan een band toewijzen.",
    help_show_connected_via: "Toont de meshbuur (FRITZ!Box of repeater) waarmee een apparaat nu verbonden is, met de huidige verbindingssnelheid als tooltip. Vereist minstens \u00e9\u00e9n FRITZ!-meshrepeater in het netwerk; met slechts \u00e9\u00e9n FRITZ!Box blijft de kolom leeg. De exacte meshgegevensstructuur van de FRITZ!Box is niet op elke hardware/FRITZ!OS-versie getest \u2013 ontbreekt deze waarde bij een apparaat, dan meldt de box daarvoor waarschijnlijk geen eenduidige verbinding.",
    help_filter_fest: "Toont alleen apparaten met een vast IP-adres - op het apparaat ingesteld of door de FRITZ!Box gereserveerd - actief en inactief. Vereist het bijhouden van het IP-type in de integratie-instellingen. Een reservering binnen het DHCP-bereik meldt de FRITZ!Box niet; zulke apparaten gelden als \"dynamisch\".",
    help_filter_vpn: "Toont alleen VPN-apparaten: gesprekspartners die de FRITZ!Box als VPN markeert en vermeldingen zonder MAC-adres onder de id \"VPN:<IP>\" (sinds 2.0.0). Of de box WireGuard-gesprekspartners zo meldt, is ongetest.",
    help_filter_neu: "Toont alleen apparaten die in de afgelopen 7 dagen voor het eerst in het netwerk zijn verschenen. Apparaten die al bekend waren voordat deze functie werd geïnstalleerd, gelden niet als \"nieuw\".",
    help_filter_lange_offline: "Toont alleen inactieve apparaten die minstens 30 dagen niet zijn gezien (of nooit, sinds de integratie dit bijhoudt). Toont ook een knop om namen en MAC-adressen van deze apparaten te kopiëren voor opschoning.",
    help_show_vendor: "Toont de fabrikant die bij het begin van het MAC-adres hoort (uit een meegeleverde IEEE-lijst, zonder internettoegang). Helpt een apparaat met een onduidelijke naam te herkennen. Smartphones met een \u201cPrivé wifi-adres\u201d gebruiken willekeurige adressen \u2013 daar staat \u201cWillekeurig MAC\u201d.",
    help_mac_click_copies: "Een klik op het MAC-adres in de tabel kopieert het naar het klembord in plaats van het detailvenster te openen. Zonder HTTPS gebruikt de kaart een terugvalmethode; lukt die ook niet, dan verschijnt een melding. Het detailvenster houdt zijn kopieerknop.",
    show_summary: "Samenvatting tonen", show_search: "Zoekveld tonen",
    show_filter: "Filterbalk tonen",
    show_controls: "Instellingen (bedieningsbalk) tonen",
    show_version: "Versie en updatemelding tonen",
    show_parental: "Toegangsprofiel (ouderlijk toezicht) in de popup tonen",
    show_static_ip: "Statisch IP (experimenteel) in de popup tonen",
    show_tabs: "Categorieën als tabs tonen",
    show_online: "Tab Online-monitor tonen",
    help_show_online: "Toont de tab Online-monitor (snelheden, verbindingsdetails, online-teller). Vereist ingeschakelde gegevensverbruik-registratie in de integratie-opties.",
    show_meshmap: "Tab Mesh (kaart) tonen",
    color_lines_by_speed: "Mesh-lijnen kleuren op snelheid",
    show_wlan: "Tab Wifi-kwaliteit tonen",
    help_show_wlan: "Beoordeelt elk wifi-apparaat op signaalsterkte en datasnelheid. Vereist de integratie-optie \"Wifi-kwaliteit en radiokanalen\".",
    help_show_meshmap: "Toont het mesh-netwerk als kaart, zoals Thuisnetwerk → Mesh in de FRITZ!Box. Verschijnt alleen als er minstens één repeater is.",
    help_show_tabs: "Toont bovenaan tabs voor de categorieën Netwerk, Online-monitor, Mesh en Instellingen. Elke tab toont uitsluitend de eigen elementen: Netwerk de filters, het zoekveld en de apparatenlijst, Online-monitor snelheden, verbindingsdetails en tellers, Mesh de kaart, Instellingen de download/upload-weergave, de wifi-schakelaars, opnieuw verbinden/herstarten en de app-versie. Online-monitor en Mesh verschijnen alleen met gegevens; Instellingen alleen als de bedieningsbalk is ingeschakeld. Zonder tabs verschijnen beide gebieden onder elkaar zoals voorheen.",
    help_show_controls: "Toont een balk met live download/upload en \u2013 als de FRITZ!Box-bediening in de integratie-instellingen is ingeschakeld \u2013 wifi-schakelaars, MAC-filter/koppelen en knoppen voor opnieuw verbinden/herstarten. Als er repeaters zijn, verschijnt ook de meshgroep (FRITZ!Box + repeaters) met \u201cAlles herstarten\u201d.",
    help_show_version: "Toont in de instellingen de versie van de integratie als uitklapbaar onderdeel. Is er een nieuwere versie, dan wordt die gekleurd gemarkeerd.",
    help_show_static_ip: "Toont in de apparaat-popup de rij „Statisch IP” (vast IPv4-adres toewijzen, gecontroleerd op dubbele adressen). Schrijven alleen met ingeschakelde integratie-optie.",
    help_show_parental: "Toont in de apparaat-popup de keuze van het toegangsprofiel (ouderlijk toezicht). Verschijnt alleen als de functie in de integratie-opties is ingeschakeld.",
    filter_alle: 'Knop "Alle"', filter_aktiv: 'Knop "Actief"',
    filter_inaktiv: 'Knop "Inactief"', filter_gast: 'Knop "Gast"',
    filter_gesperrt: 'Knop "Geblokkeerd"', filter_update: 'Knop "Update"', filter_fest: 'Knop "Vast IP"', filter_vpn: 'Knop "VPN"', filter_neu: 'Knop "Nieuw (7 dagen)"', filter_lange_offline: 'Knop "Lang offline"',
    hide_inactive: "Niet-verbonden apparaten verbergen", compact: "Compacte rijen",
    show_details_popup: "Klik opent een detailvenster",
    open_device_on_click: "Klik opent het Home Assistant-apparaat",
    show_scroll_arrows: "Bladerpijlen bij brede tabel",
    sticky_name: "Apparaatnaam vasthouden bij bladeren",
    ip_opens_web: "Klik op het IP opent de webinterface",
    ip_web_fallback: "Zo nodig http://IP gebruiken",
    max_rows: "Maximaal aantal rijen (0 = alle)",
    max_visible_rows: "Maximale hoogte in rijen, dan scrollen (0 = alle)",
    refresh_interval: "Lijst hoogstens elke … seconden opnieuw tekenen (0 = direct)",
    sort_by: "Sorteren op", sort_dir: "Richting",
    default_filter: "Standaardfilter bij laden",
    help_hide_inactive: "Verbergt apparaten die nu niet verbonden zijn. De weergaven \"Inactief\" en \"Lang offline\" tonen ze toch. Ontbreken offline-apparaten in de lijst, controleer dan eerst of deze schakelaar aan staat en welk filter (\"Actief\", \"Alle\") bij het laden is gekozen.",
    help_default_filter: "Welk filter actief is als de kaart wordt geladen of opnieuw geopend (bijv. \"Actief\"). Na een refresh wordt niet meer teruggezet naar \"Alle\".",
    help_language: 'Taal van de kaartlabels. "Automatisch" volgt de in Home Assistant ingestelde taal (Duits, Engels, Nederlands).',
    help_show_title: "Toont de titel in de kop van de kaart. Standaard: \"FRITZ!Box Netzwerk\". Zijn ook pictogram en download/upload uit, dan verdwijnt de kop (bijv. voor een pop-up of een compacte weergave).",
    help_show_icon: "Toont het pictogram van de integratie (256 × 256 px, weergegeven met 28 px) voor de titel.",
    help_show_rates: "Toont rechts van de titel de huidige download (pijl omlaag) en upload (pijl omhoog) van de FRITZ!Box. Heeft de verbindingsgegevens van de integratie nodig.",
    help_show_cleanup: "Toont de knop \"Ongebruikte IP's vrijgeven\" in de werkbalk. Verschijnt alleen als \"Ongebruikte verbindingen verwijderen toestaan\" in de integratieopties aan staat en vraagt om bevestiging.",
    help_filter_ausgeblendet: "Toont de apparaten die je in de apparaat-popup hebt verborgen. De knop verschijnt alleen als er zulke apparaten zijn.",
    help_filter_verloren: "Toont apparaten die offline zijn en langer dan \"Verloren na (dagen)\" in de integratieopties geen bericht hebben gestuurd. De knop verschijnt alleen bij een waarde boven 0.",
    help_show_ip_type: "Vereist dat het bijhouden van het IP-type is ingeschakeld in de integratie-instellingen.",
    help_show_ha_name: "Toont de apparaatnaam uit Home Assistant als het apparaat daar een MAC-adres heeft. Klikken op de naam gaat direct naar het apparaat.",
    help_show_traffic: "Geschat datavolume per apparaat over de afgelopen 7 dagen. Alleen zichtbaar als \"Dataverbruik per apparaat vastleggen\" in de integratie-opties aan staat en de box waarden levert. Klik op de kolomkop om op de grootste verbruiker te sorteren.",
    help_show_last_seen: "Wanneer een apparaat laatst online was. De FRITZ!Box levert dit niet – de integratie houdt het vanaf de installatie zelf bij en slaat het permanent op.",
    help_show_details_popup: "Toont bij tikken alle velden van een apparaat, ook die op smalle kaarten verborgen zijn zoals het MAC-adres.",
    help_open_device_on_click: "Werkt alleen als het detailvenster is uitgeschakeld.",
    help_show_scroll_arrows: "Passen niet alle kolommen naast elkaar (bijv. op een telefoon), dan schuift de tabel horizontaal. Deze pijlen bladeren ook per klik; vegen kan ook.",
    help_sticky_name: "Bij horizontaal bladeren blijven de statusstip en de apparaatnaam links staan.",
    help_ip_opens_web: "Opent de door de FRITZ!Box gemelde apparaatpagina in een nieuw browsertabblad.",
    help_ip_web_fallback: "Meldt de FRITZ!Box geen adres, dan wordt http://<IP> geprobeerd. Kan doodlopen bij apparaten zonder webinterface.",
    help_max_rows: "Beperkt de tabel, bijvoorbeeld voor een overzichtskaart.",
    help_max_visible_rows: "Beperkt de hoogte van de kaart: de apparatenlijst toont zoveel rijen, de andere tabs worden even hoog (minimaal 240 px). Daarboven verschijnt een schuifbalk. 0 toont alles.",
    help_refresh_interval: "Minimale tijd tussen twee automatische lijstupdates. Tijdens scrollen of bedienen wordt extra gewacht en de scrollpositie blijft behouden. 0 werkt direct bij elke wijziging bij.",
    group_columns: "Kolommen", group_display: "Weergave",
    group_filter: "Filterknoppen", group_sort: "Sorteren",
    colors_title: "Kleuren", reset: "Alle kleuren resetten",
    note_theme: "huidig: standaard van het thema ({v})", note_current: "huidig: {v}",
    invalid: "ongeldige waarde", asc: "Oplopend", desc: "Aflopend",
    lang_auto: "Automatisch (Home Assistant)",
    color_header_bg: "Kop-achtergrond", color_header_text: "Kop-tekst",
    color_row_text: "Rij-tekst", color_row_alt_bg: "Elke tweede rij",
    color_border: "Scheidingslijnen", color_active: "Actief",
    color_inactive: "Inactief", color_guest: "Gastnetwerk",
    color_blocked: "Geblokkeerd", color_lost: "Verloren", color_update: "Update beschikbaar",
    color_static: "Statisch IP", color_accent: "Accent (sorteren, filter)",
    color_cat_alle: "Pictogram categorie \"Alle\"", color_cat_aktiv: "Pictogram categorie \"Actief\"", color_cat_inaktiv: "Pictogram categorie \"Inactief\"", color_cat_gast: "Pictogram categorie \"Gast\"", color_cat_gesperrt: "Pictogram categorie \"Geblokkeerd\"", color_cat_update: "Pictogram categorie \"Update\"", color_cat_fest: "Pictogram categorie \"Vast IP\"", color_cat_vpn: "Pictogram categorie \"VPN\"",
  },
};

class FritzboxNetzwerkCardEditor extends HTMLElement {
  constructor() {
    super();
    this._config = withDefaults({});
    this._hass = null;
    this._rendered = false;
    this._focusedColorKey = null;
    // Siehe _preserveClearedTitle(): true, sobald der Nutzer den Titel
    // absichtlich auf "" geleert hat (nicht nur, wenn er aktuell leer IST -
    // das war der Fehler in der 1.6.2-Fassung dieses Fixes).
    this._titleCleared = false;
  }

  setConfig(config) {
    this._config = withDefaults(this._preserveClearedTitle(config));
    this._render();
    this._applyLanguage();
  }

  /**
   * Schuetzt einen vom Nutzer bewusst geleerten Titel vor withDefaults().
   *
   * Home Assistant entfernt ein leeres, optionales Textfeld beim
   * Zwischenspeichern aus der Kartenkonfiguration (um keine leeren
   * Strings in der YAML zu hinterlassen) und ruft danach setConfig()
   * erneut mit dieser bereinigten Konfiguration auf. Fehlt "title"
   * dadurch komplett, wuerde withDefaults() den Standardwert
   * "Netzwerkgeräte" wieder eintragen.
   *
   * Der 1.6.2-Fix hat das ueber einen Truthy-Check auf this._config.title
   * erkannt - das schlug aber ausgerechnet beim Loeschen des LETZTEN
   * Buchstabens fehl: in dem Moment ist this._config.title bereits selbst
   * "" (vom internen ha-form-Listener gesetzt, siehe _render()), ein
   * Truthy-Check haelt "" faelschlich fuer "nie gesetzt" und das Feld
   * sprang wieder auf "Netzwerkgeräte" zurueck - exakt der Fall, den ein
   * Nutzer nach 1.6.2 gemeldet hat. Jetzt wird stattdessen in
   * this._titleCleared gemerkt, OB der Nutzer zuletzt explizit "" gesetzt
   * hat (das Flag bleibt auch dann true, wenn der String selbst schon
   * leer ist). Nur bei einer bereits gerenderten Karte greift der Schutz,
   * damit eine wirklich neue Karte (noch kein Titel je gesetzt) weiterhin
   * "FRITZ!Box Netzwerk" als Startwert zeigt.
   */
  _preserveClearedTitle(config) {
    const incoming = { ...(config || {}) };
    if ("title" in incoming) {
      // 1.9.1 (Issue #17): "undefined"/"null" heisst ebenfalls "geleert" - so
      // meldet aktuelles Home Assistant ein leeres optionales Textfeld.
      if (incoming.title === undefined || incoming.title === null) incoming.title = "";
      this._titleCleared = incoming.title === "";
    } else if (this._rendered && this._titleCleared) {
      incoming.title = "";
    }
    return incoming;
  }

  set hass(hass) {
    this._hass = hass;
    if (this._form) this._form.hass = hass;
    this._applyLanguage();
  }

  /* -- Sprache des Editors ------------------------------------------ */

  _edLang() {
    return resolveLang(this._config, this._hass);
  }

  /** Beschriftung eines Konfigurationsfeldes in der Editor-Sprache. */
  _edLabel(name) {
    const lang = this._edLang();
    if (lang !== "de" && EDITOR_TX[lang] && EDITOR_TX[lang][name]) {
      return EDITOR_TX[lang][name];
    }
    return EDITOR_LABELS[name] || name;
  }

  /** Hilfetext eines Feldes in der Editor-Sprache (oder leer). */
  _edHelper(name) {
    const lang = this._edLang();
    if (lang !== "de" && EDITOR_TX[lang] && EDITOR_TX[lang][`help_${name}`]) {
      return EDITOR_TX[lang][`help_${name}`];
    }
    return EDITOR_HELPERS[name] || "";
  }

  /** Sonstige Editor-Texte (Gruppen, Farben, Notizen) in der Editor-Sprache. */
  _edUI(key, params) {
    const lang = this._edLang();
    const table = EDITOR_TX[lang] || EDITOR_TX.de;
    let text = table[key];
    if (text === undefined) text = EDITOR_TX.de[key];
    if (text === undefined) return key;
    if (params) {
      for (const name of Object.keys(params)) {
        text = text.replace(new RegExp(`\\{${name}\\}`, "g"), String(params[name]));
      }
    }
    return text;
  }

  /** Farb-Beschriftung in der Editor-Sprache (DE aus COLOR_EDITOR_FIELDS). */
  _edColorLabel(field) {
    const lang = this._edLang();
    if (lang !== "de" && EDITOR_TX[lang] && EDITOR_TX[lang][field.key]) {
      return EDITOR_TX[lang][field.key];
    }
    return field.label;
  }

  /** Baut das ha-form-Schema mit übersetzten Gruppentiteln und Auswahllisten. */
  _localizedSchema() {
    const lang = this._edLang();
    const groups = {
      spalten: "group_columns",
      darstellung: "group_display",
      filter_buttons: "group_filter",
      sortierung: "group_sort",
    };
    const localizeField = (field) => {
      if (field.name === "sort_by") {
        return {
          ...field,
          selector: {
            select: {
              mode: "dropdown",
              options: COLUMNS.map((column) => ({
                value: column.key,
                label: translate(lang, `col.${column.key}`),
              })),
            },
          },
        };
      }
      if (field.name === "sort_dir") {
        return {
          ...field,
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "asc", label: this._edUI("asc") },
                { value: "desc", label: this._edUI("desc") },
              ],
            },
          },
        };
      }
      if (field.name === "default_filter") {
        return {
          ...field,
          selector: {
            select: {
              mode: "dropdown",
              options: FILTERS.map((filter) => ({
                value: filter.key,
                label: translate(lang, `flt.${filter.key}`),
              })),
            },
          },
        };
      }
      if (field.name === "group_by") {
        return {
          ...field,
          selector: {
            select: {
              mode: "dropdown",
              options: [{ value: "", label: translate(lang, "group.none") }].concat(
                GROUP_MODES.map((mode) => ({ value: mode, label: translate(lang, `group.${mode}`) }))
              ),
            },
          },
        };
      }
      if (field.name === "language") {
        return {
          ...field,
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "", label: this._edUI("lang_auto") },
                { value: "de", label: "Deutsch" },
                { value: "en", label: "English" },
                { value: "nl", label: "Nederlands" },
              ],
            },
          },
        };
      }
      return field;
    };
    return EDITOR_SCHEMA.map((entry) => {
      if (entry.type === "expandable") {
        return {
          ...entry,
          title: this._edUI(groups[entry.name] || entry.name),
          schema: entry.schema.map(localizeField),
        };
      }
      return localizeField(entry);
    });
  }

  /** Wendet die aktuelle Sprache auf Formular und Farbbereich an. */
  _applyLanguage() {
    if (!this._rendered || !this._form) return;
    this._form.schema = this._localizedSchema();
    this._form.computeLabel = (schema) => this._edLabel(schema.name);
    this._form.computeHelper = (schema) => this._edHelper(schema.name);
    this._form.data = this._config;
    const title = this.querySelector(".fbn-color-title");
    if (title) title.textContent = this._edUI("colors_title");
    const reset = this.querySelector(".fbn-reset");
    if (reset) {
      reset.innerHTML = `<ha-icon icon="mdi:restore"></ha-icon>${escapeHtml(
        this._edUI("reset")
      )}`;
    }
    this._renderColors();
  }

  _fire(config) {
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config },
        bubbles: true,
        composed: true,
      })
    );
  }

  _render() {
    if (!this._rendered) {
      this.innerHTML = `
        <style>${this._styles()}</style>
        <div class="fbn-editor">
          <div class="fbn-ed-version">FRITZ!Box Netzwerk v${FBN_VERSION}</div>
          <div class="fbn-form"></div>
          <details class="fbn-color-editor">
            <summary>
              <ha-icon icon="mdi:palette-outline"></ha-icon>
              <span class="fbn-color-title">Farben</span>
              <ha-icon class="fbn-color-chevron" icon="mdi:chevron-down"></ha-icon>
            </summary>
            <div class="fbn-color-body">
              <button type="button" class="fbn-reset"><ha-icon icon="mdi:restore"></ha-icon>Alle Farben zurücksetzen</button>
              <div class="fbn-color-rows"></div>
            </div>
          </details>
        </div>`;

      this._form = document.createElement("ha-form");
      this._form.schema = EDITOR_SCHEMA;
      this._form.computeLabel = (schema) =>
        EDITOR_LABELS[schema.name] || schema.title || schema.name;
      this._form.computeHelper = (schema) => EDITOR_HELPERS[schema.name] || "";
      this._form.addEventListener("value-changed", (event) => {
        event.stopPropagation();
        // _titleCleared hier schon pflegen, nicht erst in setConfig():
        // ha-form liefert bei einem geleerten Textfeld "title": "" (anders
        // als der spaetere Umweg ueber Home Assistants eigenen
        // Konfigurations-Rahmen, der das Feld ganz entfernt, siehe
        // _preserveClearedTitle()).
        //
        // 1.9.1 (Issue #17): Aktuelles Home Assistant meldet ein geleertes,
        // nicht erforderliches Textfeld als "undefined" (nicht als ""). Das
        // wurde bisher nicht als "geleert" erkannt: der Titel fiel beim
        // Loeschen des letzten Buchstabens auf "Netzwerkgeräte" zurueck. Ein
        // leerer Titel ist erlaubt und bleibt ein leerer String - so geht er
        // auch beim Speichern nicht verloren und die Karte zeigt keine
        // Ueberschrift.
        const changed = { ...event.detail.value };
        if ("title" in changed) {
          if (changed.title === undefined || changed.title === null) changed.title = "";
          this._titleCleared = changed.title === "";
        }
        this._config = withDefaults({ ...this._config, ...changed });
        this._fire(this._config);
      });
      this.querySelector(".fbn-form").appendChild(this._form);

      this.querySelector(".fbn-reset").addEventListener("click", () => {
        // Der Fokusschutz wird hier bewusst uebergangen: ein Klick auf
        // "Zuruecksetzen" ist eine ausdrueckliche Nutzerentscheidung.
        this._focusedColorKey = null;
        const config = { ...this._config };
        for (const field of COLOR_EDITOR_FIELDS) config[field.key] = "";
        this._config = config;
        this._fire(config);
        this._renderColors();
      });

      this._rendered = true;
    }

    if (this._hass) this._form.hass = this._hass;
    this._form.data = this._config;
    this._renderColors();
  }

  _renderColors() {
    const container = this.querySelector(".fbn-color-rows");
    if (!container) return;

    container.innerHTML = COLOR_EDITOR_FIELDS.map((field) => {
      const raw = this._config[field.key] || "";
      const safe = sanitizeColor(raw);
      const effective = safe || COLOR_FALLBACKS[field.key];
      const hex = normalizeHex(safe) || "#888888";
      const label = this._edColorLabel(field);
      const note = safe
        ? this._edUI("note_current", { v: safe })
        : this._edUI("note_theme", { v: COLOR_FALLBACKS[field.key] });
      const invalid =
        raw && !safe
          ? `<span class="fbn-invalid">${escapeHtml(this._edUI("invalid"))}</span>`
          : "";
      return `
        <div class="fbn-color-row" data-key="${field.key}">
          <div class="fbn-color-meta">
            <span class="fbn-color-label">${escapeHtml(label)}</span>
            <span class="fbn-color-note">${escapeHtml(note)}</span>
            ${invalid}
          </div>
          <div class="fbn-color-controls">
            <span class="fbn-color-preview" style="background:${effective}"></span>
            <input class="fbn-color-text" type="text" value="${escapeHtml(raw)}"
                   placeholder="z. B. #4caf50" aria-label="${escapeHtml(label)}">
            <input class="fbn-color-pick" type="color" value="${hex}"
                   aria-label="${escapeHtml(label)}">
          </div>
        </div>`;
    }).join("");

    container.querySelectorAll(".fbn-color-row").forEach((row) => {
      const key = row.dataset.key;
      const text = row.querySelector(".fbn-color-text");
      const pick = row.querySelector(".fbn-color-pick");

      text.addEventListener("focus", () => {
        this._focusedColorKey = key;
      });
      text.addEventListener("blur", () => {
        if (this._focusedColorKey === key) this._focusedColorKey = null;
      });
      text.addEventListener("change", () => this._setColor(key, text.value));
      pick.addEventListener("change", () => this._setColor(key, pick.value));
    });

    // Fokus nach einem externen Neuzeichnen zurueckgeben.
    if (this._focusedColorKey) {
      const field = container.querySelector(
        `.fbn-color-row[data-key="${this._focusedColorKey}"] .fbn-color-text`
      );
      if (field) {
        const end = field.value.length;
        field.focus();
        field.setSelectionRange(end, end);
      }
    }
  }

  _setColor(key, value) {
    const config = { ...this._config, [key]: value || "" };
    this._config = config;
    this._fire(config);
    this._renderColors();
  }

  _styles() {
    return `
      .fbn-editor { display: flex; flex-direction: column; gap: 16px; }
      .fbn-color-editor {
        border: 1px solid var(--divider-color); border-radius: 6px; padding: 0;
      }
      .fbn-color-editor > summary {
        display: flex; align-items: center; gap: 8px; cursor: pointer;
        padding: 12px 16px; font-size: 16px; font-weight: 400;
        list-style: none;
      }
      .fbn-color-editor > summary::-webkit-details-marker { display: none; }
      .fbn-color-editor > summary::marker { content: ""; }
      .fbn-color-editor > summary ha-icon { --mdc-icon-size: 24px; width: 24px; height: 24px; }
      .fbn-color-title { flex: 1; }
      .fbn-color-chevron { transition: transform 180ms ease; }
      .fbn-color-editor[open] > summary .fbn-color-chevron { transform: rotate(180deg); }
      .fbn-color-body { padding: 0 16px 16px; }
      .fbn-reset {
        display: inline-flex; align-items: center; gap: 6px;
        border: 1px solid var(--divider-color); border-radius: 4px;
        background: none; color: var(--primary-color); font: inherit;
        font-size: 0.9em; padding: 6px 12px; cursor: pointer; margin-bottom: 12px;
      }
      .fbn-reset ha-icon { --mdc-icon-size: 18px; width: 18px; height: 18px; }
      .fbn-color-row {
        display: flex; align-items: center; justify-content: space-between;
        gap: 12px; padding: 8px 0; border-bottom: 1px solid var(--divider-color);
        flex-wrap: wrap;
      }
      .fbn-color-row:last-child { border-bottom: none; }
      .fbn-color-meta { display: flex; flex-direction: column; min-width: 140px; }
      .fbn-color-note { font-size: 0.75em; color: var(--secondary-text-color); }
      .fbn-invalid { font-size: 0.75em; color: var(--error-color); }
      .fbn-color-controls { display: flex; align-items: center; gap: 8px; }
      .fbn-color-preview {
        width: 22px; height: 22px; border-radius: 4px;
        border: 1px solid var(--divider-color); flex: 0 0 auto;
      }
      .fbn-color-text {
        width: 120px; padding: 4px 6px; font: inherit; font-size: 0.9em;
        border: 1px solid var(--divider-color); border-radius: 4px;
        background: none; color: var(--primary-text-color);
      }
      .fbn-color-pick {
        width: 34px; height: 28px; padding: 0; border: none; background: none;
        cursor: pointer;
      }
    `;
  }
}

/* ------------------------------------------------------------------ */
/* Registrierung                                                       */
/* ------------------------------------------------------------------ */

if (!customElements.get("fritzbox-netzwerk-card")) {
  customElements.define("fritzbox-netzwerk-card", FritzboxNetzwerkCard);
}
if (!customElements.get("fritzbox-netzwerk-card-editor")) {
  customElements.define("fritzbox-netzwerk-card-editor", FritzboxNetzwerkCardEditor);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === "fritzbox-netzwerk-card")) {
  window.customCards.push({
    type: "fritzbox-netzwerk-card",
    name: "FRITZ!Box Netzwerk",
    description: "Sortierbare Tabelle aller Geräte im FRITZ!Box-Heimnetz.",
    preview: false,
    documentationURL: "https://github.com/Meine-smarte-Welt/fritzbox_netzwerk",
  });
}

console.info(
  `%c FRITZBOX-NETZWERK-CARD %c ${FBN_VERSION} `,
  "color:#fff;background:#1c6ea4;font-weight:700;",
  "color:#1c6ea4;background:#fff;font-weight:700;"
);
