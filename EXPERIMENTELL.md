# Experimentelle Funktionen – FRITZ!Box Netzwerk

Stand: 2026-12-07 · Version: 2.3.2

Community-Rückmeldungen: gezählt sind die neuesten 60 von 69 Meldungen (Stand 2026-12-07, zu 2.3.0 und 2.3.1); „keine“ heißt: in diesen 60 keine. Rückmeldungen ändern den Status nicht.

Diese Funktionen sind **noch nicht bestätigt**. Die meisten wurden nur gegen nachgebaute Daten getestet, nicht an einer echten FRITZ!Box. Bestätigt Thorsten eine Funktion, wandert sie in die Historie unten.

**Seit 2.3.0** gilt: Kein Schalter versteckt experimentelle Funktionen. Die Karte kennzeichnet sie mit „Experimentell“ und bietet beim Darüberfahren (am Handy beim Antippen) ✓ (funktioniert) und ✕ (Fehler) an; ✕ öffnet https://feedback.meinesmartewelt.de/ in einem Fenster; gesendet wird erst beim Absenden. Die Optionen, mit denen schreibende Funktionen oder Zugriffe auf die Weboberfläche freigegeben werden, bleiben wie bisher (Standard aus), auch die Kaskaden-Erkennung.

## Offen (noch zu prüfen)

| Funktion | Schlüssel | Seit | Warum experimentell | Was zu prüfen ist | Community-Rückmeldungen | Status |
|---|---|---|---|---|---|---|
| Sensoren „Funkkanal 2,4 / 5 / 6 GHz“ (Issue #49) | `wlan_channel` | 2.3.0 | Nur gegen nachgebaute Daten geprüft | Kanal mit der FRITZ!Box-Oberfläche vergleichen · nach Kanalwechsel (spätestens nach 5 Minuten) aktualisiert | 6× funktioniert, 1× Fehler · 2.3.2: zweiter 5-GHz-Kanal ergänzt (#49); Meldung „nur 2,4 GHz“ ungeklärt | offen |
| Mesh-Zuordnung per Drag & Drop, „Als Zwischenstation behandeln“ (Issue #41), Dienste `set_mesh_parent`, `set_mesh_hub`, `reset_mesh_topology` | `mesh_assign` | 2.2.0 | Logik nur gegen nachgebaute Daten und in jsdom geprüft; Ziehen weder an echter Box noch im echten Browser oder per Touch | Bearbeiten-Modus im Tab Mesh · Switch/Repeater/Gerät auf andere Station ziehen (Maus, Touch) · Anzeige nach Neuladen unverändert · „Alle zurücksetzen“ | 4× funktioniert, 2× Fehler · 2.3.2: senkrechte Schrift behoben, bitte nachprüfen | offen |
| Geräte-Fotos: Hochladen, Skalierung auf 320 px, Kamera-Knopf (`capture`) unter http und https | `device_photos` | 2.2.0 | Skalierung im Browser (Canvas) und die Kamera-App sind nicht an echten Geräten geprüft; Server-Teil nur mit simulierten Daten | Android und iPhone/iPad: Kamera öffnen, Foto aufnehmen, speichern · Galerie-Upload · Desktop: nur Hochladen · Foto erscheint nach Neustart weiter | 2× funktioniert, 1× Fehler · 2.3.2: HTTP 400 behoben, bitte nachprüfen | offen |
| Kaskadierte FRITZ!Boxen als Zwischenstation in der Mesh-Karte (Issue #41), Option „Kaskadierte FRITZ!Boxen als Zwischenstation erkennen (experimentell)“ (`enable_cascade_detection`, Standard aus) | `cascade` | 2.1.1 (Option seit 2.1.2) | Nur gegen eine nachgebaute Topologie geprüft; in 2.1.1 galt die Regel immer und stufte jede per Kabel angeschlossene FRITZ!Box als Switch ein, auch reine Endgeräte | 1. Option einschalten, Home Assistant lädt die Integration neu · 2. Zwei bis drei FRITZ!Boxen per Kabel hintereinander (Router-Betrieb) · 3. Mesh-Karte öffnen · 4. Erwartet: Kette Box → Box → Box mit Router-Symbol, Endgeräte an der richtigen Box; eine FRITZ!Box, die nur Endgerät ist, erscheint nicht als Switch · 5. Option aus: Verhalten wie 2.1.0 | keine | offen |
| Switch-Erkennung in der Mesh-Karte (Issue #37) | `switch_detection` | 2.1.0 | Heuristik, nicht an echter Box geprüft; seit 2.1.2 wieder wie in 2.1.0 (ohne die Kaskaden-Option) | Switch im Heimnetz mit Geräten dahinter · Erwartet: Eintrag „Switch“ in der Kette, nicht in den Online-Zahlen | 6× funktioniert, 1× Fehler · 2.3.2: WLAN-Geräte zählen nicht mehr als Switch, bitte nachprüfen | offen |
| Wiederverwendung der Web-Sitzung (Issue #35) | `web_session` | 2.1.0 | Nur gegen simulierten Server geprüft; Ursache der Mails ungeklärt | Optionale Web-Funktionen einschalten, Abfrageintervall kurz · FRITZ!Box-Ereignisse zählen · Erwartet: deutlich weniger „Anmeldung an der Benutzeroberfläche“ | keine | offen |
| Sensor „Externe IPv6“ (Issue #36) | `external_ipv6` | 2.1.0 | Nicht an echter Box geprüft | Box mit IPv6 · Sensor und Attribute `prefix`, `prefix_length` ansehen | keine | offen |
| Statische IP setzen (Dienst `set_static_ip`) | `static_ip` | 1.8.0 | Undokumentierte Weboberfläche, nach Beschreibung eines Drittprojekts, an keiner Box geprüft | Gerät ohne feste IP · IP festlegen · in der FRITZ!Box-Oberfläche prüfen | keine | offen |
| VPN-Gegenstellen ohne MAC (Kennung `VPN:<IP>`, Issue #29) | `vpn_peers` | 2.0.0 | Unbekannt, ob die Box WireGuard-Gegenstellen so meldet | Box mit WireGuard-Gegenstelle · Diagnose `box_hosts.without_mac_samples` ansehen · Eintrag erscheint in Liste und Zählern | keine | offen |
| MAC-Filter / Pairing | `mac_filter` | 1.0.0 | Laut README experimentell, nur mit laufendem Home Assistant abgesichert | Pairing starten und beenden · MAC-Filter schaltet wieder wie vorher | keine | offen |
| Datenverbrauch je Gerät (Option) | `data_usage` | 2.0.0 | Schätzung aus dem Online-Monitor der Weboberfläche | Plausibilität über mehrere Tage | keine | offen |
| DNS-Einstellungen lesen und ändern (Option) | `dns_settings` | 1.8.0 | Undokumentierte Weboberfläche, schreibt in die Box | Erst Vorschau, dann ändern und in der Box prüfen | keine | offen |
| Internetzugang eines Geräts sperren | `internet_access` | 1.2.0 | Im README als experimentell geführt | Gerät sperren und wieder freigeben | 1× funktioniert, 2× Fehler · beide Fehlermeldungen betreffen die Switch-Erkennung, nicht die Sperre (Einschätzung nach dem Text) | offen |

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
