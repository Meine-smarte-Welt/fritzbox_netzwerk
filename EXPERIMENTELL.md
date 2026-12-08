# Experimentelle Funktionen – FRITZ!Box Netzwerk

Stand: 2026-12-08 · Version: 2.3.5

Community-Rückmeldungen: Stand 2026-12-08 (Abruf zu 2.3.5), Meldungen zu 2.3.0 bis 2.3.4; „keine“ heißt: keine eingegangen.

Diese Funktionen sind **noch nicht bestätigt**. Die meisten wurden nur gegen nachgebaute Daten getestet, nicht an einer echten FRITZ!Box. Bestätigt Thorsten eine Funktion, wandert sie in die Historie unten.

**Seit 2.3.0** gilt: Kein Schalter versteckt experimentelle Funktionen. Die Karte kennzeichnet sie mit „Experimentell“ und bietet beim Darüberfahren (am Handy beim Antippen) ✓ (funktioniert) und ✕ (Fehler) an; ✕ öffnet https://feedback.meinesmartewelt.de/ in einem Fenster; gesendet wird erst beim Absenden. Seit 2.3.3 verschwindet das Zeichen nach gesendeter Rückmeldung an der Bedienstelle (je Benutzer und Version); in den Einstellungen steht dann „Rückmeldung gegeben“. Die Optionen, mit denen schreibende Funktionen oder Zugriffe auf die Weboberfläche freigegeben werden, bleiben wie bisher (Standard aus), auch die Kaskaden-Erkennung.

## Offen (noch zu prüfen)

| Funktion | Schlüssel | Seit | Warum experimentell | Was zu prüfen ist | Community-Rückmeldungen | Status |
|---|---|---|---|---|---|---|
| Kaskadierte FRITZ!Boxen als Zwischenstation in der Mesh-Karte (Issue #41), Option „Kaskadierte FRITZ!Boxen als Zwischenstation erkennen (experimentell)“ (`enable_cascade_detection`, Standard aus) | `cascade` | 2.1.1 (Option seit 2.1.2) | Nur gegen eine nachgebaute Topologie geprüft; in 2.1.1 galt die Regel immer und stufte jede per Kabel angeschlossene FRITZ!Box als Switch ein, auch reine Endgeräte | 1. Option einschalten, Home Assistant lädt die Integration neu · 2. Zwei bis drei FRITZ!Boxen per Kabel hintereinander (Router-Betrieb) · 3. Mesh-Karte öffnen · 4. Erwartet: Kette Box → Box → Box mit Router-Symbol, Endgeräte an der richtigen Box; eine FRITZ!Box, die nur Endgerät ist, erscheint nicht als Switch · 5. Option aus: Verhalten wie 2.1.0 | keine | offen |
| Wiederverwendung der Web-Sitzung (Issue #35) | `web_session` | 2.1.0 | Nur gegen simulierten Server geprüft; Ursache der Mails ungeklärt | Optionale Web-Funktionen einschalten, Abfrageintervall kurz · FRITZ!Box-Ereignisse zählen · Erwartet: deutlich weniger „Anmeldung an der Benutzeroberfläche“ | keine | offen |
| Statische IP setzen (Dienst `set_static_ip`) | `static_ip` | 1.8.0 | Undokumentierte Weboberfläche, nach Beschreibung eines Drittprojekts, an keiner Box geprüft | Gerät ohne feste IP · IP festlegen · in der FRITZ!Box-Oberfläche prüfen | keine | offen |
| VPN-Gegenstellen ohne MAC (Kennung `VPN:<IP>`, Issue #29) | `vpn_peers` | 2.0.0 | Unbekannt, ob die Box WireGuard-Gegenstellen so meldet | Box mit WireGuard-Gegenstelle · Diagnose `box_hosts.without_mac_samples` ansehen · Eintrag erscheint in Liste und Zählern | keine | offen |
| Datenverbrauch je Gerät (Option) | `data_usage` | 2.0.0 | Schätzung aus dem Online-Monitor der Weboberfläche | Plausibilität über mehrere Tage | 3× funktioniert, 1× Fehler (FRITZ!Box 6890 LTE: keine Werte; je Gerät dort voraussichtlich nicht möglich) | offen |
| Internetzugang eines Geräts sperren | `internet_access` | 1.2.0 | Im README als experimentell geführt | Gerät sperren und wieder freigeben | 3× funktioniert, 2× Fehler · beide Fehlertexte nennen einen Switch, keiner beschreibt ein Problem mit der Sperre (Einschätzung nach dem Text); bis 2.3.5 nichts daran geändert | offen |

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

Hinweis: `wlan_6ghz` und `online_monitor` waren nach Fehlermeldungen in 2.3.3 und 2.3.4 wieder offen.
