# Experimentelle Funktionen – FRITZ!Box Netzwerk

Stand: 2026-12-19 · Version: 2.4.2

Community-Rückmeldungen: Stand 2026-12-19 (Abruf zu 2.4.1); „–“ heißt: keine eingegangen, die Funktion ist neu.

Diese Funktionen sind **noch nicht bestätigt**. Die meisten wurden nur gegen nachgebaute Daten getestet, nicht an einer echten FRITZ!Box. Bestätigt Thorsten eine Funktion, wandert sie in die Historie unten.

**Seit 2.3.0** gilt: Kein Schalter versteckt experimentelle Funktionen. Die Karte kennzeichnet sie mit „Experimentell“ und bietet beim Darüberfahren (am Handy beim Antippen) ✓ (funktioniert) und ✕ (Fehler) an; ✕ öffnet https://feedback.meinesmartewelt.de/ in einem Fenster; gesendet wird erst beim Absenden. Seit 2.3.3 verschwindet das Zeichen nach gesendeter Rückmeldung an der Bedienstelle (je Benutzer und Version); in den Einstellungen steht dann „Rückmeldung gegeben“. Die Optionen, mit denen schreibende Funktionen oder Zugriffe auf die Weboberfläche freigegeben werden, bleiben wie bisher (Standard aus), auch die Kaskaden-Erkennung.

## Offen (noch zu prüfen)

| Funktion | Schlüssel | Seit | Warum experimentell | Was zu prüfen ist | Community-Rückmeldungen | Status |
|---|---|---|---|---|---|---|
| Signalstärke (dBm) bei manueller Mesh-Zuordnung (Pull Request #55) | `mesh_meta_signal` | 2.4.2 | Erweiterung von `mesh_meta` um `signal_dbm`; bisher nur mit simulierten Mesh-Daten und 13 automatisierten Tests geprüft, nicht im laufenden Home Assistant | 1. `set_mesh_parent` mit `signal_dbm: -50` aufrufen. 2. Prüfen, ob der Client die Signalstärke anzeigt. 3. Wert auf `-65` ändern und Aktualisierung prüfen. 4. Zuordnung auf „Automatisch“ zurücksetzen und ursprünglichen Signalwert kontrollieren. 5. Home Assistant neu starten und gespeicherte Werte prüfen | – | offen |


## Geprüft (Historie)

| Funktion | Geprüft am | In Version | Bestätigt von |
|---|---|---|---|
| Schalter „WLAN 6 GHz“ (nur mit Option „FRITZ!Box-Steuerung“; in der Karte nur für Admins mit Rückfrage), `wlan_6ghz` | 2026-12-07 | 2.3.2 | Thorsten; Community: 2× funktioniert |
| FRITZ!Box-Steuerung: WLAN schalten, neu verbinden, Neustart (Option), `controls` | 2026-12-07 | 2.3.2 | Thorsten; Community: 2× funktioniert |
| Reiter Online-Monitor, `online_monitor` | 2026-12-07 | 2.3.2 | Thorsten; Community: 3× funktioniert |
| WLAN-Qualität: Reiter „WLAN“, Bewertung je Gerät, Option `enable_wlan_quality`, `wlan_quality` | 2026-12-07 | 2.3.2 | Thorsten; Community: 6× funktioniert · Bandzuordnung danach in 2.3.2 geändert (#48) |
| Eigene Switches und Port-Angaben (Issue #46), Dienste `add_mesh_switch`, `remove_mesh_switch`, `set_mesh_port`, `mesh_switches_ports` | 2026-12-07 | 2.3.2 | Thorsten; Community: 1× funktioniert |
| Option Device-Tracker-Muster (Issue #42), `tracker_filter` | 2026-12-07 | 2.3.2 | Thorsten; Community: 2× funktioniert |
| Sensor „Verbindungsrate“ je Repeater (Issue #43), `repeater_rate` | 2026-12-07 | 2.3.2 | Thorsten; Community: 6× funktioniert |
| IP ändern (Issue #38), `change_ip` | 2026-12-07 | 2.3.2 | Thorsten; Community: 2× funktioniert |
| „Alle ungenutzten Verbindungen entfernen“ (Dienst `remove_unused_connections`), `remove_unused` | 2026-12-07 | 2.3.2 | Thorsten; Community: 1× funktioniert |
| Zugangsprofile der Kindersicherung (Option), `parental` | 2026-12-07 | 2.3.2 | Thorsten; Community: 1× funktioniert |
| CPU, RAM und Temperatur (Option), `system_stats` | 2026-12-07 | 2.3.2 | Thorsten; Community: 7× funktioniert |
| „Alle FRITZ!-Geräte neu starten“, `reboot_mesh` | 2026-12-07 | 2.3.2 | Thorsten; Community: 1× funktioniert |
| Geräte-Fotos, `device_photos` | 2026-12-08 | 2.3.3 | Thorsten (Auftrag zu 2.3.3); Community: 4× funktioniert zu 2.3.1/2.3.2 |
| Sensor „Externe IPv6“ (Issue #36), `external_ipv6` | 2026-12-08 | 2.3.3 | Thorsten (Auftrag zu 2.3.3); Community: „funktioniert“ |
| MAC-Filter / Pairing, `mac_filter` | 2026-12-08 | 2.3.3 | Thorsten (Auftrag zu 2.3.3); Community: „funktioniert“ |
| DNS-Einstellungen lesen und ändern, `dns_settings` | 2026-12-08 | 2.3.3 | Thorsten (Auftrag zu 2.3.3); Community: „funktioniert“ |
| Sensoren „Funkkanal 2,4 / 5 / 6 GHz“ (Issue #49), `wlan_channel` | 2026-12-08 | 2.3.4 | Thorsten (Auftrag zu 2.3.4); Community: 14× funktioniert zu 2.3.0–2.3.2 |
| Mesh-Zuordnung per Drag & Drop, „Als Zwischenstation behandeln“, Dienste `set_mesh_parent`, `set_mesh_hub`, `reset_mesh_topology`, `mesh_assign` | 2026-12-08 | 2.3.4 | Thorsten (Auftrag zu 2.3.4); Community: 16× funktioniert zu 2.3.0–2.3.2 · Korrektur zu #46 aus 2.3.3 dort noch nicht bestätigt |
| Switch-Erkennung in der Mesh-Karte (Issue #37), `switch_detection` | 2026-12-08 | 2.3.4 | Thorsten (Auftrag zu 2.3.4); Community: 11× funktioniert zu 2.3.1/2.3.2 |
| Schalter „WLAN 6 GHz“ nach Korrektur (#48), `wlan_6ghz` | 2026-12-08 | 2.3.5 | Thorsten (Regel 0.12); Community: „funktioniert“ zu 2.3.4 · Melder von #48 hat noch nicht bestätigt |
| Reiter Online-Monitor mit Ersatzanzeige, `online_monitor` | 2026-12-08 | 2.3.5 | Thorsten (Regel 0.12); Community: „funktioniert“ zu 2.3.4 · Ersatzanzeige auf der 6890 LTE nicht ausdrücklich bestätigt |
| Kaskadierte FRITZ!Boxen als Zwischenstation (Option), `cascade` | 2026-12-09 | 2.3.6 | Thorsten (Regel 0.12); Community: 3× funktioniert zu 2.3.4/2.3.5 |
| Statische IP setzen (Dienst `set_static_ip`), `static_ip` | 2026-12-09 | 2.3.6 | Thorsten (Regel 0.12); Community: 1× funktioniert zu 2.3.5 |
| VPN-Gegenstellen ohne MAC (Issue #29), `vpn_peers` | 2026-12-09 | 2.3.6 | Thorsten (Regel 0.12); Community: 1× funktioniert zu 2.3.5 |
| Datenverbrauch je Gerät (Option), `data_usage` | 2026-12-09 | 2.3.6 | Thorsten (Regel 0.12); Community: 7× funktioniert zu 2.3.0–2.3.5 · auf der 6890 LTE weiter keine Werte je Gerät (Ersatzanzeige) |
| Internetzugang eines Geräts sperren (Dienst `set_internet_access`), `internet_access` | 2026-12-09 | 2.3.6 | Thorsten (ausdrücklich); Community: 11× funktioniert zu 2.3.1–2.3.5 · die 2 Fehlermeldungen zu 2.3.1 nennen einen Switch und betreffen die Switch-Erkennung |
| Wiederverwendung der Web-Sitzung (Issue #35), `web_session` | 2026-12-13 | 2.3.7 | Thorsten (Regel 0.12); Community: mindestens 6× funktioniert zu 2.3.6 |
| Switch-Erkennung mit Abwahl „kein Switch“, `switch_detection` | 2026-12-13 | 2.3.7 | Thorsten (Regel 0.12); Community: mindestens 25× funktioniert zu 2.3.6 · die Fehlermeldung zu 2.3.2 ist durch die Abwahl behoben |
| Filter umkehren (zweiter Klick), `filter_invert` | 2026-12-13 | 2.3.7 | Thorsten (Regel 0.12); Community: mindestens 6× funktioniert zu 2.3.6 |
| Sensoren „Download/Upload diesen Monat“, `volume_month` | 2026-12-13 | 2.3.7 | Thorsten (Regel 0.12); Community: mindestens 13× funktioniert zu 2.3.6 · Verhalten nach Neueinwahl je Modell weiter beobachten |
| Signalstärke (dBm) und Raten hinter Repeatern (Issue #51), `link_signal` | 2026-12-15 | 2.4.1 | Thorsten (Regel 0.12); Community: 3× funktioniert zu 2.4.0 |
| Station als WLAN-Access-Point markieren (Wunsch aus Issue #46), `ap_wlan` | 2026-12-15 | 2.4.1 | Thorsten (Regel 0.12); Community: 1× funktioniert zu 2.4.0 |
| Geräte in der Liste ausblenden (Rückmeldung „Geräte löschen“), `hide_devices` | 2026-12-19 | 2.4.2 | Thorsten (Regel 0.12); Community: 3× funktioniert zu 2.4.0/2.4.1 |
| Band, Linkrate und Quelle bei der Mesh-Zuordnung (Pull Request #52, Issue #47), `mesh_meta` | 2026-12-19 | 2.4.2 | Thorsten (Regel 0.12); Community: 9× funktioniert zu 2.4.1 · die Fehlermeldung zur Mesh-Gruppierung nennt keine Funktion und bleibt offen |
| Download-/Upload-Rate bei Mobilfunk-Boxen (Wunsch aus den Rückmeldungen), `mobile_rates` | 2026-12-19 | 2.4.2 | Thorsten (Regel 0.12); Community: 3× funktioniert zu 2.4.1 |

Hinweis: `wlan_6ghz` und `online_monitor` waren nach Fehlermeldungen in 2.3.3 und 2.3.4 wieder offen. `switch_detection` war seit 2.3.4 geprüft, seit 2.3.6 nach Fehlermeldungen und der neuen Abwahl „kein Switch“ wieder offen und ist seit 2.3.7 wieder geprüft. Zu 2.4.1: Eine Fehlermeldung (2.3.6) nennt eine FRITZ!Box 7560 als Switch/Access Point hinter einer 7590, die nicht richtig erkannt wird. Ohne Diagnosedaten ist sie nicht nachvollziehbar und bleibt offen; `switch_detection` bleibt geprüft. Abhilfe: Option „Kaskadierte FRITZ!Boxen als Zwischenstation“ (`cascade`) oder im Popup „Als Zwischenstation behandeln“.
