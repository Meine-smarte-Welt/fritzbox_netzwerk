# Experimentelle Funktionen – FRITZ!Box Netzwerk

Stand: 2026-12-09 · Version: 2.3.6

Community-Rückmeldungen: Stand 2026-12-09 (Abruf zu 2.3.6), Meldungen zu 2.3.0 bis 2.3.5; „keine“ heißt: keine eingegangen.

Diese Funktionen sind **noch nicht bestätigt**. Die meisten wurden nur gegen nachgebaute Daten getestet, nicht an einer echten FRITZ!Box. Bestätigt Thorsten eine Funktion, wandert sie in die Historie unten.

**Seit 2.3.0** gilt: Kein Schalter versteckt experimentelle Funktionen. Die Karte kennzeichnet sie mit „Experimentell“ und bietet beim Darüberfahren (am Handy beim Antippen) ✓ (funktioniert) und ✕ (Fehler) an; ✕ öffnet https://feedback.meinesmartewelt.de/ in einem Fenster; gesendet wird erst beim Absenden. Seit 2.3.3 verschwindet das Zeichen nach gesendeter Rückmeldung an der Bedienstelle (je Benutzer und Version); in den Einstellungen steht dann „Rückmeldung gegeben“. Die Optionen, mit denen schreibende Funktionen oder Zugriffe auf die Weboberfläche freigegeben werden, bleiben wie bisher (Standard aus), auch die Kaskaden-Erkennung.

## Offen (noch zu prüfen)

| Funktion | Schlüssel | Seit | Warum experimentell | Was zu prüfen ist | Community-Rückmeldungen | Status |
|---|---|---|---|---|---|---|
| Wiederverwendung der Web-Sitzung (Issue #35) | `web_session` | 2.1.0 | Nur gegen simulierten Server geprüft; Ursache der Mails ungeklärt | Optionale Web-Funktionen einschalten, Abfrageintervall kurz · FRITZ!Box-Ereignisse zählen · Erwartet: deutlich weniger „Anmeldung an der Benutzeroberfläche“ | keine | offen |
| Switch-Erkennung mit „kein Switch“: automatisch erkannte Switches im Geräte-Popup abwählen (`set_mesh_hub` mit `enabled: false`), Hinweis in der Mesh-Karte, wenn kein Switch erkannt wird | `switch_detection` | 2.3.6 (geprüft seit 2.3.4, nach Fehlermeldungen geändert) | Neue Abwahl nur gegen nachgebaute Daten getestet; Fehlermeldungen „erkennt mein Switch nicht“ (2.3.2) und „erkennt es als Switch“ (2.3.1) ohne Gerätedetails | 1. Mesh-Karte öffnen · 2. Gerät, das fälschlich als Switch erscheint, antippen · 3. „Als Zwischenstation behandeln“ ausschalten · 4. Erwartet: Gerät erscheint als normales Gerät, Geräte dahinter hängen an dessen Gegenstelle · 5. Haken wieder setzen: alter Zustand · 6. Ohne erkannten Switch: Hinweis unter der Mesh-Karte | 2× funktioniert (2.3.1/2.3.2), 1× Fehler (2.3.2, „erkennt mein Switch nicht“) | offen |
| Filter umkehren: zweiter Klick auf Gast, Gesperrt, Update, Feste IP, VPN, Neu, Verloren zeigt „nicht …“ | `filter_invert` | 2.3.6 | Neu (Wunsch aus den Rückmeldungen), nur im Browser mit Testdaten geprüft | 1. „Gast“ antippen · 2. Nochmal antippen: „nicht Gast“, Liste ohne Gäste · 3. Dritter Klick: wieder „Gast“ · 4. Mit „Ansicht merken“ Seite neu laden: Umkehr bleibt | keine | offen |
| Sensoren „Download diesen Monat“ / „Upload diesen Monat“ | `volume_month` | 2.3.6 | Neu (Wunsch aus den Rückmeldungen); TR-064-Gesamtzähler, an keiner Box geprüft; Verhalten der Zähler nach Neueinwahl je Modell unbekannt | 1. Nach dem Update ein bis zwei Tage laufen lassen · 2. Mit „Internet → Online-Zähler“ der Box vergleichen (Erwartung: etwas niedriger, nie deutlich höher) · 3. Box neu starten: Wert springt nicht zurück · 4. Am Monatsersten: Neustart bei 0, Attribut `vormonat_bytes` gefüllt | keine | offen |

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

Hinweis: `wlan_6ghz` und `online_monitor` waren nach Fehlermeldungen in 2.3.3 und 2.3.4 wieder offen. `switch_detection` war seit 2.3.4 geprüft und ist seit 2.3.6 nach Fehlermeldungen und der neuen Abwahl „kein Switch“ wieder offen.
