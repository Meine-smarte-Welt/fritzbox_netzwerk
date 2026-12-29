**🌍 Sprache · Language · Taal · Langue · Idioma**

| 🇩🇪 [Deutsch](README.md) | 🇬🇧 [English](README.en.md) | 🇳🇱 **Nederlands** | 🇫🇷 [Français](README.fr.md) | 🇪🇸 [Español](README.es.md) |
|:---:|:---:|:---:|:---:|:---:|

[![Abonneer op YouTube](https://img.shields.io/badge/YouTube-Abonneren-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1)
[![Facebook](https://img.shields.io/badge/Facebook-Volgen-1877F2?logo=facebook&logoColor=white)](https://www.facebook.com/meinesmartewelt)
[![Instagram](https://img.shields.io/badge/Instagram-Volgen-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/meinesmartewelt)
[![TikTok](https://img.shields.io/badge/TikTok-Volgen-000000?logo=tiktok&logoColor=white)](https://www.tiktok.com/@meinesmartewelt)
[![Blog](https://img.shields.io/badge/Blog-Lezen-3b6642)](https://meinesmartewelt.de)
[![Steunen](https://img.shields.io/badge/Steunen-Linktree-ed8c2a)](https://meinesmartewelt.de/linktree)

# FRITZ!Box Netzwerk

Een Home Assistant-integratie die alle apparaten in het FRITZ!Box-thuisnetwerk als sorteerbare tabel op het dashboard zet – met IP-adres, MAC-adres, verbindingstype en de bijbehorende Home Assistant-apparaatnaam.

![Version](https://img.shields.io/badge/Version-2.5.1-blue)
![HACS](https://img.shields.io/badge/HACS-Custom-orange)

📺 **Video en handleiding voor de netwerkkaart (Duits):** [meinesmartewelt.de – FRITZ!Box Netzwerk voor Home Assistant](https://meinesmartewelt.de/fritzbox-netzwerk-home-assistant/)

> Dit is de Nederlandse uitgave. De Duitse [README.md](README.md) is het hoofdbestand en bevat de volledige kaartreferentie, het hoofdstuk probleemoplossing en de complete versiegeschiedenis. Onderdelen met „alleen Duits” zijn nog niet vertaald.

---

## Inhoud

- [Screenshots](#screenshots)
- [Functies](#functies)
- [Vereisten](#vereisten)
- [Installatie](#installatie)
- [Instellen](#instellen)
- [Instellingen](#instellingen)
- [Notification Center (optioneel)](#notification-center-optioneel)
- [Sensoren](#sensoren)
- [Gebeurtenissen](#gebeurtenissen)
- [Mesh en repeaters](#mesh-en-repeaters)
- [MAC-filter en pairing](#mac-filter-en-pairing)
- [Ouderlijk toezicht: toegangsprofielen](#ouderlijk-toezicht-toegangsprofielen)
- [CPU en RAM van de box](#cpu-en-ram-van-de-box)
- [DNS-instellingen](#dns-instellingen)
- [Statisch IP-adres](#statisch-ip-adres)
- [De dashboardkaart](#de-dashboardkaart)
- [Services](#services)
- [Blueprints](#blueprints)
- [Versieweergave en updatemelding](#versieweergave-en-updatemelding)
- [Talen](#talen)
- [Beveiliging](#beveiliging)
- [Bekende beperkingen](#bekende-beperkingen)
- [Probleemoplossing](#probleemoplossing)
- [Bestandsintegriteit](#bestandsintegriteit)
- [Ontwikkeling en tests](#ontwikkeling-en-tests)
- [Versiegeschiedenis](#versiegeschiedenis)
- [Licentie](#licentie)

---

## Screenshots

<p align="center"><img src="docs/images/banner.png" alt="FRITZ!Box Netzwerk" width="360"></p>

**Tab „Netwerk”** – alle apparaten als sorteerbare tabel met filterbalk (Actief, Inactief, Gast, Geblokkeerd, Update, Vast IP, VPN, Nieuw, Lang offline), IP- en MAC-adres, fabrikant, verbinding, koppeling naar het Home Assistant-apparaat, label en notitie.

![Tab Netwerk: apparatenlijst met filterbalk](docs/images/netzwerk.png)

**Tab „Online-monitor”** – actuele download- en uploadsnelheid met verloop, belasting per prioriteit en de grootste verbruikers. Tikken op een verbruiker opent de popup van het apparaat.

![Tab Online-monitor](docs/images/online-monitor.png)

**Detail-popup** – hier voor de FRITZ!Box: naam, IP- en MAC-adres, status, IP-type, internettoegang, filterprofiel, firmware-update, kenmerken en laatst online, plus de knoppen *Webinterface openen* en *Internet blokkeren*.

<img src="docs/images/geraete-popup.png" alt="Detail-popup van een apparaat" width="320">

**Tab „Instellingen”** – wifi-schakelaars, QR-code, MAC-filter, opnieuw verbinden, herstart, mesh-groep met online-teller en uitklapbare onderdelen (app-versie, FRITZ!Box met temperatuur, internetverbinding, thuisnetwerk).

![Tab Instellingen](docs/images/einstellungen.png)

Meer in de video en handleiding (Duits): [meinesmartewelt.de – FRITZ!Box Netzwerk voor Home Assistant](https://meinesmartewelt.de/fritzbox-netzwerk-home-assistant/).

---

## Functies

- Alle bekende netwerkapparaten van de FRITZ!Box als **één** tabel op het dashboard
- **Sorteerbaar** door op een kolomkop te klikken, ook met het toetsenbord; **zoeken** op naam, IP, MAC, model en Home Assistant-naam
- **Filterbalk**: Alle, Actief, Inactief, Gast, Geblokkeerd, Update, Vast IP, VPN – elke knop afzonderlijk te verbergen
- **Reserveringen van de box** (sinds 2.0.0, op geen enkele box getest): apparaten met „Dit netwerkapparaat altijd hetzelfde IPv4-adres geven” worden uit de webinterface gelezen en als vast geteld
- **VPN-apparaten** (sinds 2.0.0, ongetest): gesprekspartners die de box met VPN-markering maar zonder MAC-adres meldt, verdwijnen niet meer uit de lijst; de filterknop **VPN** (`filter_vpn: false` verbergt hem) toont alleen deze apparaten
- **README in vijf talen** (Duits, Engels, Nederlands, Frans, Spaans)
- **Wifi-band** (2,4 / 5 GHz), **fabrikant bij het MAC-adres** (meegeleverde lijst, geen internet nodig), **MAC met één klik kopiëren**
- **IP-filter met jokertekens** (`192.168.2.*`) om een groot netwerk over meerdere kaarten te verdelen
- **Detailvenster** per apparaat met alle velden, Wake-on-LAN, naam wijzigen, label/notitie/„gereserveerd”-markering en een sprong naar het Home Assistant-apparaat
- **Laatst gezien**, **internettoegang schakelen** (gecontroleerd sinds 2.3.6), **IP-type** (vast of dynamisch)
- **Verbindingssensoren** (download-/uploadsnelheid, lijnsnelheid, extern IP, online-tijd, verbindingsstatus) en **gebeurtenissen** („nieuw apparaat”, „extern IP gewijzigd”)
- **Meshgroep**: FRITZ!Box en repeaters als één eenheid, knop „Alle FRITZ!-apparaten herstarten”
- **Meshtoewijzing met slepen (sinds 2.2.0):** apparaten, switches en gecascadeerde repeaters/FRITZ!Boxen in de meshkaart aan een ander station hangen – alleen in Home Assistant opgeslagen. **Apparaatfoto's (sinds 2.2.0):** foto per apparaat uploaden of met de telefooncamera maken; verkleind tot 320 px.
- **Wifi-MAC-filter** aan/uit en tijdelijk vrijgeven („pairing”)
- **Ouderlijk toezicht**: toegangsprofielen per apparaat wisselen, ook tijdelijk
- **DNS-instellingen** van de box (sinds 1.8.0): lezen en wijzigen
- **Statisch IP-adres** per apparaat (sinds 1.8.0, gecontroleerd sinds 2.3.6): toewijzen met controle op dubbele adressen, knop in het detailvenster
- **Versieweergave en updatemelding** op de besturingspagina van de kaart
- Volledig instelbaar via de interface incl. **vrij te kiezen kleuren**, drie talen (de, en, nl)

De kaart wordt met de integratie meegeleverd en automatisch als Lovelace-resource geregistreerd.

---

## Vereisten

- Home Assistant 2024.11 of nieuwer
- Een FRITZ!Box met **„Toegang voor toepassingen toestaan”** ingeschakeld (Thuisnetwerk → Netwerk → Netwerkinstellingen)
- Een FRITZ!Box-gebruiker met het recht **„FRITZ!Box-instellingen”**

---

## Installatie

### Via HACS (aanbevolen)

1. HACS → Integraties → menu rechtsboven → **Aangepaste repositories**
2. Voeg `https://github.com/Meine-smarte-Welt/fritzbox_netzwerk` toe als categorie *Integratie*
3. Installeer „FRITZ!Box Netzwerk”
4. Herstart Home Assistant

**Voorlopige versies (bèta, release candidate):** HACS toont ze alleen als je bij het downloaden **„Bètaversies tonen”** inschakelt. Met een geïnstalleerde bèta wijst de versieweergave in de kaart ook op nieuwere bèta's.

### Handmatig

Kopieer de map `custom_components/fritzbox_netzwerk` naar de map `config` van Home Assistant en herstart.

---

## Instellen

Instellingen → Apparaten & diensten → **Integratie toevoegen** → „FRITZ!Box Netzwerk”.

| Veld | Betekenis |
| --- | --- |
| Adres | Hostnaam of IP-adres, meestal `fritz.box` |
| Gebruikersnaam | FRITZ!Box-gebruiker met het recht „FRITZ!Box-instellingen” |
| Wachtwoord | Het bijbehorende wachtwoord |
| Versleutelde verbinding | HTTPS in plaats van HTTP naar de FRITZ!Box |
| Poort | `0` gebruikt de standaardpoorten; of vul een eigen poort in |
| Toegang op afstand via MyFRITZ!/HTTPS | Gebruikt HTTPS en het TR-064-padvoorvoegsel `/tr064` |

De gegevens worden direct gecontroleerd (bereikbaar, aanmelding geldig, hosts-service bruikbaar). Mislukt een van de drie, dan noemt het dialoogvenster de concrete oorzaak.

Voor toegang op afstand vul je het MyFRITZ!- of DynDNS-adres **zonder protocol, poort en pad** in, vul je de HTTPS-poort apart in en schakel je „Toegang op afstand via MyFRITZ!/HTTPS” in. **Let op:** `fritzconnection` controleert het TLS-certificaat niet; via het open internet is een VPN naar de eigen FRITZ!Box de veiligere keuze (details in de Duitse README).

---

## Instellingen

Via *Configureren* bij de integratie:

| Instelling | Standaard | Betekenis |
| --- | --- | --- |
| Ophaalinterval | 60 s | Hoe vaak de apparatenlijst wordt opgehaald (30–3600 s) |
| IP-type vastleggen | aan | Of DHCP/statisch wordt bepaald |
| Interval IP-type | 15 min | Cyclus van de IP-typebepaling |
| Wifi-band per apparaat vastleggen | aan | Leest per wifi-netwerk de verbonden apparaten, zodat de kaart de band kan tonen |
| Apparaattrackers aanmaken | uit | Eén `device_tracker` per netwerkapparaat |
| Repeaters als eigen apparaten aanmaken | aan | Eén Home Assistant-apparaat per AVM-repeater, meshsensor, knop „Alles herstarten” |
| FRITZ!Box-besturing | uit | Wifi-schakelaar, MAC-filterschakelaar, pairingknop, knoppen voor opnieuw verbinden/herstarten |
| Gast-wifi-service (sinds 1.9.1) | Automatisch | Nummer (1–4) van de wifi-service van de box die het gastnetwerk is. „Automatisch” herkent hem zelf; alleen wijzigen als gastschakelaar of QR-code het verkeerde netwerk tonen |
| Dagelijks op nieuwe versie controleren | aan | Vraagt eenmaal per dag bij GitHub naar de nieuwste versie; er worden geen gegevens over jou of de box verzonden |
| Toegangsprofielen van ouderlijk toezicht besturen | uit | Schakelt de services en de profielkeuze in het detailvenster in |
| DNS-instellingen van de box wijzigen | uit | Staat `set_dns_settings` toe te schrijven; lezen en voorvertoning werken altijd |
| Statisch IP-adres instellen | uit | Staat `set_static_ip` en de kaartknop toe te schrijven; de voorvertoning (`dry_run`) werkt altijd |
| CPU en RAM van de box lezen | uit | Drie sensoren uit de webinterface van de box |
| Netwerkapparaten als eigen apparaten aanmaken | uit | Eén HA-apparaat per geselecteerd apparaat, selectie via patroon |
| Meldingen naar het Notification Center sturen (sinds 2.0.0) | aan | Hoofdschakelaar voor de optionele koppeling, zie [Notification Center](#notification-center-optioneel) |
| Te verzenden soorten meldingen (sinds 2.0.0) | alle | Welke soorten meldingen naar het Notification Center gaan (verbinding verbroken, bewaakt apparaat offline, nieuw apparaat) |
| Pairingduur | 5 min | Hoe lang het MAC-filter bij pairing uit blijft (1–120 min) |
| „Verloren” na (dagen) (sinds 2.0.2) | 7 | Een apparaat dat offline is en al langer dan dit aantal dagen niet is gezien, geldt als „verloren” (filter, markering, sensor). 0 = uit. Per apparaat in de pop-up uit te zetten met „Offline-status negeren” |
| Ongebruikte verbindingen verwijderen toestaan (sinds 2.0.2) | uit | Schakelt de service `remove_unused_connections` en de knop „Ongebruikte IP's vrijgeven” in de kaart vrij |
| Gecascadeerde FRITZ!Boxen als tussenstation herkennen (sinds 2.1.2, gecontroleerd sinds 2.3.6) | uit | Een FRITZ!Box die via een kabel achter een andere hangt telt in de meshkaart als tussenstation met één kabelverbinding (routersymbool). Niet getest; zonder de optie werkt de switchherkenning zoals in 2.1.0 |
| Device trackers voor netwerkapparaten (patroon, sinds 2.2.0) | leeg = alle | Zoals bij „Netwerkapparaten als apparaten”: alleen apparaten die bij het patroon passen (IP, MAC, naam, hostnaam, label; `*` jokerteken, `!` sluit uit) krijgen een device tracker. Bestaande trackers blijven (issue #42). |

---

## Sensoren

| Sensor | Status | Doel |
| --- | --- | --- |
| `sensor.<name>_gerate` | Aantal verbonden apparaten | Bevat de volledige apparatenlijst in het attribuut `hosts`; gegevensbron van de kaart |
| `sensor.<name>_gerate_mit_update` | Aantal | Automatisering „nieuwe firmware beschikbaar” |
| `sensor.<name>_gerate_gesamt` | Aantal | Alle bekende apparaten (actief en inactief) – hetzelfde getal als „Apparaten totaal“ onder Thuisnetwerk in de kaart (sinds 2.0.3) |
| `sensor.<name>_gesperrte_gerate` | Aantal | Bewaking van ouderlijk toezicht |
| `sensor.<name>_download` / `_upload` | kB/s | Actuele overdrachtssnelheid |
| `sensor.<name>_mesh` | Aantal online | Bereikbare FRITZ!-apparaten (box + repeaters); alleen met repeaters |
| `sensor.<name>_download_leitungsrate` / `_upload_leitungsrate` | Mbit/s | Maximale lijnsnelheid (sync) |
| `sensor.<name>_externe_ip` | IPv4-adres | Actueel publiek IP |
| `sensor.<name>_externe_ipv6` | IPv6-adres | Openbaar IPv6-adres van de box; attributen `prefix`, `prefix_length` (sinds 2.1.0) |
| `sensor.<name>_online_seit` | Tijdstempel | Sinds wanneer de verbinding actief is |
| `sensor.<name>_download_diesen_monat` | Datahoeveelheid (GB) | Internetdownload in de lopende maand, uit de TR-064-tellers van de box; attributen `monat`, `vollstaendig`, `vormonat`, `vormonat_bytes` (gecontroleerd sinds 2.3.7) |
| `sensor.<name>_upload_diesen_monat` | Datahoeveelheid (GB) | Upload in de lopende maand, zoals hierboven (sinds 2.3.6) |
| `binary_sensor.<name>_internet_verbunden` | Verbonden/Niet verbonden | Is de box online? |

Ontbreekt de WAN-service (bijv. als de box alleen als access point draait), dan blijven deze sensoren „onbekend” zonder de apparatenlijst te beïnvloeden. Het attribuut `hosts` is van de recorder uitgesloten.

## Gebeurtenissen

Sinds 1.6.2: „nieuw apparaat” bij het eerste verschijnen in het thuisnetwerk en „extern IP gewijzigd”, bruikbaar in automatiseringen zonder extra TR-064-aanroepen.

---

## Mesh en repeaters

De FRITZ!Box en de AVM-repeaters vormen samen het mesh. De integratie behandelt ze als **één groep**: repeaters verschijnen als eigen apparaten onder de box, er is een online-teller en de knop „Alle FRITZ!-apparaten herstarten” (eerst repeaters, de box als laatste). Sinds 1.6.3 toont de kaart bij „Verbonden via” welke meshbuur een apparaat gebruikt, met de verbindingssnelheid. Geen signaalsterkte in dBm (de meshlijst levert die niet). Sinds 1.9.0 geldt een apparaat ook als repeater als de mesh-topologie van de box het als meshlid vermeldt, wordt de wifi-band van apparaten achter een repeater uit de naam van de mesh-interface gelezen (beide aannames niet op echte hardware getest), worden repeaters met alleen een wachtwoord (zonder gebruikersnaam) opnieuw met een lege gebruikersnaam geprobeerd en kan de lijst op mesh-verbinding worden gegroepeerd (`group_by: mesh`). Details: Duitse README.

## Meshtoewijzing en apparaatfoto's (sinds 2.2.0)

**Meshtoewijzing.** Wordt de topologie niet goed herkend (een switch, een gecascadeerde FRITZ!Box), stel je haar zelf in op de meshkaart. Alleen **in Home Assistant** opgeslagen; de FRITZ!Box wordt niet gewijzigd.

- **Bewerken (alleen beheerders):** open het tabblad *Mesh* en tik op **„Toewijzing bewerken”**. Sleep repeaters, switches en apparaten naar een ander station (box, repeater, switch), in de tekening of in de lijsten. Mogelijke doelen krijgen een gestippelde rand, het doel onder de aanwijzer wordt groen. Op een telefoon: kort ingedrukt houden en dan slepen. **„Klaar”** beëindigt de modus.
- **Zonder slepen:** het apparaatpopup heeft een sectie **„Mesh-toewijzing”** met een keuzelijst „Hangt aan station” (standaard „Automatisch”).
- **Tussenstation:** **„Als tussenstation behandelen”** maakt van een apparaat (switch, gecascadeerde FRITZ!Box) een station waaronder andere apparaten kunnen hangen (issue #41). Automatische herkenning van gecascadeerde FRITZ!Boxen blijft een experimentele optie.
- **Lusbeveiliging:** een station kan niet onder zichzelf of een eigen kind worden gehangen.
- **Resetten:** „Automatisch” reset één apparaat, **„Alles resetten”** alle handmatige toewijzingen. Handmatige zijn gemarkeerd met „handmatig”.
- **Services:** `set_mesh_parent`, `set_mesh_hub`, `reset_mesh_topology` (alleen beheerders).

**Apparaatfoto's.** Het apparaatpopup heeft een sectie **„Foto”** (uploaden/verwijderen alleen voor beheerders). De browser verkleint de afbeelding tot maximaal 320 px (langste zijde) en stuurt een JPEG; de server codeert opnieuw en verwijdert EXIF/GPS. Op Android en iOS/iPadOS is er ook een knop **„Camera”** die de camera-app van het apparaat opent (`<input type="file" capture>`) – dat werkt via **http en https**, omdat de pagina zelf geen cameratoegang nodig heeft. Op desktop is er alleen **„Uploaden”**. Opslag: `<config>/fritzbox_netzwerk/images/<entry_id>/<mac>.jpg`.

> **Teststatus:** apparaatfoto's getest sinds 2.3.3, handmatige mesh-toewijzing sinds 2.3.4 (feedback uit de community). Camera en slepen via touch zijn niet apart bevestigd.

## Nieuw in 2.3.0: wifi-kwaliteit, eigen switches, radiokanalen

De teststatus van elke functie staat in [EXPERIMENTELL.md](EXPERIMENTELL.md) (Duits).

- **Wifi-kwaliteit (tab „Wifi“):** een score van 0 tot 100 per actief wifi-apparaat op signaalsterkte en datasnelheid (alleen datasnelheid als de box geen signaal meldt), waarden per band, tips en een schema per station. Integratie-optie *Wifi-kwaliteit en radiokanalen* (standaard aan), kaartoptie `show_wlan`.
- **Radiokanalen (#49):** per band een diagnosesensor met het huidige kanaal. Geen storingsbronnen en geen knop om te verversen.
- **Eigen switches en poorten (#46):** voeg switches zonder IP-adres toe in de kaart (*Instellingen → Eigen switches*), sleep er in de tab *Mesh* apparaten onder en noteer poorten in de popup. Nieuwe services `add_mesh_switch`, `remove_mesh_switch`, `set_mesh_port` (beheerders, alleen in Home Assistant opgeslagen).
- **Verweesde apparaten (#45):** verwijderde repeaters en inactieve netwerkapparaten kun je nu op hun apparaatpagina verwijderen. Er wordt niets automatisch verwijderd.
- **Snelheid per band (#43):** de repeatersensor heeft het attribuut `raten_je_band` als de box meerdere banden meldt.

---

## Feedback en privacy

Feedback en wensen: **https://feedback.meinesmartewelt.de/**.

De kaart verstuurt **niets uit zichzelf**. ✕, *Feedback geven* en *Wens voorstellen* openen die pagina in een venster; ze wordt pas na je klik geladen (de server ziet dan je IP-adres, zoals bij elk paginabezoek). In het adres staan soort, project, versie, functie en Home Assistant-versie; je tekst en maximaal drie afbeeldingen gaan pas bij het versturen mee. Bij ✓ toont een venster eerst wat wordt verzonden. De kaart stuurt geen apparaatnamen, IP- of MAC-adressen mee; voer die niet in en controleer je schermafbeeldingen. Daarnaast vraagt de integratie eenmaal per dag bij GitHub naar de nieuwste versie (uitschakelbaar).

**Persoonlijke hulp:** [mijn tickets](https://meinesmartewelt.de/meine-tickets)

**Meine smarte Welt** – volgen steunt mijn werk: [YouTube](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1) · [Facebook](https://www.facebook.com/meinesmartewelt) · [Instagram](https://www.instagram.com/meinesmartewelt) · [TikTok](https://www.tiktok.com/@meinesmartewelt) · [GitHub](https://github.com/meine-smarte-welt) · [Blog](https://meinesmartewelt.de) · [Steunen](https://meinesmartewelt.de/linktree)

---

## DNS-filter en WLAN-omgeving (sinds 2.5.0)

**DNS-filter.** Toont en bedient het DNS-filter van de FRITZ!Box: aan/uit, filterlijsten en domeinuitzonderingen. Vereist de optie om de DNS-instellingen te wijzigen. Services `get_dns_filter` en `change_dns_filter` (alleen beheerders).

**WLAN-omgeving en storingsbronnen (#49).** `get_wlan_environment` geeft de netwerken in de buurt en storingsbronnen van de laatste zoekactie; `scan_wlan_environment` (`confirm: true`) start een nieuwe. **Alle WLAN-verbindingen vallen kort weg.**

## MAC-filter en pairing

Met *FRITZ!Box-besturing* ingeschakeld krijg je `switch.<name>_mac_filter` (permanent aan/uit) en `button.<name>_pairing_starten` (filter voor de ingestelde tijd uit, daarna **automatisch weer aan**). De services `set_mac_filter` en `start_pairing` doen hetzelfde vanuit automatiseringen.

## Ouderlijk toezicht: toegangsprofielen

De integratie **wisselt tussen bestaande toegangsprofielen** (Internet → Filters → Toegangsprofielen); aanmaken en bewerken doe je nog steeds in de FRITZ!Box. Schakel de optie in en gebruik de rij **Toegangsprofiel** in het detailvenster of de services `list_access_profiles`, `get_access_profile`, `set_access_profile`. Met een aantal minuten geldt het profiel maar zo lang, daarna wordt het vorige hersteld. De rij is te verbergen met `show_parental: false`. Gebruikt de ongedocumenteerde webinterface, geen TR-064.

## CPU en RAM van de box

De optie „CPU en RAM van de box lezen” (standaard uit) maakt drie sensoren aan: CPU-belasting, RAM-belasting, CPU-temperatuur. Ze komen uit de webinterfacepagina `ecoStat`, niet uit TR-064; getest sinds 2.3.2 – vergelijk bij twijfel met Systeem → Energiemonitor.

De waarden – ook de **temperatuur** – verschijnen bovendien in de kaart op de tab *Instellingen* in het uitklapbare onderdeel *FRITZ!Box*. Staat de optie uit, dan staat daar een hint in plaats van de waarden.

---

## Dataverbruik per apparaat

Optie “Dataverbruik per apparaat vastleggen” (standaard uit). Ze beantwoordt **welk apparaat de afgelopen week hoeveel data heeft overgedragen**, om apparaten te vinden die te veel met internet praten of het wifi overbelasten (verzoek uit #26).

**Werking:** TR-064 levert geen verbruikscijfers per apparaat. De integratie leest daarom de **Online Monitor** van de box (webinterface, ongedocumenteerde REST-API `api/v0/monitor/…`), die per apparaat een **datasnelheid** levert, en telt die in de tijd op tot dag- en 7-dagentotalen (download en upload apart). De waarden zijn **schattingen**, geen tellerstanden van de box.

**Voorwaarden en grenzen:**
- In de FRITZ!Box moet per apparaat **“Internetdatasnelheden opslaan”** aan staan (Thuisnetwerk → Netwerk → apparaat → details; “Afzonderlijke apparaten” in de Online Monitor, FRITZ!OS 7.90/8.0 of nieuwer). Apparaten zonder deze instelling verschijnen niet.
- Tellen begint zodra de optie aan staat; de box levert geen waarden uit het verleden. Een volledige week duurt 7 dagen.
- De totalen staan in de opslag van Home Assistant (8 dagen). Als Home Assistant of het ophalen tijdelijk uitvalt, ontbreekt die tijd in de totalen (diagnose telt de gaten onder `traffic.stats`).
- **Eenheid alleen op plausibiliteit gecontroleerd:** byte per seconde; op een FRITZ!Box 5690 Pro (FRITZ!OS 8.40) past de ordegrootte bij de tellers van de box, een exacte vergelijking ontbreekt nog. Kloppen de cijfers niet, zet dan “Eenheid van de waarden van de online-monitor” op bit per seconde. De diagnose toont onder `traffic.shape.sample_values` ruwe voorbeeldwaarden om met de Online Monitor van de box te vergelijken.

**Sensoren:** De optie maakt *Dataverbruik status* (diagnose; toont „Gegevens beschikbaar”, „Wacht op metingen”, „Geen gegevensbron gekoppeld”, „Geen passende metingen” of „Fout bij ophalen”, de reden staat in de attributen), *Dataverbruik 7 dagen (alle apparaten)* en *Grootste dataverbruiker (7 dagen)* (apparaatnaam, top-vijf in de attributen). Elk apparaat met waarden krijgt ook *<apparaat> Daten 7 Tage* en *<apparaat> Daten heute* (eenheid byte, weergave in GB; download, upload en dagverloop als attributen). Apparaatsensoren verschijnen pas zodra er waarden zijn. **Zie je niets, kijk dan eerst naar de statussensor.**

**In de kaart:** kolom **Data (7 dagen)** met balk (klik op de kop om op de grootste verbruiker te sorteren); de popup toont “Data (7 dagen)” met download/upload, “Data vandaag” en een dagverloop. De kolom verschijnt alleen als er waarden zijn; verbergen met `show_traffic: false`. De CSV-export bevat de 7-dagenwaarde in byte.

---

## DNS-instellingen

Sinds 1.8.0 leest de integratie de DNS-instellingen van de FRITZ!Box en kan ze – alleen na het inschakelen van de optie – wijzigen.

| Plek in de FRITZ!Box | Serviceveld |
| --- | --- |
| Internet → Accountgegevens → DNS-server (IPv4) | `internet_ipv4_custom`, `internet_ipv4_dns1`, `internet_ipv4_dns2` |
| Internet → Accountgegevens → DNS-server (IPv6) | `internet_ipv6_custom`, `internet_ipv6_dns1`, `internet_ipv6_dns2` |
| Thuisnetwerk → Netwerk → Netwerkinstellingen → Uitgebreid → IPv4 | `home_ipv4_dns` |
| Thuisnetwerk → Netwerk → Netwerkinstellingen → Uitgebreid → IPv6 | `home_ipv6_dns`, `home_ipv6_advertise` |

- `fritzbox_netzwerk.get_dns_settings` leest alleen en geeft de waarden als antwoord terug.
- `fritzbox_netzwerk.set_dns_settings` wijzigt alleen de opgegeven velden. Adressen worden gecontroleerd, de box wordt eerst gelezen, na het schrijven gecontroleerd en bij afwijking wordt de vorige toestand hersteld. Vraagt de box om een tweefactorbevestiging, dan wordt niets gewijzigd.
- `dry_run: true` toont wat er zou veranderen en werkt ook zonder de optie.

**Teststatus (eerlijk):** de opbouw van de antwoorden `dnscfg` en `ipv6`, de aanmelding en de schrijfwijze zijn op een FRITZ!Box 5690 Pro alleen **gelezen**. **Schrijven is op geen enkele echte box getest.** De REST-interface (`/api/v0/generic/…`) is niet gedocumenteerd door AVM, geen TR-064 en kan met FRITZ!OS veranderen. Verkeerde DNS-servers kunnen de naamresolutie in het hele thuisnetwerk verstoren – noteer eerst de waarden.

Sinds 2.3.3 gelden de DNS-instellingen als getest (feedback uit de community).

## Statisch IP-adres

Sinds 1.8.0 kan de integratie een apparaat een vast IPv4-adres toewijzen – dit komt overeen met *Thuisnetwerk → Netwerk → apparaat bewerken → „Dit netwerkapparaat altijd hetzelfde IPv4-adres geven”*. Schakel de optie „Statisch IP-adres instellen” in.

- **Service:** `fritzbox_netzwerk.set_static_ip` met `mac`, `ip` en optioneel `dry_run: true` (voorvertoning, werkt ook zonder de optie).
- **Knop in de kaart:** in het detailvenster de rij „Statisch IP” → *Instellen* → adres invullen → *Controleren* (alleen controle) of *Toepassen*. Te verbergen met `show_static_ip: false`.
- **Geen dubbele adressen:** het verzoek wordt geweigerd als het adres van een ander actief, vast of als „gereserveerd” gemarkeerd apparaat is, het adres van de box zelf is, buiten het thuisnetwerk valt, een netwerk-/broadcastadres is of geen geldig apparaatadres. Een offline apparaat met hetzelfde adres en een adres binnen het DHCP-bereik geven alleen een waarschuwing.
- **Herstart nodig:** het nieuwe adres geldt pas nadat het apparaat is herstart of opnieuw met het netwerk is verbonden.
- **Vangnet:** na het schrijven wordt de toestand opnieuw gelezen (`query.lua`, anders REST of `edit_device`). Is de toewijzing daarna niet actief, dan meldt de service een fout en herstelt – als ze eerder actief was – de vorige toestand. Alleen HTTP 200 geldt niet als succes. Kan de toestand niet worden teruggelezen, dan staat in het antwoord `geprueft: false` met een opmerking.
- **Tweefactorbevestiging:** vraagt de box om bevestiging, dan wordt niets gewijzigd. Een gebruiker met extra bevestiging kan ertoe leiden dat de box wijzigingen zonder melding negeert – gebruik voor de integratie een gebruiker zonder die bevestiging.

**Schrijfweg (sinds 2.0.0):** via de REST-interface van de webinterface, zoals een extern project die voor FRITZ!OS 8.25 beschrijft (`jvejmelka/fritzbox-static-lease`): `PUT /api/v0/generic/landevice/landevice/<UID>` met `{"static_dhcp": "1"}`; het gewenste adres komt als `"ip"` erbij. Tot 1.9.x gebruikte de integratie formuliervelden van `data.lua` die slechts *aangenomen* waren en die de box niet accepteerde – het wijzigen van het adres werkte niet. De oude weg is nu alleen nog een terugvaloptie als de box het REST-verzoek met een HTTP-fout beantwoordt (oudere FRITZ!OS).

**Teststatus (eerlijk):** de controle op dubbele adressen en de hele schrijfstroom zijn met tests tegen een **gesimuleerde** box gedekt. Op een **echte** FRITZ!Box **niet** getest: het veld `ip` van het REST-verzoek is zelfs in het externe project ongetest, de veldnamen van de terugvaloptie zijn aangenomen. Veel boxen blijven het oude adres melden tot het apparaat opnieuw verbindt – de service wijst daarop. Werkt het bij jou niet, open dan een issue met de foutmelding en de diagnose-download.

---

## Notification Center (optioneel)

De integratie kan meldingen naar het **Notification Center** sturen – een aparte, eveneens
optionele „Meine smarte Welt”-integratie die meldingen verzamelt, op urgentie sorteert en aflevert. **Zonder geïnstalleerd
Notification Center gebeurt er niets:** geen fout, geen extra logregel, geen extra aanvraag bij de FRITZ!Box.

De integratie meldt via de Home Assistant-gebeurtenisbus (geen MQTT, geen broker). De teksten stuurt zij eenmalig bij het
aanmelden in vijf talen (de, en, nl, fr, es); het Notification Center kiest de weergavetaal. Bij het opstarten meldt zij
alleen de **beginsituatie** (zichtbaar, zonder push), daarna alleen statuswijzigingen – geen herhalingen.

| Soort melding | Urgentie | Treedt op als … | Sluit zich |
| --- | --- | --- | --- |
| Verbinding met FRITZ!Box verbroken | Waarschuwing | een aanvraag bij de box mislukt (dan worden ook de entiteiten „niet beschikbaar”) | bij de volgende geslaagde aanvraag |
| Bewaakt apparaat offline | Info | een bewaakt apparaat in de apparatenlijst niet meer actief is | zodra het weer actief is |
| Nieuw apparaat in het netwerk | Info | een apparaat voor het eerst in het thuisnetwerk verschijnt (dezelfde trigger als de gebeurtenisentiteit „Nieuw apparaat”) | eenmalige melding, blijft tot bevestiging in het Notification Center |

**Bewaakt** zijn precies de apparaten waarvoor de integratie al een „Verbonden”-status aanmaakt: repeaters (instelling
„Repeaters als eigen apparaten aanmaken”) en de via IP-patroon gekozen netwerkapparaten (instelling „Netwerkapparaten als
eigen apparaten aanmaken”). Alle andere apparaten melden alleen „Nieuw apparaat”.

**Instellen** onder *Configureren*: een hoofdschakelaar „Meldingen naar het Notification Center sturen” en een keuze
„Te verzenden soorten meldingen” (op urgentie gesorteerd). Uit betekent: er wordt niets verzonden en het Notification
Center sluit al open meldingen van die soort. Een wijziging laadt de integratie opnieuw, net als elke andere instelling.
De schakelaars bestaan **alleen in dit dialoogvenster**, niet in de dashboardkaart.

**Wat in de meldingen staat:** de apparaatnaam (bij „Nieuw apparaat” ook het IP-adres), verder niets – geen
inloggegevens, geen fabrikant- of verbindingsgegevens. Het MAC-adres dient als technische identificatie zodat een melding
later weer gesloten kan worden; het staat in de gebeurtenis, niet in de meldingstekst. Noch namen noch adressen komen in
het logboek of de diagnose-download; de download toont alleen de schakelaarstand en hoeveel meldingen per soort sinds de
start zijn verzonden.

**Grenzen:**

- Er is bewust **geen eigen vertraging** en geen nieuwe drempel: meldt de box een bewaakt apparaat in één aanvraag als
  inactief, dan ontstaat de melding en sluit zij bij de volgende aanvraag waarin het weer actief is. Vind je dat te
  onrustig, schakel dan de soort „Bewaakt apparaat offline” uit.
- „Nieuw apparaat” meldt een apparaat dat verscheen terwijl Home Assistant uit was na het opstarten als beginsituatie
  (zichtbaar, zonder push). Direct na het instellen meldt het – zoals de gebeurtenisentiteit – niets.
- Mislukt het inloggen herhaaldelijk en vraagt Home Assistant daarom om opnieuw in te loggen, dan is dat geen melding
  „verbinding verbroken”; daarvoor toont Home Assistant zelf een melding.
- **Teststatus:** alleen getest tegen een **gesimuleerde** gebeurtenisbus (koppeling en triggers, 44 tests). **Niet** tegen
  een echt Notification Center en niet op een echte FRITZ!Box of in een draaiende Home Assistant. Feedback
  uitdrukkelijk gewenst.

---

## De dashboardkaart

De kaart wordt met de integratie meegeleverd (`custom:fritzbox-netzwerk-card`). Hij heeft een grafische editor; elke kolom, elk filter, de besturingsbalk en de rijen van het detailvenster zijn afzonderlijk aan of uit te zetten, kleuren zijn vrij te kiezen, drie talen. De volledige referentie (kolommen, sorteren, IP-filter, tabs, groeperen, CSV-export, gast-wifi-QR-code, vegen op telefoons, kleuren) staat in de Duitse README.

**Tabs (sinds 2.3.0 standaard aan):** met *Categorieën als tabs tonen* krijgt de kaart een tabbalk. **Netwerk** bevat de apparatentabel. **Online-monitor** toont de actuele snelheid, belasting per prioriteit, verbindingsdetails en online-tellers; tik op een grootste verbruiker om de popup van dat apparaat te openen. **Mesh** tekent de FRITZ!Box, repeaters en hun apparaten: tik op de box of een repeater om de popup te openen, tik op „N apparaten” om de apparatenlijst van het knooppunt uit te klappen en tik op een apparaat daarin voor de popup. **Instellingen** (altijd de laatste tab) bevat de schakelaars en de uitklapbare onderdelen *App-versie*, *FRITZ!Box* (model, FRITZ!OS, IP-adres, looptijd, plus temperatuur, CPU en RAM met de optie „CPU en RAM van de box lezen”), *Internetverbinding* en *Thuisnetwerk*. Video en handleiding (Duits): [meinesmartewelt.de](https://meinesmartewelt.de/fritzbox-netzwerk-home-assistant/).

**Nieuw in 2.0.2 – titelbalk:** de kop van de kaart heeft nu een pictogram (`show_icon`), de titel (`show_title`, standaard **„FRITZ!Box Netzwerk”** in plaats van „Netzwerkgeräte”; de oude standaard wordt automatisch omgezet, eigen titels blijven) en rechts de huidige download ↓ en upload ↑ van de box (`show_rates`). Alle drie zijn in de editor te schakelen. Het pictogram is 256 × 256 px (512 × 512 voor @2x) en wordt met 28 px getoond – verkleinen is niet nodig. Wie alleen `show_title: false` had, houdt de verborgen kop.

**Nieuw in 2.0.2 – verloren apparaten:** *„Verloren” na (dagen)* in de opties (standaard 7, 0 = uit): een apparaat dat offline is en langer niet is gezien, geldt als verloren. De kaart krijgt een filter **Verloren** (`filter_verloren`), een markering achter de naam (`color_lost`) en een rij in de pop-up; per apparaat schakelt *Offline-status negeren* dit uit (ook `set_device_note` met `lost_ignore`). Apparaten zonder vastgelegde tijd „laatst online” zijn nooit verloren. Alleen met testgegevens getest.

**Nieuw in 2.0.2 – ongebruikte IP's vrijgeven:** de knop in de werkbalk voert in de FRITZ!Box *Alle ongebruikte verbindingen verwijderen* uit (Thuisnetwerk → Netwerk → Netwerkverbindingen). Verschijnt alleen met de optie *Ongebruikte verbindingen verwijderen toestaan* en vraagt om twee klikken. Verwijderde items zijn niet te herstellen. **Teststatus:** het verzoek van de webinterface (`PUT /api/v0/generic/landevice`, `{"cleanup_landevices":"1"}`) is in de browser op een echte FRITZ!Box 5690 Pro (FRITZ!OS 8.40) waargenomen. Getest sinds 2.3.2.

**Ook in 2.0.2:** namen en types in de meshkaart worden niet meer afgekapt (bredere knopen, lange regels samengedrukt, tooltip met de volledige naam); de rij „Statisch IP – Instellen” in de pop-up verdwijnt als apparaat of box al een vast IP meldt.

```yaml
type: custom:fritzbox-netzwerk-card
entity: sensor.fritz_box_5690_pro_netzwerk_gerate
title: Thuisnetwerk
show_title: true
show_icon: true
show_rates: true
show_cleanup: true
show_status: true
show_name: true
show_ip: true
show_mac: true
show_connection: true
show_ha_name: true
show_ip_type: true
show_vendor: false
show_band: false
show_summary: true
show_search: true
show_filter: true
default_filter: aktiv   # alle | aktiv | inaktiv | gast | gesperrt | update | fest | vpn
ip_filter: ""           # bijv. "192.168.2.*"
show_parental: true     # rij toegangsprofiel in het detailvenster
show_static_ip: true    # rij statisch IP in het detailvenster
sort_by: ip
sort_dir: asc
```

---

## Services

> **Sinds 2.5.0:** `gast_wlan_info` en alle services die iets wijzigen vereisen een beheerdersaccount. Uitzonderingen (alleen lezen): `list_access_profiles`, `get_access_profile`, `get_dns_settings`. Automatiseringen zonder gebruiker blijven werken.

Zijn er meerdere boxen ingesteld, dan accepteren alle services een optioneel veld `config_entry` dat de box kiest.

| Service | Doel |
| --- | --- |
| `set_device_name` | Een apparaat in de box hernoemen |
| `wake_on_lan` | Een apparaat wekken |
| `set_internet_access` | Internettoegang van een apparaat blokkeren/toestaan |
| `set_mac_filter`, `start_pairing` | Wifi-MAC-filter en tijdelijke pairing |
| `reboot_mesh` | Repeaters en box herstarten |
| `gast_wlan_info` | Gast-wifigegevens (voor de QR-code), alleen beheerders, alleen het gastnetwerk |
| `set_wlan_channel` | Radiokanaal van een band instellen |
| `set_device_note` | Label, notitie en „gereserveerd”-markering (alleen in Home Assistant opgeslagen) |
| `set_mesh_parent`, `set_mesh_hub`, `reset_mesh_topology` (sinds 2.2.0) | Handmatige meshtoewijzing (alleen in Home Assistant opgeslagen, beheerders) |
| `remove_unused_connections` (sinds 2.0.2) | „Alle ongebruikte verbindingen verwijderen” in de box uitvoeren; `dry_run` toont een voorbeeld. Voor schrijven is de optie *Ongebruikte verbindingen verwijderen toestaan* nodig. `set_device_note` kent ook `lost_ignore` |
| `mark_devices_reserved` | Veel apparaten tegelijk als „gereserveerd” markeren via IP-patroon (alleen in Home Assistant opgeslagen; `dry_run` toont een voorbeeld) |
| `list_access_profiles`, `get_access_profile`, `set_access_profile` | Profielen van ouderlijk toezicht |
| `get_dns_settings`, `set_dns_settings` | DNS-instellingen van de box |
| `set_static_ip` | Vast IPv4-adres voor een apparaat |
| `install_blueprints`, `update_oui` | Blueprints installeren, fabrikantenlijst bijwerken |

## Blueprints

De integratie levert blueprints en een script mee; de knop „Blueprints installeren” kopieert ze naar je Home Assistant-configuratie. Details: Duitse README.

---

## Versieweergave en updatemelding

De geïnstalleerde versie staat in de kaart (tandwieltab → app-versie), in de kaarteditor en in het optiesdialoogvenster. Bestaat er op GitHub een nieuwere release (eenmaal per dag gecontroleerd), dan wordt die oranje gemarkeerd met een link naar de release-notities.

## Talen

Duits, Engels en Nederlands – in de config flow, entiteiten, services en de kaart (taal uit Home Assistant, terugval Engels). De **README** is beschikbaar in vijf talen: Duits, Engels, Nederlands, Frans en Spaans (taalbalk bovenaan elk bestand).

## Beveiliging

Schrijfacties vereisen beheerdersrechten; invoer wordt in de backend gecontroleerd; teksten in de kaart worden geëscaped. Opties voor experimentele schrijffuncties staan **standaard uit** en riskante acties hebben waar mogelijk een voorvertoning (`dry_run`).

---

## Bekende beperkingen

Ongeteste functies met teststappen staan in [EXPERIMENTELL.md](EXPERIMENTELL.md) (Duits).

- **Datahoeveelheid per maand (sinds 2.3.6, gecontroleerd sinds 2.3.7)** wordt geteld uit de TR-064-totaaltellers van de box. Herstart de box, dan ontbreekt het verkeer sinds de laatste opvraging; de waarden zijn minimumwaarden en kunnen afwijken van de eigen onlineteller van de box. De eerste maand is onvolledig.
- **Eenvoudige (onbeheerde) switches** zijn onzichtbaar voor de FRITZ!Box. De automatische herkenning vindt alleen knooppunten met meerdere kabelverbindingen in de meshgegevens; voeg andere toe onder „Eigen switches”. Sinds 2.3.6 kun je foutieve herkenningen in het detailvenster uitvinken.
- **Notification Center (sinds 2.0.0)** is alleen getest tegen een gesimuleerde gebeurtenisbus, niet tegen een echt Notification Center of echte hardware; de schakelaars bestaan alleen in het dialoogvenster Configureren, niet in de kaart, zie [Notification Center](#notification-center-optioneel).
- **„Alle ongebruikte verbindingen verwijderen” (sinds 2.0.2):** TR-064 heeft daarvoor geen actie; de integratie gebruikt de REST-interface van de webinterface. Het verzoek is op een echte FRITZ!Box 5690 Pro waargenomen; getest sinds 2.3.2.
- **„Verloren” (sinds 2.0.2)** berust op de door de integratie zelf vastgelegde tijd „laatst online”; apparaten zonder die tijd zijn nooit verloren. Alleen met testgegevens getest.
- **Statisch IP in de pop-up:** meldt het apparaat of de box al een vast IP, dan is de rij sinds 2.0.2 verborgen. Een functie om een bestaande reservering te wijzigen of op te heffen bestaat niet.
- **Statisch IP is sinds 2.3.6 door gebruikers bevestigd** en gebruikt, net als de DNS-instellingen (getest sinds 2.3.3), de ongedocumenteerde webinterface van de box. De REST-route voor het statische IP volgt de beschrijving van een extern project voor FRITZ!OS 8.25. Ze kunnen met elke FRITZ!OS-update breken.
- **DHCP-reserveringen maar deels herkend.** De box meldt reserveringen *binnen* het DHCP-bereik niet via TR-064. Sinds 2.0.0 leest de integratie ze extra uit de webinterface (`query.lua`, anders `netDev`); of jouw FRITZ!OS de markering levert, is ongetest. Zo niet, dan blijven zulke apparaten „dynamisch” – de diagnose-download (`reservations`) toont welke weg werkte. Alternatief: handmatig of in bulk markeren (`mark_devices_reserved`).
- **Meshtoewijzing en foto's (sinds 2.2.0)** zijn alleen getest met gesimuleerde gegevens en in jsdom, niet op een echte FRITZ!Box, browser of telefoon. Automatische switch-/cascadeherkenning blijft een heuristiek; de handmatige toewijzing vervangt haar waar die fout zit.
- **Mesh maar gedeeltelijk:** geen signaalsterkte in dBm.
- **Dataverbruik per apparaat** levert de box niet via TR-064.
- **VPN-apparaten (issue #29):** vermeldingen zonder MAC-adres werden eerder als verlopen weggegooid; gesprekspartners die de box als VPN markeert (markering `X_AVM-DE_VPN` of interfacetype VPN/WireGuard/IPsec) en een IP-adres hebben, blijven sinds 2.0.0 behouden, met de id `VPN:<IP>`. Ze verschijnen in lijst en tellers maar krijgen geen entiteiten en geen acties die een MAC-adres vereisen (wekken, blokkeren, hernoemen, statisch IP). **Of de box WireGuard-gesprekspartners zo meldt, is ongetest**; een gedocumenteerde interface om ze apart op te vragen ken ik niet. De diagnose-download (`box_hosts.without_mac_samples`) toont hoe de box zulke vermeldingen markeert.
- Apparaten worden uitsluitend via het MAC-adres aan Home Assistant-apparaten gekoppeld.
- De volledige lijst staat in de Duitse README.

## Probleemoplossing

Alleen Duits: zie het hoofdstuk „Fehlerbehebung” in [README.md](README.md#fehlerbehebung). Twee opmerkingen: HACS bepaalt zelf wanneer een nieuwe release verschijnt (issue #28) – gebruik ⋮ → *Informatie bijwerken* bij de repository in HACS; en voor ontbrekende offline-apparaten (issue #24) eerst de instelling „Verbroken apparaten verbergen” en het standaardfilter van de kaart controleren – tot 2.0.0 maakte die instelling ook de weergaven „Inactief” en „Lang offline” leeg. Ontbreken er nog apparaten, voeg dan de diagnose-download en het debuglog aan het issue toe – daarin staat hoeveel items de box leverde (`box_hosts`). Logger: `custom_components.fritzbox_netzwerk`; de diagnose-download is geanonimiseerd.

## Bestandsintegriteit

Elk `.py`-, `.js`- en `.yaml`-bestand begint met een SHA-256-header over de inhoud (vanaf regel 2). Controleren met `tail -n +2 bestand.py | sha256sum`. De hashes van de JSON-bestanden staan in de Duitse [README.md](README.md#datei-integrität).

## Ontwikkeling en tests

```bash
pip install fritzconnection==1.15.1 segno==1.6.6 pytest
python3 -m pytest -q tests
node tests/test_card_editor_title.js custom_components/fritzbox_netzwerk/www/fritzbox-netzwerk-card.js
```

De tests voor 2.0.0 (`test_issue30_dns.py`, `test_static_ip.py`, `test_vpn_and_reservations.py`, met een eigen `conftest.py` die de modules zonder Home Assistant laadt) worden eveneens als apart pakket geleverd, niet in de repository. Ze draaien tegen een gesimuleerde FRITZ!Box.

De tests voor het Notification Center in 2.0.0 (`test_notification_bridge.py`, `test_nc_catalog.py`, `test_coordinator_nc.py`, `test_updates_prerelease.py`, met een eigen `conftest.py` die Home Assistant door attrappen vervangt) worden als apart pakket bij de release geleverd, niet in de repository.

De repository bevat de tests voor 1.9.0 (`tests/test_issues_1_9_0.py`, `tests/conftest.py`, `tests/test_card_editor_title.js`); ze draaien tegen synthetische gegevens, niet tegen echte hardware. De tests van 1.8.0 voor `dns_settings.py` en `static_ip.py` zijn niet ingecheckt.

## Versiegeschiedenis

### 2.5.1 – feedback verwerkt, kleurenlegenda in de mesh-kaart

- **Getest (niet meer experimenteel):** DNS-filter, WLAN-omgeving en storingsbronnen, signaal en snelheden achter repeaters (#51), bescherming van gastwifi, powerline, repeatersensoren, `set_wlan_channel`. Basis: „werkt”-meldingen voor 2.5.0.
- **Nieuw:** een legenda onder de mesh-kaart legt de lijnkleuren uit.
- **Opgelost:** bij meerdere repeaters overschilderde één lijnkleur de gedeelde stam van de andere.
- **Nog experimenteel:** lijnen kleuren op snelheid (na de correctie opnieuw te bevestigen) en de rijlimiet voor alle tabbladen (nog geen feedback).

### 2.5.0 – beveiliging: beheerder vereist, gastwifi beschermd, nieuwe repeatersensoren, radiokanaal

- **Beveiliging:** `gast_wlan_info` en alle services die iets wijzigen vereisen nu een beheerdersaccount. Alleen `list_access_profiles`, `get_access_profile` en `get_dns_settings` (alleen lezen, geen wachtwoorden) blijven open. Automatiseringen blijven werken.
- **Beveiliging:** `gast_wlan_info` heeft geen parameter `service` meer en geeft nooit een netwerk met de naam van het hoofdnetwerk terug.
- **Opgelost (#51):** signaalwaarden die de box direct in dBm levert, worden overgenomen (experimenteel).
- **Opgelost:** beide powerline-adapters verschijnen in de meshkaart (experimenteel).
- **Nieuw:** sensoren „verbonden apparaten” en „uplink” per repeater, meshlijnen gekleurd op snelheid (kaartoptie `color_lines_by_speed`), geïnspireerd op [homeassistant-fritzmesh](https://github.com/werthdavid/homeassistant-fritzmesh) (experimenteel).
- **Nieuw (#49):** service `set_wlan_channel` (`band`, `channel`, `dry_run`) stelt het radiokanaal in; optie FRITZ!Box-besturing nodig (experimenteel).
- **Nieuw (experimenteel):** DNS-filter; WLAN-omgeving en storingsbronnen (#49).
- **Verbeterd (experimenteel):** `max_visible_rows` beperkt nu de hoogte van elke tab.

### 2.4.2 – verouderde apparaatgegevens, pull requests #53 en #55, feedback beoordeeld

- **Opgelost (#54):** Home Assistant meldde dat `DeviceInfo` via toewijzing (`info["configuration_url"]`) en `update()` wordt gewijzigd; dat is verouderd en werkt vanaf Home Assistant 2027.12.0 niet meer. Repeater-, apparaat- en dataverbruikapparaten geven nu alle velden mee aan de constructor. Alleen getest met nagebouwde gegevens, niet in een draaiend Home Assistant.
- **Overgenomen uit pull request #53 (dank @Grandman1701):** apparaten achter een als wifi gemarkeerd access point tonen in tabel en popup het wifi-pictogram in plaats van Ethernet. Eén regel in de kaart, niet getest.
- **Overgenomen uit pull request #55 (experimenteel, dank @Grandman1701):** `set_mesh_parent` accepteert optioneel `signal_dbm` (−120 tot 0) en stelt de signaalsterkte van het apparaat in; bij opheffen van de toewijzing geldt weer de waarde van de box. Aangepast: inspringing in `services.yaml`, vertalingen (de, en, nl) toegevoegd. De meegeleverde tests staan in de map `tests`.
- **Gecontroleerd (niet meer experimenteel):** apparaten verbergen (`hide_devices`), band, linksnelheid en bron bij de mesh-toewijzing (`mesh_meta`) en mobiele snelheden (`mobile_rates`). Basis: feedback „werkt” zonder open foutmelding over de functie.
- **Open:** #51 (signaalsterkte en zendsnelheid ontbreken bij een apparaat achter een repeater; de box toont ze, de meshlijst niet), de feedback over de mesh-groepering en de FRITZ!Box 7560 achter een 7590.

### 2.4.1 – feedback beoordeeld, pull request #52, mobiele snelheden

- **Gecontroleerd (niet meer experimenteel):** signaalsterkte en snelheden achter repeaters (#51) en een station als wifi-toegangspunt markeren (#46). Basis: feedback „werkt” bij 2.4.0 zonder openstaande foutmelding.
- **Overgenomen uit pull request #52 (experimenteel, dank @Grandman1701, issue #47):** `set_mesh_parent` accepteert optioneel `band`, `link_mbit` en `source` (bijv. gemeld door een OpenWrt-toegangspunt); de kaart toont de bron in plaats van „handmatig”. Voorbeelden staan in de Duitse en Engelse README. Aangepast: `band` mag ook `5`, `5.0` of `5 GHz` zijn.
- **Nieuw (experimenteel, wens uit de feedback):** download-/uploadsnelheid bij mobiele boxen (bijv. FRITZ!Box 6860 5G). Meldt de box via TR-064 geen of alleen nulsnelheden, dan berekent de integratie de snelheid uit de totaaltellers.
- Nog niet getest op een echte FRITZ!Box of een draaiende Home Assistant.

### 2.4.0 – schuifbalk, signaalsterkte achter repeaters, apparaten verbergen, toegangspunten

- **Nieuw:** Bij een beperkte kaarthoogte scrolt de apparatenlijst verticaal met een balk aan de rand (feedback).
- **Opgelost (#50):** Het veld „Mesh-toewijzing” in de apparaatpopup wordt niet meer samengeperst; keuzelijst, vinkje, hint en poortknop staan onder elkaar.
- **Nieuw (experimenteel, #51):** Signaalsterkte (dBm) en aparte verzend-/ontvangstsnelheid voor wifi-apparaten uit de meshlijst, ook achter repeaters: popup, attribuut `wifi`, attributen van de repeater-sensor „Verbindingssnelheid”. Zonder percentagewaarde van de box telt de dBm-waarde mee in de wifi-beoordeling.
- **Nieuw (experimenteel, feedback „apparaten verwijderen”):** Apparaten in de lijst verbergen (popup, dienst `set_device_note` met `hidden`), filter „Verborgen”. Alleen opgeslagen in Home Assistant; TR-064 kan geen losse apparaten op de box verwijderen.
- **Nieuw (experimenteel, wens uit #46):** Een station als wifi-toegangspunt markeren (dienst `set_mesh_ap`, vinkje in de popup); apparaten erachter verschijnen als wifi.
- Nog niet getest op een echte FRITZ!Box of een draaiende Home Assistant; de kaart is alleen in een browser met testgegevens gecontroleerd.

### 2.3.7 – feedback beoordeeld: vier functies gecontroleerd

- **Gecontroleerd (niet meer experimenteel):** switch-herkenning met „geen switch”, filters omkeren, datahoeveelheid per maand (sensoren „Download/Upload deze maand”), hergebruikte websessie. Basis: „werkt”-feedback bij 2.3.6 zonder openstaande foutmelding; de enige foutmelding over switch-herkenning (2.3.2) is met „geen switch” in 2.3.6 opgevangen.
- **Gewijzigd:** Er is geen experimentele functie meer; de lijst in de kaartinstellingen vervalt, „Feedback geven” en „Wens indienen” blijven.
- Nog niet getest op een echte FRITZ!Box of een draaiende Home Assistant.

### 2.3.6 – feedback verwerkt: filters omkeren, datahoeveelheid per maand, „geen switch”

- **Nieuw (experimenteel):** een filter in de kaart met een tweede klik omkeren, bijv. „Gast” → „niet Gast” (Gast, Geblokkeerd, Update, Vast IP, VPN, Nieuw, Verloren). Een derde klik heft de omkering op.
- **Nieuw (experimenteel):** sensoren „Download deze maand” en „Upload deze maand” (GB), geteld uit de TR-064-totaaltellers van de box, zonder webinterface. Ze beginnen op de eerste van de maand bij nul en bewaren de vorige maand als attribuut. Na een herstart van de box ontbreekt het verkeer sinds de laatste opvraging; de waarden zijn minimumwaarden. De eerste maand is onvolledig (`vollstaendig: false`).
- **Opgelost (experimenteel):** een apparaat dat ten onrechte als switch wordt getoond, kan in het detailvenster worden uitgevinkt („Als tussenstation behandelen” uit = „geen switch”); apparaten erachter hangen dan aan de uplink. Opnieuw aanvinken herstelt de herkenning. Ontbreekt een switch, dan legt de meshkaart uit dat eenvoudige switches onzichtbaar zijn voor de FRITZ!Box en onder „Eigen switches” kunnen worden toegevoegd.
- **Gecontroleerd (niet meer experimenteel):** gecascadeerde FRITZ!Boxen, statisch IP, VPN-peers, dataverbruik per apparaat, internettoegang blokkeren.
- **Nog experimenteel:** hergebruikte websessie, switchherkenning (gewijzigd), filters omkeren, datahoeveelheid per maand.

### 2.3.5 – geteste functies, abonneren en steunen

- **Getest (niet meer experimenteel):** schakelaar „Wifi 6 GHz” en online-monitor (feedback op 2.3.4).
- **Nieuw:** abonneer- en Linktree-link bij het instellen en in de opties; link „Steunen” in de kaartinstellingen; knoppen in de README.
- **Gewijzigd:** YouTube-links openen de abonneerbevestiging.
- **Nog experimenteel:** dataverbruik per apparaat, internettoegang blokkeren, statisch IP, gecascadeerde FRITZ!Boxen, VPN-peers, hergebruikte websessie.

### 2.3.4 – radiokanaal, mesh-toewijzing en switchherkenning getest

- **Getest (niet meer experimenteel):** kanaalsensoren per band, handmatige mesh-toewijzing, switchherkenning.
- **Opgeruimd:** „experimenteel” verwijderd uit namen van acties, opties en kaarteditor, meldingen en README bij al geteste functies.
- **Nog experimenteel:** 6 GHz-schakelaar, online-monitor, dataverbruik, internettoegang blokkeren, statisch IP, gecascadeerde FRITZ!Boxen, VPN-peers, hergebruikte websessie.

### 2.3.3 – oplossingen uit feedback en issues

- **Opgelost (#46):** na een mesh-toewijzing, notitie of foto hield de kaart de oude stand; de sectie mesh-toewijzing verschijnt nu ook zonder meshkaart.
- **Opgelost (niet op een echte box getest, #48):** een 6 GHz-schakelaar die bij de start niet werd herkend, verschijnt bij de volgende uitlezing.
- **Opgelost (niet op een echte box getest):** radiokanaal: een band die bij de eerste uitlezing ontbreekt, wordt niet meer leeg onthouden.
- **Nieuw (experimenteel):** levert de webinterface geen waarden, dan toont de online-monitor totale snelheden en, als de box dat meldt, het totale volume.
- **Nieuw:** na verzonden feedback verdwijnt het label „Experimenteel” op die plek (per gebruiker en versie).
- **Getest:** apparaatfoto's, externe IPv6, MAC-filter/pairing, DNS-instellingen. **Weer experimenteel:** 6 GHz-schakelaar en online-monitor.

### 2.3.2 – Meine smarte Welt, oplossingen

- **Nieuw:** feedback in een venster met afbeeldingen en link naar het ticketsysteem; sectie „Meine smarte Welt” in de instellingen.
- **Verbeterd:** de lijst met experimentele functies staat open; het MAC-filter is ook gemarkeerd.
- **Opgelost:** lange apparaatnamen drukten de waarden in de meshlijst samen.
- **Opgelost (niet op een echte installatie getest):** foto’s konden mislukken met „HTTP 400”.
- **Opgelost:** FRITZ!Box 5690 Pro: alle wifi-apparaten verschenen als 6 GHz (#48).
- **Opgelost:** een via wifi verbonden apparaat kon als switch verschijnen.
- **Verbeterd:** bij tri-band-boxen staan beide 5-GHz-kanalen in het attribuut `alle_kanaele` en op het tabblad WLAN (#49).
- **Bevestigd:** 6-GHz-schakelaar, bediening, online-monitor, wifi-kwaliteit, eigen switches en poorten, trackerpatroon, repeatersnelheid, vast IP wijzigen, ongebruikte verbindingen, toegangsprofielen, CPU/RAM/temperatuur, mesh herstarten.

### 2.3.1 – 6 GHz schakelen, markering van experimentele functies

- **Nieuw (experimenteel):** schakelaar „Wifi 6 GHz”.
- **Opgelost:** op tri-band boxen kon de 6GHz-radio als gastnetwerk gelden.
- **Opgelost:** experimentele functies zijn nu ook gemarkeerd waar ze voorkomen.
- **Verbeterd:** overzichtelijkere tabbladen Instellingen en Mesh.

### 2.3.0 – Wifi-kwaliteit, eigen switches, radiokanalen, issues #40–#49

- **Nieuw (experimenteel):** tab Wifi-kwaliteit, kanaalsensoren (#49), eigen switches en poortnotities (#46), snelheid per band (#43).
- **Nieuw:** feedbackknoppen in de kaart, versie in de kop en de editor.
- **Opgelost:** 6GHz-apparaten werden als 2,4 GHz getoond (#48); verwijderde repeaters konden niet worden gewist (#45); meshkaart niet passend in een verborgen tab.
- **Gewijzigd:** kaartopties `show_tabs` en `show_controls` staan nu standaard aan; eigen instellingen blijven.
- **Opgelost:** de diagnose-export maskeert nu ook van MAC-adressen afgeleide mesh-ID's en stationsnamen.

### 2.2.0 – Meshtoewijzing met slepen, apparaatfoto's, CSV-export, issues #42–#44

- **Nieuw – meshtoewijzing met slepen (issue #41):** bewerkmodus in het tabblad *Mesh* (beheerders), keuzelijst en „Als tussenstation behandelen” in het popup, lusbeveiliging, „Alles resetten”. Nieuwe services `set_mesh_parent`, `set_mesh_hub`, `reset_mesh_topology`. Alleen in Home Assistant opgeslagen; automatische herkenning ongewijzigd t.o.v. 2.1.2.
- **Nieuw – apparaatfoto's:** foto uploaden of maken (camera-app via `capture`, over http en https); in de browser en nogmaals op de server verkleind tot 320 px, EXIF verwijderd. Desktop: alleen uploaden.
- **Nieuw – optie „Device trackers voor netwerkapparaten” (patroon, issue #42).**
- **Nieuw – verbindingssnelheidssensor per repeater (issue #43)**, hooguit elke 5 minuten bijgewerkt.
- **Opgelost – `via_device`-waarschuwing (issue #44).**
- **Opgelost – CSV-export bij filter „Alle”** bevatte alleen actieve apparaten als „Niet-verbonden apparaten verbergen” (`hide_inactive`) aanstond; de export negeert die instelling nu. Alleen met die instelling nagebootst.
- **Let op:** niet getest op een echte FRITZ!Box, browser of telefoon (alleen gesimuleerde gegevens en jsdom). Issue #41: de weergave kan nu handmatig worden gecorrigeerd; de automatische herkenning is niet verbeterd.

### 2.1.2 – Switchherkenning zoals in 2.1.0, cascadeherkenning alleen nog als optie

**Integratie**

- **Opgelost – switch niet meer herkend in de meshkaart (na 2.1.1):** De cascaderegel uit 2.1.1 (issue #41) gold altijd en behandelde elke via kabel aangesloten FRITZ!Box als switch, ook gewone eindapparaten, waardoor switchlijst en verbindingen afweken van 2.1.0. Ze is nu alleen actief met de nieuwe optie **„Gecascadeerde FRITZ!Boxen als tussenstation herkennen (experimenteel)”** (standaard: uit). Zonder de optie gedraagt de switchherkenning zich precies als in 2.1.0, en switches met een FRITZ!Box-model tonen weer het switchsymbool.
- **Nieuw – optie „Gecascadeerde FRITZ!Boxen als tussenstation herkennen (experimenteel)”:** Hiermee telt een FRITZ!Box die als eigen router achter een andere hangt al met één kabelverbinding als tussenstation (routersymbool), zoals in 2.1.1. De diagnose-export meldt of de optie aan staat (`cascade_enabled`).

**Updateopmerkingen:** Updaten via HACS, Home Assistant herstarten, browsercache legen (Ctrl+F5). Wie de cascadeherkenning uit 2.1.1 wil blijven gebruiken, zet de optie aan onder Instellingen → Apparaten & services → FRITZ!Box Netzwerk → Configureren.

**Bekend:** Met de optie uit geven switchherkenning en verbindingen in nagebouwde topologieën hetzelfde resultaat als 2.1.0; dit is niet bevestigd op een echte box, pas een test laat zien of je switch weer wordt herkend. De cascadeherkenning blijft ongetest. Issue #35 (inlogmails) blijft open tot er feedback op 2.1.0 is.

### 2.1.1 – Kaart opgeruimd na deactiveren, gecascadeerde FRITZ!Boxen in de meshkaart

**Integratie**

- **Opgelost – fout in de browser na deactiveren (issue #40):** Wordt de (laatste) box gedeactiveerd of verwijderd, dan verwijdert de integratie ook de kaart uit de Lovelace-resources. Eerder bleef de invoer staan, werd het bestand niet meer geleverd en meldde de browser bij elke keer laden "Failed to load Lovelace resource". Opnieuw laden van de integratie of herstarten van Home Assistant wijzigt de resources niet. Bij opnieuw activeren wordt de invoer weer aangemaakt. In YAML-modus blijft alles onaangeroerd.
- **Gewijzigd – gecascadeerde FRITZ!Boxen (issue #41):** Een FRITZ!Box die als eigen router achter een andere hangt (geen mesh-apparaat) telt nu al met één kabelverbinding als tussenstation. Een keten box → box → box verschijnt daardoor als keten in de meshkaart (routersymbool), in plaats van dat de laatste schakel alleen als apparaat in de LAN-wolk van de vorige staat. Net als switches tellen deze boxen niet als repeaters (geen invloed op "Alles herstarten").

**Updateopmerkingen:** Werk bij via HACS, start Home Assistant opnieuw op en leeg de browsercache (Ctrl+F5). Een verouderde kaartinvoer die na een eerdere deactivering is blijven staan, wordt niet automatisch verwijderd: verwijder hem onder Instellingen → Dashboards → Resources (of activeer de integratie eenmaal en deactiveer haar weer).

**Bekend:** De cascadedetectie is een aanname en alleen getest met een nagebouwde topologie, niet op een echte cascade; de kaart is niet in een browser getest. Issue #35 (inlogmails) blijft open tot er een reactie op 2.1.0 is.

### 2.1.0 – IP-wijziging terug, netwerkkaart met zoom, switches in de meshkaart, minder inlogmails

**Integratie**

- **Opgelost – herhaalde „Wijzigingsmelding – aanmelding” (issue #35):** de webaanmelding wordt hergebruikt (tot 15 minuten, eerst gecontroleerd via `login_sid.lua`) en bij het uitladen van de integratie afgemeld. De diagnose toont onder `web_sessions` hoe vaak is aangemeld of hergebruikt.
- **Nieuw – sensor „Extern IPv6” (issue #36):** openbaar IPv6-adres van de box met prefix (attributen), ook onder Internet in de kaart.
- **Nieuw – switches in de mesh (issue #37):** knooppunten met meerdere bekabelde verbindingen in de meshgegevens (tweede switch, serieschakeling) worden als „Switch” herkend en als keten in de meshkaart getekend. Ze tellen niet als repeater.

**Kaart**

- **Opgelost – IP wijzigen (issue #38):** de rij „Vast IP” is weer zichtbaar voor alle apparaten; bij een vast IP heet de knop „Wijzigen”.
- **Opgelost – kaart zonder tabs/instellingen (issue #39):** nieuwe kaarten starten met tabs en bedieningsbalk; bij uitgeschakelde opties wijst een sluitbare tip op de gebieden (`show_more_hint: false` verbergt die).
- **Nieuw – zoomen en verschuiven op de meshkaart** zoals in de Zigbee2MQTT Manager-kaart: schuifregelaar 15–300 %, knoppen, Ctrl + muiswiel, knijpen, slepen met de muis; de zoom wordt in de browser onthouden.

**Update-opmerkingen:** bijwerken via HACS, Home Assistant herstarten, browsercache legen (Ctrl+F5).

**Bekend:** de box levert via TR-064 geen IPv6-adressen per apparaat. Switchherkenning, sessiehergebruik en de IPv6-opvraag zijn alleen tegen simulaties getest, niet op een echte box; de kaart is niet in een browser getest.

### 2.0.3 – Fabrikantenlijst weer op te halen, sensor „Apparaten totaal“

**Integratie**

- **Opgelost – fabrikantenlijst bijwerken (issue #33):** het ophalen van de IEEE-registers brak af met „HTTP 418”, omdat `standards-oui.ieee.org` de standaard-User-Agent van Home Assistant weigert. Het ophalen stuurt nu een eigen User-Agent `fritzbox_netzwerk/<versie>` (zoals de versiecontrole bij GitHub al deed).
- **Nieuw – sensor „Apparaten totaal” (issue #34):** aantal van alle bekende apparaten, actief en inactief – hetzelfde getal als „Apparaten totaal” onder Thuisnetwerk in de kaart.

**Updatetips:** bijwerken via HACS, Home Assistant herstarten, browsercache legen (Ctrl+F5).

**Bekend:** het ophalen met de nieuwe User-Agent is niet getest tegen de echte IEEE-server; de oplossing steunt op de meting in het issue (gewone `curl` en `fritzbox_netzwerk/2.0.2` kregen 200, de Home Assistant-User-Agent 418).

### 2.0.2 – Titelbalk met pictogram en download/upload, „verloren” apparaten, ongebruikte IP's vrijgeven

Feedback en ideeën bij 2.0.1. **Getest:** het verzoek van de FRITZ!Box-knop „Alle ongebruikte verbindingen verwijderen” is in de browser op een echte FRITZ!Box 5690 Pro (FRITZ!OS 8.40) **waargenomen en onderschept** – nooit verzonden. Logica en kaart draaien met testgegevens / een gesimuleerde browser. **Niet getest:** het echte opruimen op een box, de functie „verloren” in een draaiende Home Assistant en het pictogram in een echte browser.

- **Nieuw – titelbalk:** standaardtitel **„FRITZ!Box Netzwerk”**, pictogram ervoor, download ↓ / upload ↑ van de box rechts; elk apart schakelbaar in de UI (`show_icon`, `show_title`, `show_rates`). Het pictogram (256 × 256 px) wordt met 28 px getoond.
- **Opgelost – afgekapte namen (meshkaart):** namen en types werden na een vast aantal tekens afgekapt. Knopen zijn breder, lange regels worden samengedrukt, zeer lange namen krijgen „…” en een tooltip.
- **Verbeterd – statisch IP in de pop-up:** verborgen als het apparaat al een vast IP meldt.
- **Nieuw – „verloren” apparaten:** optie *„Verloren” na (dagen)* (standaard 7, 0 = uit), filter, markering, pop-uprij, sensor „Verloren apparaten”, per apparaat *Offline-status negeren* (`lost_ignore`).
- **Nieuw – „Ongebruikte IP's vrijgeven”:** knop in de werkbalk en service `remove_unused_connections` (`dry_run`-voorbeeld), achter de optie *Ongebruikte verbindingen verwijderen toestaan (experimenteel)* (standaard uit).

**Update-instructies:** bijwerken via HACS, Home Assistant herstarten, browsercache wissen (Ctrl+F5).

### 2.0.1 – Toegangsprofielen met echte namen, Meshkaart met cascade en wolken, naam van de FRITZ!Box

Verbeteringen en oplossingen ten opzichte van 2.0.0 na reacties. **Getest:** de profielnamen en de profielenlijst, alleen lezend op een echte FRITZ!Box 5690 Pro (FRITZ!OS 8.40). **Niet getest op een echte FRITZ!Box of in een draaiende Home Assistant:** al het overige – de meshverwerking draaide alleen tegen nagebouwde topologieën (met de echte klassen van `fritzconnection`) en de kaart tegen testgegevens in een gesimuleerde browser.

**Kaart**

- **Opgelost – profielnamen in de keuzelijst (reactie):** De keuze van de toegangsprofielen toonde `filtprof1`, `filtprof2` … in plaats van namen. Nu staan daar de namen van de box („Standard", „Gast", „Unbeschränkt", plus je eigen profielen). Hebben twee profielen dezelfde naam, dan staat de ID tussen haakjes erachter.
- **Nieuw – boomweergave (tabblad „Mesh"):** Repeaters achter een repeater (cascade) worden als boom getekend; bij elke verbinding staat de datasnelheid.
- **Opgelost – repeater achter repeater (reactie):** Alle repeaters leken rechtstreeks aan de FRITZ!Box te hangen. Kan de uplink van een repeater aan geen enkel lid worden gekoppeld, dan hangt de kaart hem onder de naam van zijn uplink en pas daarna onder de box.
- **Nieuw – wolken per station:** Onder de FRITZ!Box en onder elke repeater hangen wolken met de verbonden apparaten, gesplitst in **WLAN** en **LAN** (plus „Overig" als de soort niet te herkennen is). Apparaten achter een **switch** staan in de LAN-wolk van het station waar de switch aan hangt – de FRITZ!Box meldt switches niet afzonderlijk.
- **Nieuw – totaalaantal bij de FRITZ!Box:** De box toont „N apparaten totaal"; in het uitklapbare gedeelte staat „10 direct · 15 totaal". Repeaters in de lijst van hun station verschijnen met „↳".
- **Opgelost – naam in plaats van model:** De FRITZ!Box verscheen met zijn modelnaam („FRITZ!Box 5530 Fiber"). Nu staat zijn naam uit het thuisnetwerk (vermelding van de box in de apparatenlijst, anders de naam uit de mesh-topologie); het model staat eronder.
- **Opgelost – box niet met zichzelf verbonden:** De eigen vermelding van de FRITZ!Box verschijnt niet meer in de apparatenlijst van zijn eigen station.
- **Verbeterd – snelheden:** Ontbreekt de actuele datasnelheid (vaak bij kabelverbindingen en sommige repeaters), dan geldt de maximale snelheid van de verbinding. De waarde is ongetest; zonder beide waarden blijft „—" staan.
- **Opgelost – profiel in het apparaat-popup:** In het onderdeel „Informatie" stond de profiel-ID (`filtprof1`). Nu staat daar de naam („Standard", „Gast", „Unbeschränkt"; eigen profielen zodra de profiellijst eenmaal is geladen). Niet geverifieerd op een echte box.
- De kolom en het pop-up „Verbonden via" tonen de naam van het station uit de mesh.

**Integratie**

- **Opgelost – profielnamen en profielenlijst (FRITZ!OS 8.40):** Namen werden alleen uit een attribuut `data-name` gelezen, dat de box niet levert. Bovendien antwoordt FRITZ!OS 8.40 op de pagina `kidPro` alleen nog met het overzicht – de profielenlijst was daar helemaal niet te lezen. Nu worden de namen gelezen uit de apparaatkeuze van de box (`edit_device`), uit het pad `api/v0/generic/filter_profile` (waar de standaardprofielen een lege naam hebben), uit `kidPro` en uit `kidLis`; voor de drie vaste profielen gelden als laatste terugval „Standard" (`filtprof1`), „Gast" (`filtprof2`) en „Unbeschränkt" (`filtprof3`). Alleen lezend bevestigd op een FRITZ!Box 5690 Pro (FRITZ!OS 8.40).
- **Nieuw – diagnose bij ontbrekende namen:** Wordt nergens een naam gevonden, dan toont de keuze de ID en komt er per start één waarschuwing in het logboek („Zugangsprofile ohne Namen") met een kort fragment van de pagina `kidPro` (zonder sessie-ID).
- **Opgelost – gecascadeerde repeaters:** De meshverwerking sloeg tot nu toe alle apparaten met meerdere actieve verbindingen over – juist de repeaters met eigen apparaten. Nu wordt de uplink van elk apparaat bepaald via de gunstigste weg naar de hoofdbox: verbindingen met een gemelde actuele datasnelheid tellen zwaarder dan die zonder, en clients (smartphones, pc's …) geven nooit door. Een extra, als verbonden gemarkeerde verbinding tussen repeater en hoofdbox (bijvoorbeeld een verouderd item zonder actuele snelheid) wint dus niet meer van de echte weg via een andere repeater. Of de box zulke items echt meldt, is ongetest. Ook repeaters krijgen „Verbonden via" en een datasnelheid. Nieuwe attributen per apparaat: `via_id`, `link_type`, `mesh_id`; de mesh-leden dragen `mesh_id`, `via_id`, `connected_via`, `link_mbit`, `link_type`.
- **Nieuw – naam als terugval voor repeaters:** Past het MAC-adres van een repeater in de apparatenlijst bij geen enkele interface van de mesh-topologie, dan wordt hij via zijn unieke naam gekoppeld. Bij dubbelzinnige namen wordt niets geraden.
- **Nieuw – diagnose-export:** Twee nieuwe onderdelen, `mesh_topology` (geanonimiseerd: knooppunten met rol, model, afstand en uplink, verbindingen met soort, status en snelheid) en `mesh_resolution` (hoe de kaart elke repeater indeelt). De mesh-ID's `mesh_id` en `via_id` (afgeleid van het MAC-adres van het apparaat) worden in het export nu afgeschermd.
- **Opgelost – timeout bij `get_access_profile` (reactie over de 5530):** `Read timed out (read timeout=10)`. Het apparaat wordt nu eerst in de lichte apparatenlijst gezocht (dezelfde route als het vaste IP-adres); de zware pagina's van de webinterface (`netDev`, `edit_device`, `kidPro`) mogen tot 40 seconden antwoorden. Of de timeout op de 5530 daarmee verdwijnt, is ongetest.

**Updatetips:** Bijwerken via HACS, Home Assistant herstarten, browsercache legen (Ctrl+F5).

**Bekend:** In zijn eigen apparaatkeuze biedt de FRITZ!Box het profiel „Gast" niet aan (op één apparaat waargenomen); de integratie toont het toch. Of de box de toewijzing accepteert, is ongetest – anders verschijnt de melding dat het profiel niet is overgenomen. Hoe de box apparaten achter een switch meldt, hangt van FRITZ!OS af; de toewijzing aan een station is ongetest. Blijft de meshweergave plat, stuur dan de diagnose-download van de invoer (menu ⋮ → „Diagnose downloaden") met de onderdelen `mesh_topology` en `mesh_resolution` mee; daarin staan geen namen of adressen.

### 2.0.0 – Online-monitor en Mesh-kaart, FRITZ!Box-info met temperatuur, Notification Center, dataverbruik per apparaat, statisch IP via REST

Eerste stabiele versie van de 2.0-reeks. Bouwt voort op 1.9.1 en bevat alles uit de voorafgaande voorlopige versies (bèta's), die niet meer worden aangeboden. **Niet getest op een echte FRITZ!Box of in een draaiende Home Assistant** – alleen tegen een gesimuleerde box, synthetische gegevens en de kaart in een headless browser. De formaten van *verbindingsdetails* en *online-monitor* zijn in de browser gelezen op een FRITZ!Box 5690 Pro (FRITZ!OS 8.40), alleen lezen; de opbouw van de *online-tellers* is onbekend en wordt tolerant gelezen.

**Kaart**

- **Nieuw – Online-monitor:** de **grootste verbruikers** zijn aan te tikken en openen de popup van het apparaat.
- **Nieuw – Mesh:** tikken op de FRITZ!Box of een repeater opent de popup. „N apparaten” klapt de apparatenlijst van het knooppunt uit en elk apparaat daarin opent zijn popup. Lange lijsten scrollen binnen het onderdeel, zodat het overzichtelijk blijft.
- **Nieuw – Instellingen:** uitklapbare onderdelen **FRITZ!Box** (model, FRITZ!OS, IP-adres, looptijd, **temperatuur**, CPU- en RAM-belasting), **Internetverbinding** (status, extern IP, online-duur, snelheden, maximaal tempo) en **Thuisnetwerk** (aantallen apparaten, mesh-stand). Temperatuur, CPU en RAM verschijnen alleen met de optie „CPU en RAM van de box lezen”; anders staat er een hint. De looptijd wordt via TR-064 (`DeviceInfo`) gelezen; niet getest op een echte box.
- **Nieuw – tab „Online-monitor”** (`mdi:chart-areaspline`): actuele down-/uploadsnelheid met verloop, belasting per prioriteit, grootste verbruikers, **verbindingsdetails** (gebruikersnaam en wachtwoord worden nooit overgenomen) en **online-tellers**. Verschijnt alleen met ingeschakelde dataverbruikregistratie.
- **Nieuw – tab „Mesh”** (`mdi:router-network`): kaart zoals *Thuisnetwerk → Mesh* van de box met FRITZ!Box, repeaters en de verbonden apparaten inclusief verbindingssnelheid. Verschijnt alleen met minstens één repeater.
- **Gewijzigd:** de tab „Besturing” heet nu **„Instellingen”** (tandwiel, altijd de laatste tab); de app-versie staat daar als uitklapbaar onderdeel.
- **Nieuw:** filterknop **VPN** (apparaten die de box als VPN markeert en items die als `VPN:<IP>` worden bewaard; verbergen met `filter_vpn: false`, pictogramkleur `color_cat_vpn`).
- **Nieuw:** kolom „Data (7 dagen)”, popuprijen met dagverloop, CSV-export in bytes (`show_traffic`).

**Integratie**

- **Nieuw – dataverbruik per apparaat (experimenteel, #26 gedeeltelijk):** opties „Dataverbruik per apparaat registreren” en „Eenheid van de meetwaarden van de online-monitor”. De integratie leest de datasnelheden per apparaat uit de online-monitor (`api/v0/monitor/online/0`, andere paden als terugval), rekent ze om naar dag- en 7-dagentotalen en bewaart ze blijvend. Sensoren: *Dataverbruik status* (noemt de reden als waarden ontbreken), *Dataverbruik 7 dagen (alle apparaten)*, *Grootste dataverbruiker (7 dagen)* en per apparaat *Data 7 dagen* en *Data vandaag*. Waarden zijn schattingen; eenheid, vensterlengte en toewijzing zijn niet getest. Diagnose: `traffic`, `traffic.online_extras`.
- **Nieuw – Notification Center (optioneel):** meldingen *Verbinding met FRITZ!Box verbroken*, *Bewaakt apparaat offline* en *Nieuw apparaat op het netwerk* via de gebeurtenisbus, teksten in vijf talen, twee schakelaars onder *Configureren*. Zonder Notification Center verandert er niets. Zie [Notification Center](#notification-center-optioneel).
- **Verbeterd:** bij een geïnstalleerde bèta of release candidate houdt de updatecontrole ook rekening met voorlopige versies; met een definitieve versie zie je nog steeds alleen definitieve versies.
- **Nieuw – documentatie:** de README is er in vijf talen (de, en, nl, fr, es) met taalbalk en screenshots.

**Opgelost**

- **Mesh-kaart:** repeaters verschenen in de apparatenlijst van hun knooppunt als gewone apparaten, omdat de kaart de vlag `repeater` van de integratie niet kende. Repeaters tellen nu alleen als knooppunt.
- **IP-adres wijzigen:** `set_static_ip` en de rij „Statisch IP” in de kaart werkten niet, omdat de formuliervelden van `data.lua` alleen aangenomen waren. De integratie schrijft nu via de REST-route die een externe project voor FRITZ!OS 8.25 beschrijft (`PUT /api/v0/generic/landevice/landevice/<UID>`), leest het resultaat terug, meldt een genegeerde wijziging als fout en herstelt de eerdere toewijzing. Het veld `ip` van het verzoek is zelfs in dat externe project niet getest.
- **#30:** `set_dns_settings` draaide op een FRITZ!Box 6591 Cable de IPv4-waarde terug, omdat een IPv6-adres als tekenreeks werd vergeleken (de box verkort `:0:` tot `::`). IP-adressen worden nu als adressen vergeleken.
- **#31:** apparaten met „altijd hetzelfde IPv4-adres toewijzen” binnen het DHCP-bereik ontbraken in het filter „Vast IP”. De integratie leest de reserveringen nu ook uit de webinterface; of jouw FRITZ!OS de vlag levert, is niet getest (diagnose: `reservations`).
- **#29 (waarschijnlijke oorzaak):** items zonder MAC-adres (bijv. WireGuard-peers) werden weggegooid. Als VPN gemarkeerde peers met een IP-adres blijven nu bewaard als `VPN:<IP>`.
- **#24 (één mogelijke oorzaak):** „Verbroken apparaten verbergen” maakte ook de weergaven „Inactief” en „Lang offline” leeg. De instelling geldt nu alleen nog voor de gemengde weergaven.

**Update-instructies:** bijwerken via HACS, Home Assistant herstarten, browsercache legen (Ctrl+F5).

**Bekend:** of de online-tellers op jouw box worden herkend, blijkt pas bij testen; zo niet, dan helpt de diagnose-download. #26 (datavolume per apparaat) blijft een schatting, TR-064 levert het niet.

### 1.9.1 – Kiesbare gast-wifi-service, IPv6-DNS met HTTP 400, uitgebreide diagnose

Bouwt voort op 1.9.0. **Niets hiervan is getest op een echte FRITZ!Box of in een draaiende Home Assistant** – alleen tegen synthetische gegevens.

- **Nieuw (#20):** instelling **„Gast-wifi-service”** (automatisch, 1–4). De kaart geeft het bekende servicenummer door aan `gast_wlan_info` (attribuut `controls.guest_service`); gastschakelaar en QR-code volgen hetzelfde nummer. De diagnose-download toont `wlan_service_bands`. Het voorstel uit het issue (vast service 4) is niet overgenomen, omdat het gastnetwerk op andere boxen service 3 is.
- **Opgelost (#30):** `set_dns_settings` draaide op een FRITZ!Box 6591 Cable de IPv4-waarde terug, omdat het schrijven van `home_ipv6_dns` met HTTP 400 antwoordt terwijl de box de waarde overneemt. Een HTTP-fout bij het schrijven van IPv6 geldt nu als geschreven als opnieuw lezen de gewenste waarde toont (met een `hinweis` in het antwoord); anders verandert er niets. Ongetest op een box.
- **Opgelost (#17):** de **kaarttitel** sprong in de editor terug naar „Netzwerkgeräte” bij het wissen van het laatste teken. Oorzaak: huidige Home Assistant meldt een leeggemaakt tekstveld als `undefined` in plaats van een lege tekst, wat niet als „bewust leeggemaakt” werd herkend. Een **lege titel is nu toegestaan**: hij blijft leeg, wordt als lege tekst opgeslagen en de kaart toont dan geen kop. Een nieuwe kaart zonder titel toont nog steeds „Netzwerkgeräte”. In de browser getest met nagebootst gedrag van Home Assistant, niet in een echt dashboard.
- **Verbeterd (#24):** diagnose-download en debuglog tonen hoeveel apparaten de box leverde (`box_hosts`: `raw_total`, `raw_active`, `raw_without_mac`). **De oorzaak van verdwijnende offline-apparaten is niet gevonden en niet opgelost.**
- **Documentatie:** probleemoplossing voor #28 (HACS toont updates pas na „Informatie bijwerken”) en #24; opmerking over VPN-apparaten (#29) onder bekende beperkingen.
- **Niet uitgevoerd:** #29 (VPN-gesprekspartners in de apparatenlijst) – zonder box of voorbeeldgegevens niet te controleren; #26 (dataverbruik per apparaat) – niet beschikbaar via TR-064; #28 ligt aan HACS, niet aan de integratie.

### 1.9.0 – Mesh-herkenning, gastwifi-service, bulkmarkering „gereserveerd”, repeater-aanmelding

Pakt de openstaande GitHub-issues aan voor zover dat zonder echte box kon. **Niets hiervan is getest op een echte FRITZ!Box of in een draaiende Home Assistant** – alleen tegen synthetische gegevens.

- **Nieuw (#27):** de lijst groeperen op **mesh-verbinding** (`group_by: mesh`).
- **Verbeterd (belasting):** minder verzoeken aan de FRITZ!Box. Zelden wijzigende gegevens (band per apparaat, mesh-topologie, extern IP, synchronisatiesnelheden) worden hoogstens elke 5 minuten opgehaald in plaats van bij elke update (circa 10–20 TR-064-aanroepen minder per cyclus, afhankelijk van de opstelling). Het kleinste ophaalinterval is nu 30 s (was 15 s); lagere opgeslagen waarden worden naar 30 s verhoogd. Het effect is berekend, niet gemeten op een box of in Home Assistant.
- **Verbeterd (kaart):** de lijst wordt hoogstens elke `refresh_interval` seconden opnieuw getekend (standaard 15, `0` = direct zoals voorheen), wacht tijdens scrollen of bedienen en behoudt de scrollpositie – de kaart springt niet meer naar boven. Kleine schommelingen van de verbindingssnelheid veroorzaken geen hertekening meer. Niet getest in een browser (alleen een Node-test van de rem).
- **Opgelost (#21):** de **wifi-band** ontbrak bij apparaten achter een repeater; die wordt nu ook uit de mesh-topologie gelezen (interfacenaam zoals `AP:5G:0` – aanname, niet getest). Een band uit de eigen wifi-lijst van de box heeft voorrang.
- **Opgelost (#16):** **niet alle mesh-repeaters werden herkend**: naast de modelnaam telt nu elk meshlid volgens de topologie (`is_meshed`) (niet getest).
- **Opgelost (#20):** de **QR-code van het gastwifi** toonde bij boxen met meer dan drie wifi-services een hoofdnetwerk. De gastservice wordt nu herkend (hoogste service vanaf 3 zonder bandmelding, anders 3 zoals voorheen); de gastschakelaar volgt dezelfde keuze; `gast_wlan_info` accepteert een optionele `service` en geeft `dienst` terug. De aanname „gast meldt geen band” is niet getest.
- **Opgelost (#25):** **repeater herstarten** mislukte bij repeaters met alleen een wachtwoord: na een geweigerde aanmelding wordt met een lege gebruikersnaam opnieuw geprobeerd.
- **Nieuw (#22, #23):** service `mark_devices_reserved` markeert veel apparaten via IP-patroon als „gereserveerd” (alleen Home Assistant). De box meldt reserveringen *binnen* het DHCP-bereik niet via TR-064, dus zulke apparaten verschijnen als „dynamisch” – een beperking van de interface, geen bug.
- **Niet opgelost (#24):** *offline apparaten verdwijnen* – geen oorzaak in de code gevonden; de diagnose-download bevat nu aantallen actief/inactief.
- **Niet geïmplementeerd (#26):** *dataverbruik per apparaat* – TR-064 levert geen verkeer per apparaat.
- **Al opgelost, issue nog open (#17):** de titel springt niet meer terug bij het wissen van het laatste teken (opgelost in 1.6.3); nieuwe test `tests/test_card_editor_title.js`.

### 1.8.0 – DNS-instellingen en statisch IP-adres (experimenteel)

- **Nieuw:** services `get_dns_settings` en `set_dns_settings` (optie „DNS-instellingen van de box wijzigen (experimenteel)”, voorvertoning met `dry_run`).
- **Nieuw:** service `set_static_ip` en een rij „Statisch IP” in het kaartvenster (optie „Statisch IP-adres instellen (experimenteel)”): vast IPv4-adres met controle op dubbele adressen en een herstartmelding. Categorieschakelaar `show_static_ip`.
- **Basis:** webinterface (REST `/api/v0/generic/…` voor DNS, `data.lua` voor statisch IP), geen TR-064. **Schrijven is op geen enkele echte box getest; de veldnamen voor het statische IP zijn aangenomen.**
- Vertalingen (de/en/nl) en tests tegen gesimuleerde boxen (47 gevallen).

Oudere versies: zie de Duitse [README.md](README.md#versionshistorie).

## Licentie

MIT
