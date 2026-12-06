# Experimentelle Funktionen – FRITZ!Box Netzwerk

Stand: 2026-12-06 · Version: 2.3.1

Diese Funktionen sind **noch nicht bestätigt**. Die meisten wurden nur gegen nachgebaute Daten getestet, nicht an einer echten FRITZ!Box. Bestätigt Thorsten eine Funktion, wandert sie in die Historie unten.

**Seit 2.3.0** gilt: Kein Schalter versteckt experimentelle Funktionen. Die Karte kennzeichnet sie mit „Experimentell“ und bietet beim Darüberfahren (am Handy beim Antippen) ✓ (funktioniert) und ✕ (Fehler) an; gesendet wird erst nach „Senden“ an https://feedback.meinesmartewelt.de/. Die Optionen, mit denen schreibende Funktionen oder Zugriffe auf die Weboberfläche freigegeben werden, bleiben wie bisher (Standard aus), auch die Kaskaden-Erkennung.

## Offen (noch zu prüfen)

| Funktion | Schlüssel | Seit | Warum experimentell | Was zu prüfen ist | Community-Rückmeldungen | Status |
|---|---|---|---|---|---|---|
| Schalter „WLAN 6 GHz“ (nur mit Option „FRITZ!Box-Steuerung“; in der Karte nur für Admins mit Rückfrage) | `wlan_6ghz` | 2.3.1 | Annahme: Das 6-GHz-Modul ist `WLANConfiguration3` oder 4 und meldet das Band 6000; nur gegen nachgebaute Daten geprüft | Schalter erscheint · aus- und einschalten, in der FRITZ!Box prüfen · Gast-WLAN-Schalter und QR-Code treffen weiterhin das Gastnetz · Diagnose: `wlan_service_bands`, `six_ghz_wlan_service` | keine | offen |
| FRITZ!Box-Steuerung: WLAN schalten, neu verbinden, Neustart (Option) | `controls` | 1.0.0 | In den Optionen seit Einführung als experimentell geführt | Jede Schaltfläche an der echten Box prüfen | keine | offen |
| Reiter Online-Monitor | `online_monitor` | 2.0.0 | Werte aus der undokumentierten Weboberfläche | Raten und Zähler mit der FRITZ!Box vergleichen | keine | offen |
| WLAN-Qualität: Reiter „WLAN“, Bewertung je Gerät, Option `enable_wlan_quality` | `wlan_quality` | 2.3.0 | Feldnamen für Signal und Datenrate in der WLAN-Geräteliste und die Referenzraten je Band sind Annahmen; nur gegen nachgebaute Daten geprüft | Reiter „WLAN“ öffnen · Signalwerte erscheinen und passen grob zur Anzeige der FRITZ!Box · Geräte an Repeatern werden bewertet · Hinweise sind sinnvoll | keine | offen |
| Sensoren „Funkkanal 2,4 / 5 / 6 GHz“ (Issue #49) | `wlan_channel` | 2.3.0 | Nur gegen nachgebaute Daten geprüft | Kanal mit der FRITZ!Box-Oberfläche vergleichen · nach Kanalwechsel (spätestens nach 5 Minuten) aktualisiert | keine | offen |
| Eigene Switches und Port-Angaben (Issue #46), Dienste `add_mesh_switch`, `remove_mesh_switch`, `set_mesh_port` | `mesh_switches_ports` | 2.3.0 | In Home Assistant 2026.2.3 und im Browser mit nachgebauter Box geprüft, nicht im echten Heimnetz | Switch anlegen · Geräte darunter ziehen (Maus, Touch) · Port notieren · nach Neustart noch da · Entfernen | keine | offen |
| Mesh-Zuordnung per Drag & Drop, „Als Zwischenstation behandeln“ (Issue #41), Dienste `set_mesh_parent`, `set_mesh_hub`, `reset_mesh_topology` | `mesh_assign` | 2.2.0 | Logik nur gegen nachgebaute Daten und in jsdom geprüft; Ziehen weder an echter Box noch im echten Browser oder per Touch | Bearbeiten-Modus im Tab Mesh · Switch/Repeater/Gerät auf andere Station ziehen (Maus, Touch) · Anzeige nach Neuladen unverändert · „Alle zurücksetzen“ | keine | offen |
| Geräte-Fotos: Hochladen, Skalierung auf 320 px, Kamera-Knopf (`capture`) unter http und https | `device_photos` | 2.2.0 | Skalierung im Browser (Canvas) und die Kamera-App sind nicht an echten Geräten geprüft; Server-Teil nur mit simulierten Daten | Android und iPhone/iPad: Kamera öffnen, Foto aufnehmen, speichern · Galerie-Upload · Desktop: nur Hochladen · Foto erscheint nach Neustart weiter | keine | offen |
| Option Device-Tracker-Muster (Issue #42) und Sensor „Verbindungsrate“ je Repeater (Issue #43) | `tracker_filter, repeater_rate` | 2.2.0 | Nur gegen nachgebaute Daten geprüft | Muster setzen, Tracker prüfen · Repeater-Sensor in Mbit/s | keine | offen |
| Kaskadierte FRITZ!Boxen als Zwischenstation in der Mesh-Karte (Issue #41), Option „Kaskadierte FRITZ!Boxen als Zwischenstation erkennen (experimentell)“ (`enable_cascade_detection`, Standard aus) | `cascade` | 2.1.1 (Option seit 2.1.2) | Nur gegen eine nachgebaute Topologie geprüft; in 2.1.1 galt die Regel immer und stufte jede per Kabel angeschlossene FRITZ!Box als Switch ein, auch reine Endgeräte | 1. Option einschalten, Home Assistant lädt die Integration neu · 2. Zwei bis drei FRITZ!Boxen per Kabel hintereinander (Router-Betrieb) · 3. Mesh-Karte öffnen · 4. Erwartet: Kette Box → Box → Box mit Router-Symbol, Endgeräte an der richtigen Box; eine FRITZ!Box, die nur Endgerät ist, erscheint nicht als Switch · 5. Option aus: Verhalten wie 2.1.0 | keine | offen |
| Switch-Erkennung in der Mesh-Karte (Issue #37) | `switch_detection` | 2.1.0 | Heuristik, nicht an echter Box geprüft; seit 2.1.2 wieder wie in 2.1.0 (ohne die Kaskaden-Option) | Switch im Heimnetz mit Geräten dahinter · Erwartet: Eintrag „Switch“ in der Kette, nicht in den Online-Zahlen | keine | offen |
| Wiederverwendung der Web-Sitzung (Issue #35) | `web_session` | 2.1.0 | Nur gegen simulierten Server geprüft; Ursache der Mails ungeklärt | Optionale Web-Funktionen einschalten, Abfrageintervall kurz · FRITZ!Box-Ereignisse zählen · Erwartet: deutlich weniger „Anmeldung an der Benutzeroberfläche“ | keine | offen |
| Sensor „Externe IPv6“ (Issue #36) | `external_ipv6` | 2.1.0 | Nicht an echter Box geprüft | Box mit IPv6 · Sensor und Attribute `prefix`, `prefix_length` ansehen | keine | offen |
| IP ändern (Issue #38) | `change_ip` | 2.1.0 | Nicht an echter Box geprüft | Gerät mit fester IP · „Ändern“ · neue IP wird übernommen | keine | offen |
| „Alle ungenutzten Verbindungen entfernen“ (Dienst `remove_unused_connections`) | `remove_unused` | 2.0.2 | Weboberflächen-Schnittstelle (FRITZ!OS 8) nur im Browser beobachtet, Anfrage nie abgesendet | Testbox mit alten Einträgen · Aufräumen starten · Erwartet: nur unbenutzte Verbindungen verschwinden | keine | offen |
| Statische IP setzen (Dienst `set_static_ip`) | `static_ip` | 1.8.0 | Undokumentierte Weboberfläche, nach Beschreibung eines Drittprojekts, an keiner Box geprüft | Gerät ohne feste IP · IP festlegen · in der FRITZ!Box-Oberfläche prüfen | keine | offen |
| VPN-Gegenstellen ohne MAC (Kennung `VPN:<IP>`, Issue #29) | `vpn_peers` | 2.0.0 | Unbekannt, ob die Box WireGuard-Gegenstellen so meldet | Box mit WireGuard-Gegenstelle · Diagnose `box_hosts.without_mac_samples` ansehen · Eintrag erscheint in Liste und Zählern | keine | offen |
| MAC-Filter / Pairing | `mac_filter` | 1.0.0 | Laut README experimentell, nur mit laufendem Home Assistant abgesichert | Pairing starten und beenden · MAC-Filter schaltet wieder wie vorher | keine | offen |
| Zugangsprofile der Kindersicherung (Option) | `parental` | 1.7.0 | Undokumentierter Weg; im README seit Einführung als experimentell geführt | Profil eines Testgeräts wechseln und in der FRITZ!Box prüfen | keine | offen |
| CPU, RAM und Temperatur (Option) | `system_stats` | 1.7.0 | Werte aus der undokumentierten Weboberfläche | Werte mit der FRITZ!Box-Oberfläche vergleichen | keine | offen |
| Datenverbrauch je Gerät (Option) | `data_usage` | 2.0.0 | Schätzung aus dem Online-Monitor der Weboberfläche | Plausibilität über mehrere Tage | keine | offen |
| DNS-Einstellungen lesen und ändern (Option) | `dns_settings` | 1.8.0 | Undokumentierte Weboberfläche, schreibt in die Box | Erst Vorschau, dann ändern und in der Box prüfen | keine | offen |
| Internetzugang eines Geräts sperren | `internet_access` | 1.2.0 | Im README als experimentell geführt | Gerät sperren und wieder freigeben | keine | offen |
| „Alle FRITZ!-Geräte neu starten“ | `reboot_mesh` | 1.5.2 | Im README als experimentell geführt | Neustart auslösen, alle Geräte kommen wieder | keine | offen |

## Geprüft (Historie)

Noch keine Eintragung seit Einführung dieser Datei.
