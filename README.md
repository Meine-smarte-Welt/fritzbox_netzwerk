**🌍 Sprache · Language · Taal · Langue · Idioma**

| 🇩🇪 **Deutsch** | 🇬🇧 [English](README.en.md) | 🇳🇱 [Nederlands](README.nl.md) | 🇫🇷 [Français](README.fr.md) | 🇪🇸 [Español](README.es.md) |
|:---:|:---:|:---:|:---:|:---:|

[![YouTube abonnieren](https://img.shields.io/badge/YouTube-Abonnieren-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1)
[![Facebook](https://img.shields.io/badge/Facebook-Folgen-1877F2?logo=facebook&logoColor=white)](https://www.facebook.com/meinesmartewelt)
[![Instagram](https://img.shields.io/badge/Instagram-Folgen-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/meinesmartewelt)
[![TikTok](https://img.shields.io/badge/TikTok-Folgen-000000?logo=tiktok&logoColor=white)](https://www.tiktok.com/@meinesmartewelt)
[![Blog](https://img.shields.io/badge/Blog-Lesen-3b6642)](https://meinesmartewelt.de)
[![Unterstützen](https://img.shields.io/badge/Unterst%C3%BCtzen-Linktree-ed8c2a)](https://meinesmartewelt.de/linktree)

# FRITZ!Box Netzwerk

Eine Home-Assistant-Integration, die alle Geräte im FRITZ!Box-Heimnetz als sortierbare
Tabelle auf das Dashboard bringt – mit IP-Adresse, MAC-Adresse, Verbindungsart und dem
passenden Home-Assistant-Gerätenamen

<p>
  <a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=Meine-smarte-Welt&amp;repository=fritzbox_netzwerk&amp;category=integration"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Repository in Home Assistant öffnen" height="32"></a>
</p>

![Version](https://img.shields.io/badge/Version-2.5.1-blue)
![HACS](https://img.shields.io/badge/HACS-Custom-orange)

📺 **Video und Anleitung zur Netzwerkkarte:** [meinesmartewelt.de – FRITZ!Box Netzwerk für Home Assistant](https://meinesmartewelt.de/fritzbox-netzwerk-home-assistant/)

---

## Inhalt

- [Screenshots](#screenshots)
- [Was die Integration kann](#was-die-integration-kann)
- [Voraussetzungen](#voraussetzungen)
- [Installation](#installation)
- [Einrichtung](#einrichtung)
  - [Zugriff auf eine entfernte FRITZ!Box](#zugriff-auf-eine-entfernte-fritzbox)
- [Einstellungen](#einstellungen)
- [Sensoren](#sensoren)
- [Mesh: FRITZ!Box und Repeater als Gruppe](#mesh-fritzbox-und-repeater-als-gruppe)
- [Repeater als eigene Geräte](#repeater-als-eigene-geräte)
- [Mesh-Zuordnung per Drag & Drop](#mesh-zuordnung-per-drag--drop-seit-220)
- [Geräte-Fotos](#geräte-fotos-seit-220)
- [Neu in 2.3.0: WLAN-Qualität, eigene Switches, Funkkanäle](#neu-in-230-wlan-qualität-eigene-switches-funkkanäle)
- [Rückmeldung und Datenschutz](#rückmeldung-und-datenschutz)
- [MAC-Filter und Pairing](#mac-filter-und-pairing)
- [Kindersicherung: Zugangsprofile](#kindersicherung-zugangsprofile)
- [CPU und RAM der Box](#cpu-und-ram-der-box)
- [DNS-Einstellungen](#dns-einstellungen)
- [Statische IP-Adresse](#statische-ip-adresse)
- [Netzwerkgeräte als eigene Home-Assistant-Geräte](#netzwerkgeräte-als-eigene-home-assistant-geräte)
- [Notification Center (optional)](#notification-center-optional)
- [Dashboard-Karte](#dashboard-karte)
  - [Spalten](#spalten)
  - [Sortieren, filtern, suchen](#sortieren-filtern-suchen)
  - [IP-Filter: das Netz auf mehrere Karten verteilen](#ip-filter-das-netz-auf-mehrere-karten-verteilen)
  - [Feste IP: Reservierungen anzeigen](#feste-ip-reservierungen-anzeigen)
  - [Funkband: 2,4, 5 oder 6 GHz](#funkband-24-5-oder-6-ghz)
  - [Hersteller aus der MAC-Adresse](#hersteller-aus-der-mac-adresse)
  - [MAC-Adresse kopieren](#mac-adresse-kopieren)
  - [Steuerungsleiste und Kategorien als Tabs](#steuerungsleiste-und-kategorien-als-tabs)
  - [Version und Update-Hinweis](#version-und-update-hinweis)
  - [Etikett, Notiz und „reserviert“](#etikett-notiz-und-reserviert)
  - [Gruppieren, CSV-Export und gemerkte Ansicht](#gruppieren-csv-export-und-gemerkte-ansicht)
  - [Gast-WLAN: QR-Code zum Verbinden](#gast-wlan-qr-code-zum-verbinden)
  - [Wischen und Blättern auf dem Smartphone](#wischen-und-blättern-auf-dem-smartphone)
  - [IP-Adresse öffnet die Weboberfläche](#ip-adresse-öffnet-die-weboberfläche)
  - [Detail-Popup](#detail-popup)
  - [Farben](#farben)
  - [Beispiel-YAML](#beispiel-yaml)
- [Dienste](#dienste)
- [Blueprints](#blueprints)
- [Fehlerbehebung](#fehlerbehebung)
- [Bekannte Einschränkungen](#bekannte-einschränkungen)
- [Datei-Integrität](#datei-integrität)
- [Entwicklung und Tests](#entwicklung-und-tests)
- [Versionshistorie](#versionshistorie)

---

## Screenshots

<p align="center"><img src="docs/images/banner.png" alt="FRITZ!Box Netzwerk" width="360"></p>

**Reiter „Netzwerk“** – alle Geräte als sortierbare Tabelle mit Filterleiste (Aktiv, Inaktiv, Gast, Gesperrt, Update, Feste IP, VPN, Neu, Lange offline), IP- und MAC-Adresse, Hersteller, Verbindung, Verlinkung zum Home-Assistant-Gerät, Etikett und Notiz.


![Reiter Online-Monitor](docs/images/online-monitor.png)

**Detail-Popup** – hier für die FRITZ!Box: Name, IP- und MAC-Adresse, Status, IP-Typ, Internetzugang, Filterprofil, Firmware-Update, Merkmale und zuletzt online, dazu die Buttons *Weboberfläche öffnen* und *Internet sperren*.

<img src="docs/images/geraete-popup.png" alt="Detail-Popup eines Geräts" width="320">

**Reiter „Einstellungen“** – WLAN-Schalter, QR-Code, MAC-Filter, Neu verbinden, Neustart, Mesh-Gruppe mit Online-Zähler und aufklappbare Bereiche (App-Version, FRITZ!Box mit Temperatur, Internetverbindung, Heimnetz).

![Reiter Einstellungen](docs/images/einstellungen.png)

Mehr dazu in Video und Anleitung: [meinesmartewelt.de – FRITZ!Box Netzwerk für Home Assistant](https://meinesmartewelt.de/fritzbox-netzwerk-home-assistant/).

---

## Was die Integration kann

- Alle bekannten Netzwerkgeräte der FRITZ!Box als **eine** Tabelle im Dashboard
- **Sortierbar** durch Klick auf jede Spaltenüberschrift, auch per Tastatur
- **Suchfeld** über Name, IP-Adresse, MAC-Adresse, Modell und Home-Assistant-Namen
- **Filterleiste**: Alle, Aktiv, Inaktiv, Gast, Gesperrt, Update, Feste IP, VPN – jeder Button **einzeln
  ausblendbar**
- **Feste IP** als Filter: alle Geräte mit fester oder reservierter Adresse, aktive und
  inaktive – seit 2.0.0 werden die Reservierungen zusätzlich aus der Weboberfläche der Box gelesen
  (an keiner echten Box geprüft)
- **VPN-Geräte** (seit 2.0.0, ungeprüft): Gegenstellen, die die Box mit VPN-Kennzeichen, aber ohne
  MAC-Adresse meldet, fallen nicht mehr aus der Liste; der Filterknopf **VPN** (`filter_vpn: false` blendet ihn aus) zeigt nur diese Geräte
- **README in fünf Sprachen** (Deutsch, Englisch, Niederländisch, Französisch, Spanisch)
- **Funkband** (2,4 / 5 / 6 GHz) je WLAN-Gerät als Spalte – nur zur Anzeige
- **Hersteller zur MAC-Adresse** aus einer mitgelieferten Liste – ohne Internetzugriff. Hilft,
  Geräte mit unklarem Namen zu erkennen; zufällige „Private WLAN-Adressen" werden als solche
  gekennzeichnet
- **MAC-Adresse per Klick kopieren**, auch wenn Home Assistant ohne HTTPS aufgerufen wird
- **IP-Filter mit Platzhaltern** (`192.168.2.*`): je Karte nur die Geräte eines
  Teilnetzes zeigen – so lässt sich ein großes Netz auf mehrere Karten verteilen
- **Home-Assistant-Gerätename** je Zeile, automatisch über die MAC-Adresse zugeordnet und
  **als Link zum HA-Gerät**
- **Detail-Popup** bei Klick auf eine Zeile: zeigt alle Felder eines Geräts – auch die
  auf schmalen Karten ausgeblendeten wie die MAC-Adresse –, mit Kopier-Knöpfen,
  Wake-on-LAN und Sprung zum Home-Assistant-Gerät
- **Wischen und Blättern** auf dem Smartphone: alle Spalten per Wischen oder Pfeilen
  erreichbar, Gerätename bleibt dabei stehen
- **Feststehender Kopf, scrollbarer Datenbereich**: eine festlegbare Zeilenzahl anzeigen,
  darüber scrollen – Titel, Auswahl und Tabellenüberschrift bleiben stehen
- **Klick auf die IP-Adresse** öffnet die Weboberfläche des Geräts im Browser
- **Zuletzt online** je Gerät – von der Integration mitgeschrieben, da die FRITZ!Box das
  nicht liefert
- **Internetzugang schalten** per Dienst oder Popup-Knopf (geprüft seit 2.3.6)
- **IP-Typ** (fest oder dynamisch), mit Restlaufzeit der DHCP-Zuweisung, sofern die Box sie meldet
- **Internetzugang gesperrt** (Kindersicherung) und **Firmware-Update verfügbar** auf
  einen Blick
- Vollständig über die Oberfläche konfigurierbar, inklusive **frei wählbarer Farben**
- Zwei zusätzliche Zähler-Sensoren für Automatisierungen
- **Verbindungs-Sensoren**: aktuelle Download-/Upload-Rate, die Leitungs-Sync-Raten sowie
  (seit 1.6.2) externe IP, Online-Zeit und Verbindungsstatus
- **Ereignisse** (seit 1.6.2): „Neues Gerät“ beim ersten Auftauchen im Heimnetz, „Externe IP
  geändert“ – nutzbar in Automationen, ohne zusätzlichen TR-064-Aufruf
- **Mesh-Gruppe**: FRITZ!Box und Repeater als eine Einheit – mit Online-Zähler in Home Assistant
- **Mesh-Zuordnung per Drag & Drop (seit 2.2.0):** Geräte, Switches und kaskadierte Repeater/FRITZ!Boxen in der Mesh-Karte per Ziehen an eine andere Station hängen – nur in Home Assistant gespeichert. **Geräte-Fotos (seit 2.2.0):** je Gerät ein Foto hochladen oder (am Smartphone) mit der Kamera aufnehmen; wird auf 320 px verkleinert.
  und in der Karte, dazu ein Button **„Alle FRITZ!-Geräte neu starten“** (Repeater zuerst, Box zuletzt)
- **WLAN-MAC-Filter** ein-/ausschalten und **temporär freigeben („Pairing“)**: neue Geräte
  für ein paar Minuten ins WLAN lassen, danach schaltet sich der Filter selbst wieder ein
- **Kindersicherung** (seit 1.7.0): Zugangsprofile der FRITZ!Box im Geräte-Popup
  der Karte oder per Dienst wechseln – auch **zeitweise** („Tablet 60 Minuten auf Gesperrt“)
- **Version und Update-Hinweis** in den Einstellungen der Karte: Eine neue Version wird
  farblich hervorgehoben, mit Link zu den Release-Notizen
- **Etikett, Notiz und „reserviert“-Markierung** je Gerät, **Gruppieren**, **CSV-Export** und
  **gemerkte Ansicht** in der Karte
- **Herstellerliste aktualisieren** und um **eigene Zuordnungen** ergänzen
- **Netzwerkgeräte als eigene HA-Geräte** (Option), **CPU/RAM der Box** (Option)
- **Blueprints und Skript** lassen sich mit einem Klick in Home Assistant einrichten
  (Button „Blueprints installieren“)

Die Karte wird von der Integration mitgeliefert und automatisch als Lovelace-Ressource
eingetragen. Es ist keine separate Installation der Karte nötig.

---

## Voraussetzungen

- Home Assistant 2024.11 oder neuer
- Eine FRITZ!Box mit aktiviertem **„Zugriff für Anwendungen zulassen"**
  (Heimnetz → Netzwerk → Netzwerkeinstellungen)
- Ein FRITZ!Box-Benutzer mit der Berechtigung **„FRITZ!Box Einstellungen"**

Getestet gegen die TR-064-Schnittstellendokumentation von AVM (Hosts-Service, Version 31
vom 11.09.2025).

---

## Installation

### Über HACS (empfohlen)

1. In HACS → Integrationen → Menü oben rechts → **Benutzerdefinierte Repositories**
2. `https://github.com/Meine-smarte-Welt/fritzbox_netzwerk` als Kategorie *Integration*
   hinzufügen
3. „FRITZ!Box Netzwerk" installieren
4. Home Assistant neu starten

**Vorabversionen (Beta, Release Candidate):** HACS zeigt sie nur, wenn du beim Herunterladen **„Beta-Versionen anzeigen“** aktivierst. Die Versionsanzeige in der Karte weist bei einer installierten Beta auch auf neuere Betas hin (siehe [Version und Update-Hinweis](#version-und-update-hinweis)).

### Manuell

Den Ordner `custom_components/fritzbox_netzwerk` in das `config`-Verzeichnis von Home
Assistant kopieren und neu starten.

---

## Einrichtung

Einstellungen → Geräte & Dienste → **Integration hinzufügen** → „FRITZ!Box Netzwerk".

| Feld | Bedeutung |
| --- | --- |
| Adresse | Hostname oder IP-Adresse, üblicherweise `fritz.box` |
| Benutzername | FRITZ!Box-Benutzer mit der Berechtigung „FRITZ!Box Einstellungen" |
| Kennwort | Das zugehörige Kennwort |
| Verschlüsselt verbinden | HTTPS statt HTTP zur FRITZ!Box |
| Port | `0` verwendet die Standardports; alternativ einen eigenen Port eintragen |
| Fernzugriff über MyFRITZ!/HTTPS | Verwendet HTTPS und den TR-064-Pfadpräfix `/tr064` |

Die Zugangsdaten werden beim Anlegen sofort geprüft: erreichbar, Anmeldung gültig und
Hosts-Dienst nutzbar. Schlägt eines davon fehl, nennt der Dialog die konkrete Ursache,
statt später still keine Daten zu liefern.

---

### Zugriff auf eine entfernte FRITZ!Box

Für den Fernzugriff die MyFRITZ!- oder DynDNS-Adresse **ohne Protokoll, Port und Pfad** eingeben, den HTTPS-Fernzugriffsport separat eintragen und „Fernzugriff über MyFRITZ!/HTTPS“ aktivieren. Der Fernzugriffsmodus verwendet immer HTTPS. Port `0` entspricht dabei `443`; bei lokalen Verbindungen bleiben `49000` (HTTP) und `49443` (HTTPS) die Standardwerte.

Auf der FRITZ!Box müssen „Zugriff für Anwendungen zulassen“ und HTTPS-Fernzugriff aktiviert sein. Der Benutzer benötigt Internetzugriff und die Berechtigung „FRITZ!Box Einstellungen“. Die Anmeldung prüft weiterhin den Hosts-Dienst. Bestehende lokale Einträge benötigen keine Migration.

Der Pfadpräfix wird vor dem Vorbereiten der HTTP-Anfrage ergänzt, damit die Digest-Authentifizierung den tatsächlichen Anfragepfad verwendet. Das entspricht der [FRITZ! TR-064-Fernzugriffsdokumentation](https://fritz.support/resources/TR-064_Remote_Access.pdf).

Nicht alle lokalen Funktionen sind dadurch aus der Ferne erreichbar: Insbesondere direkte Zugriffe auf interne Repeater-Adressen benötigen weiterhin eine Netzverbindung, etwa ein VPN.

**Zertifikatsprüfung:** `fritzconnection` prüft das TLS-Zertifikat der Gegenstelle grundsätzlich nicht (`verify=False`) – das gilt unverändert auch für den Fernzugriff. Bei einer lokalen Verbindung im eigenen Heimnetz ist das ein akzeptiertes, geringes Risiko. Beim Fernzugriff läuft die Verbindung dagegen über das offene Internet, wo eine fehlende Zertifikatsprüfung grundsätzlich einen Man-in-the-Middle-Angriff ermöglichen könnte (z. B. in einem fremden WLAN oder über einen manipulierten Netzknoten zwischen Home-Assistant-Server und FRITZ!Box). In der Praxis mindert MyFRITZ!/DynDNS mit Digest-Authentifizierung dieses Risiko zwar (das Kennwort wird nicht im Klartext übertragen), unterbindet es aber nicht vollständig. Wer das nicht in Kauf nehmen möchte, sollte statt des Fernzugriffsmodus ein VPN zur eigenen FRITZ!Box nutzen und die Integration weiterhin lokal verbinden lassen.

---

## Einstellungen

Über *Konfigurieren* an der eingerichteten Integration:

| Einstellung | Standard | Bedeutung |
| --- | --- | --- |
| Abfrageintervall | 60 s | Wie oft die Geräteliste geholt wird (30–3600 s) |
| IP-Typ erfassen | an | Ob DHCP/statisch ermittelt wird |
| Intervall der IP-Typ-Abfrage | 15 min | Takt der IP-Typ-Erfassung |
| WLAN-Band je Gerät erfassen | an | Liest je WLAN-Netz die Liste der verbundenen Geräte (ein Aufruf pro Netz und Abfrage), damit die Karte das Funkband zeigen kann |
| Geräte-Tracker anlegen | aus | Ein `device_tracker` je Netzwerkgerät (zuhause/abwesend) |
| Repeater als eigene Geräte anlegen | an | Ein Home-Assistant-Gerät je AVM-Repeater sowie Mesh-Sensor und „Alle neu starten“-Button, siehe [Mesh](#mesh-fritzbox-und-repeater-als-gruppe) und [Repeater als eigene Geräte](#repeater-als-eigene-geräte) |
| FRITZ!Box-Steuerung | aus | WLAN-Schalter, MAC-Filter-Schalter, Pairing-Button, Buttons Neuverbinden und Neustart sowie „Alle FRITZ!-Geräte neu starten“ |
| Gast-WLAN-Dienst (seit 1.9.1) | Automatisch | Nummer (2–4) des WLAN-Dienstes der Box, der das Gast-WLAN ist. „Automatisch“ erkennt ihn selbst; nur ändern, wenn Gast-Schalter oder QR-Code das falsche Netz zeigen, siehe [`gast_wlan_info`](#fritzbox_netzwerkgast_wlan_info) |
| Täglich auf neue Version prüfen | an | Fragt einmal am Tag bei GitHub nach der neuesten Version und zeigt in der Karte einen Hinweis; es werden keine Daten über dich oder die Box übertragen |
| Zugangsprofile der Kindersicherung steuern | aus | Schaltet die Dienste und die Profilauswahl im Popup frei, siehe [Kindersicherung](#kindersicherung-zugangsprofile) |
| DNS-Einstellungen der Box ändern | aus | Erlaubt dem Dienst `set_dns_settings` das Schreiben; Lesen und die Vorschau gehen immer, siehe [DNS-Einstellungen](#dns-einstellungen) |
| Statische IP-Adresse setzen | aus | Erlaubt dem Dienst `set_static_ip` und dem Karten-Button das Schreiben; die Vorschau (`dry_run`) geht immer, siehe [Statische IP-Adresse](#statische-ip-adresse) |
| CPU und RAM der Box lesen | aus | Drei Sensoren aus der Weboberfläche der Box, siehe [CPU und RAM](#cpu-und-ram-der-box) |
| Netzwerkgeräte als eigene Geräte anlegen | aus | Je ausgewähltem Gerät ein HA-Gerät, Auswahl per Muster, siehe [Netzwerkgeräte als HA-Geräte](#netzwerkgeräte-als-eigene-home-assistant-geräte) |
| Meldungen an das Notification Center senden (seit 2.0.0) | an | Hauptschalter für die optionale Anbindung, siehe [Notification Center](#notification-center-optional) |
| Gesendete Meldungsarten (seit 2.0.0) | alle | Welche Meldungsarten ans Notification Center gehen (Verbindung verloren, überwachtes Gerät offline, neues Gerät) |
| Pairing-Dauer | 5 min | Wie lange der MAC-Filter beim Pairing ausgeschaltet bleibt (1–120 min), siehe [MAC-Filter und Pairing](#mac-filter-und-pairing) |
| „Verloren“ nach (Tagen) (seit 2.0.2) | 7 | Ein Gerät, das offline ist und seit mehr als so vielen Tagen nicht mehr gesehen wurde, gilt als „verloren“ (Filter, Kennzeichen, Sensor). 0 = aus. Je Gerät im Popup mit „Offline-Status ignorieren“ abschaltbar, siehe [Verlorene Geräte](#verlorene-geräte-seit-202) |
| Ungenutzte Verbindungen entfernen erlauben (seit 2.0.2) | aus | Schaltet den Dienst `remove_unused_connections` und den Knopf „Ungenutzte IPs freigeben“ in der Karte frei, siehe [Ungenutzte IPs freigeben](#ungenutzte-ips-freigeben-seit-202) |
| Kaskadierte FRITZ!Boxen als Zwischenstation erkennen (seit 2.1.2, geprüft seit 2.3.6) | aus | Eine FRITZ!Box, die per Kabel hinter einer anderen hängt, zählt in der Mesh-Karte schon mit einer Kabelverbindung als Zwischenstation (Router-Symbol). Ohne die Option gilt die Switch-Erkennung wie in 2.1.0 |
| WLAN-Qualität und Funkkanäle (seit 2.3.0) | an | Reiter „WLAN“ der Karte und je Band ein Kanal-Sensor, siehe [Neu in 2.3.0](#neu-in-230-wlan-qualität-eigene-switches-funkkanäle) |
| Netzwerkgeräte als Device Tracker (Muster, seit 2.2.0) | leer = alle | Wie bei „Netzwerkgeräte als eigene Geräte“: nur Geräte, die zum Muster passen (IP, MAC, Name, Host-Name, Etikett; `*` als Platzhalter, `!` schließt aus), bekommen einen Device Tracker. Bereits angelegte Tracker bleiben bestehen (Issue #42). |

**Warum zwei Intervalle?** Die komplette Geräteliste kommt mit einem einzigen Aufruf von
der FRITZ!Box. Die Angabe, ob eine IP-Adresse fest zugewiesen ist, steht dort aber nicht
drin – AVM liefert sie nur einzeln je Gerät. Bei 60 Geräten wären das 60 zusätzliche
Aufrufe pro Durchlauf. Da sich dieser Wert praktisch nie ändert, läuft er in einem
eigenen, langsamen Takt. Wer die Spalte nicht braucht, schaltet die Erfassung ab und
spart die Aufrufe vollständig.

---

## Sensoren

| Sensor | Zustand | Zweck |
| --- | --- | --- |
| `sensor.<name>_gerate` | Anzahl verbundener Geräte | Trägt die komplette Geräteliste im Attribut `hosts`; Datenquelle der Karte |
| `sensor.<name>_gerate_mit_update` | Anzahl | Automatisierung „neue Firmware verfügbar" |
| `sensor.<name>_gerate_gesamt` | Anzahl | Alle bekannten Geräte (aktiv und inaktiv) – dieselbe Zahl wie „Geräte gesamt“ unter Heimnetz in der Karte (seit 2.0.3) |
| `sensor.<name>_gesperrte_gerate` | Anzahl | Überwachung der Kindersicherung |
| `sensor.<name>_download` | kB/s | Aktuelle Download-Rate der Internetverbindung |
| `sensor.<name>_upload` | kB/s | Aktuelle Upload-Rate der Internetverbindung |
| `sensor.<name>_mesh` | Anzahl online | Erreichbare FRITZ!-Geräte (Box + Repeater), Attribute `gesamt`, `vollstaendig`, `members`; nur mit Repeatern, siehe [Mesh](#mesh-fritzbox-und-repeater-als-gruppe) |
| `sensor.<name>_download_leitungsrate` | Mbit/s | Maximale Downstream-Rate der Leitung (Sync) |
| `sensor.<name>_upload_leitungsrate` | Mbit/s | Maximale Upstream-Rate der Leitung (Sync) |
| `sensor.<name>_externe_ip` | IPv4-Adresse | Aktuelle öffentliche IP der Internetverbindung |
| `sensor.<name>_externe_ipv6` | IPv6-Adresse | Öffentliche IPv6-Adresse der Box; Attribute `prefix`, `prefix_length` (seit 2.1.0) |
| `sensor.<name>_online_seit` | Zeitstempel | Seit wann die aktuelle Internetverbindung steht |
| `sensor.<name>_download_diesen_monat` | Datenmenge (GB) | Download der Internetverbindung im laufenden Monat, aus den TR-064-Zählern der Box; Attribute `monat`, `vollstaendig`, `vormonat`, `vormonat_bytes` (geprüft seit 2.3.7) |
| `sensor.<name>_upload_diesen_monat` | Datenmenge (GB) | Upload im laufenden Monat, wie oben (seit 2.3.6) |
| `binary_sensor.<name>_internet_verbunden` | Verbunden/Nicht verbunden | Hat die FRITZ!Box aktuell eine Internetverbindung aufgebaut? |

Die vier Down/Up-Sensoren sowie *Externe IP*, *Online seit* und *Internet verbunden* nutzen
dieselben WAN-Dienste der FRITZ!Box (TR-064). Fehlt der WAN-Dienst – etwa wenn die FRITZ!Box
als reiner Access Point läuft –, bleiben diese Sensoren „unbekannt", ohne die Geräteliste zu
beeinträchtigen. *Online seit* kann von Abfrage zu Abfrage um ein paar Sekunden schwanken
(kosmetisch, siehe [Fehlerbehebung](#fehlerbehebung)).

Die Einheit der drei Zähler-Sensoren (*Geräte* / *devices* / *apparaten*) folgt der in Home
Assistant eingestellten Sprache.

Das Attribut `hosts` ist per `_unrecorded_attributes` vom Recorder ausgenommen. Ohne das
schriebe Home Assistant die vollständige Geräteliste bei jeder Änderung in die Datenbank –
bei 60 Geräten rund 15–20 kB pro Eintrag.

Weitere Attribute am Hauptsensor: `gesamt`, `aktiv`, `inaktiv`, `gastnetz`, `gesperrt`,
`updates_verfuegbar`, `statische_ip`, `letzte_abfrage`, `letzte_ip_typ_abfrage`.

### Ereignisse (seit 1.6.2)

| Entität | Löst aus | Attribute |
| --- | --- | --- |
| `event.<name>_neues_gerat` | Ein Gerät taucht erstmals im Heimnetz auf | `mac`, `name`, `ip`, `vendor`, `mac_random`, `connection` |
| `event.<name>_externe_ip_geandert` | Die öffentliche IP der Internetverbindung ändert sich | `old_ip`, `new_ip` |

Beide nutzen vorhandene Daten (den „zuletzt gesehen"-Speicher bzw. die ohnehin abgefragte
externe IP) – kein zusätzlicher TR-064-Aufruf. Beim ersten Abruf nach der Einrichtung bzw.
nach jedem Neustart von Home Assistant löst keines der beiden Ereignisse aus, weil der
jeweilige Vorzustand dann noch nicht bekannt ist (siehe [Fehlerbehebung](#fehlerbehebung)) –
sonst würde beim ersten Start das komplette vorhandene Heimnetz als „neu" gemeldet. Nutzbar
in Automationen über den Ereignis-Trigger auf die jeweilige Entität.
Dasselbe „Neues Gerät“ geht – wenn vorhanden – auch an das [Notification Center](#notification-center-optional).

---

## Mesh: FRITZ!Box und Repeater als Gruppe

Die FRITZ!Box und ihre AVM-Repeater bilden zusammen das Mesh. Die Integration behandelt sie
als **eine Gruppe**: in Home Assistant, in der Karte und beim Neustart.

**In Home Assistant.** Die Repeater hängen als eigene Geräte unter der FRITZ!Box („Verbunden
über“), die Geräteseite der Box zeigt sie als angeschlossene Geräte. Dazu gibt es am
FRITZ!Box-Gerät:

| Entität | Zweck |
| --- | --- |
| `sensor.<name>_mesh` | Zahl der erreichbaren FRITZ!-Geräte (Box + Repeater). Attribute: `gesamt`, `vollstaendig` (`true`, wenn alle erreichbar sind) und `members` mit Rolle, Name, Modell, IP-Adresse und Online-Status je Gerät – etwa für die Automation „ein Repeater ist ausgefallen“ |
| `button.<name>_alle_fritz_gerate_neu_starten` | Startet **alle** FRITZ!-Geräte neu, siehe unten. Nur mit *FRITZ!Box-Steuerung* |

Beide Entitäten entstehen erst, wenn es neben der Box mindestens einen Repeater gibt, und sind
mit der Option *Repeater als eigene Geräte anlegen* abschaltbar. Die Box selbst zählt als
erreichbar, sobald sie antwortet.

**Alle neu starten – so läuft es ab.**

1. Zuerst werden **die Repeater** neu gestartet, einer nach dem anderen, jeweils direkt über
   ihr eigenes TR-064 (siehe [Repeater als eigene Geräte](#repeater-als-eigene-geräte)).
   Repeater, die gerade offline sind oder keine IP-Adresse haben, werden übersprungen und im
   Protokoll vermerkt.
2. Nach einer kurzen Pause von drei Sekunden folgt **die FRITZ!Box**. Die Reihenfolge ist
   Absicht: Die Repeater werden über das Netz der Box angesprochen – wäre die Box zuerst weg,
   käme der Befehl bei ihnen nicht mehr an.
3. Schlägt ein Repeater fehl, laufen die übrigen und die Box trotzdem durch. Zum Schluss meldet
   Home Assistant, welche Repeater sich nicht neu starten ließen. Scheitert die Box selbst,
   steht in der Meldung, wie viele Repeater bereits neu gestartet wurden.

Das Heimnetz ist danach für einige Minuten offline, auch Home Assistant verliert währenddessen
die Verbindung zur FRITZ!Box. Der Dienst dafür:

```yaml
action: fritzbox_netzwerk.reboot_mesh
```

**In der Karte** erscheint in der Steuerungsleiste (Editor: *Steuerungsleiste anzeigen*) ein
Rahmen „Mesh“ mit dem Online-Zähler („3 von 3 online“), der FRITZ!Box und jedem Repeater samt
Status – ein ausgefallener Repeater färbt den Rahmen rot und erscheint abgeblendet. Ist die
FRITZ!Box-Steuerung aktiv, sitzt im Rahmen der Button **Alle neu starten**; er verlangt wie
*Neustart* zwei Klicks (der erste färbt ihn, erst der zweite löst aus). Ohne Repeater
erscheint der Rahmen nicht.

**Hinweise.**

- Der Sammel-Neustart setzt voraus, dass die Repeater die Anmeldung mit dem Kennwort der FRITZ!Box
  akzeptieren – dieselbe Bedingung wie beim Neustart eines einzelnen Repeaters. Seit 1.9.0 versucht die
  Integration nach einer Ablehnung dasselbe Kennwort noch einmal **ohne Benutzernamen** (viele Repeater sind
  nur durch ein Kennwort geschützt, Issue #25). Hat ein Repeater ein *anderes* Kennwort, geht der Neustart
  weiterhin nicht.
- Erkannt werden Repeater am Modell: sowohl native FRITZ!Repeater („…Repeater…“) als auch eine
  weitere FRITZ!Box, die im Mesh als WLAN-Repeater mitläuft („…FRITZ!Box…“, seit 1.6.2 – siehe
  [Fehlerbehebung](#fehlerbehebung)). Seit 1.9.0 gilt zusätzlich jedes Gerät, das die Mesh-Topologie der Box als
  Mesh-Mitglied (`is_meshed`) führt – auch mit einem anderen Modellnamen (Issue #16, **an keiner echten Box
  geprüft**). Andere Mesh-Geräte, etwa Powerline-Adapter mit Mesh-Funktion, gehören nur dann zur Gruppe, wenn die
  Box sie so meldet.
- Die Funktion ist neu und konnte ohne Repeater-Hardware nicht getestet werden –
  Rückmeldungen als GitHub-Issue willkommen.

---

## Mesh-Zuordnung per Drag & Drop (seit 2.2.0)

Erkennt die Integration die Topologie nicht richtig – etwa einen Switch oder eine
kaskadierte FRITZ!Box hinter einer anderen –, kannst Du sie in der Mesh-Karte selbst festlegen.
Die Zuordnung wird **nur in Home Assistant** gespeichert, die FRITZ!Box wird nicht verändert.
Sie gilt auch nach einem Neustart und überschreibt die automatische Erkennung.

- **Bearbeiten (nur Administratoren):** Im Tab *Mesh* auf **„Zuordnung bearbeiten“** tippen.
  Dann lassen sich Repeater, Switches und Geräte auf eine andere Station (Box, Repeater,
  Switch) ziehen – in der Zeichnung oder in den aufklappbaren Listen. Mögliche Ziele werden
  gestrichelt umrandet, das Ziel unter dem Zeiger grün. Am Smartphone: kurz gedrückt halten,
  dann ziehen. Mit **„Fertig“** wird der Modus beendet.
- **Ohne Ziehen:** Im Popup eines Geräts gibt es den Abschnitt **„Mesh-Zuordnung“** mit einer
  Auswahl „Hängt an Station“ (Standard „Automatisch“) – dieselbe Funktion für Tastatur und
  Bedienhilfen.
- **Zwischenstation anlegen:** Im selben Abschnitt macht **„Als Zwischenstation behandeln“**
  aus einem Gerät (Switch, kaskadierte FRITZ!Box) eine Station, unter die sich andere Geräte
  hängen lassen. Das ist der Weg für Issue #41; die automatische Erkennung kaskadierter
  FRITZ!Boxen ist eine Option (seit 2.3.6 geprüft).
- **Schutz vor Schleifen:** Eine Station lässt sich nicht unter sich selbst oder unter eines
  ihrer eigenen Kinder hängen.
- **Zurücksetzen:** „Automatisch“ im Popup setzt ein einzelnes Gerät zurück, **„Alle
  zurücksetzen“** in der Mesh-Karte alle manuellen Zuordnungen und Zwischenstationen.
  Manuell gesetzte Zuordnungen sind mit „manuell“ gekennzeichnet.
- **Dienste:** `set_mesh_parent`, `set_mesh_hub` und `reset_mesh_topology` (nur Administratoren).

> **Teststand:** Seit 2.3.4 gilt die Zuordnung von Hand als geprüft (Rückmeldungen aus der
> Community). Ob das Ziehen auch per Touch funktioniert, ist nicht gesondert bestätigt.

---

## Geräte-Fotos (seit 2.2.0)

Im Popup eines Geräts gibt es den Abschnitt **„Foto“** (Hochladen und Entfernen nur für
Administratoren; ansehen dürfen es alle, die die Karte sehen).

- **Hochladen:** Wählt eine Bilddatei aus. Der Browser skaliert sie auf höchstens
  320 Pixel (längste Kante) und sendet sie als JPEG; der Server skaliert, dreht (EXIF) und
  speichert sie noch einmal neu und entfernt Metadaten (EXIF/GPS). Mit installiertem `Pillow`
  (in Home Assistant enthalten) werden JPEG, PNG, WEBP, GIF und BMP akzeptiert, ohne `Pillow`
  nur ein bereits kleines JPEG (bis 200 KB).
- **Kamera:** Auf Android und iOS/iPadOS erscheint zusätzlich der Knopf **„Kamera“**. Er öffnet
  die Kamera-App des Geräts (`<input type="file" capture>`) – das funktioniert unter **http und
  https**, weil die Seite keinen eigenen Kamerazugriff braucht. Wird sie nicht als mobiles Gerät
  erkannt (Desktop), gibt es nur **„Hochladen“**. Ob die Kamera in der Home-Assistant-App
  oder im jeweiligen Mobilbrowser tatsächlich startet, hängt vom Gerät ab und ist **ungeprüft**;
  sonst wählst Du das Bild über „Hochladen“ aus der Galerie.
- **Anzeige:** Das Foto erscheint im Popup und als kleines rundes Bild vor dem Namen in der
  Geräteliste.
- **Speicherort:** `<config>/fritzbox_netzwerk/images/<entry_id>/<mac>.jpg`. Fotos bleiben
  nach einem Neustart erhalten und werden mit der Integration entfernt.

---

## Repeater als eigene Geräte

AVM-Repeater im Mesh erscheinen in der Geräteliste der FRITZ!Box wie jedes andere
Netzwerkgerät. Die Integration legt für jeden von ihnen zusätzlich ein
**eigenes Home-Assistant-Gerät** an, das an der FRITZ!Box hängt. Erkannt wird ein Repeater
daran, dass sein von der FRITZ!Box gemeldetes Modell „Repeater“ enthält (etwa
*FRITZ!Repeater 1200 AX*) oder – seit 1.6.2 – „FRITZ!Box“ (etwa eine zweite *FRITZ!Box 7590*,
die im Mesh als WLAN-Repeater mitläuft) – der Name wird nicht geraten. Seit 1.9.0 zählt außerdem ein Gerät, das
die Mesh-Topologie der Box als Mesh-Mitglied führt (deren MAC-Adressen werden mit der Geräteliste abgeglichen).

| Entität | Wann | Zweck |
| --- | --- | --- |
| `binary_sensor.<repeater>_verbunden` | immer | Ist der Repeater gerade mit der FRITZ!Box verbunden? Für Ausfall-Automationen |
| `button.<repeater>_neustart` | nur mit *FRITZ!Box-Steuerung* | Startet den Repeater neu |

Neu auftauchende Repeater werden automatisch ergänzt. Wer das nicht möchte, schaltet
*Repeater als eigene Geräte anlegen* in den Einstellungen der Integration aus.

**So funktioniert der Neustart.** Die Hauptbox kann fremde Geräte nicht neu starten. Die
Integration verbindet sich deshalb mit denselben Zugangsdaten direkt mit dem Repeater
(TR-064 an dessen IP-Adresse) und löst dort den Neustart aus. Das setzt voraus, dass der
Repeater diese Anmeldung akzeptiert. Im Mesh übernehmen Repeater in der Regel die Zugangsdaten
der FRITZ!Box; ist das bei dir nicht so oder ist der Zugriff für Anwendungen am Repeater
abgeschaltet, meldet der Button, dass der Repeater die Anmeldung abgelehnt hat.

**Die Zeile des Repeaters in der Karte** verweist – über die MAC-Adresse – auf dieses Gerät.

Alle Repeater zusammen mit der FRITZ!Box als Gruppe – samt Sammel-Neustart – beschreibt der
nächste Abschnitt.

---

## Neu in 2.3.0: WLAN-Qualität, eigene Switches, Funkkanäle

WLAN-Qualität und eigene Switches sind seit 2.3.2 geprüft, die Funkkanäle seit 2.3.4 (Teststand: [EXPERIMENTELL.md](EXPERIMENTELL.md)).

**WLAN-Qualität (Reiter „WLAN“).** Jedes aktive WLAN-Gerät bekommt einen Wert von 0 bis 100 (sehr gut ab 80, gut ab 60, mäßig ab 40, darunter schwach) aus Signalstärke (65 %) und Datenrate (35 %). Meldet die Box keine Signalstärke, etwa bei Geräten an Repeatern, zählt nur die Datenrate. Dazu: Werte je Funkband, Hinweise (schwache Geräte, volle Station, langsamer Repeater-Uplink, Geräte auf 2,4 GHz) und je Station ein Schema (keine Raumkarte). Abschalten: Integrationsoption „WLAN-Qualität und Funkkanäle“ oder Kartenoption `show_wlan: false`.

**Funkkanäle (Issue #49).** Je Band ein Diagnose-Sensor mit dem aktuellen Kanal, höchstens alle 5 Minuten gelesen. Störquellen und eine neue Suche siehe „DNS-Filter und WLAN-Umgebung“.

**Eigene Switches und Ports (Issue #46).** Switches ohne IP-Adresse legst du in der Karte unter *Einstellungen → Eigene Switches* an. Geräte hängst du im Reiter *Mesh* per „Zuordnung bearbeiten“ darunter. Im Popup eines Geräts (oder beim Switch) lässt sich der Port notieren. Alles wird nur in Home Assistant gespeichert, nur Administratoren dürfen es ändern. Virtuelle Maschinen: den Rechner (z. B. Proxmox) im Popup „Als Zwischenstation behandeln“ und die VMs darunter ziehen.

**Verwaiste Geräte löschen (Issue #45).** Abgebaute Repeater und nicht mehr aktive Netzwerkgeräte lassen sich jetzt auf der Geräteseite in Home Assistant löschen. Aktive Geräte und die FRITZ!Box selbst nicht; automatisch wird nichts gelöscht. Taucht ein Gerät wieder auf, wird es neu angelegt.

**Datenrate je Band (Issue #43).** Der Sensor „Verbindungsrate“ eines Repeaters zeigt die Rate der genutzten Verbindung. Meldet die Box mehrere Bänder zum selben Uplink, stehen sie zusätzlich im Attribut `raten_je_band`.

---

**WLAN 6 GHz (seit 2.3.1).** Mit der Option „FRITZ!Box-Steuerung“ gibt es einen Schalter „WLAN 6 GHz“, wenn die Box ein 6-GHz-Funkmodul meldet. In der Karte nur für Administratoren und mit Rückfrage. MAC-Filter und Pairing wirken wie bisher nur auf die Dienste für 2,4 und 5 GHz.

---

## Rückmeldung und Datenschutz

Rückmeldungen und Wünsche: **https://feedback.meinesmartewelt.de/** (auch in der Karte unter *Einstellungen* und im Optionen-Dialog).

Die Karte sendet **nichts von selbst**. ✕, „Rückmeldung geben“ und „Wunsch vorschlagen“ öffnen die Seite in einem Fenster; sie wird erst nach diesem Klick geladen (dabei erfährt der Server deine IP-Adresse, wie bei jedem Seitenaufruf). In der Adresse stehen Art, Projektname, Version, Funktion und Home-Assistant-Version; dein Text und bis zu drei Bilder gehen erst mit „Absenden“ hinaus. Beim ✓ zeigt ein kleines Fenster vorher, was gesendet wird. Die Karte schickt keine Gerätenamen, IP- oder MAC-Adressen mit; trage sie bitte nicht ein und achte bei Bildschirmfotos darauf. Daneben fragt die Integration einmal am Tag bei GitHub nach der neuesten Version (abschaltbar).

**Individuelle Hilfe:** [meine Tickets](https://meinesmartewelt.de/meine-tickets)

**Meine smarte Welt** – Folgen unterstützt meine Arbeit: [YouTube](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1) · [Facebook](https://www.facebook.com/meinesmartewelt) · [Instagram](https://www.instagram.com/meinesmartewelt) · [TikTok](https://www.tiktok.com/@meinesmartewelt) · [GitHub](https://github.com/meine-smarte-welt) · [Blog](https://meinesmartewelt.de) · [Unterstützen](https://meinesmartewelt.de/linktree)

---

## DNS-Filter und WLAN-Umgebung (seit 2.5.0)

**DNS-Filter.** Die Integration zeigt den DNS-Filter der FRITZ!Box und steuert ihn: Filter ein/aus, Filterlisten (hinzufügen, ein/aus, entfernen, aktualisieren) und Domain-Ausnahmen (sperren oder erlauben). Voraussetzung ist die Option „DNS-Einstellungen der Box ändern“ und ein FRITZ!OS mit DNS-Filter. Dann gibt es den Schalter „DNS-Filter“, den Sensor „DNS-Anfragen blockiert“ und in der Karte unter „Einstellungen“ den Abschnitt „DNS-Filter“ (Listen und Domains nur für Administratoren). Dienste: `get_dns_filter` und `change_dns_filter`, beide nur für Administratoren. Gerätefilter und DNS-Rebind-Ausnahmen sind nicht enthalten.

```yaml
action: fritzbox_netzwerk.change_dns_filter
data:
  operation: add_domain
  domain: example.org
  action: deny
```

**WLAN-Umgebung und Störquellen (#49).** `get_wlan_environment` liefert die Netze in der Umgebung, weitere Funksignale (ohne Name und MAC, vermutlich Störquellen) und die von der Box als gestört markierten Kanäle vom letzten Suchlauf. `scan_wlan_environment` (mit `confirm: true`, Option „FRITZ!Box-Steuerung“) startet eine neue Suche. **Dabei trennt die Box kurz alle WLAN-Verbindungen.** In der Karte steht beides im Reiter „WLAN“ (nur Administratoren, Option „WLAN-Qualität“ für den Reiter nötig).

Beides nutzt die undokumentierte Schnittstelle der Weboberfläche (beobachtet an einer 5690 Pro, FRITZ!OS 8.54 Labor).

## MAC-Filter und Pairing

Die FRITZ!Box kann das WLAN auf **bekannte Geräte beschränken** (WLAN → Sicherheit →
*Zugang auf bekannte WLAN-Geräte beschränken*, im Folgenden „MAC-Filter“). Ist der Filter an,
kommt ein neues Gerät auch mit dem richtigen WLAN-Kennwort nicht hinein. Das lässt
sich aus Home Assistant steuern – mit *FRITZ!Box-Steuerung* aktiviert:

| Entität | Zweck |
| --- | --- |
| `switch.<name>_mac_filter` | Filter dauerhaft **ein** oder **aus** |
| `button.<name>_pairing_starten` | Filter für die eingestellte Zeit ausschalten, danach **automatisch wieder ein** |

Die Entitäten erscheinen nur, wenn die FRITZ!Box den Filter über TR-064 meldet.

**Pairing – so läuft es ab.**

1. Filter ist an. Du drückst *Pairing starten* (Button, Karte oder Dienst).
2. Die Integration merkt sich den Endzeitpunkt, plant das Wiedereinschalten und schaltet
   *danach* den Filter aus. Der Schalter zeigt jetzt *aus* und hat die Attribute
   `pairing_active: true` und `pairing_ends`.
3. Du verbindest das neue Gerät mit dem WLAN.
4. Nach Ablauf der Pairing-Dauer schaltet die Integration den Filter wieder ein. Ist das
   Gerät früher verbunden, genügt ein Klick auf den Schalter (*ein*), dann ist das Fenster
   sofort zu.

Ein Klick auf den Schalter beendet immer ein laufendes Pairing: *Einschalten* schließt das
Fenster sofort, *Ausschalten* macht die Freigabe dauerhaft. Ein erneuter Klick auf
*Pairing starten* während eines laufenden Pairings verlängert das Fenster um die volle
Dauer ab jetzt.

**Sicherheit vor Vergessen.** Der Endzeitpunkt wird gespeichert. Wird Home Assistant
während des Pairings neu gestartet, plant die Integration beim Start den Termin neu – oder
schaltet den Filter sofort ein, falls die Frist inzwischen verstrichen ist. Erreicht die
Integration die FRITZ!Box zum Ablauf nicht, versucht sie es jede Minute erneut. Schlägt das
Ausschalten beim Start des Pairings selbst fehl, wird der Filter, soweit nötig, wieder
eingeschaltet, statt halb offen zu bleiben. **Wichtig:** Solange Home Assistant nicht läuft,
kann auch nichts wieder eingeschaltet werden – das passiert dann erst beim nächsten Start.

**Pairing startet nur bei eingeschaltetem Filter.** Ist der Filter aus, gäbe es nichts
„temporär“ auszuschalten; der Button meldet das, statt später einen Filter einzuschalten,
den du nie hattest.

**Die Karte** zeigt in der Steuerungsleiste einen *MAC-Filter*-Chip (gedrückt = Filter an)
und daneben, solange der Filter an ist, den Button *Pairing*. Läuft ein Pairing, steht im
Chip „Pairing bis HH:MM“; ein Klick beendet es sofort. Der Button *Pairing* selbst verlangt
zwei Klicks (siehe [Steuerungsleiste](#steuerungsleiste-und-kategorien-als-tabs)) – der
MAC-Filter-Chip zum Beenden eines laufenden Pairings dagegen nicht, damit sich das Fenster im
Ernstfall sofort schließen lässt.

**Dienste.**

```yaml
# Filter dauerhaft schalten
action: fritzbox_netzwerk.set_mac_filter
data:
  enabled: false
```

```yaml
# Pairing mit der in den Einstellungen gewählten Dauer
action: fritzbox_netzwerk.start_pairing

# ... oder mit eigener Dauer (1-120 Minuten)
action: fritzbox_netzwerk.start_pairing
data:
  minutes: 10
```

**Technik.** Der Filter steckt in `WLANConfiguration<n>` (TR-064). Die Aktion `SetConfig`
verlangt dort alle Werte auf einmal; die Integration liest deshalb zuerst `GetInfo` und
schreibt die aktuellen Werte unverändert mit zurück – nur der Filter-Wert ändert sich. Danach
wird nachgelesen, ob die Box die Änderung übernommen hat. Der Filter gilt für die
Hauptbänder (2,4 und 5 GHz); das Gast-WLAN wird nicht angefasst. Auf Boxen mit nur einem Band
ist der zweite WLAN-Dienst das Gastnetz und bleibt deshalb außen vor.

**Bitte beachten.**

- Je nach Modell und FRITZ!OS kann die Box das WLAN beim Schreiben von `SetConfig` kurz neu
  initialisieren; bereits verbundene Geräte verbinden sich dann selbst neu.
- Ob die FRITZ!Box ein Gerät, das sich während des Pairings anmeldet, danach als „bekannt“
  führt und beim Wiedereinschalten weiter zulässt, ist AVMs Verhalten und hängt vom
  FRITZ!OS ab. Prüfe es beim ersten Einsatz mit einem Testgerät.
- Die Funktion ist neu und konnte ohne FRITZ!Box nicht getestet werden – Rückmeldungen als
  GitHub-Issue willkommen.

---

## Kindersicherung: Zugangsprofile

Die AVM-Kindersicherung arbeitet mit **Zugangsprofilen** (Internet → Filter → Zugangsprofile) mit
Zeitplänen, Zeitkontingenten und Filterlisten, die einzelnen Geräten zugewiesen werden. Die
Integration **wechselt zwischen vorhandenen Profilen** – anlegen und bearbeiten musst du sie
weiterhin in der FRITZ!Box.

**Einschalten:** Einstellungen → Geräte & Dienste → FRITZ!Box Netzwerk → Konfigurieren →
„Zugangsprofile der Kindersicherung steuern“.

**Bedienung in der Karte:** Im Detail-Popup eines Geräts erscheint die Zeile **Zugangsprofil**.
„Anzeigen“ lädt das aktuelle Profil und die Profilliste (erst auf Klick, weil dafür eine
Anmeldung an der Box nötig ist). Profil auswählen, optional **Minuten** eintragen, „Übernehmen“.
Mit Minuten gilt das Profil nur so lange – danach stellt die Integration das bisherige Profil
selbst wieder her (gespeichert, übersteht einen Neustart von Home Assistant; Genauigkeit =
Abfrageintervall). Die Zeile lässt sich über `show_parental: false` in der Karte ausblenden.

**Bedienung per Dienst** (Automationen, Skripte, Sprachassistent):

```yaml
action: fritzbox_netzwerk.list_access_profiles   # alle Profile mit ID und Name
response_variable: profile
---
action: fritzbox_netzwerk.get_access_profile     # aktuelles Profil eines Geräts
data:
  mac: "3C:A6:F6:00:11:22"
response_variable: aktuell
---
action: fritzbox_netzwerk.set_access_profile     # Tablet 60 Minuten sperren
data:
  mac: "3C:A6:F6:00:11:22"
  profile: Gesperrt        # Name oder ID (filtprof…)
  minutes: 60              # optional
```

Fertig vorbereitet ist das **Skript-Blueprint** „Zugangsprofil zeitweise wechseln“ (siehe
[Blueprints](#blueprints)).

**Wichtig – so funktioniert es und wo die Grenzen liegen**

- Für Zugangsprofile gibt es **keine TR-064-Schnittstelle**. Die Integration nutzt dieselben
  Anfragen an die Weboberfläche (`data.lua`), die seit Jahren in Community-Projekten laufen (u. a.
  FritzBoxShell, FHEM, ioBroker). AVM dokumentiert das nicht; ein FRITZ!OS-Update kann es brechen.
- Geschrieben wird nur, wenn Gerät und Profil eindeutig gefunden wurden und das aktuelle Profil
  lesbar ist. **Nach dem Schreiben wird kontrolliert**, ob die Box das Profil übernommen hat –
  sonst gibt es eine Fehlermeldung.
- Ungeprüft: ob das Zuweisen weitere Geräteeinstellungen (z. B. feste IP-Zuweisung) unverändert
  lässt. **Bitte zuerst an einem Testgerät ausprobieren.**
- Benötigt einen Benutzer mit Zugriff auf die Weboberfläche. Anmeldung und Abmeldung erfolgen bei
  jedem Aufruf; es bleibt keine Sitzung offen. Bei Fernzugriff wird die Oberfläche per HTTPS auf
  dem konfigurierten Port angesprochen.
- Unabhängig davon gibt es weiterhin `set_internet_access` (TR-064, gerätegenau sperren/freigeben,
  jetzt ebenfalls mit `minutes`).

---

## CPU und RAM der Box

Option „CPU und RAM der Box lesen“ (standardmäßig aus) legt drei Sensoren an:
**CPU-Auslastung**, **RAM-Auslastung** und **CPU-Temperatur**. Die Werte kommen nicht über TR-064,
sondern aus der Weboberfläche der Box (Seite `ecoStat`, wie beim Energiemonitor). Das ist von AVM
nicht dokumentiert und kann sich mit jedem FRITZ!OS ändern; wie die Messreihen zugeordnet werden,
beruht auf Beobachtungen aus der Community (seit 2.3.2 geprüft) – im Zweifel die Werte mit
System → Energiemonitor vergleichen. Abruf alle 5 Minuten; schlägt er fehl, fehlen nur diese Werte
(eine Warnung im Protokoll, der Grund steht im Diagnose-Export).

Die Werte – auch die **Temperatur** – erscheinen zusätzlich in der Karte im Reiter *Einstellungen* im aufklappbaren Bereich *FRITZ!Box*. Ist die Option aus, steht dort ein Hinweis statt der Werte.

---

## Datenverbrauch je Gerät

Option „Datenverbrauch je Gerät erfassen“ (standardmäßig aus). Sie beantwortet die Frage, **welches Gerät in der letzten Woche wie viel Daten übertragen hat** – um Geräte zu finden, die zu viel mit dem Internet reden oder das WLAN auslasten (Wunsch aus #26).

**So funktioniert es:** TR-064 liefert keine Verbrauchszahlen je Gerät. Die Integration liest deshalb den **Online-Monitor** der Box (Weboberfläche, undokumentierte REST-Schnittstelle `api/v0/monitor/…`), der je Gerät die **Datenrate** liefert, und rechnet sie über die Zeit zu Tages- und 7-Tage-Summen auf (Download und Upload getrennt). Die Werte sind daher **Schätzungen**, keine Zählerstände der Box.

**Voraussetzungen und Grenzen:**
- In der FRITZ!Box muss je Gerät **„Internet-Datenraten speichern“** aktiv sein (Heimnetz → Netzwerk → Gerät → Details; „Einzelne Geräte“ im Online-Monitor, FRITZ!OS 7.90/8.0 und neuer). Geräte ohne diese Einstellung erscheinen nicht.
- Gezählt wird ab Aktivierung der Option; die Werte der Vergangenheit liefert die Box nicht. Eine volle Woche gibt es erst nach 7 Tagen.
- Die Summen werden im Home-Assistant-Speicher gehalten (8 Tage). Läuft Home Assistant oder der Abruf zeitweise nicht, fehlt diese Zeit in der Summe (die Diagnose zählt die Lücken unter `traffic.stats`).
- **Einheit nur plausibel geprüft:** Byte pro Sekunde; an einer FRITZ!Box 5690 Pro (FRITZ!OS 8.40) passt die Größenordnung zu den Zählern der Box, ein genauer Abgleich steht aus. Stimmen die Zahlen nicht, in den Optionen „Einheit der Messwerte des Online-Monitors“ auf Bit pro Sekunde stellen. Die Diagnose zeigt unter `traffic.shape.sample_values` rohe Beispielwerte zum Vergleichen mit dem Online-Monitor der Box.

**Sensoren:** Mit der Option entstehen *Datenverbrauch Status* (Diagnose; zeigt „Daten vorhanden“, „Wartet auf Messwerte“, „Keine Datenquelle zugeordnet“, „Keine passenden Messwerte“ oder „Fehler beim Abruf“, der Grund steht in den Attributen), *Datenverbrauch 7 Tage (alle Geräte)* und *Größter Datenverbraucher (7 Tage)* (Name des Geräts, Rangliste der fünf größten in den Attributen). Je Gerät mit Messwerten kommen *<Gerät> Daten 7 Tage* und *<Gerät> Daten heute* dazu (Einheit Byte, Anzeige in GB; Download, Upload und Tagesverlauf als Attribute). Die Geräte-Sensoren entstehen erst, sobald für das Gerät Messwerte vorliegen. **Siehst du nichts, schau zuerst auf den Status-Sensor.**

**In der Karte:** Spalte **Daten (7 Tage)** mit Balken (Klick auf die Überschrift sortiert nach dem größten Verbraucher), im Popup die Zeilen „Daten (7 Tage)“ mit Download/Upload, „Daten heute“ und ein Tagesverlauf. Die Spalte erscheint nur, wenn Werte vorliegen; ausblenden mit `show_traffic: false`. Der CSV-Export enthält den 7-Tage-Wert in Byte.

---

## Statische IP-Adresse

Seit 1.8.0 kann die Integration einem Gerät eine feste IPv4-Adresse zuweisen – das entspricht an der
FRITZ!Box *Heimnetz → Netzwerk → Gerät bearbeiten → „Diesem Netzwerkgerät immer die gleiche
IPv4-Adresse zuweisen“*. Aus: Option „Statische IP-Adresse setzen“ einschalten.

- **Dienst:** `fritzbox_netzwerk.set_static_ip` mit `mac`, `ip`, optional `dry_run: true` (Vorschau, geht
  auch ohne Option).
- **Button in der Karte:** (ausblendbar mit `show_static_ip: false`) Im Geräte-Popup die Zeile „Statische IP“ → *Festlegen* → Adresse eingeben →
  *Prüfen* (nur Prüfung) oder *Übernehmen*.
- **Keine doppelten Adressen:** Vor dem Schreiben wird abgelehnt, wenn die Adresse einem anderen aktiven,
  fest vergebenen oder als „reserviert“ markierten Gerät gehört, die Adresse der Box ist, außerhalb des
  Heimnetzes liegt, Netz-/Broadcast-Adresse oder keine gültige Geräteadresse ist. Ein offline gemeldetes
  Gerät mit derselben Adresse und eine Adresse im DHCP-Bereich erzeugen eine Warnung.
- **Neustart nötig:** Die neue Adresse gilt erst, wenn das Gerät neu gestartet bzw. neu mit dem Netzwerk
  verbunden wurde. Der Dienst weist in der Antwort darauf hin.
- **Sicherheitsnetz:** Nach dem Schreiben wird der Zustand erneut gelesen (`query.lua`, sonst REST bzw.
  `edit_device`). Ist die Zuweisung danach nicht aktiv, meldet der Dienst einen Fehler und stellt – falls sie
  vorher aktiv war – den Ausgangszustand wieder her. Ein HTTP 200 allein gilt nicht als Erfolg. Lässt sich der
  Zustand nicht zurücklesen, steht in der Antwort `geprueft: false` mit Hinweis.
- **Zwei-Faktor-Bestätigung:** Verlangt die Box eine Bestätigung, wird nichts geändert. Ein Benutzer mit
  aktivierter Zusatzbestätigung kann dazu führen, dass die Box Änderungen kommentarlos verwirft – für die
  Integration einen Benutzer ohne diese Bestätigung verwenden.

**Schreibweg (seit 2.0.0):** über die REST-Schnittstelle der Weboberfläche, wie sie ein Drittprojekt für
FRITZ!OS 8.25 beschreibt (`jvejmelka/fritzbox-static-lease`): `PUT /api/v0/generic/landevice/landevice/<UID>` mit
`{"static_dhcp": "1"}`, die gewünschte Adresse kommt als `"ip"` dazu. Bis 1.9.x nutzte die Integration
Formularfelder von `data.lua`, die nur *angenommen* waren und die die Box nicht annahm – die Änderung der
Adresse funktionierte nicht. Der alte Weg ist nur noch Ausweichweg, falls die Box die REST-Anfrage mit einem
HTTP-Fehler beantwortet (ältere FRITZ!OS).

**Teststand (ehrlich):** Die Prüfung gegen Doppelvergabe und der gesamte Schreibablauf sind mit Tests gegen eine
**simulierte** Box belegt. An einer **echten** FRITZ!Box **nicht** geprüft: das Feld `ip` der REST-Anfrage ist
selbst im Drittprojekt ungeprüft, die Feldnamen des Ausweichwegs sind angenommen. Viele Boxen melden die alte
Adresse weiter, bis das Gerät neu verbunden wurde – der Dienst weist darauf hin. Klappt es bei dir nicht, bitte
ein Issue mit Fehlertext und Diagnose-Download öffnen.

## DNS-Einstellungen

Seit 1.8.0 liest die Integration die DNS-Einstellungen der FRITZ!Box und kann sie – nur nach
Einschalten der Option „DNS-Einstellungen der Box ändern“ – auch ändern. Das
betrifft diese Stellen der Weboberfläche:

| Stelle in der FRITZ!Box | Felder des Dienstes `set_dns_settings` |
| --- | --- |
| Internet → Zugangsdaten → DNS-Server → „Andere DNSv4-Server verwenden“ | `internet_ipv4_custom`, `internet_ipv4_dns1`, `internet_ipv4_dns2` |
| Internet → Zugangsdaten → DNS-Server → „Andere DNSv6-Server verwenden“ | `internet_ipv6_custom`, `internet_ipv6_dns1`, `internet_ipv6_dns2` |
| Heimnetz → Netzwerk → Netzwerkeinstellungen → Erweiterte Netzwerkeinstellungen ändern → IPv4-Adressen (lokaler DNS-Server) | `home_ipv4_dns` |
| dasselbe → IPv6-Adressen (lokaler DNSv6-Server, „DNSv6-Server auch über Router Advertisement bekanntgeben“) | `home_ipv6_dns`, `home_ipv6_advertise` |

Das ist **nicht TR-064**. Die neue Weboberfläche der FRITZ!Box (FRITZ!OS 8) liest und schreibt diese
Werte über die REST-Schnittstelle `/api/v0/generic/dnscfg` bzw. `/api/v0/generic/ipv6`; die
Integration nutzt dieselben Pfade. AVM dokumentiert das nicht, es kann sich mit jedem FRITZ!OS
ändern. Die Zuordnung der Felder zu den Stellen der Oberfläche ist aus den Feldnamen und den
Beschriftungen abgeleitet, nicht Feld für Feld gegen die Oberfläche geprüft.

**Sicherheitsnetz beim Schreiben:**
- Es werden nur die Felder geändert, die du angibst; alle anderen Werte schickt die Integration
  unverändert zurück (die Box erwartet das ganze Objekt).
- Adressen werden geprüft (richtige IP-Version; nicht erlaubt sind `0.0.0.0`, `::`, Loopback,
  Multicast, Link-Local und reservierte Adressen). „Eigene DNS-Server“ ohne ersten Server wird
  abgelehnt. Fehlen erwartete Felder in der Antwort der Box, wird nichts geschrieben.
- Nach dem Schreiben liest die Integration alles erneut. Weicht der Zustand ab, schreibt sie den
  Ausgangszustand zurück und meldet einen Fehler mit den alten Werten.
- Verlangt die Box eine Bestätigung (Fehlercode `TWO-FACTOR`), wird nichts geändert und eine
  verständliche Meldung ausgegeben. Bestätige die Anfrage an der Box und rufe den Dienst erneut auf.
- `dry_run: true` zeigt nur, was sich ändern würde, und geht auch ohne eingeschaltete Option.

**Seit 1.9.1 (Issue #30):** Auf einer FRITZ!Box 6591 Cable (FRITZ!OS 8.25) antwortet das Schreiben der
IPv6-Einstellung (`home_ipv6_dns`, `home_ipv6_advertise`) mit HTTP 400, obwohl die Box den Wert übernimmt.
Früher führte das dazu, dass die Integration alles zurückrollte – auch den im selben Aufruf schon
geschriebenen IPv4-Wert. Jetzt liest sie nach einem HTTP-Fehler beim IPv6-Schreiben den Zustand erneut:
stimmt er mit dem Wunsch überein, gilt die Änderung als geschrieben (die Antwort des Dienstes enthält
dann einen `hinweis`), sonst bleibt es beim Fehler samt Rückschreiben des Ausgangszustands. Dieser
Ablauf stützt sich nur auf die Meldung im Issue und ist **an keiner Box geprüft**.

**Teststand (ehrlich):** Der Aufbau der Antworten `dnscfg` und `ipv6`, die Anmeldung per
`AUTHORIZATION: AVM-SID …` und die Schreibweise (`PUT` mit dem ganzen Objekt, Fehlercodes
`TWO-FACTOR` und `INVALID-SID`) wurden an einer **FRITZ!Box 5690 Pro** nur **gelesen** (Antworten
und ausgelieferter Quelltext der Oberfläche). **Ungeprüft** sind: das tatsächliche Schreiben an einer
echten Box, der HTTP-Status bei `TWO-FACTOR`, wie die Bestätigung abgeschlossen wird, ob die Box
den Kopf `Client-Name` dieser Integration akzeptiert und ob ein `PUT` auf `ipv6` wirklich nur die
gewünschten Felder ändert. Die automatischen Tests laufen gegen eine simulierte Box. Mach den
ersten Schreibtest deshalb mit einem unkritischen Wert, z. B. bei ausgeschalteten eigenen
DNS-Servern nur `internet_ipv4_dns2` setzen und wieder leeren, und prüfe das Ergebnis in der
Oberfläche.

Seit 2.3.3 gelten die DNS-Einstellungen als geprüft (Rückmeldung aus der Community).

---

## Netzwerkgeräte als eigene Home-Assistant-Geräte

Option „Netzwerkgeräte als eigene Geräte anlegen“ (standardmäßig aus): Für ausgewählte Geräte
entsteht je ein Home-Assistant-Gerät mit **Hersteller** (aus der MAC-Adresse) und einem
**Verbunden-Status**. Die Auswahl erfolgt mit dem Platzhalter-Muster der IP-Filter
(`192.168.2.*`, `!` schließt aus); ein leeres Muster wählt nichts aus. Höchstens 150 Geräte.
Nicht mehr ausgewählte Geräte werden beim nächsten Start der Integration wieder entfernt.

---

## Notification Center (optional)

Die Integration kann Meldungen an das **Notification Center** senden – eine eigene, ebenfalls
optionale Integration von „Meine smarte Welt“, die Meldungen sammelt, nach Dringlichkeit sortiert und zustellt. **Ohne
installiertes Notification Center passiert nichts:** kein Fehler, kein zusätzlicher Eintrag im Protokoll, keine
zusätzliche Abfrage bei der FRITZ!Box.

Die Integration meldet über den Home-Assistant-Ereignisbus (kein MQTT, kein Broker nötig). Die Texte liefert sie einmalig
beim Anmelden in fünf Sprachen (de, en, nl, fr, es); das Notification Center wählt die Anzeigesprache. Beim Start
meldet sie nur den **Ausgangszustand** (sichtbar, ohne Push), danach nur Zustandswechsel – keine Wiederholungen.

| Meldungsart | Dringlichkeit | Löst aus, wenn … | Schließt sich |
| --- | --- | --- | --- |
| Verbindung zur FRITZ!Box verloren | Warnung | ein Abruf bei der Box fehlschlägt (dann werden auch die Entitäten „nicht verfügbar“) | beim nächsten gelungenen Abruf |
| Überwachtes Gerät offline | Info | ein überwachtes Gerät in der Geräteliste nicht mehr aktiv ist | sobald es wieder aktiv ist |
| Neues Gerät im Netz | Info | ein Gerät erstmals im Heimnetz auftaucht (derselbe Auslöser wie die Ereignis-Entität „Neues Gerät“) | einmalige Meldung, bleibt bis zum Quittieren im Notification Center |

**Überwacht** sind genau die Geräte, für die die Integration ohnehin einen „Verbunden“-Status anlegt: Repeater (Einstellung
„Repeater als eigene Geräte anlegen“) und die per IP-Muster ausgewählten Netzwerkgeräte (Einstellung „Netzwerkgeräte als
eigene Geräte anlegen“, siehe [oben](#netzwerkgeräte-als-eigene-home-assistant-geräte)). Alle anderen Geräte melden nur
„Neues Gerät“.

**Einstellen** unter *Konfigurieren*: ein Hauptschalter „Meldungen an das Notification Center senden“ und eine Auswahl
„Gesendete Meldungsarten“ (nach Dringlichkeit sortiert). Ausgeschaltet heißt: es wird nichts gesendet, und das
Notification Center schließt bereits offene Meldungen dieser Art. Eine Änderung lädt die Integration neu, wie jede
andere Einstellung auch. Die Schalter gibt es **nur in diesem Dialog**, nicht in der Dashboard-Karte.

**Was in den Meldungen steht:** der Gerätename (bei „Neues Gerät“ zusätzlich die IP-Adresse), sonst nichts – keine
Zugangsdaten, keine Hersteller- oder Verbindungsangaben. Die MAC-Adresse dient als technische Kennung, damit sich eine
Meldung später wieder schließen lässt; sie steht im Ereignis, nicht im Meldungstext. Weder Namen noch Adressen gelangen ins
Protokoll oder in den Diagnose-Download; der Diagnose-Download nennt nur den Schalterstand und, wie viele Meldungen je Art
seit dem Start gesendet wurden.

**Grenzen:**

- Es gibt bewusst **keine eigene Verzögerung** und keine neuen Schwellen: Meldet die Box ein überwachtes Gerät in einem
  Abruf als inaktiv, entsteht die Meldung, und sie schließt sich beim nächsten Abruf, in dem es wieder aktiv ist. Wer das
  zu unruhig findet, schaltet die Meldungsart „Überwachtes Gerät offline“ in den Einstellungen ab.
- „Neues Gerät“ meldet ein Gerät, das erschien, während Home Assistant aus war, nach dem Start als Ausgangszustand
  (sichtbar, ohne Push). Direkt nach der Einrichtung meldet es – wie die Ereignis-Entität – nichts.
- Fällt die Anmeldung wiederholt aus und fordert Home Assistant deshalb eine Neu-Anmeldung an, ist das keine
  Meldung „Verbindung verloren“; dafür gibt es den Hinweis in Home Assistant selbst.
- **Teststand:** geprüft nur gegen einen **simulierten** Ereignisbus (Brücke und Auslöser, 44 Tests). **Nicht** gegen ein
  echtes Notification Center und nicht an einer echten FRITZ!Box oder in einem laufenden Home Assistant. Feedback
  ausdrücklich erwünscht.

---

## Dashboard-Karte

Karte hinzufügen → **FRITZ!Box Netzwerk** → Sensor auswählen. Alles Weitere lässt sich im
grafischen Editor einstellen. Video und Anleitung zur Netzwerkkarte: [meinesmartewelt.de](https://meinesmartewelt.de/fritzbox-netzwerk-home-assistant/).

### Spalten

| Spalte | Standard | Quelle |
| --- | --- | --- |
| Status | an | `Active` – farbiger Punkt |
| Gerät | an | Name aus der FRITZ!Box, samt Abzeichen für Gast, VPN und Priorität |
| IP-Adresse | an | `IPAddress` |
| MAC-Adresse | an | `MACAddress` – ein Klick kopiert sie |
| Hersteller | aus | Hersteller zum Anfang der MAC-Adresse, aus der mitgelieferten IEEE-Liste |
| Verbindung | an | `InterfaceType` + Portnummer, z. B. „LAN 2" oder „WLAN (Gast)" |
| Funkband | aus | WLAN-Band, in dem das Gerät gerade verbunden ist (2,4 / 5 / 6 GHz), aus der WLAN-Geräteliste der Box |
| Home Assistant | an | Gerätename aus der Geräteregistrierung |
| IP-Typ | an | fest oder dynamisch, mit Lease-Restzeit (falls gemeldet) |
| Internet | an | Internetzugang gesperrt (Kindersicherung) |
| Update | an | Firmware-Update für das Gerät verfügbar |
| Tempo | an | `X_AVM-DE_Speed` in Mbit/s bzw. Gbit/s |
| Modell | aus | Nur AVM-Geräte melden hier etwas |
| Gerätetyp | aus | Automatisch erkannte bzw. vom Nutzer gesetzte Geräteklasse |
| Zuletzt online | aus | Wann das Gerät zuletzt aktiv war (von der Integration mitgeschrieben) |

Passen auf einer schmalen Karte – etwa in einer schmalen Dashboard-Spalte oder auf dem
Telefon – nicht alle Spalten nebeneinander, wird die Tabelle waagerecht scrollbar. So
bleiben auch die hinteren Spalten wie *Home Assistant* erreichbar. Näheres unter
[Wischen und Blättern auf dem Smartphone](#wischen-und-blättern-auf-dem-smartphone).

### Sortieren, filtern, suchen

Klick oder Enter auf eine Spaltenüberschrift sortiert nach dieser Spalte, ein zweiter Klick
dreht die Richtung. IP-Adressen werden dabei numerisch sortiert, `192.168.178.9` steht also
korrekt vor `192.168.178.10`. Startsortierung und -richtung lassen sich im Editor
festlegen.

Die Karte startet standardmäßig mit dem Filter **Aktiv**, zeigt also zuerst nur verbundene
Geräte. Wer lieber mit **Alle** (oder einem anderen Filter) beginnen möchte, stellt im Editor
unter *Filter-Buttons* den *Standardfilter beim Laden* um bzw. setzt im YAML
`default_filter: alle`. Ist der Button des Standardfilters ausgeblendet, fällt die Karte auf
*Alle* zurück.

Seit 2.4.0 gibt es den Filter **Ausgeblendet**. Er erscheint nur, wenn du Geräte
ausgeblendet hast (Detail-Popup → Stift → „Gerät in der Liste ausblenden“). Ausgeblendete Geräte
fehlen in allen anderen Ansichten der Karte. Gespeichert wird nur in Home Assistant, die FRITZ!Box
bleibt unverändert; sie wirklich zu löschen kann TR-064 nicht (dafür gibt es weiter „Alle ungenutzten
Verbindungen entfernen“ und das Löschen eines Geräts auf der Geräteseite in Home Assistant).

Seit 2.3.6 (geprüft seit 2.3.7) kehrt ein zweiter Klick auf einen aktiven Filter ihn um: „Gast“ wird
zu „nicht Gast“, „Feste IP“ zu „nicht Feste IP“. Das geht bei Gast, Gesperrt, Update, Feste IP,
VPN, Neu und Verloren; „Alle“, „Aktiv“, „Inaktiv“ und „Lange offline“ haben schon ihr Gegenstück.
Ein dritter Klick hebt die Umkehr auf. Mit „Ansicht merken“ bleibt die Umkehr gespeichert.

Suchfeld und Filterleiste arbeiten zusammen: „Aktiv" plus Suchbegriff zeigt nur verbundene
Geräte, auf die der Begriff passt. Beide Bedienelemente behalten ihren Inhalt, wenn der
Sensor im Hintergrund neue Daten liefert.

Enthält der Suchbegriff ein `*` oder `?`, gilt er als Muster mit Platzhaltern: `192.168.3.*`
findet alle Geräte dieses Teilnetzes, `drucker*` alle Namen, in denen „drucker" vorkommt und
danach beliebig viel folgt. Ohne Platzhalter sucht das Feld wie bisher nach einem
Textausschnitt.

### IP-Filter: das Netz auf mehrere Karten verteilen

Wer sein Heimnetz in Teilnetze gegliedert hat, muss nicht alle Geräte in einer Tabelle zeigen.
Der Karten-Editor hat dafür das Feld **IP-Filter** (YAML: `ip_filter`). Die Karte zeigt dann
nur Geräte, deren IP-Adresse zum Muster passt. Mehrere Karten mit demselben Sensor und
verschiedenen Filtern ergeben eine Aufteilung nach Bereichen:

```yaml
type: custom:fritzbox-netzwerk-card
entity: sensor.fritz_box_netzwerk_gerate
title: Netzwerk
ip_filter: "192.168.1.*"
---
type: custom:fritzbox-netzwerk-card
entity: sensor.fritz_box_netzwerk_gerate
title: Drucker
ip_filter: "192.168.2.*"
---
type: custom:fritzbox-netzwerk-card
entity: sensor.fritz_box_netzwerk_gerate
title: Lichter
ip_filter: "192.168.3.*"
```

(Drei getrennte Karten – die Trennlinien `---` stehen hier nur zur Übersicht.)

| Schreibweise | Bedeutung |
| --- | --- |
| `192.168.2.*` | alle Adressen mit diesem Anfang – `192.168.20.5` gehört **nicht** dazu, denn der Punkt nach der `2` ist Teil des Musters |
| `192.168.1.1?` | `?` steht für genau ein Zeichen: `192.168.1.10` bis `192.168.1.19` |
| `192.168.2.* 192.168.3.*` | mehrere Muster – getrennt durch Leerzeichen, Komma oder Semikolon; ein Gerät genügt, wenn **eines** passt |
| `192.168.1.* !192.168.1.1` | ein `!` davor **schließt aus**: alles aus `192.168.1.*` außer der Box |
| `!192.168.1.*` | nur Ausschlüsse: alles außer diesem Bereich |
| *(leer)* | kein Filter, alle Geräte |

Der IP-Filter bestimmt, **welche Geräte diese Karte überhaupt kennt**. Filterleiste (Aktiv,
Inaktiv …), Suchfeld, Zusammenfassung und Detail-Popup arbeiten innerhalb dieser Auswahl; die
Zahlen in der Zusammenfassung zählen nur die Geräte der Karte, nicht das ganze Netz. Geräte
ohne IP-Adresse (etwa lange nicht gesehene Einträge) erscheinen bei gesetztem Treffermuster
nicht; bei einem reinen Ausschluss-Filter bleiben sie sichtbar.

Der Filter arbeitet **nur in der Karte**. Sensoren, Geräte-Tracker und Zähler der Integration
sehen weiterhin alle Geräte.

### Feste IP: Reservierungen anzeigen

Die Filterleiste hat den Knopf **Feste IP**. Er zeigt alle Geräte, deren IP-Adresse fest
vergeben ist – **aktive und inaktive**, nach IP-Adresse sortiert. Mit dem Standardfilter
`fest` (YAML `default_filter: fest`) startet eine Karte gleich damit; ausblenden lässt sich der
Knopf mit `filter_fest: false`. Für eine Karte, die nur die festen Adressen als Liste zeigt,
reicht also:

```yaml
type: custom:fritzbox-netzwerk-card
entity: sensor.fritz_box_netzwerk_gerate
title: Feste IP-Adressen
default_filter: fest
show_ip_type: true
show_last_seen: true    # bei inaktiven Geräten: wann sie zuletzt da waren
```

**Seit 2.0.0:** Zusätzlich zu den unten genannten Wegen liest die Integration die Reservierungen aus der
Weboberfläche der Box (`query.lua`, sonst `netDev`; im Takt der IP-Typ-Erfassung) und zählt sie als *fest*.
**An keiner echten Box geprüft** – ob dein FRITZ!OS das Kennzeichen liefert, zeigt der Diagnose-Download unter
`reservations` (Quelle und Anzahl). Liefert die Box nichts, bleibt alles wie unten beschrieben.

**Wichtige Grenze (TR-064).** Die FRITZ!Box meldet über TR-064 **nicht, welche Geräte eine Reservierung
haben** („Diesem Netzwerkgerät immer die gleiche IPv4-Adresse zuweisen"). Als *fest* erkennt die
Integration nur

- Adressen, die **am Gerät selbst** fest eingestellt sind, und
- Reservierungen mit einer Adresse **außerhalb des DHCP-Bereichs** der Box.

Eine Reservierung **innerhalb** des DHCP-Bereichs sieht die Box wie eine gewöhnliche DHCP-Adresse
– solche Geräte erscheinen als *dynamisch* und fehlen in diesem Filter. Eine vollständige Liste
aller Reservierungen ist deshalb mit dieser Schnittstelle nicht möglich. Der Filter braucht
außerdem die Option *IP-Typ erfassen* der Integration (Standard an).

**Viele Geräte auf einmal als „reserviert“ markieren (seit 1.9.0).** Wer viele Reservierungen
innerhalb des DHCP-Bereichs hat, muss die Markierung nicht je Gerät im Popup setzen: Der Dienst
[`fritzbox_netzwerk.mark_devices_reserved`](#fritzbox_netzwerkmark_devices_reserved) markiert alle
Geräte, deren IP-Adresse zu einem Muster passt – nur in Home Assistant, die FRITZ!Box bleibt
unverändert. Die Markierung stimmt nur, wenn die Reservierung in der Box wirklich besteht; die
Integration prüft das nicht.

### Funkband: 2,4, 5 oder 6 GHz

Die Spalte **Funkband** (Editor: *Spalten* → *Funkband*, YAML `show_band: true`, Standard aus)
zeigt, in welchem WLAN-Band ein Gerät gerade verbunden ist. Im Detail-Popup steht die Zeile
direkt unter *Verbindung*. Die Spalte ist sortierbar (2,4 vor 5 vor 6 GHz, Geräte ohne Angabe
am Ende) und im Suchfeld auffindbar (`5 ghz`).

Die Integration liest dazu je WLAN-Netz der FRITZ!Box die Liste der verbundenen Geräte
(`X_AVM-DE_GetWLANDeviceListPath`) und ordnet sie über die MAC-Adresse zu. Das Band ergibt sich
aus der Kanalnummer des Geräts und der Frequenzangabe des Netzes. Das kostet je vorhandenem
WLAN-Netz einen Aufruf pro Abfrage; wer es nicht braucht, schaltet in den Einstellungen der
Integration *WLAN-Band je Gerät erfassen* aus. Sensorattribut: Jedes Gerät in `hosts` hat das
Feld `band` (`"2.4"`, `"5"`, `"6"` oder leer).

**Nur Anzeige.** Einem Gerät ein Band **zuzuweisen** – etwa dem Fernseher nur 2,4 GHz, dem Handy
nur 5 GHz – kann die FRITZ!Box nicht: Es gibt dafür keine TR-064-Aktion, und in den AVM- und
Forenberichten, die ich gefunden habe, auch keine Einstellung in der Oberfläche. Üblicher Weg:
für die beiden Bänder **getrennte WLAN-Namen** vergeben und das Gerät nur mit dem gewünschten
Namen verbinden. Die Karte zeigt dann, ob es klappt.

**Grenzen.** Ohne Angabe („—") bleiben Geräte, die nicht per WLAN an der Box hängen (LAN,
offline) sowie – ungeprüft – Geräte, die die Box nicht selbst versorgt, etwa an einem Repeater.
Die Funktion wurde nur mit simulierten Daten getestet, nicht an einer echten FRITZ!Box.

### Hersteller aus der MAC-Adresse

Die ersten drei Byte einer MAC-Adresse verraten den Hersteller der Netzwerkkarte. Die
Integration bringt dafür eine **lokale Liste** mit (`custom_components/fritzbox_netzwerk/data/oui.txt`,
gut 38 000 Einträge); es wird nichts aus dem Internet nachgeladen und keine MAC-Adresse
verlässt Home Assistant. Zu sehen ist der Hersteller

- in der Spalte **Hersteller** (Editor: *Spalten* → *Hersteller*, YAML `show_vendor: true`;
  standardmäßig aus, damit bestehende Karten unverändert aussehen),
- im **Detail-Popup** direkt unter der MAC-Adresse (immer, unabhängig von der Spalte),
- und als Suchbegriff im Suchfeld (`raspberry`, `espressif`, `avm`).

Sensorattribut: In der Liste `hosts` haben alle Geräte die Felder `vendor` (Text, leer =
unbekannt) und `mac_random` (Wahrheitswert).

**Zufällige MAC-Adressen.** Smartphones und Tablets (iOS „Private WLAN-Adresse", Android
„Zufällige MAC", Windows „Zufällige Hardwareadressen") melden sich mit einer erfundenen Adresse
an, oft pro WLAN eine andere. Erkennbar ist das am „lokal verwalteten" Bit der Adresse – der
zweite Hexwert ist 2, 6, A oder E, etwa `DA:A1:19:…`. Solche Geräte zeigen **Zufällige MAC**
statt eines Herstellers; er lässt sich aus der Adresse nicht ablesen. Tipp: In der FRITZ!Box
den Namen vergeben oder am Gerät die private Adresse für dieses WLAN abschalten, dann bleibt
die Adresse stabil. Dasselbe Bit tragen einige virtuelle Geräte (Docker, virtuelle Maschinen).

**Grenzen.**

- Die Liste enthält nur die *großen* IEEE-Blöcke (MA-L, 24 Bit). Kleinere Blöcke (MA-M, MA-S)
  haben oft sehr kleine Hersteller; ihr Anfang steht beim IEEE unter „IEEE Registration
  Authority", das wird als *unbekannt* behandelt (Anzeige „—").
- Die Liste ist eine **Momentaufnahme** (Stand der Quelle: 30.11.2025). Neuere Hersteller
  fehlen. Wer eine aktuellere Liste hat, ersetzt einfach `data/oui.txt` – eine Zeile pro
  Eintrag, `AABBCC:Herstellername`, `#` beginnt einen Kommentar – und startet Home Assistant
  neu. Bei einem Update über HACS wird die Datei wieder durch die mitgelieferte ersetzt.
- Der Hersteller nennt die Firma hinter der *Netzwerkkarte*, nicht unbedingt die Marke des
  Geräts: Viele Smart-Home-Geräte tragen `Espressif` (der Chip) statt des Markennamens.

*Quelle:* Öffentliches OUI-Register der IEEE Registration Authority. Die mitgelieferte Kopie
stammt aus dem PyPI-Paket [`mac-vendor-lookup`](https://pypi.org/project/mac-vendor-lookup/)
0.1.15 (Apache-2.0), veröffentlicht am 30.11.2025.

**Herstellerliste aktualisieren (seit 1.7.0):** Der Dienst `fritzbox_netzwerk.update_oui` und der
Button „Herstellerliste aktualisieren“ laden die IEEE-Register MA-L, MA-M und MA-S und legen sie
im Ordner `fritzbox_netzwerk` im Home-Assistant-Konfigurationsverzeichnis ab (`oui_update.txt`) –
HACS-Updates überschreiben sie nicht. Schlägt der Abruf fehl oder ist die Liste unplausibel
klein, bleibt die bisherige Liste. Dafür braucht die HA-Maschine Internetzugang zu
`standards-oui.ieee.org`.

**Eigene Zuordnungen:** Die Datei `oui_custom.txt` im selben Ordner (wird mit einer
kommentierten Vorlage angelegt) nimmt Zeilen `PRÄFIX:Name` mit 6, 7 oder 9 Hex-Zeichen auf.
Vorrang: mitgelieferte Liste < aktualisierte Liste < eigene Zuordnungen. Wirkt nach einem
Neustart oder nach `update_oui`.

### MAC-Adresse kopieren

Ein Klick (oder Enter/Leertaste) auf die MAC-Adresse in der Tabelle kopiert sie in die
Zwischenablage; die Zahl blinkt kurz mit einem Haken, und Home Assistant blendet „… kopiert" ein.
Das Detail-Popup wird dabei **nicht** geöffnet – dafür auf eine andere Stelle der Zeile klicken.
Im Popup selbst gibt es weiter die Kopier-Knöpfe für IP- und MAC-Adresse.

Wer lieber wie früher das Popup öffnen möchte, schaltet im Editor *Klick auf die MAC-Adresse
kopiert sie* aus (YAML: `mac_click_copies: false`).

**Warum das bis 1.6.0 nicht klappte:** Browser erlauben die moderne Zwischenablage-Funktion
nur bei HTTPS oder `localhost`. Wer Home Assistant über `http://192.168.x.x:8123` öffnet, hatte
sie nicht – der Kopier-Knopf im Popup tat dann stumm nichts, und ein Klick auf die MAC in der
Tabelle öffnete nur das Popup. Jetzt versucht die Karte zuerst die moderne Funktion und fällt
sonst auf die ältere Methode zurück; scheitert auch die, erscheint ein Hinweis.

### Steuerungsleiste und Kategorien als Tabs

Der Editor-Schalter *Steuerungsleiste anzeigen* (seit 2.3.0 standardmäßig an) blendet in der Karte eine zusätzliche Leiste
ein: die **Live-Werte für Download und Upload** und – sofern die FRITZ!Box-Steuerung in den
Integrationseinstellungen aktiviert ist – die **Schalter für die WLAN-Bänder** (2,4 GHz,
5 GHz, Gast) mit dem Button **QR-Code** beim Gast-WLAN (siehe
[Gast-WLAN: QR-Code zum Verbinden](#gast-wlan-qr-code-zum-verbinden)), der **MAC-Filter** mit
dem Button **Pairing** (siehe
[MAC-Filter und Pairing](#mac-filter-und-pairing)) sowie die Buttons **Neuverbinden** (neue
öffentliche IP) und **Neustart**. Gibt es Repeater, kommt die **Mesh-Gruppe** mit dem Button
**Alle neu starten** hinzu (siehe [Mesh](#mesh-fritzbox-und-repeater-als-gruppe)). **Pairing**,
**Neuverbinden**, **Neustart** und **Alle neu starten** verlangen alle zwei Klicks: der erste
Klick färbt den Button und zeigt eine Rückfrage („Wirklich …?“) statt der Beschriftung, erst
der zweite Klick innerhalb von 4 Sekunden löst die Aktion tatsächlich aus. Danach – oder ohne
zweiten Klick – kehrt der Button zur normalen Beschriftung zurück. Das verhindert, dass ein
versehentlicher Klick (Finger, Tier, Touchscreen) das WLAN kurz öffnet, die Internetverbindung
trennt oder die Box/Repeater neu startet.

Der Schalter *Kategorien als Tabs anzeigen* (seit 2.3.0 standardmäßig an) setzt darüber eine
Reiterleiste im Stil von *FRITZ!Box Anrufe*:

| Reiter | Was darin erscheint |
| --- | --- |
| **Netzwerk** (`mdi:lan`) | Filterleiste, Suchfeld, Zusammenfassung, Geräteliste |
| **Online-Monitor** (`mdi:chart-areaspline`) | Aktuelle Down-/Upload-Rate mit Verlauf, Auslastung nach Priorität, größte Verbraucher, Verbindungsdetails, Online-Zähler (heute/gestern/Woche/Monat/gesamt). Die **größten Verbraucher** sind antippbar und öffnen das Popup des Geräts. Nur mit eingeschalteter Datenverbrauchs-Erfassung (Editor: *Reiter Online-Monitor anzeigen*) |
| **Mesh** (`mdi:router-network`) | Karte wie *Heimnetz → Mesh* der Box: FRITZ!Box, Repeater (auch kaskadiert) und – als Wolken je Station, getrennt nach WLAN und LAN – die verbundenen Geräte mit Verbindungsrate; die FRITZ!Box zeigt zusätzlich die Gesamtanzahl. Antippen der FRITZ!Box oder eines Repeaters öffnet dessen Popup; „N Geräte“ klappt die Geräteliste des Knotens auf, jedes Gerät darin öffnet sein Popup. Nur mit mindestens einem Repeater (Editor: *Reiter Mesh (Karte) anzeigen*) |
| **WLAN** (`mdi:wifi-star`, seit 2.3.0) | Bewertung je WLAN-Gerät, Werte und Kanal je Band, Hinweise, Schema je Station (Editor: *Reiter WLAN-Qualität anzeigen*) |
| **Einstellungen** (`mdi:cog`, früher „Steuerung“) | Download/Upload, WLAN-Schalter, MAC-Filter, Pairing, Neuverbinden, Neustart, Mesh-Gruppe und aufklappbare Bereiche: **App-Version** (offen, orange bei neuer Version), **FRITZ!Box** (Modell, FRITZ!OS, IP-Adresse, Laufzeit sowie Temperatur, CPU und RAM mit der Option „CPU und RAM der Box lesen“), **Internetverbindung** und **Heimnetz** |

Die Trennung ist strikt: Jeder Reiter zeigt nur seine eigenen Elemente, nichts erscheint doppelt. Reiter ohne Daten werden nicht angelegt; gibt es nur eine Kategorie, verschwindet die Reiterleiste ganz. Der Reiter *Einstellungen* ist immer der letzte.

Sind die Tabs ausgeschaltet (`show_tabs: false`), verhält sich die Karte wie vor 2.3.0: Filter, Suche,
Liste und – falls aktiviert – die Steuerungsleiste erscheinen gemeinsam untereinander in
einer einzigen Ansicht.

### Gast-WLAN: QR-Code zum Verbinden

Gibt es einen Gast-WLAN-Schalter (siehe oben), erscheint in der Steuerungsleiste zusätzlich der
Button **QR-Code**. Er öffnet ein eigenes Fenster mit Netzwerkname (SSID), Passwort (zum
Abtippen, mit Kopierknopf) und einem QR-Code, den Besuch direkt mit der Smartphone-Kamera
scannen kann, um sich automatisch zu verbinden – ohne das Passwort vorlesen oder abtippen zu
müssen. Ist das Gast-WLAN gerade ausgeschaltet, erscheinen die Daten trotzdem (sie funktionieren,
sobald es wieder eingeschaltet ist), mit einem entsprechenden Hinweis; zum Einschalten dient der
bereits vorhandene Gast-WLAN-Schalter daneben. Bei einem offenen Gastnetz ohne Passwort wird das
auch so angezeigt, statt ein Passwort zu behaupten.

**Zum Datenschutz:** Die Zugangsdaten werden ausschließlich bei Klick auf den Button abgerufen
(Dienst [`fritzbox_netzwerk.gast_wlan_info`](#fritzbox_netzwerkgast_wlan_info)) und erscheinen
nirgends als Sensor-Attribut – sie landen also nie im Verlauf oder in der Historie von Home
Assistant. Der QR-Code wird mit der im Paket `fritzconnection` eingebauten Funktion erzeugt
(nutzt intern `segno`, siehe [Dienste](#dienste)); diese Integration enthält keinen eigenen
QR-Code-Generator.

Setzt – wie der Gast-WLAN-Schalter selbst – ein separates Gast-WLAN voraus (Dualband-Box mit
WLAN-Diensten für 2,4 GHz, 5 GHz und Gast). Auf Boxen ohne eigenes Gast-WLAN erscheint der
Button nicht.

### Titelzeile mit Icon und Down-/Upload (seit 2.0.2)

Die Kopfzeile der Karte besteht aus drei einzeln schaltbaren Teilen:

| Schlüssel | Standard | Wirkung |
| --- | --- | --- |
| `show_icon` | an | Icon der Integration vor dem Titel. Die Bilddatei ist 256 × 256 px (`icon@2x.png`: 512 × 512 px) und wird mit 28 px dargestellt – du musst nichts verkleinern. |
| `show_title` | an | Der Titel. **Standard: „FRITZ!Box Netzwerk“** (bis 2.0.1: „Netzwerkgeräte“). Wer den alten Standardtitel noch eingetragen hatte, sieht automatisch den neuen; ein selbst gewählter Titel bleibt, auch ein leerer. |
| `show_rates` | an | Rechts neben dem Titel der aktuelle **Download** (Pfeil nach unten) und **Upload** (Pfeil nach oben) der FRITZ!Box. Die Werte kommen aus den Verbindungsdaten der Integration; fehlen sie, entfällt die Anzeige. |

Wer bisher nur `show_title: false` gesetzt hatte (Popup, kompakte Ansicht), behält die ausgeblendete Kopfzeile. Sind alle drei Teile aus, entfällt die Zeile ganz.

### Verlorene Geräte (seit 2.0.2)

In den Optionen legt „Verloren“ nach (Tagen) fest (Standard **7**, **0 = aus**), ab wann ein Gerät als verloren gilt: offline **und** seit mehr als dieser Zeit nicht mehr gesehen. Grundlage ist der Zeitpunkt „zuletzt online“, den die Integration selbst mitschreibt; Geräte ohne diesen Zeitpunkt gelten nie als verloren (sonst wäre nach der Installation alles verloren). Gespeicherte Werte zählen nicht als neue Nachricht, und ein aktives Gerät ist nie verloren.

- **Karte:** Filterknopf **Verloren** (`filter_verloren: false` blendet ihn aus, Symbolfarbe `color_cat_verloren`), Kennzeichen „Verloren“ hinter dem Namen (Farbe `color_lost`) und im Popup die Zeile „Verloren – seit N Tagen keine Nachricht“. Der Filterknopf erscheint nur, wenn der Wert in den Optionen über 0 liegt.
- **Je Gerät abschaltbar:** Im Popup beim Bearbeiten von Etikett und Notiz gibt es **„Offline-Status ignorieren (nie als verloren markieren)“**; auch über den Dienst `set_device_note` (`lost_ignore: true`).
- **Sensor:** „Verlorene Geräte“ (Anzahl), nur angelegt, wenn die Funktion eingeschaltet ist. Je Gerät gibt es die Felder `lost`, `lost_days` und `lost_ignore`.
- **Ungeprüft:** Die Funktion lief nur gegen Testdaten, nicht in einem laufenden Home Assistant über Wochen.

### Ungenutzte IPs freigeben (seit 2.0.2)

Der Knopf **„Ungenutzte IPs freigeben“** in der Werkzeugleiste der Karte löst in der FRITZ!Box „Alle ungenutzten Verbindungen entfernen“ aus (Heimnetz → Netzwerk → Netzwerkverbindungen, ganz unten). Die Box gibt damit die IP-Adressen alter Einträge wieder frei; Geräte mit individuellen Einstellungen bleiben nach Angabe der Box erhalten, **entfernte Einträge lassen sich nicht wiederherstellen**.

- Der Knopf erscheint nur, wenn **„Ungenutzte Verbindungen entfernen erlauben“** in den Optionen an ist (Standard: aus) und `show_cleanup` nicht abgeschaltet wurde. Ausgeführt wird erst beim **zweiten Klick** innerhalb von 6 Sekunden; danach zeigt der Knopf, wie viele Einträge verschwunden sind.
- Der Dienst `remove_unused_connections` macht dasselbe und bietet eine Vorschau (`dry_run`), siehe [Dienste](#fritzbox_netzwerkremove_unused_connections).
- **Teststand:** Die Anfrage der Weboberfläche (`PUT /api/v0/generic/landevice` mit `{"cleanup_landevices":"1"}`) wurde an einer FRITZ!Box 5690 Pro (FRITZ!OS 8.40) im Browser beobachtet; die Funktion gilt seit 2.3.2 als geprüft. Lehnt die Box die Anfrage ab, wird nichts geändert und der Fehler gemeldet.

### Version und Update-Hinweis

In den Einstellungen (Steuerungsleiste, bei Tabs der Tab „Einstellungen“) zeigt die Karte die
**installierte Version der Integration** (`v1.9.0`). Gibt es bei GitHub eine neuere veröffentlichte
Version, erscheint **direkt daneben ein farbig hervorgehobener Hinweis** („Update 1.8.1“, Farbe =
Warnfarbe des Themes) mit Link zu den Release-Notizen. Die Prüfung läuft einmal täglich und lässt
sich in den Optionen abschalten („Täglich auf neue Version prüfen“); zusätzlich steht der Stand
im Diagnose-Binärsensor **„Update verfügbar“** (nutzbar in Automationen). Installiert wird
weiterhin über HACS. Weicht die Version der Karte von der der Integration ab (alter
Browser-Cache), erscheint ein roter Hinweis – dann die Seite neu laden (Strg+F5). Ausblenden:
`show_version: false`.

### Begrenzte Kartenhöhe: Scrollbalken (seit 2.4.0)

Ist die Höhe der Karte begrenzt (feste Zeilenzahl im Abschnitte-Layout, Panel-Ansicht oder
`card_mod`), füllt die Karte den Platz, Kopf, Filter und Tabellenüberschrift bleiben stehen und
die Geräteliste scrollt senkrecht mit einem Balken am rechten Rand. Ohne Begrenzung ändert sich
nichts; `max_visible_rows` (feste Zeilenzahl) funktioniert wie bisher.

### Etikett, Notiz und „reserviert“

Im Detail-Popup lassen sich je Gerät ein **Etikett**, eine **Notiz** und die Markierung
**„reserviert“** setzen (Stift-Symbol). Gespeichert wird nur in Home Assistant – die FRITZ!Box
wird nicht verändert. Etikett und Notiz gibt es auch als Spalten (`show_label`, `show_note`,
Standard aus) und in der Suche. „Reserviert“ lässt das Gerät als „fest“ zählen und schließt damit
die Lücke bei Reservierungen innerhalb des DHCP-Bereichs (rein manuell). Per Dienst:
`fritzbox_netzwerk.set_device_note`. Seit 2.4.0 kennt der Dienst auch `hidden: true`
(Gerät in der Liste ausblenden).

### Gruppieren, CSV-Export und gemerkte Ansicht

`group_by` gruppiert die Liste nach `state`, `connection`, `vendor`, `band`, `subnet`,
`label` oder `mesh` (Mesh-Verbindung, seit 1.9.0: über welche FRITZ!Box bzw. welchen Repeater ein Gerät
verbunden ist – nur bei Repeatern im Heimnetz gefüllt) mit einklappbaren Überschriften (Auswahlfeld in der Filterleiste: `show_group_select`).
Der **CSV-Export** (`show_csv_export`) speichert die sichtbare Liste; geht der Download im Browser
nicht, landet die CSV in der Zwischenablage. Zellen, die mit `=`, `+`, `-` oder `@` beginnen,
werden entschärft, damit Tabellenprogramme sie nicht als Formel ausführen. Filter, Sortierung,
Gruppierung und eingeklappte Gruppen merkt sich die Karte je Browser (`remember_view`).

### Wischen und Blättern auf dem Smartphone

Passen nicht alle Spalten nebeneinander, wird die Tabelle waagerecht scrollbar. Auf dem
Telefon lässt sich einfach mit dem Finger nach links und rechts wischen, um die hinteren
Spalten (MAC-Adresse, Home Assistant, IP-Typ, Tempo …) einzusehen. Zusätzlich erscheinen
am linken und rechten Rand **Pfeile**, die sich auch anklicken lassen – jeder Klick blättert
etwa eine halbe Kartenbreite weiter. Die Pfeile erscheinen nur, wenn in ihre Richtung noch
etwas verborgen ist.

Statuspunkt und Gerätename bleiben beim Blättern links stehen, damit immer klar ist, zu
welchem Gerät die Werte gehören. Beides ist im Editor abschaltbar: *Blätter-Pfeile bei
breiter Tabelle* und *Gerätename beim Blättern festhalten*.

### IP-Adresse öffnet die Weboberfläche

Ein Klick auf die IP-Adresse öffnet die Weboberfläche des Geräts in einem neuen
Browser-Tab. Bevorzugt wird die Adresse, die die FRITZ!Box selbst zum Gerät meldet;
ist keine hinterlegt, wird `http://<IP>` versucht (abschaltbar über *Notfalls http://IP
verwenden*). Aus Sicherheitsgründen werden ausschließlich `http`- und `https`-Adressen
geöffnet. Der Klick auf die IP öffnet nicht zusätzlich das Detail-Popup; das steht über den
Rest der Zeile weiter zur Verfügung. Im Popup selbst gibt es dafür den Knopf *Weboberfläche
öffnen*.

Geräte ohne eigene Weboberfläche (viele IoT-Geräte, Sensoren) beantworten `http://<IP>`
nicht – dann zeigt der Browser einen Fehler. Wer das vermeiden möchte, schaltet den
Fallback ab; dann sind nur Geräte verlinkt, für die die FRITZ!Box tatsächlich eine Adresse
meldet.

### Detail-Popup

Ein Klick oder Enter auf eine Zeile öffnet ein Popup mit **allen** Angaben zum Gerät – auch
den Feldern, die auf einer schmalen Karte gerade aus dem sichtbaren Bereich gescrollt sind.
IP- und MAC-Adresse lassen sich dort mit einem Knopf in die Zwischenablage kopieren.

Je nach Gerät bietet das Popup zusätzlich:

- **Gerätename umbenennen** – neben dem Namen erscheint ein Stift-Symbol, wenn die FRITZ!Box
  den Namen dieses Geräts über TR-064 ändern lässt (`name_writeable`; bei manchen
  Geräteklassen, etwa reinen Gastgeräten, meldet die Box das nicht). Ein Klick öffnet ein
  Eingabefeld mit dem aktuellen Namen (bis zu 64 Zeichen); Haken oder Enter speichert (ruft
  [`fritzbox_netzwerk.set_device_name`](#fritzbox_netzwerkset_device_name) auf), Kreuz oder
  Escape verwirft nur die Eingabe, ohne das Popup zu schließen. Eine leere oder unveränderte
  Eingabe speichert nichts. Während der Eingabe aktualisiert sich das Popup absichtlich nicht
  im Hintergrund – sonst ginge der eingegebene Text bei jedem Datenabruf verloren. Geändert
  wird die *Bezeichnung* der FRITZ!Box (nicht der technische DNS-Hostname) – Leerzeichen und
  Sonderzeichen sind dort erlaubt.
- **In Home Assistant öffnen** – springt zur Geräteseite, sofern das Gerät in Home
  Assistant über seine MAC-Adresse bekannt ist
- **Aufwecken (WoL)** – sendet ein Wake-on-LAN-Signal, wird nur bei nicht verbundenen
  Geräten angezeigt
- **Anwesenheit** – diese Zeile steht immer im Popup und zeigt den
  Zustand der zugehörigen `device_tracker`-Entität: *zuhause* bzw. *abwesend*, verlinkt auf
  die Entität (ein Klick öffnet deren Info-Dialog). Gibt es keinen nutzbaren Tracker, sagt
  die Zeile, warum: *nicht aktiviert* (Device Tracker ist in den Integrationseinstellungen
  ausgeschaltet – der Tooltip nennt den Weg dorthin), *Entität deaktiviert* (die Entität ist
  in Home Assistant ausgeschaltet) oder „—" (für dieses Gerät gibt es keinen Tracker)

Das Popup ist der Standard. Wer stattdessen wie bisher direkt zur Home-Assistant-Geräteseite
springen möchte, schaltet im Editor *Klick öffnet ein Detail-Popup* ab; dann greift wieder
*Klick öffnet das Home-Assistant-Gerät*.

### Farben

Alle zwölf Farben lassen sich im Abschnitt *Farben* des Editors setzen – wahlweise per
Texteingabe (Hex, `rgb()`, `hsl()`, CSS-Farbname oder `var(--…)`) oder über die grafische
Farbauswahl. Zu jeder Farbe zeigt der Editor, welcher Wert aktuell greift. Ein Klick auf
*Alle Farben zurücksetzen* leert alle zwölf Werte in einem Zug.

Leer bedeutet: die Karte folgt dem aktiven Theme. Gesetzte Farben sind normale
Lovelace-Kartenkonfiguration und werden von Home Assistants eigener Dashboard-Speicherung
verwaltet – diese Integration hat dafür keinen eigenen Speicher.

### Beispiel-YAML

```yaml
type: custom:fritzbox-netzwerk-card
entity: sensor.fritz_box_5690_pro_netzwerk_gerate
title: Heimnetz
show_title: true
show_icon: true         # Icon der Integration vor dem Titel (seit 2.0.2)
show_rates: true        # Down-/Upload der Box rechts neben dem Titel (seit 2.0.2)
show_cleanup: true      # Knopf „Ungenutzte IPs freigeben“ (seit 2.0.2)

# Spalten
show_status: true
show_name: true
show_ip: true
show_mac: true
show_connection: true
show_ha_name: true
show_ip_type: true
show_wan: true
show_update: true
show_speed: true
show_model: false
show_type: false
show_last_seen: false
show_vendor: false      # Hersteller zur MAC-Adresse
show_band: false        # Funkband (2,4 / 5 / 6 GHz)

# Darstellung
show_summary: true
color_lines_by_speed: true   # Mesh-Linien: rot < 50, gelb < 100, sonst grün
show_search: true
show_filter: true
# einzelne Filter-Buttons
filter_alle: true
filter_aktiv: true
filter_inaktiv: true
filter_gast: true
filter_gesperrt: true
filter_update: true
filter_fest: true       # Feste IP
filter_vpn: true        # VPN (seit 2.0.0)
filter_verloren: true   # Verloren (seit 2.0.2, nur mit „Verloren“ nach (Tagen) > 0)
default_filter: aktiv   # alle | aktiv | inaktiv | gast | gesperrt | update | fest | vpn
hide_inactive: false
ip_filter: ""           # z. B. "192.168.2.*"; mehrere Muster mit Komma/Leerzeichen, ! schließt aus
mac_click_copies: true  # Klick auf die MAC-Adresse kopiert sie
compact: false
show_details_popup: true
open_device_on_click: true
show_scroll_arrows: true
sticky_name: true
ip_opens_web: true
ip_web_fallback: true
max_rows: 0
max_visible_rows: 0   # 0 = alle; z. B. 15 = danach scrollen
refresh_interval: 15  # Liste höchstens alle … s neu zeichnen; 0 = sofort bei jeder Änderung

# Sortierung
sort_by: ip
sort_dir: asc

# Farben (leer = Theme)
color_active: "#43a047"
color_blocked: "#db4437"
```

---

## Dienste

> **Seit 2.5.0:** `gast_wlan_info` und alle Dienste, die etwas ändern, verlangen ein Administratorkonto. Ausnahmen (nur lesend): `list_access_profiles`, `get_access_profile`, `get_dns_settings`. Automationen ohne Benutzer laufen weiter. Die Schalter und Knöpfe der Integration verhalten sich wie alle Home-Assistant-Entitäten.

Sind mehrere FRITZ!Boxen eingerichtet, nehmen alle Dienste dieser Integration zusätzlich ein
optionales Feld `config_entry` entgegen (im UI als Feld „FRITZ!Box“ mit Auswahlliste, Idee 14
aus `feature-ideen.md`): legt fest, auf welche Box sich der Aufruf bezieht. Ohne Angabe wirkt ein
Dienst wie bisher auf die zuerst geladene Box – bestehende Automationen und Skripte aus
Installationen mit nur einer Box sind davon nicht betroffen.

```yaml
action: fritzbox_netzwerk.reboot_mesh
data:
  config_entry: 01JA2B3C4D5E6F7G8H9J0K1L2M
```

### `fritzbox_netzwerk.set_device_name`

Ändert die *Bezeichnung* (`X_AVM-DE_FriendlyName`) eines Netzwerkgeräts in der FRITZ!Box – also
den Anzeigenamen, den auch diese Integration verwendet, nicht den technischen DNS-Hostnamen. Laut
AVM 1–64 Zeichen, keine bekannte Zeichenbeschränkung (Leerzeichen, Punkte, Sonderzeichen sind
erlaubt). Funktioniert nur bei Geräten, die die FRITZ!Box als umbenennbar meldet (Attribut
`name_writeable` je Gerät in `hosts`). Auch nutzbar über das
[Detail-Popup der Karte](#detail-popup).

```yaml
action: fritzbox_netzwerk.set_device_name
data:
  mac: "3C:A6:F6:00:11:22"
  name: "Drucker Arbeitszimmer"
```

**Hinweis zu Berechtigungen:** Diese Aktion verlangt laut AVM das Zugriffsrecht *App* für das
verwendete FRITZ!Box-Benutzerkonto. Schlägt der Aufruf mit einer Berechtigungsmeldung fehl, unter
*FRITZ!Box-Oberfläche → System → FRITZ!Box-Benutzer* beim verwendeten Konto das Häkchen bei *App*
(auch für Smart Home genutzt) prüfen.

### `fritzbox_netzwerk.wake_on_lan`

Sendet ein Wake-on-LAN-Signal.

```yaml
action: fritzbox_netzwerk.wake_on_lan
data:
  mac: "3C:A6:F6:00:11:22"
```

### `fritzbox_netzwerk.set_internet_access`

Sperrt oder erlaubt den Internetzugang eines Geräts. Nützlich zum Beispiel, um ein Gerät
kurz online gehen zu lassen (Update-Prüfung) und danach wieder zu sperren. Übergeben wird
die MAC-Adresse (stabiler als die IP); die aktuelle IP wird intern aufgelöst.

```yaml
# kurz freigeben, prüfen lassen, dann wieder sperren
- action: fritzbox_netzwerk.set_internet_access
  data:
    mac: "3C:A6:F6:00:11:22"
    blocked: false
- delay: "00:05:00"
- action: fritzbox_netzwerk.set_internet_access
  data:
    mac: "3C:A6:F6:00:11:22"
    blocked: true
```

Der Dienst nutzt TR-064 (`X_AVM-DE_HostFilter`). Ob er verfügbar ist, hängt von FRITZ!OS
und Modell ab – deshalb ist er als experimentell gekennzeichnet. Im Detail-Popup gibt es
denselben Schalter auch per Klick.

### `fritzbox_netzwerk.set_mac_filter`

Schaltet den WLAN-MAC-Filter („Zugang auf bekannte WLAN-Geräte beschränken“) ein oder aus.
Beendet ein laufendes Pairing. Voraussetzung: *FRITZ!Box-Steuerung* ist aktiviert.

```yaml
action: fritzbox_netzwerk.set_mac_filter
data:
  enabled: true
```

### `fritzbox_netzwerk.start_pairing`

Schaltet den MAC-Filter für `minutes` Minuten (1–120, ohne Angabe: Einstellung *Pairing-Dauer*)
aus und danach automatisch wieder ein. Nur bei eingeschaltetem Filter oder laufendem Pairing
möglich. Details unter [MAC-Filter und Pairing](#mac-filter-und-pairing).

```yaml
action: fritzbox_netzwerk.start_pairing
data:
  minutes: 5
```

### `fritzbox_netzwerk.reboot_mesh`

Startet alle FRITZ!-Geräte neu: zuerst die erreichbaren Repeater, nach einer kurzen Pause die
FRITZ!Box. Gleichwertig zum Button *Alle FRITZ!-Geräte neu starten*; ohne Repeater wird nur die
Box neu gestartet. Das Heimnetz ist danach einige Minuten offline. Details unter
[Mesh](#mesh-fritzbox-und-repeater-als-gruppe).

```yaml
action: fritzbox_netzwerk.reboot_mesh
```

### `fritzbox_netzwerk.gast_wlan_info`

Liefert SSID, Ein/Aus-Status und einen QR-Code zum Verbinden mit dem Gast-WLAN – als
Rückgabewert des Diensts (`response_variable` bzw. in Skripten/der Entwicklerwerkzeuge-Ansicht
„Antwort“), nicht als Sensor. Genau deshalb landet das Passwort dadurch nie in einem
Entitäts-Attribut oder im Verlauf. Die Karte bietet dafür in der
[Steuerungsleiste](#steuerungsleiste-und-kategorien-als-tabs) einen eigenen Knopf (nur sichtbar,
wenn es einen Gast-WLAN-Schalter gibt); der Dienst lässt sich aber genauso in eigenen Skripten
oder über *Entwicklerwerkzeuge → Aktionen* nutzen, zum Beispiel um den QR-Code in eine
Benachrichtigung einzubetten.

```yaml
action: fritzbox_netzwerk.gast_wlan_info
response_variable: gast_wlan
```

Antwortfelder: `ssid`, `eingeschaltet` (bool), `offen` (bool – `true` bei einem Netz ohne
Passwort), `passwort` (`null` bei einem offenen Netz) und `qr_code_svg_base64` (ein fertiger
WLAN-Verbindungs-QR-Code als Base64-kodiertes SVG, direkt als `data:image/svg+xml;base64,…`
nutzbar). Der QR-Code wird mit der in `fritzconnection` eingebauten Funktion
(`FritzWLAN.get_wifi_qr_code`, nutzt intern das Paket `segno`) erzeugt – beide Pakete installiert
die Integration automatisch, es ist keine zusätzliche Einrichtung nötig. Setzt ein separates
Gast-WLAN voraus (`WLANConfiguration3`, dieselbe Annahme wie beim bereits vorhandenen
Gast-WLAN-Schalter); ohne das meldet der Dienst einen Fehler.

**Nur das Gastnetz, nur für Administratoren (seit 2.5.0):** Welcher WLAN-Dienst das Gastnetz ist, legt allein die
Integration fest – automatisch oder über die Option **„Gast-WLAN-Dienst“** (2–4). Der Parameter `service` entfällt.
Trägt der gewählte Dienst denselben Netzwerknamen wie das Hauptnetz (Dienst 1 oder 2), verweigert der Dienst die
Ausgabe. Die Antwort nennt unter `dienst` die benutzte Nummer; der Diagnose-Download zeigt unter
`wlan_service_bands`, welches Band jeder Dienst meldet.

---

### `fritzbox_netzwerk.set_wlan_channel`

Setzt den Funkkanal eines Bands (Option „FRITZ!Box-Steuerung“ nötig). Das WLAN unterbricht dabei kurz.

```yaml
action: fritzbox_netzwerk.set_wlan_channel
data:
  band: "5"      # "2.4", "5" oder "6"
  channel: 36
  dry_run: true  # nur prüfen
```

---

### `fritzbox_netzwerk.set_device_note`

Setzt Etikett, Notiz und „reserviert"-Markierung eines Geräts – nur in Home Assistant
gespeichert, ohne die FRITZ!Box anzufassen. Nicht übergebene Felder bleiben unverändert, ein
leerer Text löscht das Feld.

```yaml
action: fritzbox_netzwerk.set_device_note
data:
  mac: "3C:A6:F6:00:11:22"
  label: Kinderzimmer
  note: Gehört Anna
  reserved: true
  lost_ignore: false   # seit 2.0.2: true = nie als „verloren“ markieren
```

Das Feld `minutes` bei `set_internet_access` (seit 1.7.0) gibt den Zugang nach der angegebenen
Zeit wieder frei (nur beim Sperren; gespeichert, übersteht einen Neustart).

### `fritzbox_netzwerk.set_mesh_parent`, `set_mesh_hub`, `reset_mesh_topology`

Seit 2.2.0, nur Administratoren, nur in Home Assistant gespeichert (die FRITZ!Box bleibt
unverändert). Das Ziehen in der Mesh-Karte ruft diese Dienste auf.

```yaml
action: fritzbox_netzwerk.set_mesh_parent
data:
  child: "3C:A6:F6:00:11:22"   # Gerät oder Station (MAC bzw. Mesh-ID)
  parent: "box"                # "box" oder MAC/Mesh-ID einer Station; leer = wieder automatisch
```

Seit 2.3.0 gibt es dazu `add_mesh_switch` (`name`), `remove_mesh_switch` (`switch_id`) und
`set_mesh_port` (`child`, `port`; leer entfernt die Angabe).

(Geprüft seit 2.4.2, Beitrag von @Grandman1701, PR #52; `signal_dbm`, PR #55.) `set_mesh_parent` nimmt zusätzlich optional `band` (`2.4`, `5`, `6`), `link_mbit`, `signal_dbm` (−120 bis 0, Signalstärke in dBm) und `source` (Kurzname, z. B. `OpenWrt`) an.
Damit lassen sich Angaben eintragen, die die FRITZ!Box nicht kennt, etwa von einem Access Point gemeldet. Sie ersetzen
Band und Linkrate des Geräts, die Karte zeigt die Quelle statt „manuell“. Ohne diese Angaben (auch beim Ziehen in der
Karte) gelten wieder die Werte der Box; „Automatisch“ löscht sie.

```yaml
action: fritzbox_netzwerk.set_mesh_parent
data:
  child: "3C:A6:F6:00:11:22"
  parent: "b8eca3dc7a18"   # Access Point, der als Zwischenstation angelegt ist
  band: "5"
  link_mbit: 866
  source: "OpenWrt"
```

`set_mesh_hub` (`mac`, `enabled`) macht ein Gerät zur Zwischenstation oder nimmt es zurück.
Seit 2.3.6 wirkt `enabled: false` auch bei einem automatisch erkannten Switch: Er gilt dann als
„kein Switch“, bis `enabled: true` die Erkennung wieder einschaltet;
`reset_mesh_topology` löscht alle manuellen Zuordnungen. Ein Gerät kann nicht unter sich selbst
oder eines seiner Kinder gehängt werden.

`set_mesh_ap` (`child`, `enabled`, seit 2.4.0) erklärt eine Station zum
**WLAN-Access-Point** (z. B. OpenWrt). Die FRITZ!Box sieht einen Access Point nur als Kabelgerät;
die Geräte dahinter zeigt die Karte dann als „WLAN (Access Point)“ statt „LAN“. Im Detail-Popup
gibt es dafür unter „Mesh-Zuordnung“ den Haken „Ist ein WLAN-Access-Point“.

#### WLAN-Daten von externen Access Points (z. B. OpenWrt)

Seit Version 2.4.0 (geprüft seit 2.4.1) können externe WLAN-Access-Points mit
`set_mesh_ap` gekennzeichnet werden.

Mit `set_mesh_parent` lassen sich zusätzlich folgende
Informationen übergeben:

- `band`: WLAN-Band (2.4, 5 oder 6 GHz)
- `link_mbit`: TX-Linkrate in Mbit/s
- `source`: Datenquelle, beispielsweise OpenWrt

Die Informationen können über eine Home-Assistant-Automation
aus einer anderen Integration übernommen werden.

#### Beispiel: OpenWrt-Clients synchronisieren

Voraussetzung ist ein Sensor `sensor.openwrt_wlan_clients`,
dessen Attribut `clients` die MAC-Adresse, das WLAN-Band
und die TX-Linkrate enthält.

```yaml
alias: OpenWrt - Mesh-Synchronisierung
description: Überträgt WLAN-Daten an die FRITZ!Box-Netzwerkintegration

triggers:
  - trigger: state
    entity_id: sensor.openwrt_wlan_clients

actions:
  - variables:
      clients: >-
        {{ state_attr('sensor.openwrt_wlan_clients', 'clients')
           | default([], true) }}

  - repeat:
      for_each: "{{ clients }}"
      sequence:
        - variables:
            client_mac: "{{ repeat.item.mac }}"
            client_band: >-
              {{ repeat.item.band | replace(' GHz', '') | trim }}
            client_speed: >-
              {{ (repeat.item.tx_rate | float(0) / 1000) | round(1) }}

        - action: fritzbox_netzwerk.set_mesh_parent
          data:
            child: "{{ client_mac }}"
            parent: "B8:EC:A3:DC:7A:18"
            band: "{{ client_band }}"
            link_mbit: "{{ client_speed }}"
            source: "OpenWrt"

mode: queued
max: 10
```

Die MAC-Adresse `B8:EC:A3:DC:7A:18` muss durch die
MAC-Adresse des eigenen Access Points ersetzt werden.

Der Access Point muss zusätzlich über `set_mesh_ap`
oder das Geräte-Popup als WLAN-Access-Point markiert sein.

**Hinweise:**

- Alle zusätzlichen Parameter sind optional.
- Die TX-Linkrate wird im Beispiel von kbit/s in Mbit/s umgerechnet.
- Die Automation aktualisiert aktuell verbundene Clients.
- Entfernte Clients werden in diesem vereinfachten Beispiel
  nicht automatisch zurückgesetzt.
- Die FRITZ!Box-Konfiguration wird nicht verändert.
- Auch andere Access Points können diese Schnittstelle verwenden.

### `fritzbox_netzwerk.mark_devices_reserved`

Markiert alle Geräte, deren IP-Adresse zu einem Muster passt, auf einmal als „reserviert“ (oder hebt
die Markierung auf) – nur in Home Assistant gespeichert, die FRITZ!Box wird nicht verändert (seit 1.9.0,
Issue #22/#23). Gedacht für Reservierungen **innerhalb** des DHCP-Bereichs, die die Box nicht meldet und
die deshalb als „dynamisch“ erscheinen. Das Muster hat dieselbe Syntax wie `ip_filter` der Karte
(`*`, `?`, mehrere mit Komma, `!` schließt aus). Ein leeres Muster wählt nichts aus. Mit `dry_run: true`
gibt es nur die Vorschau.

```yaml
action: fritzbox_netzwerk.mark_devices_reserved
data:
  ip_filter: "192.168.178.*,!192.168.178.1"
  reserved: true      # false hebt die Markierung wieder auf
  dry_run: true       # erst ansehen, dann ohne dry_run ausführen
response_variable: ergebnis
```

Antwortfelder: `gefunden` (Treffer des Musters), `geaendert` (davon wirklich geändert), `dry_run`, `geraete`
(Namen der geänderten Geräte).

---

### `fritzbox_netzwerk.list_access_profiles`, `get_access_profile`, `set_access_profile`

Zugangsprofile der Kindersicherung (Option nötig, siehe
[Kindersicherung](#kindersicherung-zugangsprofile)). Alle drei liefern eine Antwort.

```yaml
action: fritzbox_netzwerk.list_access_profiles
response_variable: profile    # [{id: filtprof1, name: Standard}, ...]
---
# Tablet eine Stunde sperren, danach automatisch zurück auf das bisherige Profil
action: fritzbox_netzwerk.set_access_profile
data:
  mac: "3C:A6:F6:00:11:22"
  profile: Gesperrt
  minutes: 60
```

### `fritzbox_netzwerk.get_dns_settings`, `set_dns_settings`

Lesen und Ändern der DNS-Einstellungen, siehe [DNS-Einstellungen](#dns-einstellungen).
`get_dns_settings` liefert immer eine Antwort und ändert nichts. `set_dns_settings` braucht die
Option „DNS-Einstellungen der Box ändern“ (die Vorschau `dry_run` nicht) und liefert
eine Antwort mit `geschrieben`, `aenderungen` (`vorher`/`nachher` je Feld) und – nach dem Schreiben –
`ergebnis`. Nicht angegebene Felder bleiben unverändert; ein leerer Text löscht bei Internet-DNS und
zweitem Server den Eintrag.

```yaml
action: fritzbox_netzwerk.get_dns_settings
response_variable: dns
# dns.internet.ipv4.eigene_server, dns.internet.ipv4.dns1, dns.heimnetz.ipv4_lokaler_dns, ...
---
# Vorschau, schreibt nichts
action: fritzbox_netzwerk.set_dns_settings
data:
  internet_ipv4_custom: true
  internet_ipv4_dns1: "9.9.9.9"
  internet_ipv4_dns2: "149.112.112.112"
  dry_run: true
```

### `fritzbox_netzwerk.remove_unused_connections`

Löst in der FRITZ!Box „Alle ungenutzten Verbindungen entfernen“ aus (seit 2.0.2). Nur für Administratoren; das Schreiben braucht die Option „Ungenutzte Verbindungen entfernen erlauben“. Mit `dry_run: true` (geht immer) wird nichts geändert; die Antwort nennt nur die Zahl der inaktiven Einträge der Geräteliste.

```yaml
action: fritzbox_netzwerk.remove_unused_connections
data:
  dry_run: true
response_variable: ergebnis
```

Die Antwort enthält bei echter Ausführung `vorher`, `nachher`, `entfernt` und `geraete` (Namen der verschwundenen Einträge), jeweils aus dem Vergleich der Geräteliste vor und nach dem Aufräumen. Ist der Vergleich nicht möglich, steht `geprueft: false` mit einem Hinweis. Die Funktion gilt seit 2.3.2 als geprüft.

### `fritzbox_netzwerk.install_blueprints`

Kopiert die mitgelieferten Blueprints (Automationen und Skript) in den Blueprint-Ordner von Home
Assistant, siehe [Blueprints](#blueprints). Mit `overwrite: true` werden auch bereits vorhandene,
abweichende Dateien ersetzt; ohne bleiben eigene Änderungen unberührt. Antwort: Listen
`installiert`, `aktualisiert`, `unveraendert`, `uebersprungen`.

### `fritzbox_netzwerk.update_oui`

Lädt die IEEE-Herstellerregister neu (siehe [Hersteller aus der MAC-Adresse](#hersteller-aus-der-mac-adresse)). Gibt die Zahl der
Einträge je Register zurück. Eigene Zuordnungen stehen in `oui_custom.txt`.

## Blueprints

Die Integration bringt fertige Vorlagen mit – drei für **Automationen** und eine für ein
**Skript**. Sie liegen im Integrationsordner (`custom_components/fritzbox_netzwerk/blueprints/`).

**Sofort in Home Assistant einrichten (empfohlen):**

- Einstellungen → Geräte & Dienste → FRITZ!Box Netzwerk → Gerät → Button **„Blueprints
  installieren“** drücken, oder
- den Dienst `fritzbox_netzwerk.install_blueprints` aufrufen.

Die Dateien werden nach `<config>/blueprints/automation/fritzbox_netzwerk/` und
`<config>/blueprints/script/fritzbox_netzwerk/` kopiert. Es wird **nur auf Anforderung** etwas
geschrieben, bereits vorhandene und von dir geänderte Dateien bleiben unberührt (außer mit
`overwrite: true`). Nach einem Update der Integration den Button einfach erneut drücken.
Falls die Blueprints danach nicht gleich in der Liste erscheinen: Seite neu laden bzw.
Entwicklerwerkzeuge → YAML → Automationen/Skripte neu laden.

**Alternativ einzeln importieren:** Einstellungen → Automationen & Szenen → Blueprints →
Blueprint importieren, die `source_url` aus der jeweiligen Datei einfügen.

**Skripte:** Home Assistant legt Skripte selbst an (`scripts.yaml`); eine Integration darf dort
nichts hineinschreiben. Deshalb liefert die Integration ein **Skript-Blueprint** – daraus erzeugst
du mit zwei Klicks ein eigenes Skript (Einstellungen → Automationen & Szenen → Skripte → Skript
hinzufügen → aus Blueprint).

Enthaltene Blueprints:

- **Push bei Gerät offline** (`automation/push_bei_geraet_offline.yaml`): Benachrichtigung, sobald
  eines oder mehrere ausgewählte Geräte (über ihre `device_tracker`-Entität) nicht mehr
  erreichbar sind. Setzt voraus, dass „device_tracker-Entitäten anlegen“ in den Optionen aktiviert
  ist.
- **Push bei neuem Gerät** (`automation/push_bei_neuem_geraet.yaml`): Benachrichtigung, sobald das
  Ereignis „Neues Gerät“ ein bisher unbekanntes Gerät im Heimnetz meldet. Direkt nach der
  Einrichtung bzw. einem Neustart von Home Assistant löst das Ereignis bewusst noch nichts aus
  (siehe [Sensoren](#sensoren)).
- **Schalter zeitgesteuert ausschalten** (`automation/schalter_zeitgesteuert_ausschalten.yaml`):
  schaltet einen Schalter dieser Integration – typischerweise das Gast-WLAN – nach einer wählbaren
  Dauer wieder aus. Einschalten bleibt manuell. Setzt die FRITZ!Box-Steuerung in den Optionen
  voraus.
- **Zugangsprofil zeitweise wechseln** (`script/zugangsprofil_zeitweise.yaml`): weist einem Gerät
  für N Minuten ein anderes Zugangsprofil zu (Standard: „Gesperrt“, 60 Minuten), danach gilt
  wieder das bisherige. Setzt die Option für die Zugangsprofile voraus.

Alle Blueprints nutzen ausschließlich Entitäten und Dienste dieser Integration.

---

## Fehlerbehebung

**Home Assistant verlangt wiederholt „Neu authentifizieren“, obwohl sich Benutzername und Kennwort nicht geändert haben.** Bis 1.7.0 reichte eine einzige kurzzeitig abgelehnte Anmeldung (HTTP 401 bzw. UPnP 606) der FRITZ!Box, etwa während eines Neustarts oder Updates oder bei mehreren gleichzeitigen Anmeldungen mit demselben Konto. Seit 1.7.1 wird die erneute Anmeldung erst verlangt, wenn die Box die Anmeldung dreimal in Folge ablehnt; ein erfolgreicher Abruf setzt den Zähler zurück. Einzelne Ablehnungen stehen als Warnung im Protokoll („Anmeldung abgelehnt … Versuch 1 von 3“). Tritt die Meldung trotzdem auf, prüfe in der FRITZ!Box unter System → Ereignisse, ob zur selben Zeit Anmeldungen fehlgeschlagen sind, und verwende ein eigenes Konto nur für diese Integration.

**Ein Klick auf die MAC-Adresse kopiert nichts.**
Die Karte zeigt dann „Kopieren nicht möglich" und ein Kreuz statt des Haken. Das passiert, wenn
weder die moderne Zwischenablage-Funktion (nur HTTPS/`localhost`) noch die ältere Ausweichmethode
erlaubt ist – etwa in einigen eingebetteten Browsern. Abhilfe: Home Assistant über HTTPS oder
`localhost` öffnen oder die Adresse im Detail-Popup markieren und mit Strg+C kopieren. Nach dem
Update die Seite einmal hart neu laden (Strg+F5), damit der Browser die neue Karte statt der
zwischengespeicherten lädt.

**Im Karten-Editor springt der Titel beim Löschen des letzten Buchstabens zurück auf
„FRITZ!Box Netzwerk" (bis 2.0.1: „Netzwerkgeräte").**
Home Assistant entfernt ein leeres, optionales Textfeld beim Zwischenspeichern aus der
Kartenkonfiguration (um keine leeren Strings in der YAML zu hinterlassen) und ruft danach den
Editor erneut mit dieser bereinigten Konfiguration auf. Bis 1.6.1 trug der Editor dann wieder
den Standardwert (damals „Netzwerkgeräte") ein, sobald der Titel dadurch komplett fehlte – das Feld
sprang sichtbar zurück, sobald der letzte Buchstabe gelöscht wurde. Seit 1.6.2 erkennt der
Editor diesen Fall und lässt das Feld leer, statt den Standardtitel wieder einzutragen. Eine
komplett neu hinzugefügte Karte zeigt „FRITZ!Box Netzwerk" als Startwert.

**Die Spalte *Funkband* zeigt nur „—".**
Prüfen: (1) In den Einstellungen der Integration ist *WLAN-Band je Gerät erfassen* eingeschaltet.
(2) Das Gerät ist per WLAN direkt mit der FRITZ!Box verbunden – LAN-Geräte, Offline-Geräte und
(ungeprüft) Geräte an einem Repeater bekommen keine Angabe. (3) Im Protokoll (Stufe *debug* für
`custom_components.fritzbox_netzwerk`) steht bei einem Fehler eine Zeile „WLAN-Band … nicht ermittelbar".
Die Geräteliste selbst bleibt davon unberührt.

**Der Filter *Feste IP* zeigt nicht alle meine Reservierungen.**
Reservierungen innerhalb des DHCP-Bereichs meldet die FRITZ!Box nicht – siehe
[Feste IP](#feste-ip-reservierungen-anzeigen). Wer den DHCP-Bereich der Box ohnehin
anpassen möchte, kann feste Adressen außerhalb davon vergeben; dann erkennt die Integration sie.
Das ändert die Netzwerkeinstellungen der Box und sollte nur bewusst geschehen.

**Die Einrichtung meldet „Das Konto hat keinen Zugriff auf die FRITZ!Box-Einstellungen".**
In der FRITZ!Box unter System → FRITZ!Box-Benutzer beim verwendeten Konto die Berechtigung
*FRITZ!Box Einstellungen* setzen. Ein reiner Benutzer ohne diese Berechtigung kann die
Geräteliste nicht abrufen.

**Die Einrichtung meldet, der Dienst „Hosts" fehle.**
Unter Heimnetz → Netzwerk → Netzwerkeinstellungen die Option *Zugriff für Anwendungen
zulassen* aktivieren. Ohne sie ist die TR-064-Schnittstelle komplett abgeschaltet.

**Die Einrichtung meldet „Unknown error", obwohl Benutzername, Kennwort und Berechtigung
stimmen.**
Bis 1.6.1 fragte die Einrichtung nach dem erfolgreichen Geräteliste-Test zusätzlich die
Seriennummer ab (`DeviceInfo1`/`GetInfo`) – nur als interne Kennung, nicht für den Betrieb
nötig. Manche Modelle (beobachtet: FRITZ!Box 5690 Pro) lehnen genau diese eine Abfrage trotz
korrekter Zugangsdaten mit HTTP 401 ab; die Integration fing das nicht ab, wodurch die
Einrichtung nur „Unknown error" zeigte. Seit 1.6.2 wird dieser Fehler abgefangen – schlägt die
Abfrage fehl, verwendet die Integration stattdessen die Adresse als Kennung und richtet sich
normal ein.

**Der Button *Neu verbinden* meldet einen Fehler (z. B. `errorCode: 606`).**
Bis 1.5.1 nutzte der Button den UPnP-Dienst der FRITZ!Box, den manche Boxen mit Fehler 606
(„nicht autorisiert“) ablehnen – vermutlich, weil dieser Weg an den UPnP-Einstellungen der Box
hängt und nicht an den Rechten des Kontos. Der *Neustart* ging trotzdem, weil er über TR-064
läuft. Seit 1.5.2 wird zuerst der TR-064-Weg mit der Anmeldung
der Integration versucht, der UPnP-Weg nur noch als Rückfall. Seit 1.5.3 wird zudem zuerst
die Verbindungsart angesprochen, die die Box tatsächlich nutzt (IP oder PPP), und die Antwort
707 („DisconnectInProgress“ – Trennung läuft bereits) gilt als Erfolg. Meldet der Button weiterhin
einen Fehler, prüfe, ob das Konto die Berechtigung *FRITZ!Box Einstellungen* hat und ob die
FRITZ!Box die Internetverbindung selbst aufbaut. Hängt sie hinter einem vorgeschalteten Router
oder Modem (oder ist sie ein Kabel-Modell), gibt es dort keine Einwahl, die neu aufgebaut
werden könnte.

**Das Umbenennen eines Geräts meldet `errorCode: 402 errorDescription: Invalid Args`,
insbesondere bei Leerzeichen, Punkten oder Sonderzeichen im Namen.**
Bis 1.6.0 nutzte der Dienst `X_AVM-DE_SetHostNameByMACAddress` – das setzt laut AVM den
technischen DNS-Hostnamen, für den nur `0-9A-Za-z` erlaubt sind (kein Leerzeichen, Punkt oder
Sonderzeichen). Seit 1.6.1 nutzt der Dienst stattdessen `X_AVM-DE_SetFriendlyNameByMAC` und
ändert damit die *Bezeichnung* – dasselbe Feld, das die Karte ohnehin als Namen anzeigt
(`name_writeable`). Dort erlaubt AVM 1–64 Zeichen ohne bekannte Zeichenbeschränkung. Tritt der
Fehler danach weiterhin auf, ist entweder der Name länger als 64 Zeichen, oder das Konto hat
nicht die Berechtigung *App* (siehe [`set_device_name`](#fritzbox_netzwerkset_device_name)).

**„Alle neu starten“ meldet, dass Repeater nicht neu gestartet werden konnten.**
Die FRITZ!Box wurde trotzdem neu gestartet, die Meldung nennt die betroffenen Repeater.
Meist lehnt der Repeater die Anmeldung ab: Am Repeater muss der Zugriff für Anwendungen
(TR-064) erlaubt sein, und er muss das Kennwort der FRITZ!Box übernommen haben (im Mesh
üblich). Repeater ohne Benutzernamen (nur Kennwort) werden seit 1.9.0 automatisch mit leerem
Benutzernamen erneut versucht (Issue #25). Ein einzelner Repeater lässt sich über seinen eigenen
*Neustart*-Button testen.

**Der Mesh-Sensor und der Button „Alle neu starten“ fehlen.**
Beide entstehen erst, sobald die FRITZ!Box mindestens einen Repeater in der Geräteliste führt
(Modell enthält „Repeater“ oder – seit 1.6.2 – „FRITZ!Box“, seit 1.9.0 auch laut Mesh-Topologie), und nur bei eingeschalteter
Option *Repeater als eigene Geräte anlegen*. Der Button braucht außerdem die
*FRITZ!Box-Steuerung*.

**Ein zweiter FRITZ!-Router im Mesh (z. B. eine FRITZ!Box 7590 oder 7490 als WLAN-Repeater)
erscheint nicht als Repeater; der Mesh-Sensor fehlt oder `mesh` bleibt `null`.**
Bis 1.6.1 erkannte die Integration nur Geräte, deren gemeldetes Modell „Repeater“ enthält –
eine FRITZ!Box, die im Mesh als WLAN-Repeater mitläuft, meldet aber schlicht ihren eigenen
Modellnamen (z. B. „FRITZ!Box 7590“), nicht „FRITZ!Repeater …“. Seit 1.6.2 wird zusätzlich
„FRITZ!Box“ im Modell erkannt, seit 1.9.0 zusätzlich über die Mesh-Topologie der Box. Tritt der Fehler danach weiterhin auf: In den
Integrationseinstellungen muss *Repeater als eigene Geräte anlegen* eingeschaltet sein, und
das Gerät muss tatsächlich als Mesh-Mitglied bei der Haupt-FRITZ!Box eingebunden sein (nicht
nur über einen separaten, ungemeshten Zugangspunkt).

**Die externe IP, „Online seit“ oder „Internet verbunden“ bleiben „unbekannt“.**
Diese drei nutzen denselben WAN-Dienst wie die Down-/Upload-Raten (siehe oben) – läuft die
FRITZ!Box im reinen Access-Point-Betrieb oder meldet sie diesen Dienst nicht, bleiben alle
betroffenen Sensoren „unbekannt“.

**„Online seit“ ändert sich bei jeder Abfrage um ein paar Sekunden, obwohl die
Internetverbindung durchgehend steht.**
Der Zeitpunkt wird aus der von der FRITZ!Box gemeldeten Verbindungsdauer (Sekunden)
zurückgerechnet, nicht fest gespeichert – kleine Schwankungen durch Lauf- und Abfragezeit sind
normal und rein kosmetisch.

**Das Ereignis „Neues Gerät“ oder „Externe IP geändert“ löst nicht aus, obwohl sich etwas
geändert hat.**
Direkt nach der Einrichtung bzw. nach jedem Neustart von Home Assistant ist der jeweilige
Vorzustand (bisher bekannte Geräte bzw. vorherige externe IP) noch nicht bekannt – der erste
Abruf merkt sich die Ausgangslage, ohne auszulösen. Das ist Absicht: Sonst würde direkt nach
der Einrichtung das komplette vorhandene Heimnetz als „neues Gerät“ gemeldet. Ein Gerät, das
genau in diesem einen ersten Abfrage-Fenster neu hinzukommt, wird dadurch einmalig nicht
gemeldet.

**Der MAC-Filter-Schalter und der Pairing-Button fehlen.**
Beide gibt es nur mit aktivierter *FRITZ!Box-Steuerung* und nur, wenn die Box den Filter
(`NewMACAddressControlEnabled` in `WLANConfiguration1`) über TR-064 meldet. Fehlt er, ist der
Filter auf dieser Box/FRITZ!OS-Version nicht per TR-064 erreichbar.

**Das Pairing meldet „Der MAC-Filter ist ausgeschaltet“.**
Pairing schaltet den Filter *temporär aus* und danach wieder ein. Ist er bereits aus, gibt es
nichts zu tun – schalte ihn zuerst mit dem Schalter ein.

**Die Box lehnt das Schalten des MAC-Filters ab.**
Das Konto braucht die Berechtigung *FRITZ!Box Einstellungen*. Meldet die Integration, die Box
habe die Änderung nicht übernommen, hat `SetConfig` zwar geantwortet, der Filter steht aber
weiter auf dem alten Wert; die Protokolldetails nennen dann das betroffene Band.

**Nach einem Update steht bei den Zählern eine andere Einheit / Home Assistant meldet
geänderte Einheiten.**
Die Einheit der Zähler-Sensoren (bis 1.5.1 fest „Geräte“) folgt jetzt der Sprache von Home
Assistant. Wer Home Assistant nicht auf Deutsch betreibt, kann dadurch einmalig den Hinweis sehen,
dass sich die Einheit einer Statistik geändert hat. Unter Entwicklerwerkzeuge → Statistiken
lässt sich das mit *Problem beheben* bereinigen; die Werte selbst bleiben unberührt.

**Die Spalte „IP-Typ" zeigt überall nur „—".**
Entweder ist die IP-Typ-Erfassung in den Einstellungen der Integration ausgeschaltet, oder
sie ist seit dem Start noch nicht gelaufen. Die Karte zeigt bewusst „—" statt „DHCP"
anzunehmen – die Geräteliste selbst enthält diese Angabe nicht.

**Die Spalte „IP-Typ" zeigt „fest", obwohl das Gerät seine Adresse per DHCP bekommt.**
Bis 1.5.2 entschied die Lease-Restzeit: Nur mit ablaufender Lease galt ein Gerät als
*dynamisch*. Viele FRITZ!OS-Versionen melden über TR-064 aber für alle Geräte eine Restzeit
von 0 – dann stand überall „fest". Seit 1.5.3 gilt: meldet die Box `DHCP`, ist das Gerät
*dynamisch*; *fest* ist es, wenn die Box `Static` meldet (Adresse am Gerät eingestellt) oder
die Adresse außerhalb des DHCP-Bereichs der Box liegt (Reservierung außerhalb des Pools).
Eine Reservierung *innerhalb* des DHCP-Bereichs („Diesem Netzwerkgerät immer die gleiche
IPv4-Adresse zuweisen“) ist über TR-064 nicht von einer normalen Zuweisung zu unterscheiden und
erscheint als *dynamisch*. Tipp: Reservierte Adressen außerhalb des DHCP-Bereichs wählen
(Heimnetz → Netzwerk → Netzwerkeinstellungen → IPv4-Einstellungen). Die neue Einordnung
greift mit der nächsten IP-Typ-Abfrage (Standard: alle 15 Minuten, sofort nach einem
Neustart von Home Assistant). Die Rohwerte der Box stehen im Debug-Protokoll
(`AddressSource`, `LeaseTimeRemaining`, DHCP-Bereich).

**HACS zeigt neue Versionen erst nach „Informationen aktualisieren“ (Issue #28).**
Ob und wann HACS ein neues Release anzeigt, entscheidet HACS selbst; die Integration kann das nicht
beeinflussen. Die Releases und Tags stehen bei GitHub bereit. Abhilfe: In HACS beim Repository ⋮ →
*Informationen aktualisieren* (bzw. *Erneut herunterladen*). Unabhängig von HACS zeigt die Integration
selbst eine neue Version an (Karte, Binärsensor „Update verfügbar“, tägliche Prüfung, abschaltbar).

**Offline-Geräte fehlen in der Liste (Issue #24).**
Prüfe zuerst die Einstellung „Getrennte Geräte ausblenden“ (`hide_inactive`) und den Standardfilter der Karte:
Bis 2.0.0 leerte diese Einstellung auch die Ansichten „Inaktiv“ und „Lange offline“; seit 2.0.0 zeigen diese
Ansichten Offline-Geräte immer. Das ist eine mögliche Ursache, nicht bei jedem Melder bestätigt. Fehlen weiter
Geräte, bitte den
Diagnose-Download (Einstellungen → Geräte & Dienste → FRITZ!Box Netzwerk → ⋮ → Diagnose herunterladen)
und das Debug-Protokoll im Issue anhängen. Seit 1.9.1 steht in `box_hosts`, wie viele Einträge die Box
lieferte (`raw_total`), wie viele davon aktiv waren (`raw_active`) und wie viele die Integration
ohne MAC-Adresse verwarf (`raw_without_mac`); im Debug-Protokoll steht dasselbe je Abruf. Daran lässt sich
erkennen, ob die Box die Geräte gar nicht mehr liefert oder ob sie erst danach verschwinden.

**HACS meldet „Repository structure for 1.5.x is not compliant".**
Steht in der Meldung `<Plugin Meine-smarte-Welt/fritzbox_netzwerk>`, wurde das Repository in
HACS als *Dashboard* (Plugin) statt als *Integration* hinzugefügt. Als Dashboard-Plugin sucht
HACS eine JavaScript-Datei im Hauptverzeichnis – die gibt es hier nicht, weil die Karte Teil
der Integration ist und von ihr selbst bereitgestellt wird. Abhilfe: In HACS → ⋮ →
*Benutzerdefinierte Repositories* den Eintrag mit Typ *Dashboard* entfernen und das Repository
mit Typ **Integration** neu hinzufügen. Eine zusätzlich angelegte Dashboard-Ressource für die
Karte (`/hacsfiles/fritzbox_netzwerk/…`) unter Einstellungen → Dashboards → Ressourcen
ebenfalls löschen.

**Die Spalte „Home Assistant" bleibt leer.**
Zugeordnet wird ausschließlich über die MAC-Adresse in der Geräteregistrierung. Viele
Integrationen hinterlegen dort keine MAC. Prüfbar unter Einstellungen → Geräte & Dienste →
Gerät: steht dort keine MAC-Adresse, kann keine Zuordnung stattfinden.

**Die Karte wird nach der HACS-Installation nicht gefunden / „Custom element doesn't
exist: fritzbox-netzwerk-card".**
Die Integration liefert ihre Karte selbst mit und trägt sie automatisch als
Lovelace-Ressource ein. Wird sie trotzdem nicht gefunden, hilft in dieser Reihenfolge:

1. **Browser hart neu laden** (Strg/Cmd+Shift+R). In der Companion-App zusätzlich den
   App-Zwischenspeicher leeren. Die Karte wird oft nur wegen einer alten zwischengespeicherten
   Datei nicht gefunden.
2. Prüfen, ob die Ressource eingetragen ist: Einstellungen → Dashboards → Menü oben rechts →
   *Ressourcen*. Es sollte ein Eintrag `/fritzbox_netzwerk/fritzbox-netzwerk-card.js`
   (Typ *JavaScript-Modul*) vorhanden sein.
3. Fehlt er, manuell hinzufügen: *Ressource hinzufügen* → URL
   `/fritzbox_netzwerk/fritzbox-netzwerk-card.js`, Typ *JavaScript-Modul* → speichern und den
   Browser neu laden. (Im YAML-Dashboard-Modus verwaltet Home Assistant Ressourcen nicht über
   die Oberfläche – dort den Eintrag in der `lovelace:`-Konfiguration ergänzen.)

**Die Karte ist da, zeigt aber keine Geräte („Keine Geräte gefunden").**
- Ist beim Anlegen der Karte der richtige Sensor gewählt? Es muss der Sensor mit der
  Geräteliste sein, üblicherweise `sensor.<name>_gerate` (der Zustand ist die Anzahl aktiver
  Geräte). Unter Entwicklerwerkzeuge → Zustände lässt sich prüfen, ob dieser Sensor das
  Attribut `hosts` mit Einträgen enthält.
- Ist ein Filter aktiv (z. B. „Gesperrt") oder ein Suchbegriff gesetzt, der nichts trifft?
  Auf „Alle" stellen und das Suchfeld leeren.
- Ist der Sensor „nicht verfügbar", liegt es an der Integration selbst – dann Protokoll
  prüfen (Berechtigungen, Erreichbarkeit) wie oben beschrieben.

---

## Sprachen

Sowohl die **Integration** (Einrichtung, Dienste) als auch die **Dashboard-Karte** – inklusive
ihres **Konfigurations-Editors** – sind auf
**Deutsch**, **Englisch** und **Niederländisch** übersetzt (`de`, `en`, `nl`). Die **README** gibt es seit 2.0.0
in fünf Sprachen: Deutsch, Englisch, Niederländisch, Französisch und Spanisch (Sprachleiste ganz oben). Die Karte
folgt automatisch der in Home Assistant eingestellten Sprache; fehlt eine Übersetzung, wird
auf Deutsch zurückgefallen.

Wer die Kartensprache unabhängig von Home Assistant festlegen möchte, wählt sie im
Karten-Editor unter *Sprache der Karte* (Automatisch / Deutsch / English / Nederlands) oder
setzt sie im YAML:

```yaml
type: custom:fritzbox-netzwerk-card
entity: sensor.fritz_box_netzwerk_gerate
language: nl   # "" = automatisch, sonst de | en | nl
```

---

## Bekannte Einschränkungen

Ungeprüfte Funktionen mit Testschritten stehen in [EXPERIMENTELL.md](EXPERIMENTELL.md).

- **Signalstärke und Raten hinter Repeatern (seit 2.4.0, geprüft seit 2.4.1).** Die Werte kommen aus der Mesh-Liste der Box (`rx_rcpi`/`tx_rcpi`, umgerechnet nach `RCPI / 2 − 110` dBm; Sende- und Empfangsrate je Verbindung). Dass die Box diese Felder wirklich liefert und welche Richtung der „Signalstärke“ der FRITZ!Box-Oberfläche entspricht, ist an keiner echten Box geprüft; fehlen die Felder, bleibt die Anzeige leer. Fehlt der Prozentwert der Box, zählt die Signalstärke in dBm (umgerechnet) für die WLAN-Bewertung.
- **Ausblenden statt Löschen (seit 2.4.0).** TR-064 hat keine Aktion, einzelne Geräte aus der Liste der FRITZ!Box zu löschen; ausgeblendet wird nur in Home Assistant.
- **WLAN-Access-Point (seit 2.4.0, geprüft seit 2.4.1)** ist eine reine Anzeige in Home Assistant; die FRITZ!Box und die Zuordnung der Geräte bleiben unverändert.
- **Mobilfunk-Raten (seit 2.4.1, geprüft seit 2.4.2).** Liefert die Box über TR-064 keine aktuelle Rate oder nur 0, rechnet die Integration sie aus den Gesamtzählern (`rate_source: counters` im Attribut der Verbindung); sie ist dann ein Mittelwert über den Abruftakt. Rückmeldungen „funktioniert“ liegen vor.
- **Datenmenge pro Monat (seit 2.3.6, geprüft seit 2.3.7)** zählt aus den TR-064-Gesamtzählern der Box. Startet die Box neu, fehlt der Verkehr seit dem letzten Abruf; die Werte sind Mindestwerte und können vom Online-Zähler der Box abweichen. Der erste erfasste Monat ist unvollständig.
- **Einfache (nicht verwaltete) Switches** sieht die FRITZ!Box nicht. Die automatische Erkennung findet nur Knoten mit mehreren Kabelverbindungen in den Mesh-Daten; alles andere legst du unter „Eigene Switches“ an. Fehlerkennungen lassen sich seit 2.3.6 im Geräte-Popup abwählen.
- **„Alle ungenutzten Verbindungen entfernen“ (seit 2.0.2).** TR-064 kennt keine Aktion dafür. Die Integration nutzt die REST-Schnittstelle der Weboberfläche (FRITZ!OS 8). Die Anfrage wurde an einer FRITZ!Box 5690 Pro im Browser beobachtet; die Funktion gilt seit 2.3.2 als geprüft. Ältere FRITZ!OS-Stände kennen die Route womöglich nicht – dann wird nichts geändert und der Fehler gemeldet.
- **„Verloren“ (seit 2.0.2)** beruht auf dem von der Integration selbst geschriebenen Zeitpunkt „zuletzt online“; Geräte ohne diesen Zeitpunkt gelten nie als verloren. Nur gegen Testdaten geprüft.
- **Statische IP im Popup:** Meldet das Gerät oder die Box schon eine feste IP, blendet die Karte die Zeile „Statische IP – Festlegen“ seit 2.0.2 aus. Eine Funktion zum Ändern oder Aufheben einer bestehenden Reservierung gibt es nicht (der Schreibweg dafür ist nicht eingebaut und an keiner Box geprüft).
- **Statische IP nur über die Weboberfläche.** TR-064 kennt dafür keine Aktion. Seit 1.8.0 gibt es den
  Dienst `set_static_ip` über die undokumentierte Weboberfläche (seit 2.0.0 über deren REST-Schnittstelle, nach
  Beschreibung eines Drittprojekts für FRITZ!OS 8.25); seit 2.3.6 von Nutzern bestätigt, siehe [Statische IP-Adresse](#statische-ip-adresse).
- **VPN-Geräte (Issue #29).** Einträge ohne MAC-Adresse wurden bisher als Karteileichen verworfen; Gegenstellen,
  die die Box als VPN kennzeichnet (Kennzeichen `X_AVM-DE_VPN` oder Schnittstellentyp VPN/WireGuard/IPsec) und die
  eine IP-Adresse haben, bleiben seit 2.0.0 erhalten, mit der Kennung `VPN:<IP>`. Sie erscheinen in Liste und
  Zählern, bekommen aber keine Entitäten und keine Aktionen, die eine MAC-Adresse brauchen (Aufwecken, Sperren,
  Umbenennen, statische IP). **Ob die Box WireGuard-Gegenstellen so meldet, ist ungeprüft**; eine dokumentierte
  Schnittstelle zur gesonderten Abfrage gibt es nicht. Der Diagnose-Download (`box_hosts.without_mac_samples`) zeigt,
  wie die Box solche Einträge kennzeichnet.
- **Mesh-Zuordnung und Fotos (seit 2.2.0)** sind nur gegen simulierte Daten und in jsdom geprüft, nicht an einer echten FRITZ!Box, in einem echten Browser oder auf dem Smartphone. Die automatische Erkennung von Switches und kaskadierten FRITZ!Boxen bleibt eine Heuristik – die manuelle Zuordnung ersetzt sie, wo sie falsch liegt.
- **Mesh nur in Teilen.** FRITZ!Box und Repeater bilden eine Gruppe (siehe oben); seit 1.6.3
  zeigt die Karte in „Verbunden über“, an welchem Mesh-Nachbarn ein Gerät hängt, samt
  Verbindungsrate. **Keine Signalstärke in dBm** (liefert die Mesh-Liste nicht). Das Funkband
  eines Geräts hinter einem Repeater liest die Integration seit 1.9.0 aus dem Namen der Mesh-Schnittstelle
  (z. B. `AP:5G:0`, **Annahme, an keiner echten Box geprüft**); bleibt die Angabe leer, ist es unbekannt.
  Die Repeater-Erkennung stützt sich auf den Modellnamen („…Repeater…“ oder „…FRITZ!Box…“) und die
  Mesh-Topologie (`is_meshed`). Fremdsysteme (z. B. TP-Link Deco) sieht die Box nicht.
- **Externe IP, Online-Zeit und Verbindungsstatus (seit 1.6.2) laufen über dieselben
  WAN-Dienste wie die Down-/Upload-Raten** und fehlen deshalb unter denselben Bedingungen
  (reiner Access-Point-Betrieb). „Online seit" wird aus der gemeldeten Verbindungsdauer
  zurückgerechnet und kann minimal schwanken.
- **„Neues Gerät" und „Externe IP geändert" (seit 1.6.2) lösen direkt nach der Einrichtung
  bzw. nach jedem Neustart von Home Assistant einmalig nicht aus** – der jeweilige
  Vorzustand ist dann noch nicht bekannt (siehe [Fehlerbehebung](#fehlerbehebung)).
- **Kein Band je Gerät zuweisbar.** Dem Fernseher nur 2,4 GHz, dem Handy nur 5 GHz zu geben, kann
  die FRITZ!Box nicht – weder in TR-064 noch (nach den gefundenen Berichten) in der Oberfläche.
  Die Karte zeigt nur an, in welchem Band ein Gerät gerade hängt.
- **DHCP-Reservierungen nur teilweise erkennbar.** Siehe [Feste IP](#feste-ip-reservierungen-anzeigen):
  Die Box meldet Reservierungen innerhalb des DHCP-Bereichs nicht.
- **DNS-Filterlisten (FRITZ!OS ab 8.40) fehlen.** In der TR-064-Beschreibung von AVM habe ich
  keinen Dienst für den DNS-Filter gefunden, und die Box führt laut Berichten keine
  Statistik über geblockte Anfragen. Eine Pi-hole-artige Ansicht hat dafür keine Datenbasis.
- **MAC-Filter/Pairing** ist nur mit laufendem Home Assistant abgesichert:
  Das automatische Wiedereinschalten übernimmt die Integration, nicht die FRITZ!Box.
- **Repeater-Neustart und „Alle neu starten“** hängen davon ab, dass
  der Repeater die Anmeldung mit den Zugangsdaten der FRITZ!Box akzeptiert.
- **Mehrere FRITZ!Boxen:** Alle Dienste nehmen das optionale Feld `config_entry` entgegen; ohne
  Angabe wirkt ein Dienst auf die zuerst geladene Box.
- **Kindersicherung nur als Profilwechsel.** Profile anlegen oder bearbeiten
  (Zeitpläne, Zeitkontingente, Filterlisten) geht nur in der FRITZ!Box-Oberfläche; die
  Integration nutzt dafür undokumentierte Weboberflächen-Anfragen, siehe
  [Kindersicherung](#kindersicherung-zugangsprofile).
- **CPU/RAM** stammen aus der Weboberfläche, nicht aus TR-064, siehe [CPU und RAM](#cpu-und-ram-der-box).
- **DNS-Einstellungen ändern (seit 1.8.0, seit 2.3.3 geprüft)** läuft über die undokumentierte REST-Schnittstelle der
  Weboberfläche; die Box kann eine Zwei-Faktor-Bestätigung verlangen, siehe
  [DNS-Einstellungen](#dns-einstellungen). Eine Karten-Oberfläche dafür gibt es noch nicht, nur Dienste.
- **Statische IP (seit 1.8.0, geprüft seit 2.3.6)** nutzt die Weboberfläche (seit 2.0.0 REST-Route, mit Rücklesen und
  Ausweichweg); kann mit einem FRITZ!OS-Update brechen, siehe [Statische IP-Adresse](#statische-ip-adresse).
- **Reservierungen innerhalb des DHCP-Bereichs** liest die Integration seit 2.0.0 zusätzlich aus der Weboberfläche;
  ob dein FRITZ!OS das Kennzeichen liefert, ist ungeprüft (Diagnose: `reservations`).
- **Datenverbrauch je Gerät** liefert die Box nicht über TR-064. Seit 2.0.0 schätzt die Integration ihn aus den Datenraten des Online-Monitors (nur Geräte mit „Internet-Datenraten speichern“; seit 2.3.6 von Nutzern bestätigt, bleibt eine Schätzung), siehe [Datenverbrauch je Gerät](#datenverbrauch-je-gerät).
- **Notification Center (seit 2.0.0)** ist nur gegen einen simulierten Ereignisbus geprüft, nicht gegen ein echtes Notification Center und nicht an echter Hardware; die Schalter gibt es nur im Konfigurieren-Dialog, nicht in der Karte, siehe [Notification Center](#notification-center-optional).
- Die Zuordnung zu Home-Assistant-Geräten erfolgt ausschließlich über die MAC-Adresse.
  Es wird bewusst nicht über Namensähnlichkeit geraten.

---

## Datei-Integrität

Jede `.py`, `.js` und `.yaml` beginnt mit einer Kopfzeile `SHA256 (Inhalt ab Zeile 2 …)`. Prüfen: `tail -n +2 datei.py | sha256sum`. JSON-Dateien haben keine Kommentare, ihre SHA-256-Summen (über die komplette Datei) stehen hier; Bilddateien sind ausgenommen.

| Datei | SHA-256 |
| --- | --- |
| `custom_components/fritzbox_netzwerk/manifest.json` | `30e1bed66946e700c8c36443f957750efbec733d1080ee3ca47846724af3cb0e` |
| `custom_components/fritzbox_netzwerk/strings.json` | `b5c37d4db48065c746615d4b13ca67c229fc0428dbc079853cd319e124565e94` |
| `custom_components/fritzbox_netzwerk/translations/de.json` | `8b37706def996944c00cce0326785227d88713d0176d2eb3c25c7a99384e1f04` |
| `custom_components/fritzbox_netzwerk/translations/en.json` | `8b6c1978bae3675abf8b1ed09b2b780ba711b7cad493f5b2d9b8e7c8a4e3973f` |
| `custom_components/fritzbox_netzwerk/translations/nl.json` | `97a778404aa3de494db956120f43928cb36960b360d9809fa757e20a92017d62` |

## Entwicklung und Tests

Die Aufbereitungslogik (`hosts.py`, `mesh_topology.py`, `connection.py`, `webui.py`,
`updates.py`, `blueprints_install.py`) enthält keine Home-Assistant-Importe und ist ohne laufende
Home-Assistant-Instanz und ohne echte FRITZ!Box prüfbar. Die Entity-Klassen (`sensor.py`,
`binary_sensor.py`, …) setzen ein installiertes `homeassistant` voraus und werden bewusst nicht
per Unittest geprüft:

```bash
pip install fritzconnection==1.15.1 segno==1.6.6 pytest
python3 -m pytest -q tests                                  # Fälle zu 1.9.0 (Mesh, Gast-Dienst, Sammelmarkierung, …)
node tests/test_card_editor_title.js custom_components/fritzbox_netzwerk/www/fritzbox-netzwerk-card.js
```

**Tests zu 2.0.0** (`test_issue30_dns.py`, `test_static_ip.py`, `test_vpn_and_reservations.py`, mit eigener `conftest.py`, die die Module ohne Home Assistant lädt) liegen dem Release als eigenes Paket bei, nicht im Repository; sie laufen gegen eine simulierte FRITZ!Box.

**Tests zum Notification Center in 2.0.0** (`test_notification_bridge.py`, `test_nc_catalog.py`, `test_coordinator_nc.py`, `test_updates_prerelease.py`, mit eigener `conftest.py`, die Home Assistant durch Attrappen ersetzt) liegen dem Release als eigenes Paket bei, nicht im Repository.

**Hinweis zum Stand des Repositorys:** Im Repository liegen nur die Tests zu 1.9.0 (`tests/test_issues_1_9_0.py`
mit `conftest.py`, die Module ohne Home Assistant lädt, und `tests/test_card_editor_title.js`). Die Tests für
`dns_settings.py` und `static_ip.py` aus 1.8.0 sind nicht eingecheckt. `package.json` und die
GitHub-Workflows, die frühere Fassungen dieses Abschnitts nennen, fehlen ebenfalls; die folgenden Absätze
beschreiben sie deshalb nur, soweit sie dort wieder eingecheckt werden.

Die JS-Tests laden die ausgelieferte `fritzbox-netzwerk-card.js` unverändert in ein DOM
(`jsdom`) und steuern die Karte über `setConfig()`, den `hass`-Setter und echte Klick-Ereignisse
an – es gibt keine zweite Kopie des Kartencodes.

**GitHub Actions** (`.github/workflows/`): `tests.yml` führt bei jedem Push nach `main` und jeder
Pull Request die Python-Tests, `ruff` und die Karten-Tests aus; `validate.yml` prüft mit
**hassfest** (Home Assistant) und der **HACS-Validierung**, ob die Integration die Vorgaben
erfüllt.

---

## Versionshistorie

### 2.5.1 – Rückmeldungen ausgewertet, Farblegende in der Mesh-Karte

- **Geprüft (nicht mehr experimentell):** DNS-Filter, WLAN-Umgebung und Störquellen, Signalstärke und Raten hinter Repeatern (#51), Gast-WLAN-Schutz, Powerline, Repeater-Sensoren, `set_wlan_channel`. Grundlage: „funktioniert“ zu 2.5.0.
- **Neu:** Unter der Mesh-Karte erklärt eine Legende die Linienfarben.
- **Behoben:** Bei mehreren Repeatern übermalte eine Linienfarbe den gemeinsamen Stamm der anderen.
- **Weiter experimentell:** Linien nach Tempo färben (nach der Korrektur neu zu bestätigen) und die Zeilenbegrenzung für alle Reiter (noch keine Rückmeldung).

### 2.5.0 – Sicherheit: Adminrecht für Dienste, Gast-WLAN geschützt, neue Repeater-Sensoren, Funkkanal

- **Sicherheit:** `gast_wlan_info` und alle schreibenden Dienste verlangen jetzt ein Administratorkonto. Nur `list_access_profiles`, `get_access_profile` und `get_dns_settings` (lesend, ohne Passwörter) bleiben für alle. Automationen laufen weiter; Skripte und Dashboards, die ein Nicht-Admin auslöst, werden abgewiesen.
- **Sicherheit:** `gast_wlan_info` kennt den Parameter `service` nicht mehr und gibt nie ein Netz mit dem Namen des Hauptnetzes heraus. Die Option „Gast-WLAN-Dienst“ bietet nur noch 2–4.
- **Behoben (#51):** Signalwerte, die die Box direkt in dBm liefert, werden übernommen (experimentell).
- **Behoben:** Powerline-Adapter erscheinen beide in der Mesh-Karte (experimentell).
- **Neu:** Sensoren „Verbundene Geräte“ und „Uplink“ je Repeater, Mesh-Linien nach Tempo farbig (Kartenoption `color_lines_by_speed`), beides angeregt von [homeassistant-fritzmesh](https://github.com/werthdavid/homeassistant-fritzmesh) (experimentell).
- **Neu (#49):** Dienst `set_wlan_channel` setzt den Funkkanal, mit `dry_run` zum Prüfen (experimentell).
- **Neu (experimentell):** DNS-Filter anzeigen und steuern; WLAN-Umgebung und Störquellen, neue Suche (#49).
- **Verbessert (experimentell):** `max_visible_rows` begrenzt jetzt die Höhe aller Reiter.

### 2.4.2 – Veraltete Geräteangaben, Pull Requests #53 und #55, Rückmeldungen ausgewertet

- **Behoben (#54):** Home Assistant meldete, dass `DeviceInfo` per Zuweisung (`info["configuration_url"]`) und `update()` verändert wird; das ist veraltet und geht ab Home Assistant 2027.12.0 nicht mehr. Repeater-, Geräte- und Datenverbrauchs-Geräte übergeben jetzt alle Felder im Konstruktor. Nur gegen nachgebaute Daten geprüft, nicht in einem laufenden Home Assistant.
- **Übernommen aus Pull Request #53 (danke @Grandman1701):** Geräte hinter einem als WLAN-Access-Point markierten Gerät zeigen in Tabelle und Popup das WLAN-Symbol statt des Ethernet-Symbols. Eine Zeile in der Karte, ungeprüft.
- **Übernommen aus Pull Request #55 (experimentell, danke @Grandman1701):** `set_mesh_parent` nimmt optional `signal_dbm` (−120 bis 0) an und setzt die Signalstärke des Geräts; beim Aufheben der Zuordnung gilt wieder der Wert der Box. Angepasst: Einrückung in `services.yaml`, Übersetzungen (de, en, nl) ergänzt. Die mitgelieferten Tests liegen im Ordner `tests`.
- **Geprüft (nicht mehr experimentell):** Geräte ausblenden (`hide_devices`), Band, Linkrate und Quelle bei der Mesh-Zuordnung (`mesh_meta`) und Mobilfunk-Raten (`mobile_rates`). Grundlage: Rückmeldungen „funktioniert“ ohne offene Fehlermeldung zur Funktion.
- **Offen:** #51 (Signalstärke und Senderate fehlen bei einem Gerät hinter einem Repeater; die Werte stehen in der Box-Oberfläche, die Mesh-Liste liefert sie dort nicht), die Rückmeldung zur Mesh-Gruppierung und die FRITZ!Box 7560 hinter einer 7590.

### 2.4.1 – Rückmeldungen ausgewertet, Pull Request #52, Mobilfunk-Raten

- **Geprüft (nicht mehr experimentell):** Signalstärke und Raten hinter Repeatern (#51) und Station als WLAN-Access-Point (#46). Grundlage: Rückmeldungen „funktioniert“ zu 2.4.0 ohne offene Fehlermeldung.
- **Übernommen aus Pull Request #52 (experimentell, danke @Grandman1701, Issue #47):** `set_mesh_parent` nimmt optional `band`, `link_mbit` und `source` an (z. B. von einem OpenWrt-Access-Point gemeldet); die Karte zeigt die Quelle statt „manuell“. Dazu zwei README-Beispiele zur Synchronisierung. Angepasst: `band` darf auch `5`, `5.0` oder `5 GHz` heißen.
- **Neu (experimentell, Wunsch aus den Rückmeldungen):** Download-/Upload-Rate bei Mobilfunk-Boxen (z. B. FRITZ!Box 6860 5G). Meldet die Box über TR-064 keine oder nur 0-Raten, berechnet die Integration die Rate aus den Gesamtzählern; fehlen der Box nur die Sync-Raten, bleiben die aktuellen Raten erhalten.
- Die Rückmeldungen „funktioniert“ zu Switch-Erkennung und Datenmenge pro Monat sind mit 2.3.7 erledigt; die Fehlermeldung zur FRITZ!Box 7560 hinter einer 7590 bleibt offen (Hinweis: Option „Kaskadierte FRITZ!Boxen“).
- Noch nicht an einer echten FRITZ!Box oder einem laufenden Home Assistant erprobt.

### 2.4.0 – Scrollbalken, Signalstärke hinter Repeatern, Ausblenden, Access Points

- **Neu:** Bei begrenzter Kartenhöhe scrollt die Geräteliste senkrecht mit Balken am Rand (Rückmeldung).
- **Behoben (#50):** Das Feld „Mesh-Zuordnung“ im Detail-Popup wird nicht mehr gestaucht; Auswahl, Haken, Hinweis und Port-Knopf stehen untereinander.
- **Neu (experimentell, #51):** Signalstärke (dBm) sowie Sende- und Empfangsrate für WLAN-Geräte aus der Mesh-Liste, auch hinter Repeatern: Popup, Attribut `wifi`, Attribute des Repeater-Sensors „Verbindungsrate“. Ohne Prozentwert der Box fließt die Signalstärke in die WLAN-Bewertung ein.
- **Neu (experimentell, Rückmeldung „Geräte löschen“):** Geräte in der Liste ausblenden (Popup, Dienst `set_device_note` mit `hidden`), Filter „Ausgeblendet“.
- **Neu (experimentell, Wunsch aus #46):** Station als WLAN-Access-Point markieren (Dienst `set_mesh_ap`, Haken im Popup); Geräte dahinter erscheinen als WLAN.
- Die Rückmeldungen „funktioniert“ zu Switch-Erkennung und Datenmenge pro Monat (2.3.6) sind mit 2.3.7 erledigt.
- Noch nicht an einer echten FRITZ!Box oder einem laufenden Home Assistant erprobt; Karte nur im Browser mit Testdaten geprüft.

### 2.3.7 – Rückmeldungen ausgewertet: vier Funktionen geprüft

- **Geprüft (nicht mehr experimentell):** Switch-Erkennung mit „kein Switch“, Filter umkehren, Datenmenge pro Monat (Sensoren „Download/Upload diesen Monat“), wiederverwendete Web-Sitzung. Grundlage: Rückmeldungen „funktioniert“ zu 2.3.6 ohne offene Fehlermeldung; die einzelne Fehlermeldung zur Switch-Erkennung (2.3.2) ist durch die Abwahl „kein Switch“ aus 2.3.6 behoben.
- **Geändert:** Es gibt jetzt keine experimentelle Funktion mehr; die Liste in den Karten-Einstellungen entfällt, „Rückmeldung geben“ und „Wunsch vorschlagen“ bleiben.
- Noch nicht an einer echten FRITZ!Box oder einem laufenden Home Assistant erprobt.

### 2.3.6 – Rückmeldungen umgesetzt: Filter umkehren, Datenmenge pro Monat, „kein Switch“

- **Neu (experimentell):** Filter in der Karte mit einem zweiten Klick umkehren, z. B. „Gast“ → „nicht Gast“, „Feste IP“ → „nicht Feste IP“ (Gast, Gesperrt, Update, Feste IP, VPN, Neu, Verloren). Ein dritter Klick hebt die Umkehr wieder auf.
- **Neu (experimentell):** Sensoren „Download diesen Monat“ und „Upload diesen Monat“ (GB). Sie zählen aus den TR-064-Gesamtzählern der Box, ohne Weboberfläche, beginnen am Monatsersten bei null und nennen den Vormonat als Attribut. Nach einem Neustart der Box fehlt der Verkehr seit dem letzten Abruf; die Werte sind Mindestwerte. Der erste Monat ist unvollständig (`vollstaendig: false`).
- **Behoben (experimentell):** Ein Gerät, das die Switch-Erkennung fälschlich als Switch zeigt, lässt sich im Geräte-Popup abwählen („Als Zwischenstation behandeln“ ausschalten = „kein Switch“). Geräte dahinter hängen dann an dessen Gegenstelle. Ein Haken stellt die Erkennung wieder her. Fehlt ein Switch, zeigt die Mesh-Karte einen Hinweis: einfache Switches sieht die FRITZ!Box nicht, sie lassen sich unter „Eigene Switches“ anlegen.
- **Geprüft (nicht mehr experimentell):** kaskadierte FRITZ!Boxen, statische IP, VPN-Gegenstellen, Datenverbrauch je Gerät, Internetzugang sperren (Rückmeldungen zu 2.3.1–2.3.5; die beiden Fehlermeldungen zum Internetzugang betrafen die Switch-Erkennung).
- **Weiter experimentell:** wiederverwendete Web-Sitzung, Switch-Erkennung (geändert), Filter umkehren, Datenmenge pro Monat.

### 2.3.5 – Geprüfte Funktionen, Abo und Unterstützen

- **Geprüft (nicht mehr experimentell):** Schalter „WLAN 6 GHz“ und Online-Monitor (Rückmeldungen zu 2.3.4).
- **Neu:** Hinweis mit Abo-Link und Linktree in Einrichtung und Optionen; Link „Unterstützen“ in den Einstellungen der Karte; Buttons in der README.
- **Geändert:** YouTube-Links öffnen die Abo-Bestätigung.
- **Weiter experimentell:** Datenverbrauch je Gerät, Internetzugang sperren, statische IP, kaskadierte FRITZ!Boxen, VPN-Gegenstellen, wiederverwendete Web-Sitzung.

### 2.3.4 – Funkkanal, Mesh-Zuordnung und Switch-Erkennung geprüft

- **Geprüft (nicht mehr experimentell):** Sensoren „Funkkanal“ je Band, Mesh-Zuordnung von Hand, Switch-Erkennung.
- **Aufgeräumt:** „experimentell“ in Aktions-, Options- und Karteneditor-Namen sowie in Meldungen und im README bei bereits geprüften Funktionen entfernt.
- **Weiter experimentell:** 6-GHz-Schalter, Online-Monitor, Datenverbrauch je Gerät, Internetzugang sperren, statische IP, kaskadierte FRITZ!Boxen, VPN-Gegenstellen, wiederverwendete Web-Sitzung.

### 2.3.3 – Fehlerkorrekturen aus Rückmeldungen und Issues

- **Behoben (#46):** Nach dem Festlegen einer Mesh-Zuordnung, Notiz oder eines Fotos behielt die Karte den alten Stand; der Abschnitt „Mesh-Zuordnung“ erscheint jetzt auch ohne Mesh-Karte, und bei schon erkannten Zwischenstationen steht ein Hinweis.
- **Behoben (nicht an echter Box geprüft, #48):** Ein 6-GHz-Schalter, der beim Start nicht erkannt wurde, erscheint beim nächsten Abruf.
- **Behoben (nicht an echter Box geprüft):** Funkkanal: ein beim ersten Abruf fehlendes Band wird nicht mehr dauerhaft leer gemerkt.
- **Neu (experimentell):** Liefert die Weboberfläche keine Werte (z. B. ältere FRITZ!OS-Versionen), zeigt der Online-Monitor Gesamtraten und, wenn die Box es meldet, das Gesamtvolumen.
- **Neu:** Nach gesendeter Rückmeldung verschwindet das Zeichen „Experimentell“ an der Bedienstelle (je Benutzer und Version).
- **Geprüft:** Geräte-Fotos, externe IPv6, MAC-Filter/Pairing, DNS-Einstellungen. **Wieder experimentell:** 6-GHz-Schalter und Online-Monitor.

### 2.3.2 – Meine smarte Welt, Fehlerkorrekturen

- **Neu:** Fehler melden und Rückmeldung im Fenster, mit Bild-Upload und Hinweis aufs Ticketsystem; Bereich „Meine smarte Welt“ in den Einstellungen der Karte.
- **Verbessert:** Die Liste der experimentellen Funktionen ist aufgeklappt; Kennzeichnung auch bei MAC-Filter.
- **Behoben:** Lange Gerätenamen drückten in der Mesh-Liste die Werte senkrecht zusammen.
- **Behoben (nicht an echter Anlage geprüft):** Geräte-Fotos konnten mit „HTTP 400“ scheitern, wenn der Upload in Teilen ankam.
- **Behoben:** FRITZ!Box 5690 Pro: Alle WLAN-Geräte erschienen als 6 GHz (#48).
- **Behoben:** Ein per WLAN verbundenes Gerät konnte als Switch erscheinen.
- **Verbessert:** Bei Tri-Band-Boxen stehen beide 5-GHz-Kanäle im Attribut `alle_kanaele` und im Reiter WLAN (#49).
- **Geprüft:** 6-GHz-Schalter, Steuerung, Online-Monitor, WLAN-Qualität, eigene Switches und Ports, Tracker-Muster, Repeater-Rate, feste IP ändern, ungenutzte Verbindungen, Zugangsprofile, CPU/RAM/Temperatur, Mesh-Neustart.

### 2.3.1 – 6 GHz schalten, Kennzeichnung experimenteller Funktionen

- **Neu (experimentell):** Schalter „WLAN 6 GHz“.
- **Verbessert:** Das Zeichen „Experimentell“ wird beim Darüberfahren (am Handy beim Antippen) zu ✓ und ✕. In den Einstellungen stehen ein Aufruf zur Rückmeldung und die Liste aller experimentellen Funktionen.
- **Behoben:** Auf Dreiband-Boxen konnte das 6-GHz-Modul als Gast-WLAN gelten.
- **Behoben:** Experimentelle Funktionen sind jetzt auch dort gekennzeichnet, wo sie auftauchen (z. B. CPU und RAM), ebenso in den Aktionsnamen.

### 2.3.0 – WLAN-Qualität, eigene Switches, Funkkanäle, Issues #40–#49

- **Neu (experimentell):** Reiter „WLAN“ mit Bewertung je Gerät; Sensoren „Funkkanal“ je Band (#49); eigene Switches und Port-Angaben (#46); Datenrate je Band als Attribut (#43).
- **Neu:** Rückmeldeknöpfe ✓/✕ an experimentellen Funktionen, „Rückmeldung geben“ und „Wunsch vorschlagen“ in der Karte; Version in der Kopfzeile und im Karteneditor.
- **Behoben:** 6-GHz-Geräte wurden als 2,4 GHz angezeigt (#48); abgebaute Repeater ließen sich nicht löschen (#45); die Mesh-Karte wurde in einem verborgenen Reiter nicht eingepasst.
- **Geändert:** Reiter (`show_tabs`) und Einstellungen (`show_controls`) sind in der Karte jetzt standardmäßig an. Eigene Werte in der Kartenkonfiguration gelten weiter.
- **Behoben:** Der Diagnose-Export schwärzt jetzt auch MAC-abgeleitete Mesh-Kennungen und Stationsnamen.

### 2.2.0 – Mesh-Zuordnung per Drag & Drop, Geräte-Fotos, CSV-Export und Issues #42–#44

**Integration**

- **Neu – Mesh-Zuordnung per Drag & Drop (Issue #41):** Im Tab *Mesh* gibt es einen Bearbeiten-Modus (nur Administratoren). Geräte, Switches und Repeater lassen sich auf eine andere Station ziehen; im Popup gibt es dieselbe Funktion als Auswahl, außerdem „Als Zwischenstation behandeln“ für Switches und kaskadierte FRITZ!Boxen. Gespeichert nur in Home Assistant, mit Schleifenschutz und „Alle zurücksetzen“. Neue Dienste `set_mesh_parent`, `set_mesh_hub`, `reset_mesh_topology`. Die automatische Erkennung bleibt wie in 2.1.2 (kaskadierte FRITZ!Boxen nur mit der experimentellen Option).
- **Neu – Geräte-Fotos:** Foto je Gerät hochladen oder am Smartphone mit der Kamera-App aufnehmen (`capture`, unter http und https); der Browser skaliert auf 320 px, der Server prüft, skaliert erneut und entfernt EXIF. Ohne Kamera-Unterstützung (Desktop) nur „Hochladen“.
- **Neu – Option „Netzwerkgeräte als Device Tracker“ (Muster, Issue #42):** Nur passende Geräte bekommen einen Device Tracker (`*`, `!`); leer = alle wie bisher, vorhandene Tracker bleiben.
- **Neu – Sensor „Verbindungsrate“ je Repeater (Issue #43):** Mbit/s zum Uplink, höchstens alle 5 Minuten aktualisiert (Mesh-Daten werden bis zu 300 s zwischengespeichert).
- **Behoben – Warnung zu `via_device` (Issue #44):** Die Geräte-Sensoren nutzen `via_device_id`.
- **Hinweis zu Issue #40:** Das Entfernen der Karte aus den Lovelace-Ressourcen beim Deaktivieren/Löschen kam schon mit 2.1.1; der Melder nutzte noch 2.0.2.

**Karte**

- **Behoben – CSV-Export bei Filter „Alle“:** Der Export enthielt nur aktive Geräte, wenn „Nicht verbundene Geräte ausblenden“ (`hide_inactive`) gesetzt war. Der Export ignoriert diese Einstellung jetzt und liefert alle Geräte des gewählten Filters. Die Ursache wurde nur mit dieser Einstellung nachgestellt; trat der Fehler bei Dir ohne sie auf, bitte melden.
- **Neu:** Bearbeiten-Modus mit Drag & Drop in der Mesh-Karte, Abschnitte „Mesh-Zuordnung“ und „Foto“ im Popup, Fotos als kleines Bild vor dem Namen.

**Hinweise zum Update:** Über HACS aktualisieren, Home Assistant neu starten, Browser-Cache leeren (Strg+F5).

**Bekannt:** Drag & Drop, Fotos und die Kamera sind an keiner echten FRITZ!Box, keinem echten Browser und keinem Smartphone geprüft (nur simulierte Daten, jsdom). Ob Issue #41 an Deiner Topologie damit gelöst ist, zeigt erst der Einsatz: die Anzeige lässt sich jetzt von Hand korrigieren, die automatische Erkennung ist nicht verbessert.

### 2.1.2 – Switch-Erkennung wie in 2.1.0, Kaskaden-Erkennung nur noch als Option

**Integration**

- **Behoben – Switch in der Mesh-Karte nicht mehr erkannt (nach 2.1.1):** Die Kaskaden-Regel aus 2.1.1 (Issue #41) galt immer und stufte jede per Kabel angeschlossene FRITZ!Box als Switch ein, auch reine Endgeräte; Switch-Liste und Verbindungen wichen dadurch von 2.1.0 ab. Sie ist jetzt nur noch aktiv, wenn die neue Option **„Kaskadierte FRITZ!Boxen als Zwischenstation erkennen (experimentell)“** eingeschaltet ist (Standard: aus). Ohne die Option verhält sich die Switch-Erkennung genau wie in 2.1.0, und Switches mit FRITZ!Box-Modell zeigen wieder das Switch-Symbol.
- **Neu – Option „Kaskadierte FRITZ!Boxen als Zwischenstation erkennen (experimentell)“:** Mit ihr zählt eine FRITZ!Box, die als eigener Router hinter einer anderen hängt, schon mit einer Kabelverbindung als Zwischenstation (Router-Symbol), wie in 2.1.1. Der Diagnose-Export meldet, ob die Option an ist (`cascade_enabled`).

**Hinweise zum Update:** Über HACS aktualisieren, Home Assistant neu starten, Browser-Cache leeren (Strg+F5). Wer die Kaskaden-Erkennung aus 2.1.1 weiter nutzen möchte, schaltet die Option unter Einstellungen → Geräte & Dienste → FRITZ!Box Netzwerk → Konfigurieren ein.

**Bekannt:** Mit ausgeschalteter Option liefern Switch-Erkennung und Verbindungen in nachgebauten Topologien dasselbe wie 2.1.0; an einer echten Box ist das nicht bestätigt, ob dein Switch wieder erkannt wird, zeigt erst der Test. Die Kaskaden-Erkennung bleibt ungeprüft. Issue #35 (Anmelde-Mails) bleibt offen, bis eine Rückmeldung zu 2.1.0 vorliegt.

### 2.1.1 – Karte nach dem Deaktivieren aufgeräumt, kaskadierte FRITZ!Boxen in der Mesh-Karte

**Integration**

- **Behoben – Fehler im Browser nach dem Deaktivieren (Issue #40):** Wird die (letzte) Box deaktiviert oder gelöscht, entfernt die Integration auch den Eintrag der Karte aus den Lovelace-Ressourcen. Vorher blieb er stehen, die Datei wurde nicht mehr ausgeliefert, und der Browser meldete bei jedem Laden „Failed to load Lovelace resource“. Ein Neuladen der Integration oder ein Neustart von Home Assistant ändert die Ressourcen nicht. Beim erneuten Aktivieren wird der Eintrag wieder angelegt. Im YAML-Modus bleibt alles unberührt.
- **Geändert – kaskadierte FRITZ!Boxen (Issue #41):** Eine FRITZ!Box, die als eigener Router hinter einer anderen hängt (kein Mesh-Gerät), gilt jetzt schon mit einer Kabelverbindung als Zwischenstation. Eine Kette Box → Box → Box erscheint damit als Kette in der Mesh-Karte (Symbol „Router“), statt dass das letzte Glied nur als Gerät in der LAN-Wolke der Vorgängerin steht. Wie Switches zählen diese Boxen nicht als Repeater (kein Einfluss auf „Alle neu starten“).

**Hinweise zum Update:** Über HACS aktualisieren, Home Assistant neu starten, Browser-Cache leeren (Strg+F5). Ein bereits vorhandener, veralteter Karteneintrag nach einem früheren Deaktivieren wird nicht automatisch gelöscht: unter Einstellungen → Dashboards → Ressourcen entfernen (oder die Integration einmal aktivieren und wieder deaktivieren).

**Bekannt:** Die Kaskaden-Erkennung ist eine Annahme und nur gegen eine nachgebaute Topologie geprüft, nicht an einer echten Kaskade; die Karte ist nicht in einem Browser getestet. Issue #35 (Anmelde-Mails) bleibt offen, bis eine Rückmeldung zu 2.1.0 vorliegt.

### 2.1.0 – IP-Änderung zurück, Netzwerkkarte mit Zoom, Switches in der Mesh-Karte, weniger Anmelde-Mails

**Integration**

- **Behoben – wiederholte „Änderungsnotiz – Anmeldung“ (Issue #35):** Die Web-Anmeldung an der Box wird jetzt wiederverwendet (bis 15 Minuten, vorher per `login_sid.lua` geprüft) und beim Entladen der Integration abgemeldet. Die Diagnose zeigt unter `web_sessions`, wie oft angemeldet bzw. wiederverwendet wurde.
- **Neu – Sensor „Externe IPv6“ (Issue #36):** öffentliche IPv6-Adresse der Box samt Präfix (Attribute) und Anzeige unter Internet in der Karte.
- **Neu – Switches im Mesh (Issue #37):** Knoten mit mehreren Kabelverbindungen in den Mesh-Daten (zweiter Switch, Reihenschaltung) werden als „Switch“ erkannt und in der Mesh-Karte als Kette gezeigt. Sie zählen nicht als Repeater (kein Einfluss auf „Alle neu starten“).

**Karte**

- **Behoben – IP ändern (Issue #38):** Die Zeile „Feste IP“ ist wieder für alle Geräte sichtbar; bei Geräten mit fester IP heißt der Knopf „Ändern“.
- **Behoben – Karte ohne Tabs/Einstellungen (Issue #39):** Neue Karten starten mit Tabs und Steuerungsleiste; bei ausgeschalteten Optionen weist ein schließbarer Hinweis auf die Bereiche hin (`show_more_hint: false` blendet ihn aus).
- **Neu – Zoom und Verschieben der Mesh-Karte** wie in der Zigbee2MQTT-Manager-Karte: Regler 15–300 %, Knöpfe Verkleinern/Vergrößern/Einpassen/100 %, Strg + Mausrad, Zwei-Finger-Zoom, Ziehen mit der Maus; der Zoom wird im Browser gemerkt.

**Hinweise zum Update:** Über HACS aktualisieren, Home Assistant neu starten, Browser-Cache leeren (Strg+F5).

**Bekannt:** IPv6-Adressen einzelner Geräte liefert die Box über TR-064 nicht; sie werden nicht angezeigt. Switch-Erkennung, Sitzungswiederverwendung und IPv6-Abruf sind nur gegen Simulationen geprüft, nicht an einer echten Box; die Karte ist nicht in einem Browser getestet.

### 2.0.3 – Herstellerliste wieder abrufbar, Sensor „Geräte gesamt“

**Integration**

- **Behoben – Herstellerliste aktualisieren (Issue #33):** Der Abruf der IEEE-Register brach mit „HTTP 418“ ab, weil `standards-oui.ieee.org` den Standard-User-Agent von Home Assistant abweist. Der Abruf sendet jetzt den eigenen User-Agent `fritzbox_netzwerk/<Version>` (wie schon die Versionsprüfung bei GitHub).
- **Neu – Sensor „Geräte gesamt“ (Issue #34):** Anzahl aller bekannten Geräte, aktiv und inaktiv – dieselbe Zahl wie „Geräte gesamt“ unter Heimnetz in der Karte.

**Hinweise zum Update:** Über HACS aktualisieren, Home Assistant neu starten, Browser-Cache leeren (Strg+F5).

**Bekannt:** Der Abruf mit dem neuen User-Agent ist nicht gegen den echten IEEE-Server geprüft; die Wirkung stützt sich auf die Messung im Issue (Standard-`curl` und `fritzbox_netzwerk/2.0.2` bekamen 200, der Home-Assistant-User-Agent 418).

### 2.0.2 – Titelzeile mit Icon und Down-/Upload, „Verloren“-Geräte, Ungenutzte IPs freigeben

Rückmeldungen und Ideen zu 2.0.1. **Geprüft:** die Anfrage des FRITZ!Box-Knopfes „Alle ungenutzten Verbindungen entfernen“ wurde an einer echten FRITZ!Box 5690 Pro (FRITZ!OS 8.40) im Browser **beobachtet und abgefangen** (nie abgesendet); die Logik („Verloren“, Zusammenfassung des Aufräumens) und die Karte laufen gegen Testdaten bzw. in einem simulierten Browser. **Nicht geprüft:** das tatsächliche Aufräumen an einer echten Box, die Verloren-Funktion in einem laufenden Home Assistant und die Darstellung des Icons in einem echten Browser.

**Karte**

- **Neu – Titelzeile:** Standardtitel jetzt **„FRITZ!Box Netzwerk“** (statt „Netzwerkgeräte“), davor das **Icon** der Integration, rechts daneben **Download ↓ und Upload ↑** der Box. Icon, Titel und Down-/Upload sind in der Oberfläche einzeln ein- und ausschaltbar (`show_icon`, `show_title`, `show_rates`). Das Icon (256 × 256 px) wird mit 28 px dargestellt; verkleinern musst du nichts. Der alte Standardtitel wird automatisch auf den neuen abgebildet, eigene Titel bleiben.
- **Behoben – abgeschnittene Namen (Mesh-Karte):** Gerätename und -typ in den Knoten wurden nach einer festen Zeichenzahl abgeschnitten („FR-Repeater-DG_Buer“). Die Knoten sind breiter, zu lange Zeilen werden gestaucht statt abgeschnitten, und erst bei sehr langen Namen steht „…“ – der volle Name erscheint dann als Tooltip.
- **Verbessert – Statische IP im Popup:** Meldet das Gerät eine feste IP (IP-Typ „fest“), entfällt die Zeile „Statische IP – Festlegen“. Eine nur in Home Assistant gesetzte Markierung „reserviert“ zählt nicht, weil die Box sie nicht kennt.
- **Neu – „Verloren“:** Filterknopf, Kennzeichen am Namen und Zeile im Popup; je Gerät „Offline-Status ignorieren“ (siehe unten).
- **Neu – Knopf „Ungenutzte IPs freigeben“** in der Werkzeugleiste (nur mit eingeschalteter Option, Ausführung erst beim zweiten Klick).

**Integration**

- **Neu – Option „Verloren“ nach (Tagen):** Standard 7, 0 = aus. Ein Gerät, das offline ist und länger nicht gesehen wurde, gilt als verloren. Neuer Sensor „Verlorene Geräte“ (nur bei eingeschalteter Funktion), neue Gerätefelder `lost`, `lost_days`, `lost_ignore`.
- **Neu – „Offline-Status ignorieren“ je Gerät** (Popup oder Dienst `set_device_note` mit `lost_ignore`).
- **Neu – Dienst `remove_unused_connections`** mit Vorschau (`dry_run`) und die Option „Ungenutzte Verbindungen entfernen erlauben (experimentell)“ (Standard aus). Nutzt `PUT /api/v0/generic/landevice` der Weboberfläche.
- **Neu – Marken-Bilder** werden unter `/fritzbox_netzwerk_brand/` ausgeliefert (für das Icon in der Titelzeile).

**Hinweise zum Update:** Über HACS aktualisieren, Home Assistant neu starten, Browser-Cache leeren (Strg+F5).

**Bekannt:** Das Aufräumen ist an keiner echten Box ausgeführt worden – die Anfrage wurde nur beobachtet. Auf älterem FRITZ!OS kann die Route fehlen; dann wird nichts geändert. Für eine bestehende feste Zuweisung gibt es kein „ändern/aufheben“ im Popup.

### 2.0.1 – Zugangsprofile mit echten Namen, Mesh-Karte mit Kaskade und Wolken, Name der FRITZ!Box

Fehlerbehebungen und Verbesserungen zu 2.0.0 nach Rückmeldungen. **Geprüft:** die Profilnamen und die Profilliste lesend an einer echten FRITZ!Box 5690 Pro (FRITZ!OS 8.40). **Nicht an einer echten FRITZ!Box oder in einem laufenden Home Assistant geprüft:** alles Übrige – die Mesh-Auswertung läuft nur gegen nachgebaute Topologien (mit den echten Klassen von `fritzconnection`), die Karte gegen Testdaten in einem simulierten Browser.

**Karte**

- **Behoben – Profilnamen im Dropdown (Rückmeldung):** Die Auswahl der Zugangsprofile zeigte `filtprof1`, `filtprof2` … statt der Namen. Jetzt stehen dort die Namen der Box („Standard“, „Gast“, „Unbeschränkt“ und deine eigenen Profile). Heißen zwei Profile gleich, steht die ID in Klammern dahinter.
- **Neu – Baumdarstellung (Reiter „Mesh“):** Repeater hinter einem Repeater (Kaskade) werden als Baum gezeichnet; an jeder Verbindung steht die Datenrate.
- **Behoben – Repeater an Repeater (Rückmeldung):** Alle Repeater erschienen, als hingen sie direkt an der FRITZ!Box. Lässt sich der Uplink eines Repeaters keinem Mitglied zuordnen, hängt die Karte ihn nach dem Namen seines Uplinks ein und erst danach an die Box.
- **Neu – Wolken je Station:** Unter der FRITZ!Box und unter jedem Repeater hängen Wolken mit den verbundenen Geräten, getrennt nach **WLAN** und **LAN** (plus „Sonstige“ ohne erkennbare Art). Geräte an einem **Switch** stehen in der LAN-Wolke der Station, an der der Switch hängt – die FRITZ!Box meldet Switches nicht einzeln.
- **Neu – Gesamtanzahl bei der FRITZ!Box:** Die Box zeigt „N Geräte gesamt“; im aufklappbaren Bereich steht „10 direkt · 15 gesamt“. Repeater in der Liste ihrer Station erscheinen mit „↳“.
- **Behoben – Name statt Modell:** Die FRITZ!Box erschien mit der Modellbezeichnung („FRITZ!Box 5530 Fiber“). Jetzt steht ihr Name aus dem Heimnetz (Eintrag der Box in der Geräteliste, sonst Name aus der Mesh-Topologie); das Modell steht darunter.
- **Behoben – Box nicht mit sich selbst verbunden:** Der eigene Eintrag der FRITZ!Box taucht nicht mehr in der Geräteliste ihrer eigenen Station auf.
- **Verbessert – Geschwindigkeiten:** Fehlt die aktuelle Datenrate (häufig bei Kabelverbindungen und manchen Repeatern), gilt die maximale Rate der Verbindung. Der Wert ist ungeprüft; ohne beide Angaben bleibt „—“.
- **Behoben – Profil im Geräte-Popup:** Im Abschnitt „Informationen“ stand die Profil-ID (`filtprof1`). Jetzt steht dort der Name („Standard“, „Gast“, „Unbeschränkt“; eigene Profile, sobald die Profilliste einmal geladen wurde). Ungeprüft an einer echten Box.
- Die Spalte und das Popup „Verbunden über“ zeigen den Namen der Station aus dem Mesh.

**Integration**

- **Behoben – Profilnamen und Profilliste (FRITZ!OS 8.40):** Die Namen wurden nur aus einem Attribut `data-name` gelesen, das die Box nicht liefert. Außerdem antwortet FRITZ!OS 8.40 auf die Seite `kidPro` nur noch mit der Übersicht – die Profilliste ließ sich dort gar nicht lesen. Jetzt werden die Namen aus der Geräteauswahl der Box (`edit_device`), aus dem Pfad `api/v0/generic/filter_profile` (dort haben die Standardprofile einen leeren Namen), aus `kidPro` und `kidLis` gelesen; für die drei festen Profile gelten zuletzt „Standard“ (`filtprof1`), „Gast“ (`filtprof2`) und „Unbeschränkt“ (`filtprof3`). An einer FRITZ!Box 5690 Pro (FRITZ!OS 8.40) lesend bestätigt.
- **Neu – Diagnose bei fehlenden Namen:** Findet sich nirgends ein Name, zeigt die Auswahl die ID, und das Protokoll enthält einmal je Start eine Warnung („Zugangsprofile ohne Namen“) mit einem kurzen Auszug der Seite `kidPro` (ohne Session-ID).
- **Behoben – kaskadierte Repeater:** Die Mesh-Auswertung ließ bisher alle Geräte mit mehreren aktiven Verbindungen aus – also genau die Repeater mit eigenen Geräten. Jetzt wird der Uplink jedes Geräts über den günstigsten Weg zur Hauptbox bestimmt: Verbindungen mit gemeldeter aktueller Datenrate zählen mehr als solche ohne, und Clients (Smartphones, PCs …) leiten nie weiter. So gewinnt eine zusätzliche, als verbunden markierte Verbindung zwischen Repeater und Hauptbox (etwa ein veralteter Eintrag ohne aktuelle Rate) nicht mehr gegen den echten Weg über einen anderen Repeater. Ob die Box solche Einträge tatsächlich meldet, ist ungeprüft. Auch Repeater bekommen „Verbunden über“ und eine Datenrate. Neue Attribute je Gerät: `via_id`, `link_type`, `mesh_id`; die Mesh-Mitglieder tragen `mesh_id`, `via_id`, `connected_via`, `link_mbit`, `link_type`.
- **Neu – Namens-Rückfall für Repeater:** Passt die MAC-Adresse eines Repeaters in der Geräteliste zu keiner Schnittstelle der Mesh-Topologie, wird er über seinen eindeutigen Namen zugeordnet. Bei mehrdeutigen Namen wird nichts geraten.
- **Neu – Diagnose-Export:** Zwei neue Abschnitte, `mesh_topology` (anonymisiert: Knoten mit Rolle, Modell, Abstand und Uplink, Verbindungen mit Art, Zustand und Rate) und `mesh_resolution` (wie die Karte jeden Repeater einordnet). Die Mesh-Kennungen `mesh_id` und `via_id` (aus der Geräte-MAC abgeleitet) werden im Export jetzt geschwärzt.
- **Behoben – Timeout bei `get_access_profile` (Rückmeldung zur 5530):** `Read timed out (read timeout=10)`. Das Gerät wird jetzt zuerst über die schlanke Geräteliste gesucht (derselbe Weg wie bei der festen IP-Adresse); die schweren Seiten der Weboberfläche (`netDev`, `edit_device`, `kidPro`) dürfen bis zu 40 Sekunden antworten. Ob das Timeout auf der 5530 damit verschwindet, ist ungeprüft.

**Hinweise zum Update:** Über HACS aktualisieren, Home Assistant neu starten, Browser-Cache leeren (Strg+F5).

**Bekannt:** In ihrer eigenen Geräteauswahl bietet die FRITZ!Box das Profil „Gast“ nicht an (an einem Gerät beobachtet); die Integration listet es trotzdem. Ob die Box die Zuweisung annimmt, ist ungeprüft – andernfalls erscheint die Meldung, dass das Profil nicht übernommen wurde. Wie die Box Geräte hinter einem Switch meldet, hängt vom FRITZ!OS ab; die Zuordnung zu einer Station ist ungeprüft. Bleibt die Mesh-Anzeige flach, bitte den Diagnose-Download des Eintrags (Menü ⋮ → „Diagnose herunterladen“) mit den Abschnitten `mesh_topology` und `mesh_resolution` mitschicken; darin stehen weder Namen noch Adressen.

### 2.0.0 – Online-Monitor und Mesh-Karte, FRITZ!Box-Infos mit Temperatur, Notification Center, Datenverbrauch je Gerät, statische IP über REST

Erste stabile Version der 2.0er-Reihe. Baut auf 1.9.1 auf und enthält alles aus den vorangegangenen Vorabversionen (Betas), die nicht mehr veröffentlicht sind. **Nicht an einer echten FRITZ!Box oder in einem laufenden Home Assistant geprüft** – nur gegen eine simulierte Box, synthetische Daten und die Karte im Headless-Browser. Die Datenformate von *Verbindungsdetails* und *Online-Monitor* wurden an einer FRITZ!Box 5690 Pro (FRITZ!OS 8.40) im Browser gelesen (nur lesend); der Aufbau der *Online-Zähler* ist unbekannt und wird tolerant gelesen.

**Karte**

- **Neu – Online-Monitor:** Die **größten Verbraucher** sind antippbar und öffnen das Popup des Geräts.
- **Neu – Mesh:** Antippen der FRITZ!Box oder eines Repeaters öffnet dessen Popup. „N Geräte“ klappt die Geräteliste des Knotens auf, jedes Gerät darin öffnet sein Popup. Lange Listen scrollen im Bereich, die Ansicht bleibt übersichtlich.
- **Neu – Einstellungen:** aufklappbare Bereiche **FRITZ!Box** (Modell, FRITZ!OS, IP-Adresse, Laufzeit, **Temperatur**, CPU- und RAM-Auslastung), **Internetverbindung** (Status, externe IP, Online-Dauer, Raten, Maximaltempo) und **Heimnetz** (Gerätezahlen, Mesh-Stand). Temperatur, CPU und RAM erscheinen nur mit der Option „CPU und RAM der Box lesen (experimentell)“; sonst steht dort ein Hinweis. Die Laufzeit liest die Integration per TR-064 (`DeviceInfo`); an einer echten Box ungeprüft.
- **Neu – Reiter „Online-Monitor“** (`mdi:chart-areaspline`): aktuelle Down-/Upload-Rate mit Verlauf, Auslastung nach Priorität, größte Verbraucher, **Verbindungsdetails** (Zugangsname und Passwort werden nie übernommen) und **Online-Zähler**. Erscheint nur mit eingeschalteter Datenverbrauchs-Erfassung.
- **Neu – Reiter „Mesh“** (`mdi:router-network`): Karte wie *Heimnetz → Mesh* der Box mit FRITZ!Box, Repeatern und den verbundenen Geräten samt Verbindungsrate. Erscheint nur mit mindestens einem Repeater.
- **Geändert:** Der Reiter „Steuerung“ heißt jetzt **„Einstellungen“** (Zahnrad, immer letzter Reiter); die App-Version steht dort als aufklappbarer Bereich.
- **Neu:** Filterknopf **VPN** (Geräte, die die Box als VPN kennzeichnet, und Einträge `VPN:<IP>`; ausblenden mit `filter_vpn: false`, Symbolfarbe `color_cat_vpn`).
- **Neu:** Spalte „Daten (7 Tage)“, Popup-Zeilen mit Tagesverlauf, CSV-Export in Byte (`show_traffic`).

**Integration**

- **Neu – Datenverbrauch je Gerät (experimentell, #26 teilweise):** Optionen „Datenverbrauch je Gerät erfassen“ und „Einheit der Messwerte des Online-Monitors“. Die Integration liest die Geräte-Datenraten des Online-Monitors (`api/v0/monitor/online/0`, ersatzweise weitere Pfade), rechnet sie zu Tages- und 7-Tage-Summen auf und speichert sie dauerhaft. Sensoren: *Datenverbrauch Status* (nennt den Grund, wenn Werte fehlen), *Datenverbrauch 7 Tage (alle Geräte)*, *Größter Datenverbraucher (7 Tage)* sowie je Gerät *Daten 7 Tage* und *Daten heute*. Werte sind Schätzungen; Einheit, Fensterlänge und Zuordnung sind ungeprüft. Diagnose: `traffic`, `traffic.online_extras`.
- **Neu – Notification Center (optional):** Meldungen *Verbindung zur FRITZ!Box verloren*, *Überwachtes Gerät offline* und *Neues Gerät im Netz* über den Ereignisbus, Texte in fünf Sprachen, zwei Schalter unter *Konfigurieren*. Ohne Notification Center bleibt alles unverändert. Siehe [Notification Center](#notification-center-optional).
- **Verbessert:** Die Update-Prüfung berücksichtigt bei einer installierten Beta oder einem Release Candidate auch Vorabversionen; wer eine fertige Version installiert hat, sieht weiterhin nur fertige Versionen.
- **Neu – Dokumentation:** Die README gibt es in fünf Sprachen (de, en, nl, fr, es) mit Sprachleiste und Screenshots.

**Behoben**

- **Mesh-Karte:** Repeater erschienen in der Geräteliste ihres Knotens als normale Geräte, weil die Karte das Kennzeichen `repeater` der Integration nicht kannte. Repeater zählen jetzt nur als Knoten.
- **IP-Adresse ändern:** `set_static_ip` und die Zeile „Statische IP“ in der Karte funktionierten nicht, weil die Formularfelder von `data.lua` nur angenommen waren. Die Integration schreibt jetzt über die REST-Route aus einem Drittprojekt für FRITZ!OS 8.25 (`PUT /api/v0/generic/landevice/landevice/<UID>`), liest das Ergebnis zurück, meldet eine verworfene Änderung als Fehler und stellt die frühere Zuweisung wieder her. Das Feld `ip` der Anfrage ist selbst im Drittprojekt ungeprüft.
- **#30:** `set_dns_settings` machte an einer FRITZ!Box 6591 Cable den IPv4-Wert rückgängig, weil eine IPv6-Adresse als Zeichenkette verglichen wurde (die Box kürzt `:0:` zu `::`). IP-Adressen werden jetzt als Adressen verglichen.
- **#31:** Geräte mit „immer die gleiche IPv4-Adresse zuweisen“ innerhalb des DHCP-Bereichs fehlten im Filter „Feste IP“. Die Integration liest die Reservierungen zusätzlich aus der Weboberfläche; ob dein FRITZ!OS das Kennzeichen liefert, ist ungeprüft (Diagnose: `reservations`).
- **#29 (wahrscheinliche Ursache):** Einträge ohne MAC-Adresse (z. B. WireGuard-Gegenstellen) wurden verworfen. Als VPN gekennzeichnete Gegenstellen mit IP-Adresse bleiben jetzt als `VPN:<IP>` erhalten.
- **#24 (eine mögliche Ursache):** „Getrennte Geräte ausblenden“ leerte auch die Ansichten „Inaktiv“ und „Lange offline“. Die Einstellung gilt nur noch für die gemischten Ansichten.

**Hinweise zum Update:** Über HACS aktualisieren, Home Assistant neu starten, Browser-Cache leeren (Strg+F5).

**Bekannt:** Ob die Online-Zähler auf deiner Box erkannt werden, zeigt sich erst im Test; falls nicht, hilft der Diagnose-Download. #26 (Datenvolumen je Gerät) bleibt eine Schätzung, TR-064 liefert es nicht.

### 1.9.1 – Gast-WLAN-Dienst wählbar, IPv6-DNS mit HTTP 400, erweiterte Diagnose

Baut auf 1.9.0 auf. **Nichts davon wurde an einer echten FRITZ!Box oder in einer laufenden Home-Assistant-Instanz
geprüft** – die Auswertungen laufen nur gegen synthetische Daten.

- **Neu (#20):** Option **„Gast-WLAN-Dienst“** (Automatisch, 1–4) in den Einstellungen. Die Karte gibt die bekannte
  Dienstnummer an `gast_wlan_info` weiter (Attribut `controls.guest_service`); Gast-WLAN-Schalter und QR-Code
  folgen derselben Nummer. Der Diagnose-Download nennt `wlan_service_bands`. Der Vorschlag aus dem Issue (fest
  Dienst 4) wurde nicht übernommen, weil das Gast-WLAN auf anderen Boxen auf Dienst 3 liegt.
- **Behoben (#30):** `set_dns_settings` rollte auf einer FRITZ!Box 6591 Cable den IPv4-Wert zurück, weil das
  Schreiben von `home_ipv6_dns` mit HTTP 400 antwortet, die Box den Wert aber übernimmt. Ein HTTP-Fehler beim
  IPv6-Schreiben gilt jetzt als geschrieben, wenn ein erneutes Lesen den gewünschten Wert zeigt (mit `hinweis`
  in der Antwort); sonst bleibt alles wie bisher. Ungeprüft an einer Box.
- **Behoben (#17):** Der **Kartentitel** sprang beim Löschen des letzten Buchstabens im Editor auf „Netzwerkgeräte“
  zurück. Ursache: Aktuelles Home Assistant meldet ein geleertes Textfeld als `undefined` statt als leeren Text; das
  wurde nicht als „bewusst geleert“ erkannt. Ein **leerer Titel ist jetzt erlaubt**: er bleibt leer, wird als leerer Text
  gespeichert und die Karte zeigt dann keine Überschrift. Eine neue Karte ohne Titel zeigt weiter „Netzwerkgeräte“.
  Im Browser-Test mit nachgestelltem Verhalten von Home Assistant geprüft, nicht in einem echten Dashboard.
- **Verbessert (#24):** Diagnose-Download und Debug-Protokoll nennen, wie viele Geräte die Box lieferte
  (`box_hosts`: `raw_total`, `raw_active`, `raw_without_mac`). **Die Ursache der verschwindenden Offline-Geräte ist
  nicht gefunden und nicht behoben.**
- **Dokumentation:** Fehlerbehebung zu #28 (HACS zeigt Updates erst nach „Informationen aktualisieren“) und #24;
  Hinweis zu VPN-Geräten (#29) unter „Bekannte Einschränkungen“.
- **Nicht umgesetzt:** #29 (VPN-Gegenstellen in der Geräteliste) – ohne Box oder Beispieldaten nicht prüfbar;
  #26 (Datenvolumen je Gerät) – über TR-064 nicht verfügbar; #28 liegt an HACS, nicht an der Integration.

### 1.9.0 – Mesh-Erkennung, Gast-WLAN-Dienst, Sammelmarkierung „reserviert“, Repeater-Anmeldung

Behebt die offenen GitHub-Issues, soweit sie sich ohne echte Box beheben ließen. **Nichts davon wurde an einer
echten FRITZ!Box oder in einer laufenden Home-Assistant-Instanz geprüft** – die Auswertungen laufen nur gegen
synthetische Daten (`tests/`).

- **Neu (#27):** Gruppierung der Liste nach **Mesh-Verbindung** (`group_by: mesh`) – über welche FRITZ!Box bzw.
  welchen Repeater ein Gerät verbunden ist.
- **Verbessert (Last):** Weniger Abfragen an die FRITZ!Box. Selten ändernde Angaben (Funkband je Gerät, Mesh-Topologie, externe IP, Leitungs-Sync-Raten) werden höchstens alle 5 Minuten neu geholt statt bei jeder Aktualisierung (rund 10–20 TR-064-Aufrufe weniger je Zyklus, je nach Ausstattung). Das kleinste Abfrageintervall ist jetzt 30 s (vorher 15 s); kleinere gespeicherte Werte werden auf 30 s angehoben. Die Wirkung ist nur berechnet, nicht an einer Box oder in Home Assistant gemessen.
- **Verbessert (Karte):** Die Liste wird höchstens alle `refresh_interval` Sekunden (Standard 15, `0` = sofort wie bisher) neu gezeichnet, wartet während des Scrollens/Bedienens und behält die Scrollposition – die Karte springt nicht mehr nach oben. Kleine Schwankungen der Verbindungsrate lösen keine Neuzeichnung mehr aus. Wirkung ungeprüft im Browser (nur Node-Test der Bremse).
- **Behoben (#21):** Das **Funkband** fehlte bei Geräten hinter einem Repeater (die WLAN-Liste der Box kennt sie
  nicht). Es wird jetzt zusätzlich aus der Mesh-Topologie gelesen (Name der Schnittstelle, z. B. `AP:5G:0`); ein Band
  aus der WLAN-Liste der Box hat Vorrang. Die Namensannahme ist ungeprüft.
- **Behoben (#16):** **Nicht alle Mesh-Repeater erkannt.** Neben dem Modellnamen zählt jetzt jedes Mesh-Mitglied laut
  Topologie (`is_meshed`); WLAN-Repeater werden über die MAC ihrer Schnittstellen zugeordnet. Die Abfrage der
  Topologie läuft jetzt auch, wenn nur meshfähige Geräte (statt eines erkannten Repeaters) in der Liste stehen.
- **Behoben (#20):** Der **Gast-WLAN-QR-Code** zeigte auf Boxen mit mehr als drei WLAN-Diensten ein Hauptnetz.
  Der Gast-Dienst wird jetzt erkannt (höchster Dienst ab 3 ohne Bandangabe, sonst wie bisher 3), der
  Gast-WLAN-Schalter folgt derselben Wahl; der Dienst `gast_wlan_info` nimmt optional `service` entgegen und
  liefert `dienst` zurück. Die Annahme „Gast meldet kein Band“ ist ungeprüft.
- **Behoben (#25):** **Repeater-Neustart** scheiterte bei Repeatern, die nur ein Kennwort ohne Benutzernamen haben:
  Nach einer abgelehnten Anmeldung wird mit leerem Benutzernamen erneut versucht.
- **Neu (#22, #23):** Dienst `fritzbox_netzwerk.mark_devices_reserved` markiert viele Geräte per IP-Muster als
  „reserviert“ (nur in Home Assistant). Grund: Die Box meldet Reservierungen **innerhalb** des DHCP-Bereichs über
  TR-064 nicht; solche Geräte erscheinen als „dynamisch“. Das ist kein Fehler der Integration, sondern eine Grenze der
  Schnittstelle – die Markierung bleibt Handarbeit.
- **Nicht behoben (#24):** *Offline-Geräte verschwinden.* Die Ursache ist im Code nicht zu finden. Neu im
  Diagnose-Download: Zahl aktiver und inaktiver Geräte; im Debug-Protokoll steht je Abruf die Zahl der Einträge.
- **Nicht umgesetzt (#26):** *Datenverbrauch je Gerät.* TR-064 liefert keine Verbrauchszahlen je Gerät.
- **Bereits behoben, Issue noch offen (#17):** Der Titel springt beim Löschen des letzten Buchstabens nicht mehr zurück
  (Fix seit 1.6.3); neuer Test `tests/test_card_editor_title.js`.
- Neue Tests unter `tests/`; Debug-Protokoll und Diagnose um Zähler erweitert.

### 1.8.0 – DNS-Einstellungen der FRITZ!Box lesen und ändern (experimentell)

- **Neu:** Dienst `fritzbox_netzwerk.get_dns_settings` liest die DNS-Einstellungen (Internet IPv4/IPv6, lokaler
  DNS im Heimnetz, DNS over TLS) und liefert sie als Antwort.
- **Neu:** Dienst `fritzbox_netzwerk.set_dns_settings` ändert Internet-DNS (v4/v6), lokalen DNS (v4/v6) und die
  Bekanntgabe des DNSv6-Servers per Router Advertisement. Nur nach Einschalten der neuen Option „DNS-Einstellungen
  der Box ändern (experimentell)“; mit `dry_run` gibt es eine Vorschau ohne Schreiben. Mit Adressprüfung,
  Nachkontrolle und Rückschreiben bei Abweichung; bei einer Zwei-Faktor-Anforderung der Box wird nichts geändert.
- **Grundlage:** REST-Schnittstelle der neuen Weboberfläche (`/api/v0/generic/dnscfg` und `ipv6`), nicht TR-064.
  Aufbau und Schreibweise an einer FRITZ!Box 5690 Pro gelesen; **das Schreiben ist an keiner echten Box geprüft.**
- **Neu (experimentell):** Dienst `fritzbox_netzwerk.set_static_ip` und Button „Statische IP“ im Geräte-Popup der
  Karte. Weist eine feste IPv4-Adresse zu, lehnt doppelt vergebene Adressen ab und weist auf den nötigen
  Neustart des Geräts hin. Option „Statische IP-Adresse setzen (experimentell)“, Vorschau mit `dry_run`.
  **Die Feldnamen der Weboberfläche sind angenommen und an keiner Box geprüft.**
- Übersetzungen (de/en/nl) für Optionen, Dienste und Karte; Tests gegen simulierte Boxen (47 Fälle).
- Die Karte ist sonst unverändert; DNS hat weiterhin keine Karten-Oberfläche.

### 1.7.1 – Neu-Anmeldung nicht mehr bei einer einzelnen abgelehnten Anmeldung

- **Behoben:** Home Assistant zeigte „Neu authentifizieren“, obwohl Benutzername und Kennwort unverändert waren. Ursache: Schon eine einzige kurzzeitig abgelehnte Anmeldung der FRITZ!Box (HTTP 401 / UPnP 606) beim Abruf der Geräteliste löste sofort die erneute Anmeldung aus. Jetzt werden erst drei abgelehnte Abrufe in Folge als echter Anmeldefehler gewertet; einzelne Ablehnungen werden als Warnung protokolliert und beim nächsten Abruf erneut versucht. Das gilt auch beim Start von Home Assistant. Ein erfolgreicher Abruf setzt den Zähler zurück.

### 1.7.0 – Kindersicherung, Versionsanzeige mit Update-Hinweis, Blueprints per Klick, Notizen, Herstellerliste, Gruppieren/CSV

**Kindersicherung (experimentell)**
- Zugangsprofile der AVM-Kindersicherung lesen und zuweisen: **im Geräte-Popup der Karte** und per
  Dienst (`list_access_profiles`, `get_access_profile`, `set_access_profile`), auch **zeitweise**
  (`minutes`, danach automatische Rückstellung, übersteht Neustarts). Option standardmäßig aus.
  Läuft über die Weboberfläche der Box (nicht TR-064) und ist an keiner Box geprüft, siehe
  [Kindersicherung](#kindersicherung-zugangsprofile).
- `set_internet_access` hat jetzt ebenfalls `minutes` (Sperre mit Frist).
- Skript-Blueprint „Zugangsprofil zeitweise wechseln“.

**Steuerungsseite der Karte**
- **Version der Integration** mit **farbig hervorgehobenem Update-Hinweis** daneben (tägliche
  Prüfung bei GitHub, abschaltbar), Warnung bei abweichender Kartenversion; Diagnose-Binärsensor
  „Update verfügbar“.

**Blueprints und Skript**
- Button „Blueprints installieren“ und Dienst `install_blueprints` richten die mitgelieferten
  Blueprints (3 Automationen, 1 Skript) mit einem Klick in Home Assistant ein; eigene Änderungen
  bleiben erhalten.

**Geräte und Hersteller**
- **Etikett, Notiz und „reserviert“-Markierung** je Gerät (Popup, Spalten, Suche, Dienst
  `set_device_note`), nur in Home Assistant gespeichert.
- **Herstellerliste aktualisieren** (`update_oui`, Button; IEEE MA-L, MA-M, MA-S) und **eigene
  Zuordnungen** (`oui_custom.txt`).
- **Netzwerkgeräte als eigene HA-Geräte** (Option) mit Hersteller und Verbunden-Status.

**Karte**
- **Gruppieren** (Status, Verbindung, Hersteller, Band, IP-Bereich, Etikett), **CSV-Export** und
  **gemerkte Ansicht**; neue Optionen im Karten-Editor (de/en/nl).

**Weiteres**
- **CPU-Auslastung, RAM-Auslastung und CPU-Temperatur** der Box (Option, experimentell).
- Mehrere Prüfungen auf GitHub (Tests, `ruff`, hassfest, HACS); `manifest.json` nach hassfest-Vorgabe
  sortiert.
- Weiterhin nicht möglich: ungenutzte Verbindungen löschen, Datenverbrauch je Gerät,
  WLAN-Band je Gerät zuweisen, DNS-Filterlisten.

### 1.6.3 – Gast-WLAN-QR-Code, Mesh-Verbindungsqualität, Auto-WoL, viele weitere Filter und Sensoren

- **Gast-WLAN-QR-Code** auf der Karte (SSID, Passwort zum Kopieren, QR-Code); die Zugangsdaten
  stehen nur in der Dienst-Antwort `gast_wlan_info`, nie in einem Sensor-Attribut.
- **Mesh:** Spalte „Verbunden über“ mit Verbindungsrate und Sensor „Schwächstes Gerät“.
- **Auto-WoL-Schalter** je Gerät (standardmäßig deaktiviert).
- **Zähler für eigene IP-Bereiche**, Sensoren je WLAN-Band (2,4/5/6 GHz), **DHCP-Auslastung** und
  **Adresskonflikt-Warnung**.
- **Karten-Filter „Neu (7 Tage)“ und „Lange offline“** (>30 Tage, mit Kopierknopf für Name+MAC).
- **MA-M/MA-S** der IEEE-Herstellerregister werden unterstützt.
- **Dienste mit `config_entry`** für mehrere FRITZ!Boxen, **Reconfigure-Flow**,
  **Diagnose-Download** und Reparaturhinweis bei Fernzugriff.
- Drittes Blueprint „Schalter zeitgesteuert ausschalten“.
- **Behoben:** Der Kartentitel sprang beim Löschen des letzten Buchstabens auf „Netzwerkgeräte“
  zurück.

### 1.6.2 – Fernzugriff, Externe IP/Online-Zeit, „Neues Gerät", Mesh-Repeater-Erkennung erweitert, drei Fehlerbehebungen

**Neu**

- **Zugriff auf eine entfernte FRITZ!Box** über MyFRITZ!/DynDNS (Pull Request von einem
  Mitwirkenden): Im Einrichtungsdialog lässt sich zusätzlich zur Adresse ein eigener
  HTTPS-Fernzugriffsport angeben und ein Fernzugriffsmodus aktivieren. Dieser erzwingt HTTPS
  und ergänzt automatisch den von AVM für den TR-064-Fernzugriff verlangten Pfadpräfix
  `/tr064` – auch vor SOAP-Aufrufen, damit die HTTP-Digest-Authentifizierung den
  tatsächlichen Anfragepfad signiert. Bestehende lokale Einrichtungen sind nicht betroffen
  und benötigen keine Migration. Details unter
  [Zugriff auf eine entfernte FRITZ!Box](#zugriff-auf-eine-entfernte-fritzbox) – dort auch
  ein wichtiger Hinweis zur Zertifikatsprüfung.
- **Externe IP, Online-Zeit und Verbindungsstatus** (`sensor.<name>_externe_ip`,
  `sensor.<name>_online_seit`, `binary_sensor.<name>_internet_verbunden`): Standard-TR-064,
  derselbe WAN-Dienst, der schon die Down-/Upload-Raten liefert – kein zusätzlicher
  SOAP-Aufruf für Boxen ohne diesen Dienst. Details unter [Sensoren](#sensoren).
- **Ereignis „Neues Gerät"** (`event.<name>_neues_gerat`): löst aus, sobald ein Gerät
  erstmals im Heimnetz auftaucht – Grundlage ist der ohnehin geführte „zuletzt gesehen"-
  Speicher, kein zusätzlicher Abruf. Beim ersten Start nach der Einrichtung wird bewusst
  nichts gemeldet, sonst wäre das komplette vorhandene Heimnetz „neu". Details unter
  [Ereignisse](#sensoren).
- **Ereignis „Externe IP geändert"** (`event.<name>_externe_ip_geandert`): löst mit alter
  und neuer Adresse aus, nicht beim ersten Abruf nach einem Neustart von Home Assistant
  (die vorherige Adresse ist dann nicht bekannt).

**Behoben**

- **Die Einrichtung zeigte „Unknown error", obwohl Benutzername, Kennwort und Berechtigung
  stimmten** – gemeldet für eine FRITZ!Box 5690 Pro. Ursache: Nach dem erfolgreichen Test der
  Geräteliste fragte die Einrichtung zusätzlich die Seriennummer ab
  (`DeviceInfo1`/`GetInfo`), nur als interne Kennung. Dieses Modell lehnt genau diese Abfrage
  mit HTTP 401 ab, was die Integration nicht abfing. Die Abfrage ist jetzt abgesichert;
  schlägt sie fehl, verwendet die Einrichtung stattdessen die Adresse als Kennung. Die
  Geräteliste selbst war nie betroffen, da deren eigener Test (`Hosts1`) schon vorher
  erfolgreich lief. Details unter [Fehlerbehebung](#fehlerbehebung).
- **Im Karten-Editor sprang der Titel beim Löschen des letzten Buchstabens zurück auf
  „Netzwerkgeräte"** – über die Facebook-Kommentare gemeldet. Ursache: Home Assistant
  entfernt ein leeres, optionales Textfeld beim Zwischenspeichern aus der Konfiguration; der
  Editor trug beim nächsten Aufruf dadurch wieder den Standardwert ein. Der Editor erkennt
  das jetzt und lässt das Feld leer. Details unter [Fehlerbehebung](#fehlerbehebung).
- **Eine zweite FRITZ!Box im Mesh (als WLAN-Repeater) wurde nicht als Repeater erkannt** –
  der Mesh-Sensor fehlte oder `mesh` blieb `null`, gemeldet für zwei unabhängige Setups
  (FRITZ!Box 7590 an einer 5690 Pro; zwei FRITZ!Box 7490 an einer 7490), beide per WLAN
  angebunden. Ursache: Die Erkennung prüfte nur, ob das von der Box gemeldete Modell
  „Repeater" enthält – eine FRITZ!Box, die selbst als Mesh-Repeater mitläuft, meldet aber
  ihren eigenen Modellnamen (z. B. „FRITZ!Box 7590"). Erkannt wird jetzt zusätzlich „FRITZ!Box"
  im Modell. Details unter [Fehlerbehebung](#fehlerbehebung) und
  [Bekannte Einschränkungen](#bekannte-einschränkungen).

Zur ebenfalls gemeldeten Beobachtung, dass der IP-Typ bei einigen Geräten (hauptsächlich
Shellys) als „dynamisch" statt „fest" angezeigt wird, obwohl sowohl in der FRITZ!Box als auch
am Gerät selbst eine feste IP eingetragen ist: Das ist keine Regression, sondern die bereits
seit 1.5.3 dokumentierte Grenze von TR-064 – eine Reservierung **innerhalb** des DHCP-Bereichs
meldet die FRITZ!Box nicht anders als eine normale DHCP-Zuweisung, siehe
[Fehlerbehebung](#fehlerbehebung). Kein Codefehler, der sich beheben ließe.

Ausgelöst durch mehrere Nutzerrückmeldungen aus den Facebook-Kommentaren und der Community
(401-Fehler mit genauer Protokollzeile, Karten-Editor, zwei unabhängige Mesh-Setups, IP-Typ
bei Shellys) sowie einen eingereichten Pull Request für den Fernzugriff. Die beiden neuen
Mesh-Fälle und der 401-Fehler konnten anhand der konkret mitgeteilten Modelle/
Protokollzeilen im Quelltext nachvollzogen werden; ein Test an einer echten FRITZ!Box 5690
Pro bzw. an den genannten Mesh-Aufbauten steht noch aus. Der Fernzugriffs-Pull-Request wurde
geprüft (Code-Review, enthaltene Regressionstests gegen die eingesetzte
`fritzconnection`-Version ausgeführt, `py_compile`/`pyflakes` sauber); ein eigener
Praxistest gegen eine entfernte FRITZ!Box über das offene Internet wurde hier nicht
durchgeführt – dieser stammt laut Einreichung vom Autor der Änderung.

### 1.6.1 – Umbenennen: Leerzeichen und Sonderzeichen im Namen funktionieren jetzt

**Behoben**

- **Umbenennen eines Geräts schlug mit `errorCode: 402 Invalid Args` fehl, sobald der Name ein
  Leerzeichen, einen Punkt oder ein Sonderzeichen (z. B. `!`) enthielt** – gemeldet über das neue
  Umbenennen-Feld im Detail-Popup (siehe 1.6.0). Ursache: Der Dienst
  `fritzbox_netzwerk.set_device_name` rief `X_AVM-DE_SetHostNameByMACAddress` auf. Das setzt laut
  AVMs TR-064-Beschreibung den technischen DNS-Hostnamen, für den nur `0-9A-Za-z` erlaubt sind –
  ein anderes Feld, als die Karte tatsächlich anzeigt und als `name_writeable` beschreibt
  (`X_AVM-DE_FriendlyName`, die „Bezeichnung"). Der Dienst nutzt jetzt stattdessen
  `X_AVM-DE_SetFriendlyNameByMAC` und ändert damit genau das Feld, das auch angezeigt wird; dort
  erlaubt AVM 1–64 Zeichen ohne bekannte Zeichenbeschränkung. Neue clientseitige Prüfung auf die
  64-Zeichen-Grenze (Eingabefeld im Popup begrenzt jetzt ebenfalls auf 64 Zeichen), und eine
  eigene Fehlermeldung, falls dem FRITZ!Box-Konto dafür die Berechtigung *App* fehlt. Details
  unter [Fehlerbehebung](#fehlerbehebung) und [`set_device_name`](#fritzbox_netzwerkset_device_name).

Ausgelöst durch eine Nutzerrückmeldung mit dem genauen Fehlertext. Nur die Karte war vom
eigentlichen Sonderzeichen-Fehler nicht betroffen – der Fehler kam aus der FRITZ!Box-Antwort auf
den Dienstaufruf; die Umbenennen-UI selbst (Stift, Eingabefeld, Speichern/Abbrechen) ist
unverändert aus 1.6.0.

Hinweis: Die Zeichen- und Längenangaben stammen aus AVMs offizieller TR-064-Beschreibung des
Hosts-Dienstes (Version 31, 2025-09-11); ein Test an einer echten FRITZ!Box mit den zuvor
gemeldeten Zeichen steht noch aus.

### 1.6.0 – IP-Filter, Hersteller, Feste-IP-Filter, Funkband, Umbenennen im Popup, sicherere Steuerung

**Neu**

- **IP-Filter mit Platzhaltern** (`ip_filter`, Editor: *IP-Filter*): `192.168.2.*` zeigt nur
  Geräte aus diesem Bereich, `?` steht für genau ein Zeichen, mehrere Muster werden durch
  Komma, Semikolon oder Leerzeichen getrennt, ein vorangestelltes `!` schließt aus. Mit
  mehreren Karten lässt sich das Netz so nach Bereichen aufteilen (Netzwerk, Drucker,
  Lichter …). Gilt auch im Suchfeld: Enthält der Suchbegriff `*` oder `?`, wird er als Muster
  gelesen. Details unter [IP-Filter](#ip-filter-das-netz-auf-mehrere-karten-verteilen).
- **Hersteller zur MAC-Adresse** aus einer mitgelieferten Liste (IEEE-OUI-Register, gut 38 000
  Einträge, kein Internetzugriff nötig). Neue Kartenspalte *Hersteller* (Standard aus), Zeile
  im Detail-Popup, durchsuchbar; zufällige „Private WLAN-Adressen" heißen *Zufällige MAC*.
  Details unter [Hersteller aus der MAC-Adresse](#hersteller-aus-der-mac-adresse).
- **Klick auf die MAC-Adresse kopiert sie** (Option `mac_click_copies`, Standard an).
- **Filterknopf „Feste IP"**: zeigt Geräte mit fester oder reservierter Adresse, aktive und
  inaktive (Standard an; `filter_fest: false` blendet ihn aus, auch als
  `default_filter: fest` verwendbar). Grenze: Reservierungen innerhalb des DHCP-Bereichs
  meldet die FRITZ!Box nicht, siehe [Feste IP](#feste-ip-reservierungen-anzeigen).
- **Funkband je WLAN-Gerät** (2,4 / 5 / 6 GHz): Kartenspalte *Funkband* (Standard aus,
  `show_band`), Zeile im Detail-Popup, sortier- und durchsuchbar. Neue Integrationsoption
  *WLAN-Band je Gerät erfassen* (Standard an). Nur Anzeige – ein Gerät einem Band zuzuweisen
  kann die FRITZ!Box nicht, siehe [Funkband](#funkband-24-oder-5-ghz).
- **Gerätenamen direkt im Detail-Popup ändern** – Stift-Symbol neben dem Namen (nur bei
  Geräten, die die FRITZ!Box als umbenennbar meldet), Eingabefeld mit Speichern/Abbrechen.
  Nutzt den bereits vorhandenen Dienst `fritzbox_netzwerk.set_device_name`. Details unter
  [Detail-Popup](#detail-popup).

**Behoben**

- **Kopieren der MAC-Adresse funktionierte nicht.** Die Karte nutzte ausschließlich
  `navigator.clipboard`, das Browser nur bei HTTPS oder `localhost` bereitstellen, und
  verschluckte den Fehler. Jetzt gibt es einen Rückfall über `document.execCommand("copy")`
  und eine sichtbare Rückmeldung (Haken bzw. Kreuz, Meldung in Home Assistant).
- **Pairing und Neuverbinden konnten mit einem einzigen, versehentlichen Klick ausgelöst
  werden** – anders als *Neustart* und *Alle neu starten*, die schon länger zwei Klicks
  verlangen. Ein Fehlklick auf *Pairing* öffnete kurz das WLAN für unbekannte Geräte, ein
  Fehlklick auf *Neuverbinden* trennte die Internetverbindung. Beide Buttons verlangen jetzt
  ebenfalls zwei Klicks: der erste färbt den Button und zeigt eine Rückfrage statt der
  Beschriftung, erst der zweite Klick innerhalb von 4 Sekunden löst tatsächlich aus. Damit
  verlangen alle vier eingreifenden Buttons der Steuerungsleiste (*Pairing*, *Neuverbinden*,
  *Neustart*, *Alle neu starten*) einheitlich zwei Klicks; der reine Ein/Aus-Chip
  *MAC-Filter* bleibt bewusst einklickig, damit sich ein laufendes Pairing im Ernstfall sofort
  beenden lässt. Details unter [Steuerungsleiste](#steuerungsleiste-und-kategorien-als-tabs).

**Nicht umgesetzt**

- *Alle ungenutzten Verbindungen entfernen*: Die FRITZ!Box bietet das nur in der
  Weboberfläche an, nicht über TR-064 – siehe [Bekannte Einschränkungen](#bekannte-einschränkungen).
- *DNS-Filterlisten (FRITZ!OS 8.40+) und eine Pi-hole-artige Ansicht*: Keine dokumentierte
  Schnittstelle gefunden, keine Statistik der Box.
- *Geräten ein WLAN-Band zuweisen* (TV nur 2,4 GHz, Handy nur 5 GHz): keine TR-064-Aktion
  dafür, laut Forenberichten auch keine Oberflächen-Einstellung. Nur die Anzeige ist
  umgesetzt.

Hinweis: Nur mit simulierten Daten getestet (Attrappen der FRITZ!Box, simulierter Browser via
jsdom), nicht an einer echten FRITZ!Box und nicht in einem echten Browser/Home Assistant.
Rückmeldungen bitte als GitHub-Issue.



**Behoben**

- **Der Button *Neu verbinden* meldete `UPnPError: errorCode: 707 errorDescription:
  DisconnectInProgress`** ([#12](https://github.com/Meine-smarte-Welt/fritzbox_netzwerk/issues/12)).
  707 heißt: Die FRITZ!Box trennt die Verbindung bereits – das ist kein Fehlschlag, sondern
  genau das, was der Button erreichen soll. Die Integration wertet 707 jetzt als Erfolg.
  Außerdem fragt sie vor dem Trennen ab, ob die Box per IP oder per PPP (DSL/PPPoE) online ist
  (`Layer3Forwarding1.GetDefaultConnectionService`), und spricht zuerst den Dienst dieser
  Verbindungsart an. Bisher kam immer zuerst `WANIPConnection1` dran – auch an DSL-Anschlüssen,
  bei denen die Verbindung über `WANPPPConnection1` läuft.
- **Meldet die Box 711 („ConnectionAlreadyTerminated“)**, ist die Verbindung schon getrennt;
  die Integration stößt dann mit `RequestConnection` den Neuaufbau an, statt einen Fehler zu zeigen.
- **IP-Typ stand bei fast allen Geräten auf „fest“.** Die Einordnung hing an der
  Lease-Restzeit, die viele FRITZ!OS-Versionen für alle Geräte mit 0 melden. Jetzt zählt die
  Angabe der Box: `DHCP` = *dynamisch*, `Static` = *fest*; zusätzlich gilt eine per DHCP
  vergebene Adresse außerhalb des DHCP-Bereichs der Box (Reservierung) als *fest*. Den Bereich
  liest die Integration mit der IP-Typ-Abfrage aus (`LANHostConfigManagement1.GetInfo`).
  Details unter [Fehlerbehebung](#fehlerbehebung).
- **Doppelte Auslösung verhindert.** Ein zweiter Druck auf *Neu verbinden* (oder eine parallele
  Automation), während die Neuverbindung läuft oder innerhalb von 30 Sekunden danach, wird
  ignoriert und im Protokoll vermerkt, statt die Box erneut anzusprechen.

**Hinweis zu HACS:** Die Meldung „Repository structure … is not compliant“ entsteht, wenn das
Repository in HACS als *Dashboard* statt als *Integration* eingetragen wurde – siehe
[Fehlerbehebung](#fehlerbehebung).

Hinweis: Die Auswertung der Fehlercodes folgt der UPnP-/TR-064-Spezifikation und wurde mit einer
simulierten FRITZ!Box geprüft, nicht an echter Hardware. Rückmeldungen bitte als GitHub-Issue.

### 1.5.2 – Mesh-Gruppe, MAC-Filter/Pairing, Repeater als Geräte, Reconnect-Fix

**Neu**

- **Mesh-Gruppe: FRITZ!Box und Repeater als eine Einheit.** Neuer Sensor `sensor.<name>_mesh`
  (Zahl der erreichbaren FRITZ!-Geräte, Attribute `gesamt`, `vollstaendig`, `members`) und in der
  Karte ein Rahmen „Mesh“ mit Online-Zähler und Status jedes Geräts. Details unter
  [Mesh](#mesh-fritzbox-und-repeater-als-gruppe).
- **Neu: „Alle FRITZ!-Geräte neu starten“.** Button `button.<name>_alle_fritz_gerate_neu_starten`,
  Dienst `fritzbox_netzwerk.reboot_mesh` und Button in der Karte (mit Zwei-Klick-Bestätigung).
  Erst die Repeater, dann die FRITZ!Box; ein fehlgeschlagener Repeater hält die übrigen nicht auf,
  offline Repeater werden übersprungen.
- **Neu: WLAN-MAC-Filter ein-/ausschalten.** Schalter `switch.<name>_mac_filter` (mit aktivierter
  *FRITZ!Box-Steuerung*) und Dienst `fritzbox_netzwerk.set_mac_filter`.
- **Neu: MAC-Filter temporär ausschalten – „Pairing“.** Button `button.<name>_pairing_starten` und
  Dienst `fritzbox_netzwerk.start_pairing` schalten den Filter für eine einstellbare Zeit aus und
  danach von selbst wieder ein. Neue Option *Pairing-Dauer* (Standard 5 min, 1–120).
  Ausfallsicher gebaut: Der Endzeitpunkt wird vor dem Ausschalten gespeichert, überlebt einen
  Neustart von Home Assistant, das Wiedereinschalten wird bei Fehlern jede Minute wiederholt,
  ein fehlgeschlagener Start wird zurückgenommen. In der Karte: MAC-Filter-Chip und
  Pairing-Button, während des Pairings „Pairing bis HH:MM“. Details unter
  [MAC-Filter und Pairing](#mac-filter-und-pairing).
- **Neu: Repeater als eigene Geräte.** Jeder AVM-Repeater bekommt ein eigenes Gerät (hängt an der
  FRITZ!Box) mit *Verbunden*-Status und – bei aktivierter FRITZ!Box-Steuerung – einem
  *Neustart*-Button, der den Repeater direkt über dessen TR-064 neu startet. Neue Option
  *Repeater als eigene Geräte anlegen* (standardmäßig an). Details unter
  [Repeater als eigene Geräte](#repeater-als-eigene-geräte).
- **Neu: Standardfilter der Karte ist jetzt *Aktiv*** (vorher *Alle*). Gilt für alle Karten, in
  denen `default_filter` nicht ausdrücklich gesetzt ist; wer weiter mit *Alle* starten möchte,
  wählt es im Editor oder setzt `default_filter: alle`.

**Behoben**

- **Der Button *Neu verbinden* schlug mit `UPnPError: errorCode: 606` fehl** (der *Neustart* ging
  dabei). Ursache: `FritzConnection.reconnect()` ruft den UPnP-Dienst `WANIPConn1` auf; diesen
  lehnen manche FRITZ!Boxen mit 606 („nicht autorisiert“) ab, obwohl das Konto berechtigt ist.
  Der bisherige Rückfall auf PPPoE griff nie, weil er nur bei einem *fehlenden* Dienst ansprang,
  nicht bei einem abgelehnten. Jetzt werden nacheinander die TR-064-Dienste `WANIPConnection1`
  und `WANPPPConnection1` (mit der Anmeldung der Integration) und erst danach die UPnP-Dienste
  versucht. Schlägt alles fehl, nennt die Meldung die Ursache und was zu prüfen ist. Alle
  Fehlermeldungen der Buttons sind jetzt übersetzt (de/en/nl).
- **Einheit „Geräte“ war nicht übersetzt.** Die drei Zähler-Sensoren trugen die Einheit fest auf
  Deutsch. Sie kommt jetzt aus den Übersetzungen: *Geräte* / *devices* / *apparaten*. Hinweis
  zur einmaligen Statistik-Meldung siehe [Fehlerbehebung](#fehlerbehebung).
- **Die Zeile *Anwesenheit* fehlte im Detail-Popup immer.** Die in 1.5.0 eingeführte Verlinkung
  zum `device_tracker` eines Geräts hat nie funktioniert: Home Assistants `ScannerEntity`
  überschreibt die `unique_id` fest mit der MAC-Adresse, das eigene `_attr_unique_id` der
  Integration (`<entry_id>_track_<mac>`) kam also nie in der Entitätsregistrierung an. Gesucht
  wurde aber genau danach – die Zuordnung blieb dadurch immer leer, und die Karte ließ die Zeile
  kommentarlos weg. Die Auflösung erfolgt jetzt über die MAC-Adresse (mit dem alten Schlüssel
  als Rückfallweg); die `unique_id` des Trackers wird zusätzlich explizit auf denselben Wert
  gesetzt, damit beide Wege übereinstimmen. Bestehende Tracker-Entitäten bleiben unverändert
  erhalten – es entstehen keine Duplikate.
- **Die Zeile *Anwesenheit* ist jetzt immer sichtbar** und sagt, was los ist, statt zu
  verschwinden: *zuhause* / *abwesend* (verlinkt auf die Entität), *Entität deaktiviert* (falls
  die Tracker-Entität in Home Assistant ausgeschaltet ist), *nicht aktiviert* (falls der Device
  Tracker in den Integrationseinstellungen gar nicht eingeschaltet ist – der Tooltip nennt den
  Weg dorthin) oder „—“, wenn es für dieses Gerät keinen Tracker gibt. Der angezeigte Zustand
  kommt jetzt aus der Tracker-Entität selbst, nicht mehr aus dem Aktiv-Status der FRITZ!Box.
- **Karte: automatische Sensor-Auswahl** beim Anlegen erkennt den Sammelsensor jetzt am Attribut
  `hosts` statt am Namen `…_gerate`; bei englischer oder niederländischer Home-Assistant-Sprache
  (`…_devices`, `…_apparaten`) wurde er bisher nicht gefunden.
- **Die Karte meldete sich in der Browser-Konsole weiterhin als 1.5.0.** Die Versionskennung in
  der Kartendatei war beim Release 1.5.1 nicht mitgezogen worden. Auf die Cache-Invalidierung
  hatte das keinen Einfluss – die läuft über den Parameter `?v=` an der Ressourcen-URL.

**Zur Warnung `The deprecated alias ScannerEntity was used from fritzbox_netzwerk`:** sie stammt
aus Version 1.5.0 und älter und ist seit 1.5.1 behoben (der Import erfolgt aus
`homeassistant.components.device_tracker`). Gegen den Quellcode von Home Assistant 2026.9.3
geprüft: weder Tracker noch übrige Module greifen auf einen veralteten Alias zu. Wer sie
weiterhin sieht, hat noch eine ältere Version geladen – bitte Version prüfen und Home Assistant
neu starten.

**Nicht an echter Hardware getestet.** MAC-Filter/Pairing, Repeater-Neustart und der
Sammel-Neustart wurden mit einer simulierten FRITZ!Box und Repeatern geprüft, nicht an echten
Geräten. Rückmeldungen bitte als GitHub-Issue.

### 1.5.1 – Deprecation-Warnung im Protokoll beseitigt

- **Behoben: Warnung `The deprecated alias ScannerEntity was used from fritzbox_netzwerk`.**
  Der Device Tracker importierte `ScannerEntity` aus
  `homeassistant.components.device_tracker.config_entry`. Seit Home Assistant 2026.6 ist das
  dort nur noch ein veralteter Alias (entfällt in HA Core 2027.6), der bei jedem Start eine
  Warnung ins Protokoll schreibt. Der Import erfolgt jetzt direkt aus
  `homeassistant.components.device_tracker` – diesen Pfad gibt es bereits seit Home Assistant
  2023.1, ältere Installationen sind also nicht betroffen. Rein funktional ändert sich nichts:
  Entitäten, entity_ids und Zustände der Tracker bleiben unverändert.
- **Vorsorglich mit umgestellt:** `EntityCategory` wird in `button.py` und `switch.py` jetzt aus
  `homeassistant.const` statt aus `homeassistant.helpers.entity` importiert. Das erzeugt heute
  noch keine Warnung, ist aber derselbe Fall – ein Alias am alten Ort.

### 1.5.0 – IP-Typ ehrlicher, kompakte Darstellung, Standardfilter

- **IP-Typ zeigt jetzt „fest" bzw. „dynamisch" statt „DHCP/statisch".** Die FRITZ!Box meldet
  auch eine dauerhaft zugewiesene IPv4 als „DHCP" – nur die Lease-Restzeit unterscheidet
  wirklich. Die Spalte klassifiziert daher anhand der Lease: aus dem Pool zugewiesen
  (Lease läuft ab) = *dynamisch*, sonst *fest*. Das ist die Angabe, die zählt.
- **Geräte ohne IP-Adresse** (einfache Switches, Powerline-Adapter, Mesh-Master) werden
  nicht mehr fälschlich als „statisch" angezeigt, sondern als „—".
- **Kompakter Modus** kürzt platzsparend: IP-Typ als „fest" / „dyn. 10", Tempo als „866 M" /
  „1 G" (die volle Angabe steht im Tooltip). Damit bleibt jede Zeile einzeilig.
- **Standardfilter wählbar.** Über *Standardfilter beim Laden* lässt sich festlegen, welcher
  Filter beim Laden oder Neuöffnen aktiv ist (z. B. „Aktiv"). Nach einem Refresh landet man
  nicht mehr zwangsläufig auf „Alle".
- **Device Tracker (optional).** In den Integrationseinstellungen aktivierbar: erzeugt pro
  Netzwerkgerät einen `device_tracker` (zuhause/abwesend) für Anwesenheit und Automationen.
  Neu auftauchende Geräte werden automatisch ergänzt. Standardmäßig aus, um bei großen Netzen
  nicht ungefragt viele Entitäten anzulegen.
- **FRITZ!Box-Steuerung (optional, experimentell).** In den Integrationseinstellungen
  aktivierbar: Schalter für die WLAN-Bänder (2,4 GHz, 5 GHz, Gast) sowie Buttons zum
  Neuverbinden (neue IP) und Neustarten der FRITZ!Box. Verfügbarkeit und Zuordnung der Bänder
  hängen vom Modell ab, daher experimentell; standardmäßig aus.
- **Steuerungsleiste in der Karte.** Über den Editor-Schalter *Steuerungsleiste anzeigen*
  blendet die Karte eine eigene Kategorie ein: Live-Download/-Upload sowie – wenn die
  FRITZ!Box-Steuerung aktiviert ist – die WLAN-Schalter und die Buttons Neuverbinden/Neustart
  (Neustart mit Zwei-Klick-Bestätigung).
- **Einzeln färbbare Kategorie-Symbole** (einheitlich mit *FRITZ!Box Anrufe*). Im Farbbereich
  des Editors lässt sich die Symbolfarbe jeder Kategorie (Alle, Aktiv, Inaktiv, Gast,
  Gesperrt, Update) getrennt einstellen. Die Chips sind wie bisher einzeln ein-/ausblendbar.
- **Tabs (Kategorien) in der Karte.** Über den Editor-Schalter *Kategorien als Tabs anzeigen*
  bekommt die Karte oben Reiter: **Netzwerk** und – wenn die Steuerungsleiste aktiviert ist –
  **Steuerung**. Die Reiter trennen sauber: *Netzwerk* zeigt ausschließlich Filterleiste,
  Suchfeld, Zusammenfassung und Geräteliste, *Steuerung* ausschließlich die Down/Up-Anzeige,
  die WLAN-Schalter und die Buttons Neuverbinden/Neustart. Es erscheint nichts doppelt. Der
  Steuerungs-Reiter wird nur angelegt, wenn es etwas zu steuern gibt. Sind die Tabs
  ausgeschaltet (Standard), erscheinen wie bisher beide Bereiche untereinander in einer
  einzigen Ansicht.
- **Device-Tracker im Detail-Popup.** Ist der Device Tracker aktiviert, zeigt das Popup eines
  Geräts eine Zeile *Anwesenheit* mit Link direkt zur Tracker-Entität – statt einer
  redundanten eigenen Übersichtsseite.

### 1.4.2 – Absturz bei ungewöhnlichen Geräte-Identifiern behoben

- **Behoben: Absturz beim Datenabruf** (`too many values to unpack (expected 2, got 3)`). Die
  Geräte-Zuordnung ging davon aus, dass Verbindungen und Identifier in der
  Home-Assistant-Geräteregistrierung immer 2-Tupel `(domain, id)` sind. Einige Integrationen
  (z. B. SunSpec/Fronius) legen ihre Identifier aber als 3-Tupel an, worauf das feste Entpacken
  abstürzte – und weil dabei die gesamte Aktualisierung scheiterte, funktionierte die
  Integration auf betroffenen Systemen gar nicht. Verbindungen und Identifier werden jetzt
  tolerant gegenüber abweichenden Tupellängen ausgewertet: Jedes enthaltene Textelement kommt
  als MAC-Kandidat in Frage, alles andere wird verworfen. Kein Absturz mehr.

### 1.4.1 – Absturz der Geräte-Zuordnung behoben, Editor übersetzt

- **Karten-Editor mehrsprachig.** Auch die Konfigurationsoberfläche der Karte (Feldnamen,
  Hilfetexte, Gruppentitel, Farbbereich) folgt jetzt der Home-Assistant-Sprache – Deutsch,
  Englisch und Niederländisch.
- **Behoben: Absturz beim Datenabruf** (`'str' object has no attribute 'connections'`). Die in
  1.4.0 geänderte Iteration der Geräteregistrierung funktionierte nur auf Home Assistant
  2026.9+, wo `for device in registry.devices` die Geräte-Einträge liefert. Auf älteren
  Versionen liefert dieselbe Iteration die Schlüssel (Strings), was zum Absturz führte – und
  weil dabei die gesamte Aktualisierung scheiterte, wurden **gar keine** Home-Assistant-Namen
  mehr zugeordnet. Die Iteration ist jetzt versionsübergreifend: Strings werden über die
  unterstützte Methode `async_get` aufgelöst. Kein Absturz, keine Deprecation-Warnung.

### 1.4.0 – Mehrsprachige Karte, robustere HA-Zuordnung

- **Verbindungs-Sensoren (Down/Up).** Vier neue Sensoren: aktuelle Download- und Upload-Rate
  (kB/s) sowie die maximalen Leitungs-Sync-Raten (Mbit/s). Fehlt der WAN-Dienst (Access-Point-
  Betrieb), bleiben die Sensoren „unbekannt", ohne die Geräteliste zu stören.

- **Karte mehrsprachig (Deutsch, Englisch, Niederländisch).** Alle Beschriftungen der Karte
  – Spaltentitel, Filter, Suchfeld, Zusammenfassung, Zellen und das Detail-Popup – folgen
  jetzt der in Home Assistant eingestellten Sprache. Im Editor lässt sich die Sprache über
  *Sprache der Karte* auch fest wählen.
- **HA-Geräte-Zuordnung robuster.** Die MAC-Adresse wird nun auch aus MAC-artigen Werten
  anderer Verbindungstypen und aus den Geräte-Identifiern gelesen, nicht nur aus Verbindungen
  vom Typ „mac". Die ungültige Null-MAC (00:00:…) wird ignoriert. Damit werden mehr Geräte
  zugeordnet, die ihre MAC an anderer Stelle hinterlegen.

  Grenze: Trägt eine Integration die MAC eines Geräts gar nicht in die Home-Assistant-
  Geräteregistrierung ein (bei manchen Matter-Geräten der Fall, die ihre MAC nur in den
  Matter-Diagnosedaten zeigen), kann es über diesen Weg nicht zugeordnet werden. Das liegt an
  der jeweiligen Quell-Integration. Home Assistant speichert die IP-Adresse nicht als
  Geräte-Kennung, daher ist eine Zuordnung über die IP nicht möglich.

### 1.3.1 – Installations-/Veröffentlichungsfix

- Kein funktionaler Unterschied zu 1.3.0. Diese Version stellt sicher, dass HACS die
  Integration sauber neu einliest (die Domain der Integration wird wieder korrekt erkannt).
  Falls HACS zuvor mit „custom_components/None/manifest.json" abbrach: Repository in HACS
  entfernen und erneut hinzufügen, dann 1.3.1 herunterladen.


### 1.3.0 – Verlinkter HA-Name, ausblendbare Filter, scrollbarer Datenbereich, Logo

- **HA-Gerätename verlinkt.** In der Spalte *Home Assistant* führt ein Klick auf den Namen
  direkt zum Gerät in Home Assistant. Zusammen mit dem Klick auf die IP (Weboberfläche)
  kommt man so ohne Umweg über das Detail-Popup ans Ziel.
- **Filter-Buttons einzeln ausblendbar.** Nicht benötigte Auswahl-Buttons (z. B. Gast,
  Gesperrt, Update) lassen sich im Editor einzeln abschalten.
- **Feststehender Kopf, scrollbarer Datenbereich.** Über *Sichtbare Zeilen, dann scrollen*
  lässt sich eine Zeilenzahl festlegen; darüber wird nur der Datenbereich gescrollt, während
  Titel, Auswahl und Tabellenüberschrift stehen bleiben.
- **Eigenes Logo.** Im Ordner `custom_components/fritzbox_netzwerk/brand/` liegt das
  Integrations-Logo (`icon.png`, `icon@2x.png`, `logo.png`, `logo@2x.png`) im Format von
  `home-assistant/brands`. Damit es in Home Assistant erscheint, müssen `icon.png` (256×256)
  und `icon@2x.png` (512×512) per Pull Request bei
  [home-assistant/brands](https://github.com/home-assistant/brands) unter
  `custom_integrations/fritzbox_netzwerk/` eingereicht werden.
- **Niederländische Übersetzung** ergänzt; die Integration spricht jetzt Deutsch, Englisch
  und Niederländisch.
- **Fehler behoben: Deprecation-Warnung im Protokoll.** Der Zugriff auf die
  Geräteregistrierung nutzte `registry.devices.values()`, was Home Assistant als veraltet
  markiert (Entfernung in 2027.9). Jetzt wird `registry.devices` direkt iteriert.
- **Fehler behoben: HA-Namen fehlten teils.** Deaktivierte Home-Assistant-Geräte wurden bei
  der MAC-Zuordnung übersprungen; dadurch blieb die HA-Spalte bei manchen Geräten leer,
  obwohl ein passendes HA-Gerät mit MAC vorhanden war. Solche Geräte werden jetzt
  berücksichtigt.

### 1.2.1 – Fehlerbehebungen

- **Große Netze (viele Geräte).** Die Karte hat den Tabellenkörper bei jeder
  Zustandsänderung in Home Assistant neu aufgebaut – bei rund 160 Geräten trieb das CPU und
  Speicher massiv nach oben und ließ den Browser einfrieren. Jetzt wird nur noch neu
  gezeichnet, wenn sich die Gerätedaten tatsächlich geändert haben.
- **500-Fehler beim Speichern der Integrationseinstellungen.** Der Options-Dialog nutzte
  gleichzeitig `OptionsFlowWithReload` und einen eigenen Update-Listener, was aktuelle
  Home-Assistant-Versionen mit einem Fehler quittieren. Der zusätzliche Listener wurde
  entfernt; das Neuladen übernimmt weiterhin `OptionsFlowWithReload`.

### 1.2.0 – Zuletzt online, Internetzugang schalten, Titel ausblendbar

- Neue Spalte **Zuletzt online** (standardmäßig aus). Die FRITZ!Box liefert diesen
  Zeitstempel nicht – die Integration schreibt ihn ab Installation selbst mit und speichert
  ihn dauerhaft, sodass er Neustarts übersteht. Anzeige relativ („vor 3 min", „gestern")
  bzw. als Datum, aktive Geräte zeigen „jetzt online".
- Neuer Dienst **`set_internet_access`** (MAC + an/aus) zum Sperren/Freigeben des
  Internetzugangs über TR-064, plus ein Schalter im Detail-Popup. Experimentell, da je nach
  FRITZ!OS/Modell verfügbar.
- **Titel ausblendbar** über den Editor-Schalter *Titel anzeigen* – praktisch für ein
  Popup oder eine kompakte Ansicht.

### 1.1.0 – Blättern statt Spalten verstecken

- Auf schmalen Karten werden **keine Spalten mehr versteckt**. Stattdessen wird die Tabelle
  waagerecht scrollbar – die zuvor auf dem Smartphone fehlende Spalte *Home Assistant* (und
  alle weiteren) ist damit wieder erreichbar.
- **Blätter-Pfeile** am linken und rechten Rand, zusätzlich zum Wischen mit dem Finger. Sie
  erscheinen nur, wenn in ihre Richtung noch etwas verborgen ist.
- **Statuspunkt und Gerätename bleiben beim Blättern stehen** (fixierte Spalten).
- Ersetzt das Kategorie-Wischen aus 1.0.0, das die eigentliche Ursache – ausgeblendete
  Spalten auf dem Telefon – nicht behob.
- Neue Schalter *Blätter-Pfeile bei breiter Tabelle* und *Gerätename beim Blättern
  festhalten* (der frühere *Wischen wechselt die Kategorie* entfällt).

### 1.0.0 – Erste stabile Version

- **Wischgeste** auf schmalen Karten: nach links oder rechts zwischen den Kategorien
  blättern (Smartphone)
- **Klick auf die IP-Adresse** öffnet die Weboberfläche des Geräts im Browser; im Popup
  zusätzlich der Knopf *Weboberfläche öffnen*
- Icons an die Schwester-Integration *FRITZ!Box Anrufe* angeglichen (Farben-Sektion
  `mdi:palette-outline`, Zurücksetzen `mdi:restore`, sowie die geteilten Symbole
  `mdi:close`, `mdi:check`, `mdi:chevron-down`, `mdi:table-column`)
- Neue Schalter: *Wischen wechselt die Kategorie*, *Klick auf die IP öffnet die
  Weboberfläche*, *Notfalls http://IP verwenden*

### 0.2.0 – Detail-Popup

- Klick oder Enter auf eine Zeile öffnet ein Popup mit allen Feldern des Geräts,
  einschließlich der MAC-Adresse, die auf schmalen Karten in der Tabelle ausgeblendet wird
- Kopier-Knöpfe für IP- und MAC-Adresse
- Aktionen im Popup: *In Home Assistant öffnen* und *Aufwecken (WoL)*
- Zeilen sind jetzt per Tastatur erreichbar (Tab, Enter)
- Neuer Schalter *Klick öffnet ein Detail-Popup* (Standard: an). Ist er aus, gilt wieder
  das bisherige Verhalten des Schalters *Klick öffnet das Home-Assistant-Gerät*

### 0.1.0 – Erstveröffentlichung

- Integration mit Einrichtungsdialog, erneuter Anmeldung und Options-Flow
- Sammelsensor mit vollständiger Geräteliste plus zwei Zähler-Sensoren
- Dashboard-Karte mit Sortierung, Suche, Filterleiste, zwölf Spalten und Farbeditor
- IP-Typ-Erfassung in eigenem, langsamerem Takt
- Dienste `set_device_name` und `wake_on_lan`

---

## Lizenz

MIT
