**🌍 Sprache · Language · Taal · Langue · Idioma**

| 🇩🇪 [Deutsch](README.md) | 🇬🇧 **English** | 🇳🇱 [Nederlands](README.nl.md) | 🇫🇷 [Français](README.fr.md) | 🇪🇸 [Español](README.es.md) |
|:---:|:---:|:---:|:---:|:---:|

[![Subscribe on YouTube](https://img.shields.io/badge/YouTube-Subscribe-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1)
[![Facebook](https://img.shields.io/badge/Facebook-Follow-1877F2?logo=facebook&logoColor=white)](https://www.facebook.com/meinesmartewelt)
[![Instagram](https://img.shields.io/badge/Instagram-Follow-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/meinesmartewelt)
[![TikTok](https://img.shields.io/badge/TikTok-Follow-000000?logo=tiktok&logoColor=white)](https://www.tiktok.com/@meinesmartewelt)
[![Blog](https://img.shields.io/badge/Blog-Read-3b6642)](https://meinesmartewelt.de)
[![Support](https://img.shields.io/badge/Support-Linktree-ed8c2a)](https://meinesmartewelt.de/linktree)

# FRITZ!Box Netzwerk

A Home Assistant integration that puts every device in the FRITZ!Box home network on your dashboard as a sortable table – with IP address, MAC address, connection type and the matching Home Assistant device name.

![Version](https://img.shields.io/badge/Version-2.5.1-blue)
![HACS](https://img.shields.io/badge/HACS-Custom-orange)

📺 **Video and guide for the network card (German):** [meinesmartewelt.de – FRITZ!Box Netzwerk for Home Assistant](https://meinesmartewelt.de/fritzbox-netzwerk-home-assistant/)

> This is the English edition of the README, which is available in five languages (see the language bar above). The German [README.md](README.md) is the main file and has the full card reference, the troubleshooting chapter and the complete version history. Sections marked “German only” are not translated yet. The integration and the card themselves are translated into German, English and Dutch.

---

## Contents

- [Screenshots](#screenshots)
- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Setup](#setup)
- [Settings](#settings)
- [Notification Center (optional)](#notification-center-optional)
- [Sensors](#sensors)
- [Events](#events)
- [Mesh and repeaters](#mesh-and-repeaters)
- [Mesh assignment and device photos](#mesh-assignment-and-device-photos-since-220)
- [MAC filter and pairing](#mac-filter-and-pairing)
- [Parental control: access profiles](#parental-control-access-profiles)
- [CPU and RAM of the box](#cpu-and-ram-of-the-box)
- [DNS settings](#dns-settings)
- [Static IP address](#static-ip-address)
- [The dashboard card](#the-dashboard-card)
- [Services](#services)
- [Blueprints](#blueprints)
- [Version display and update notice](#version-display-and-update-notice)
- [Languages](#languages)
- [Security](#security)
- [Known limitations](#known-limitations)
- [Troubleshooting](#troubleshooting)
- [File integrity](#file-integrity)
- [Development and tests](#development-and-tests)
- [Version history](#version-history)
- [License](#license)

---

## Screenshots

<p align="center"><img src="docs/images/banner.png" alt="FRITZ!Box Netzwerk" width="360"></p>

**“Network” tab** – all devices as a sortable table with a filter bar (Active, Inactive, Guest, Blocked, Update, Fixed IP, VPN, New, Long offline), IP and MAC address, manufacturer, connection, link to the Home Assistant device, label and note.

![Network tab: device list with filter bar](docs/images/netzwerk.png)

**“Online monitor” tab** – current download and upload rate with history, load by priority and the top consumers. Tapping a consumer opens the device popup.

![Online monitor tab](docs/images/online-monitor.png)

**Detail popup** – here for the FRITZ!Box: name, IP and MAC address, status, IP type, internet access, filter profile, firmware update, features and last seen, plus the buttons *Open web interface* and *Block internet*.

<img src="docs/images/geraete-popup.png" alt="Device detail popup" width="320">

**“Settings” tab** – Wi-Fi switches, QR code, MAC filter, reconnect, restart, mesh group with online counter and expandable sections (app version, FRITZ!Box with temperature, internet connection, home network).

![Settings tab](docs/images/einstellungen.png)

More in the video and guide (German): [meinesmartewelt.de – FRITZ!Box Netzwerk for Home Assistant](https://meinesmartewelt.de/fritzbox-netzwerk-home-assistant/).

---

## Features

- All known network devices of the FRITZ!Box as **one** table on the dashboard
- **Sortable** by clicking any column header, also by keyboard; **search** over name, IP, MAC, model and Home Assistant name
- **Filter bar**: All, Active, Inactive, Guest, Blocked, Update, Fixed IP, VPN – every button can be hidden individually
- **Wi-Fi band** (2.4 / 5 GHz), **manufacturer from the MAC address** (bundled list, no internet access), **copy MAC with one click**
- **IP filter with wildcards** (`192.168.2.*`) to split a large network over several cards
- **Detail popup** per device with all fields, Wake-on-LAN, rename, label/note/“reserved” marker and a jump to the Home Assistant device
- **Last seen**, **internet access switch** (verified since 2.3.6), **IP type** (fixed or dynamic)
- **Connection sensors** (down/upload rate, line sync rates, external IP, online time, connection state) and **events** (“new device”, “external IP changed”)
- **Mesh group**: FRITZ!Box and repeaters as one unit, button “Restart all FRITZ! devices”
- **Mesh assignment by drag & drop (since 2.2.0):** attach devices, switches and cascaded repeaters/FRITZ!Boxes to another station in the mesh map – stored in Home Assistant only. **Device photos (since 2.2.0):** upload a photo per device or take one with the phone camera; scaled to 320 px.
- **Wi-Fi MAC filter** on/off and temporary release (“pairing”)
- **Parental control**: switch access profiles per device, also temporarily
- **DNS settings** of the box (since 1.8.0): read and change
- **Static IP address** per device (since 1.8.0, verified since 2.3.6): assign with a check against duplicate addresses, button in the popup; the write path was reworked in 2.0.0 (REST interface, read-back check)
- **Reservations of the box** (since 2.0.0, untested on a box): devices with “Always assign this network device the same IPv4 address” are read from the box and counted as fixed
- **VPN devices** (since 2.0.0, untested on a box): peers the box reports with the VPN flag but without a MAC address (e.g. WireGuard) are no longer dropped from the list; the **VPN** filter button (`filter_vpn: false` hides it) shows only these devices
- **Version display and update notice** on the control page of the card
- Fully configurable through the UI incl. **free colors**, three languages (de, en, nl)

The card ships with the integration and is registered as a Lovelace resource automatically.

---

## Requirements

- Home Assistant 2024.11 or newer
- A FRITZ!Box with **“Allow access for applications”** enabled (Home Network → Network → Network Settings)
- A FRITZ!Box user with the permission **“FRITZ!Box Settings”**

---

## Installation

### Via HACS (recommended)

1. HACS → Integrations → menu top right → **Custom repositories**
2. Add `https://github.com/Meine-smarte-Welt/fritzbox_netzwerk` as category *Integration*
3. Install “FRITZ!Box Netzwerk”
4. Restart Home Assistant

**Pre-releases (beta, release candidate):** HACS only lists them if you enable **“Show beta versions”** when downloading. With a beta installed, the version display in the card also points to newer betas.

### Manually

Copy the folder `custom_components/fritzbox_netzwerk` into the `config` directory of Home Assistant and restart.

---

## Setup

Settings → Devices & services → **Add integration** → “FRITZ!Box Netzwerk”.

| Field | Meaning |
| --- | --- |
| Address | Host name or IP address, usually `fritz.box` |
| User name | FRITZ!Box user with the permission “FRITZ!Box Settings” |
| Password | The matching password |
| Encrypted connection | HTTPS instead of HTTP to the FRITZ!Box |
| Port | `0` uses the default ports; or enter your own |
| Remote access via MyFRITZ!/HTTPS | Uses HTTPS and the TR-064 path prefix `/tr064` |

The credentials are checked immediately (reachable, login valid, hosts service usable). If one fails, the dialog names the concrete cause.

For remote access enter the MyFRITZ! or DynDNS address **without protocol, port and path**, enter the HTTPS port separately and enable “Remote access via MyFRITZ!/HTTPS”. **Note:** `fritzconnection` does not verify the TLS certificate; over the open internet a VPN to your own FRITZ!Box is the safer choice (details in the German README).

---

## Settings

Via *Configure* on the integration:

| Setting | Default | Meaning |
| --- | --- | --- |
| Polling interval | 60 s | How often the device list is fetched (30–3600 s) |
| Record IP type | on | Whether DHCP/static is determined |
| IP type interval | 15 min | Cycle of the IP type collection |
| Record Wi-Fi band per device | on | Reads the connected devices per Wi-Fi network so the card can show the band |
| Create device trackers | off | One `device_tracker` per network device |
| Create repeaters as own devices | on | One Home Assistant device per AVM repeater, mesh sensor, “restart all” button |
| FRITZ!Box control | off | Wi-Fi switch, MAC filter switch, pairing button, reconnect/restart buttons |
| Guest Wi-Fi service (since 1.9.1) | Automatic | Number (1–4) of the box's Wi-Fi service that is the guest network. “Automatic” detects it itself; only change it if the guest switch or QR code shows the wrong network |
| Check daily for a new version | on | Asks GitHub once a day for the latest version; no data about you or the box is sent |
| Control parental-control access profiles | off | Enables the services and the profile selection in the popup |
| Change DNS settings of the box | off | Allows `set_dns_settings` to write; reading and the preview always work |
| Set static IP address | off | Allows `set_static_ip` and the card button to write; the preview (`dry_run`) always works |
| Read CPU and RAM of the box | off | Three sensors from the box web interface |
| Create network devices as own devices | off | One HA device per selected device, selected by pattern |
| Send messages to the Notification Center (since 2.0.0) | on | Master switch for the optional connection, see [Notification Center](#notification-center-optional) |
| Message types to send (since 2.0.0) | all | Which message types go to the Notification Center (connection lost, monitored device offline, new device) |
| Pairing duration | 5 min | How long the MAC filter stays off during pairing (1–120 min) |
| Mark as “lost” after (days) (since 2.0.2) | 7 | A device that is offline and has not been seen for more than this many days counts as “lost” (filter, mark, sensor). 0 = off. Switch it off per device in the popup with “Ignore offline status” |
| Allow removing unused connections (since 2.0.2) | off | Enables the `remove_unused_connections` service and the “Release unused IPs” button in the card |
| Detect cascaded FRITZ!Boxes as intermediate stations (since 2.1.2, verified since 2.3.6) | off | A FRITZ!Box connected by cable behind another one counts as an intermediate station in the mesh map with a single cable link (router icon). Unverified; without the option the switch detection works as in 2.1.0 |
| Device trackers for network devices (pattern, since 2.2.0) | empty = all | Like “Network devices as devices”: only devices matching the pattern (IP, MAC, name, host name, label; `*` wildcard, `!` excludes) get a device tracker. Existing trackers stay (issue #42). |

---

## Sensors

| Sensor | State | Purpose |
| --- | --- | --- |
| `sensor.<name>_gerate` | Number of connected devices | Carries the full device list in the attribute `hosts`; data source of the card |
| `sensor.<name>_gerate_mit_update` | Count | Automation “new firmware available” |
| `sensor.<name>_gerate_gesamt` | Count | All known devices (active and inactive) – the same number as “Devices in total” under Home network in the card (since 2.0.3) |
| `sensor.<name>_gesperrte_gerate` | Count | Parental-control monitoring |
| `sensor.<name>_download` / `_upload` | kB/s | Current transfer rate |
| `sensor.<name>_mesh` | Count online | FRITZ! devices reachable (box + repeaters); only with repeaters |
| `sensor.<name>_download_leitungsrate` / `_upload_leitungsrate` | Mbit/s | Maximum line sync rate |
| `sensor.<name>_externe_ip` | IPv4 address | Current public IP |
| `sensor.<name>_externe_ipv6` | IPv6 address | Public IPv6 address of the box; attributes `prefix`, `prefix_length` (since 2.1.0) |
| `sensor.<name>_online_seit` | Timestamp | Since when the connection is up |
| `sensor.<name>_download_diesen_monat` | Data size (GB) | Internet download in the current month, from the box's TR-064 counters; attributes `monat`, `vollstaendig`, `vormonat`, `vormonat_bytes` (verified since 2.3.7) |
| `sensor.<name>_upload_diesen_monat` | Data size (GB) | Upload in the current month, as above (since 2.3.6) |
| `binary_sensor.<name>_internet_verbunden` | Connected/Not connected | Is the box online? |

If the WAN service is missing (e.g. the box runs as access point only) these sensors stay “unknown” without affecting the device list. The attribute `hosts` is excluded from the recorder.

## Events

Since 1.6.2: “new device” on first appearance in the home network and “external IP changed”, usable in automations without extra TR-064 calls.

---

## Mesh and repeaters

The FRITZ!Box and its AVM repeaters form the mesh. The integration treats them as **one group**: repeaters appear as own devices below the box, there is an online counter and the button “Restart all FRITZ! devices” (repeaters first, box last). Since 1.6.3 the card shows in “Connected via” which mesh neighbour a device uses, with the link rate. No signal strength in dBm (the mesh list does not provide it). Since 1.9.0 a device is also treated as a repeater if the box's mesh topology lists it as a mesh member, the Wi-Fi band of devices behind a repeater is read from the mesh interface name (both assumptions untested on real hardware), repeaters that only have a password (no user name) are retried with an empty user name, and the list can be grouped by mesh connection (`group_by: mesh`). Details: German README.

## Mesh assignment and device photos (since 2.2.0)

**Mesh assignment.** If the topology is not detected correctly (a switch, a cascaded FRITZ!Box), set it yourself in the mesh map. Stored **in Home Assistant only**; the FRITZ!Box is not changed.

- **Edit (administrators only):** open the *Mesh* tab and tap **“Edit assignment”**. Drag repeaters, switches and devices onto another station (box, repeater, switch), in the drawing or in the lists. Possible targets get a dashed outline, the target under the pointer turns green. On a phone: press and hold briefly, then drag. **“Done”** leaves the mode.
- **Without dragging:** the device popup has a **“Mesh assignment”** section with a selector “Attached to station” (default “Automatic”).
- **Intermediate station:** **“Treat as intermediate station”** turns a device (switch, cascaded FRITZ!Box) into a station that others can be attached to (issue #41). Automatic detection of cascaded FRITZ!Boxes is an option (verified since 2.3.6).
- **Loop protection:** a station cannot be attached below itself or one of its own children.
- **Reset:** “Automatic” resets one device, **“Reset all”** all manual assignments. Manual ones are marked “manual”.
- **Services:** `set_mesh_parent`, `set_mesh_hub`, `reset_mesh_topology` (administrators only).
- **Optional details (verified since 2.4.2, contributed by @Grandman1701, PR #52; `signal_dbm`, PR #55):** `set_mesh_parent` also accepts `band` (`2.4`, `5`, `6`), `link_mbit`, `signal_dbm` (−120 to 0, signal strength in dBm) and `source` (short name, e.g. `OpenWrt`) for connection details the FRITZ!Box does not know, such as values reported by an access point. They replace the device's band and link rate, and the card shows the source instead of “manual”. Without them (also when dragging in the card) the box's values apply again; “Automatic” clears them.

#### WLAN metadata from external access points (e.g. OpenWrt)

Since version 2.4.0, external WLAN access points can be marked
using `set_mesh_ap`.

The extended `set_mesh_parent` service allows additional
connection metadata to be provided:

- `band`: WLAN frequency band (2.4, 5 or 6 GHz)
- `link_mbit`: TX link rate in Mbit/s
- `signal_dbm`: WLAN signal strength in dBm (−120 to 0)
- `source`: Data source, for example OpenWrt

This information can be supplied by a Home Assistant automation
using data from another integration.

##### Example: Synchronizing OpenWrt WLAN clients

This example requires a sensor named `sensor.openwrt_wlan_clients`
with a `clients` attribute containing the MAC address, WLAN band
and TX link rate of each connected client.

```yaml
alias: OpenWrt - Mesh Client Synchronization
description: Synchronize OpenWrt WLAN clients with FRITZ!Box Netzwerk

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

Replace `B8:EC:A3:DC:7A:18` with the MAC address of your
own access point.

The access point must also be marked as a WLAN access point
using `set_mesh_ap` or the device popup.

**Notes:**

- All additional parameters are optional.
- The example converts TX link rates from kbit/s to Mbit/s.
- The automation synchronizes currently connected clients.
- Disconnected clients are not automatically reset by this simplified example.
- The sensor structure and TX rate units depend on the external integration.
- Other access points can use the same service.
- The FRITZ!Box configuration is not modified.

**Device photos.** The device popup has a **“Photo”** section (upload/remove for administrators only). The browser scales the image to at most 320 px (longest edge) and sends a JPEG; the server re-encodes it and strips EXIF/GPS. On Android and iOS/iPadOS there is also a **“Camera”** button that opens the device's camera app (`<input type="file" capture>`) – this works over **http and https** because the page needs no camera access of its own. On desktop there is only **“Upload”**. Stored in `<config>/fritzbox_netzwerk/images/<entry_id>/<mac>.jpg`.

> **Test status:** device photos are confirmed since 2.3.3, manual mesh assignment since 2.3.4 (community feedback). Camera capture and touch dragging are not confirmed separately.

## New in 2.3.0: Wi-Fi quality, own switches, radio channels

The current test status of each feature is listed in [EXPERIMENTELL.md](EXPERIMENTELL.md) (German).

- **Wi-Fi quality (tab “Wi-Fi”):** a score from 0 to 100 per active Wi-Fi device from signal strength and data rate (data rate only where the box reports no signal), values per band, hints and a schematic per station. Integration option *Wi-Fi quality and radio channels* (on by default), card option `show_wlan`.
- **Radio channels (#49):** one diagnostic sensor per band with the current channel. No interference sources and no “refresh” button.
- **Own switches and ports (#46):** add switches without an IP address in the card (*Settings → Own switches*), drag devices below them in the *Mesh* tab, note ports in the device popup. New services `add_mesh_switch`, `remove_mesh_switch`, `set_mesh_port` (administrators, stored in Home Assistant only).
- **Orphaned devices (#45):** removed repeaters and inactive network devices can now be deleted on their device page. Nothing is deleted automatically.
- **Rate per band (#43):** the repeater sensor has an attribute `raten_je_band` if the box reports several bands.

---

## Feedback and privacy

Feedback and wishes: **https://feedback.meinesmartewelt.de/**.

The card sends **nothing on its own**. ✕, *Give feedback* and *Request a feature* open that page in a popup; it is loaded only after your click (the server then sees your IP address, as with any page visit). The address carries the kind, project name, version, feature and Home Assistant version; your text and up to three images are sent only when you submit. For ✓ a small window shows what will be sent. The card includes no device names, IP or MAC addresses; please do not enter them and check your screenshots. Apart from that the integration asks GitHub once a day for the latest version (can be turned off).

**Individual help:** [my tickets](https://meinesmartewelt.de/meine-tickets)

**Meine smarte Welt** – following supports my work: [YouTube](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1) · [Facebook](https://www.facebook.com/meinesmartewelt) · [Instagram](https://www.instagram.com/meinesmartewelt) · [TikTok](https://www.tiktok.com/@meinesmartewelt) · [GitHub](https://github.com/meine-smarte-welt) · [Blog](https://meinesmartewelt.de) · [Support](https://meinesmartewelt.de/linktree)

---

## DNS filter and Wi-Fi environment (since 2.5.0)

**DNS filter.** Shows and controls the FRITZ!Box DNS filter: on/off, filter lists (add, enable, remove, update) and domain exceptions (block or allow). Needs the option to change the box DNS settings and a FRITZ!OS with DNS filter. You get the switch "DNS filter", the sensor "Blocked DNS queries" and a card section under Settings. Actions `get_dns_filter` and `change_dns_filter` (administrators only). Device filters and DNS rebind exceptions are not included.

**Wi-Fi environment and interference (#49).** `get_wlan_environment` returns nearby networks, other radio signals (no name or MAC, probably interference) and channels the box flags, from the last scan. `scan_wlan_environment` (`confirm: true`, needs the control option) starts a new scan. **All Wi-Fi connections drop briefly.** The card shows both in the Wi-Fi tab (administrators only).

Both use the undocumented web interface (observed on a 5690 Pro, FRITZ!OS 8.54 beta).

## MAC filter and pairing

With *FRITZ!Box control* enabled you get `switch.<name>_mac_filter` (permanently on/off) and `button.<name>_pairing_starten` (switch the filter off for the set time, then **automatically back on**). Service `set_mac_filter` and `start_pairing` do the same from automations.

## Parental control: access profiles

The integration **switches between existing access profiles** (Internet → Filters → Access profiles); you still create and edit them in the FRITZ!Box. Enable the option, then use the row **Access profile** in the device popup or the services `list_access_profiles`, `get_access_profile`, `set_access_profile`. With a number of minutes the profile applies only that long, then the previous one is restored. The row can be hidden with `show_parental: false`. Uses the undocumented web interface, not TR-064.

## CPU and RAM of the box

The option “Read CPU and RAM of the box” (off by default) creates three sensors: CPU load, RAM load, CPU temperature. They come from the web interface page `ecoStat`, not TR-064; confirmed since 2.3.2 – compare with System → Energy monitor if in doubt.

The values – including the **temperature** – also appear in the card on the *Settings* tab in the expandable *FRITZ!Box* section. With the option off, a hint is shown there instead of the values.

---

## Data usage per device

Option “Record data usage per device” (off by default). It answers **which device transferred how much data over the last week**, to find devices that talk to the internet too much or overload the Wi-Fi (request from #26).

**How it works:** TR-064 provides no per-device usage figures. The integration therefore reads the box's **Online Monitor** (web interface, undocumented REST API `api/v0/monitor/…`), which provides a **data rate** per device, and integrates it over time into daily and 7-day totals (download and upload separately). The values are **estimates**, not counters from the box.

**Prerequisites and limits:**
- In the FRITZ!Box, **“Save internet data rates”** must be enabled per device (Home network → Network → device → details; “Individual devices” in the Online Monitor, FRITZ!OS 7.90/8.0 or newer). Devices without it do not appear.
- Counting starts when the option is enabled; the box does not provide past values. A full week takes 7 days.
- Totals are kept in Home Assistant storage (8 days). If Home Assistant or the polling is down for a while, that time is missing from the totals (diagnostics count the gaps under `traffic.stats`).
- **Unit only plausibility-checked:** bytes per second; on a FRITZ!Box 5690 Pro (FRITZ!OS 8.40) the magnitude fits the box's counters, an exact comparison is still missing. If the numbers look wrong, set “Unit of the online monitor values” to bits per second in the options. Diagnostics show raw sample values under `traffic.shape.sample_values` for comparison with the box's Online Monitor.

**Sensors:** The option creates *Data usage status* (diagnostic; shows “Data available”, “Waiting for samples”, “No data source mapped”, “No matching samples” or “Fetch error”, the reason is in the attributes), *Data usage 7 days (all devices)* and *Biggest data consumer (7 days)* (device name, top-five ranking in the attributes). Each device with values also gets *<device> Daten 7 Tage* and *<device> Daten heute* (unit bytes, shown in GB; download, upload and daily trend as attributes). Device sensors only appear once values exist for the device. **If you see nothing, look at the status sensor first.**

**In the card:** column **Data (7 days)** with a bar (click the header to sort by the biggest consumer); the popup shows “Data (7 days)” with download/upload, “Data today” and a daily trend. The column only appears when values exist; hide it with `show_traffic: false`. The CSV export contains the 7-day value in bytes.

---

## DNS settings

Since 1.8.0 the integration reads the DNS settings of the FRITZ!Box and – only after you enable the option – can change them.

| Place in the FRITZ!Box | Service field |
| --- | --- |
| Internet → Account Information → DNS Server (IPv4) | `internet_ipv4_custom`, `internet_ipv4_dns1`, `internet_ipv4_dns2` |
| Internet → Account Information → DNS Server (IPv6) | `internet_ipv6_custom`, `internet_ipv6_dns1`, `internet_ipv6_dns2` |
| Home Network → Network → Network Settings → Advanced → IPv4 | `home_ipv4_dns` |
| Home Network → Network → Network Settings → Advanced → IPv6 | `home_ipv6_dns`, `home_ipv6_advertise` |

- `fritzbox_netzwerk.get_dns_settings` only reads and returns the values as a response.
- `fritzbox_netzwerk.set_dns_settings` changes only the fields you pass. Addresses are validated, the box is read first, checked after writing and the previous state is restored on a mismatch. If the box asks for a two-factor confirmation, nothing is changed.
- `dry_run: true` shows what would change and works without the option.

**Test status (honest):** the structure of the responses `dnscfg` and `ipv6`, the login and the write format were only **read** on a FRITZ!Box 5690 Pro. **Writing is not tested on any real box.** The REST interface (`/api/v0/generic/…`) is undocumented by AVM, not TR-064, and may change with FRITZ!OS. Wrong DNS servers can disturb name resolution in the whole home network – note the values first.

Since 2.3.3 the DNS settings count as confirmed (community feedback).

## Static IP address

Since 1.8.0 the integration can assign a fixed IPv4 address to a device – this corresponds to *Home Network → Network → edit device → “Always assign this network device the same IPv4 address”*. Enable the option “Set static IP address”.

- **Service:** `fritzbox_netzwerk.set_static_ip` with `mac`, `ip` and optional `dry_run: true` (preview, works without the option).
- **Button in the card:** in the device popup the row “Static IP” → *Set* → enter the address → *Check* (check only) or *Apply*. Can be hidden with `show_static_ip: false`.
- **No duplicate addresses:** the request is rejected if the address belongs to another active, fixed or “reserved”-marked device, is the box itself, lies outside the home network, is a network/broadcast address or not a valid device address. An offline device with the same address and an address inside the DHCP range only produce a warning.
- **Restart needed:** the new address applies only after the device has been restarted or reconnected to the network.
- **Safety net:** after writing, the state is read again (`query.lua`, otherwise REST or `edit_device`). If the assignment is not active afterwards, the service reports an error and – if it was active before – restores the previous state. An HTTP 200 alone does not count as success. If the state cannot be read back, the response says `verified: false` with a note.
- **Two-factor confirmation:** if the box asks for a confirmation, nothing is changed. A user with the extra confirmation enabled can make the box discard changes without any message – use a user without it for the integration.

**How it writes (since 2.0.0):** through the REST interface of the web interface, as a third-party project describes it for FRITZ!OS 8.25 (`jvejmelka/fritzbox-static-lease`): `PUT /api/v0/generic/landevice/landevice/<UID>` with `{"static_dhcp": "1"}`, the wanted address is added as `"ip"`. Up to 1.9.x the integration used form fields of `data.lua` that had only been *assumed* and that the box did not accept – changing the address did not work. The old path is now only a fallback if the box answers the REST request with an HTTP error (older FRITZ!OS).

**Test status (honest):** the duplicate check and the whole write flow are covered by tests against a **simulated** box. **Not** tested on a real FRITZ!Box: the `ip` field of the REST request is untested even in the third-party project, and the field names of the fallback are assumed. Many boxes keep reporting the old address until the device reconnects – the service then points that out. If it fails on your box, please open an issue with the error text and the diagnostics download.

---

## Notification Center (optional)

The integration can send messages to the **Notification Center** – a separate, also optional
“Meine smarte Welt” integration that collects, sorts and delivers messages. **Without the Notification Center installed
nothing happens:** no error, no extra log entry, no extra request to the FRITZ!Box.

It reports over the Home Assistant event bus (no MQTT, no broker). The texts are sent once, when registering, in five
languages (de, en, nl, fr, es); the Notification Center picks the display language. At startup only the **initial state**
is reported (visible, no push), afterwards only state changes – no repeats.

| Message type | Urgency | Triggers when … | Closes |
| --- | --- | --- | --- |
| Connection to FRITZ!Box lost | Warning | a request to the box fails (the entities become “unavailable” at the same time) | on the next successful request |
| Monitored device offline | Info | a monitored device is no longer active in the device list | when it is active again |
| New device on the network | Info | a device appears in the home network for the first time (same trigger as the “New device” event entity) | one-off message, stays until acknowledged in the Notification Center |

**Monitored** are exactly the devices the integration already gives a “connected” status: repeaters (setting “Create
repeaters as own devices”) and the network devices selected by IP pattern (setting “Create network devices as own
devices”). All other devices only report “New device”.

**Settings** under *Configure*: a master switch “Send messages to the Notification Center” and a selection of “Message
types to send” (sorted by urgency). Off means nothing is sent, and the Notification Center closes already open messages
of that type. A change reloads the integration like any other setting. The switches exist **only in this dialog**, not in
the dashboard card.

**What the messages contain:** the device name (for “New device” also the IP address), nothing else – no credentials, no
vendor or connection details. The MAC address serves as a technical identifier so a message can be closed later; it is in
the event, not in the message text. Neither names nor addresses end up in the log or the diagnostics download; the
download only lists the switch state and how many messages per type were sent since startup.

**Limits:**

- There is deliberately **no delay of its own** and no new threshold: if the box reports a monitored device as inactive in
  one poll, the message appears and closes at the next poll in which it is active again. If that is too noisy, switch
  off the message type “Monitored device offline”.
- “New device” reports a device that appeared while Home Assistant was off as an initial state after startup (visible,
  no push). Right after setup it reports nothing – like the event entity.
- If the login fails repeatedly and Home Assistant asks for re-authentication, that is not a “connection lost” message;
  Home Assistant shows its own notice for that.
- **Test status:** checked only against a **simulated** event bus (bridge and triggers, 44 tests). **Not** against a real
  Notification Center, and not on a real FRITZ!Box or in a running Home Assistant. Feedback explicitly welcome.

---

## The dashboard card

The card is shipped with the integration (`custom:fritzbox-netzwerk-card`). It has a graphical editor; every column, filter, the control bar and the popup rows can be switched on or off individually, colors are free to choose, three languages. The full reference (columns, sorting, IP filter, tabs, grouping, CSV export, guest Wi-Fi QR code, swiping on phones, colors) is in the German README.

**Tabs (on by default since 2.3.0):** with *Show categories as tabs* the card gets a tab bar. **Network** holds the device table. **Online monitor** shows the current rate, load by priority, connection details and online counters; tap a top consumer to open that device's popup. **Mesh** draws the FRITZ!Box, repeaters and their devices: tap the box or a repeater to open its popup, tap “N devices” to expand the node's device list, and tap a device in it for its popup. **Settings** (always the last tab) holds the switches and the expandable sections *App version*, *FRITZ!Box* (model, FRITZ!OS, IP address, uptime, plus temperature, CPU and RAM with the option “Read CPU and RAM of the box”), *Internet connection* and *Home network*. Video and guide (German): [meinesmartewelt.de](https://meinesmartewelt.de/fritzbox-netzwerk-home-assistant/).

**New in 2.0.2 – title bar:** the card header now has an icon (`show_icon`), the title (`show_title`, default **“FRITZ!Box Netzwerk”** instead of “Netzwerkgeräte”; the old default is mapped automatically, custom titles stay) and, on the right, the box's current download ↓ and upload ↑ (`show_rates`). All three can be switched in the editor. The icon is 256 × 256 px (512 × 512 for @2x) and shown at 28 px – nothing needs resizing. Whoever only had `show_title: false` keeps the hidden header.

**New in 2.0.2 – lost devices:** *Mark as “lost” after (days)* in the options (default 7, 0 = off): a device that is offline and has not been seen for longer counts as lost. The card gets a **Lost** filter (`filter_verloren`), a mark behind the name (`color_lost`) and a popup row; per device *Ignore offline status* switches it off (also `set_device_note` with `lost_ignore`). Devices without a recorded “last online” time are never lost. Only tested against test data.

**New in 2.0.2 – release unused IPs:** the toolbar button runs *Remove all unused connections* in the FRITZ!Box (Home network → Network → Network connections). It appears only with the option *Allow removing unused connections* and asks you to click twice. Removed entries cannot be restored. **Test status:** the web UI's request (`PUT /api/v0/generic/landevice`, `{"cleanup_landevices":"1"}`) was observed in the browser on a real FRITZ!Box 5690 Pro (FRITZ!OS 8.40). Confirmed since 2.3.2.

**Also in 2.0.2:** names and types in the mesh map are no longer cut off (wider nodes, long lines compressed, tooltip with the full name); the “Static IP – Set” row in the popup is hidden when the device or box already reports a fixed IP.

```yaml
type: custom:fritzbox-netzwerk-card
entity: sensor.fritz_box_5690_pro_netzwerk_gerate
title: Home network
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
ip_filter: ""           # e.g. "192.168.2.*"
show_parental: true     # access profile row in the popup
show_static_ip: true    # static IP row in the popup
sort_by: ip
sort_dir: asc
```

---

## Services

> **Since 2.5.0:** `gast_wlan_info` and all actions that change something require an administrator account. Exceptions (read only): `list_access_profiles`, `get_access_profile`, `get_dns_settings`. Automations without a user keep working. The integration's switches and buttons behave like any Home Assistant entity.

If several boxes are set up, all services accept an optional field `config_entry` that selects the box.

| Service | Purpose |
| --- | --- |
| `set_device_name` | Rename a device in the box |
| `wake_on_lan` | Wake a device |
| `set_internet_access` | Block/allow internet access of a device |
| `set_mac_filter`, `start_pairing` | Wi-Fi MAC filter and temporary pairing |
| `reboot_mesh` | Restart repeaters and box |
| `gast_wlan_info` | Guest Wi-Fi data (for the QR code), administrators only, guest network only |
| `set_wlan_channel` | Set the radio channel of a band |
| `set_device_note` | Label, note and “reserved” marker (stored in Home Assistant only) |
| `set_mesh_parent`, `set_mesh_hub`, `reset_mesh_topology` (since 2.2.0) | Manual mesh assignment (stored in Home Assistant only, administrators) |
| `remove_unused_connections` (since 2.0.2) | Run “Remove all unused connections” in the box; `dry_run` previews. The option *Allow removing unused connections* is required to write. `set_device_note` also takes `lost_ignore` |
| `mark_devices_reserved` | Mark many devices as “reserved” by IP pattern (stored in Home Assistant only; `dry_run` previews) |
| `list_access_profiles`, `get_access_profile`, `set_access_profile` | Parental-control profiles |
| `get_dns_settings`, `set_dns_settings` | DNS settings of the box |
| `set_static_ip` | Fixed IPv4 address for a device |
| `install_blueprints`, `update_oui` | Install blueprints, update the manufacturer list |

## Blueprints

The integration ships blueprints and a script; the button “Install blueprints” copies them into your Home Assistant configuration. Details: German README.

---

## Version display and update notice

The installed version is shown in the card (gear tab → app version), in the card editor and in the options dialog. If a newer release exists on GitHub (checked once a day), it is highlighted in orange with a link to the release notes.

## Languages

German, English and Dutch – in the config flow, entities, services and the card (language from Home Assistant, fallback English). The **README** is available in five languages: German, English, Dutch, French and Spanish (language bar at the top of each file).

## Security

Write actions need administrator rights; inputs are validated in the backend; texts in the card are escaped. Options for experimental write features are **off by default**, and risky actions have preview modes (`dry_run`) where possible.

---

## Known limitations

Unverified features with test steps are listed in [EXPERIMENTELL.md](EXPERIMENTELL.md) (German).

- **Monthly data volume (since 2.3.6, verified since 2.3.7)** is counted from the box's TR-064 total counters. If the box restarts, traffic since the last poll is missing; values are minimums and may differ from the box's own online counter. The first recorded month is incomplete.
- **Simple (unmanaged) switches** are invisible to the FRITZ!Box. Automatic detection only finds nodes with several wired links in the mesh data; add others under “Own switches”. Since 2.3.6, false detections can be unticked in the device popup.
- **“Remove all unused connections” (since 2.0.2):** TR-064 has no action for it; the integration uses the web UI's REST interface. The request was observed on a real FRITZ!Box 5690 Pro; confirmed since 2.3.2.
- **“Lost” (since 2.0.2)** is based on the “last online” time the integration records itself; devices without it are never lost. Tested against test data only.
- **Static IP in the popup:** if the device or box already reports a fixed IP, the row is hidden since 2.0.2. There is no function to change or release an existing reservation.
- **Notification Center (since 2.0.0)** is only tested against a simulated event bus, not a real Notification Center or real hardware; the switches exist only in the Configure dialog, not in the card, see [Notification Center](#notification-center-optional).
- **Static IP is confirmed by users since 2.3.6** and, like the DNS settings (confirmed since 2.3.3), uses the undocumented web interface of the box. The REST route for the static IP follows a third-party description for FRITZ!OS 8.25. They may break with any FRITZ!OS update.
- **DHCP reservations only partly recognised.** The box does not report reservations *inside* the DHCP range via TR-064. Since 2.0.0 the integration additionally reads them from the web interface (same cycle as the IP type, `query.lua`, otherwise `netDev`); whether your FRITZ!OS delivers the flag is untested. If not, such devices still show as “dynamic” – the diagnostics download (`reservations`) says which way worked. Alternatively mark devices by hand or in bulk (`mark_devices_reserved`).
- **Mesh assignment and photos (since 2.2.0)** are only tested against simulated data and in jsdom, not on a real FRITZ!Box, browser or phone. Automatic switch/cascade detection remains a heuristic; manual assignment replaces it where it is wrong.
- **Mesh only in parts:** no signal strength in dBm.
- **Data volume per device** is not provided by the box via TR-064.
- **VPN devices (issue #29), VPN button:** entries without a MAC address used to be dropped as stale; peers the box marks as VPN (flag `X_AVM-DE_VPN` or a VPN/WireGuard/IPsec interface type) and that have an IP address are now kept, with the identifier `VPN:<IP>`. They show up in the list and the counters but get no entities and none of the actions that need a MAC address (wake, block, rename, static IP). **Whether the box lists WireGuard peers this way is untested**; there is no documented interface to query them separately. The diagnostics download (`box_hosts.without_mac_samples`) shows how the box marks such entries.
- Devices are matched to Home Assistant devices only by MAC address.
- The full list is in the German README.

## Troubleshooting

German only: see the chapter “Fehlerbehebung” in [README.md](README.md#fehlerbehebung). Two notes: HACS decides itself when it shows a new release (issue #28) – use ⋮ → *Update information* on the repository in HACS; and for missing offline devices (issue #24) first check the setting “Hide disconnected devices” and the default filter of the card – until 2.0.0 that setting also emptied the “Inactive” and “Long offline” views. If devices are still missing, attach the diagnostics download and the debug log to the issue – it shows how many entries the box delivered (`box_hosts`). Logger: `custom_components.fritzbox_netzwerk`; the diagnostics download is anonymised.

## File integrity

Every `.py`, `.js` and `.yaml` file starts with a SHA-256 header over its content (from line 2). Check with `tail -n +2 file.py | sha256sum`. The hashes of the JSON files are listed in the German [README.md](README.md#datei-integrität).

## Development and tests

```bash
pip install fritzconnection==1.15.1 segno==1.6.6 pytest
python3 -m pytest -q tests
node tests/test_card_editor_title.js custom_components/fritzbox_netzwerk/www/fritzbox-netzwerk-card.js
```

The tests for 2.0.0 (`test_issue30_dns.py`, `test_static_ip.py`, `test_vpn_and_reservations.py`, with a `conftest.py` that loads the modules without Home Assistant) also come as a separate package, not in the repository. They run against a simulated FRITZ!Box.

The tests for the Notification Center in 2.0.0 (`test_notification_bridge.py`, `test_nc_catalog.py`, `test_coordinator_nc.py`, `test_updates_prerelease.py`, with their own `conftest.py` that replaces Home Assistant with stubs) come with the release as a separate package, not in the repository.

The repository contains the tests for 1.9.0 (`tests/test_issues_1_9_0.py`, `tests/conftest.py`, `tests/test_card_editor_title.js`); they run against synthetic data, not real hardware. The 1.8.0 tests for `dns_settings.py` and `static_ip.py` are not checked in.

## Version history

### 2.5.1 – feedback evaluated, colour legend in the mesh map

- **Verified (no longer experimental):** DNS filter, Wi-Fi environment and interference sources, signal and rates behind repeaters (#51), guest Wi-Fi protection, powerline, repeater sensors, `set_wlan_channel`. Basis: “works” feedback for 2.5.0.
- **New:** a legend below the mesh map explains the line colours.
- **Fixed:** with several repeaters one line colour painted over the shared trunk of the others.
- **Still experimental:** colouring lines by speed (to be confirmed again after the fix) and the row limit for all tabs (no feedback yet).

### 2.5.0 – security: admin required for actions, guest Wi-Fi protected, new repeater sensors, radio channel

- **Security:** `gast_wlan_info` and every action that changes something now require an administrator account. Only `list_access_profiles`, `get_access_profile` and `get_dns_settings` (read only, no passwords) stay open. Automations keep working; scripts and dashboards started by a non-admin are rejected.
- **Security:** `gast_wlan_info` no longer has a `service` parameter and never returns a network named like the main network. The setting “Guest Wi-Fi service” only offers 2–4.
- **Fixed (#51):** signal values the box delivers directly in dBm are used (experimental).
- **Fixed:** both powerline adapters show up in the mesh map (experimental).
- **New:** “connected devices” and “uplink” sensors per repeater, mesh lines coloured by speed (card option `color_lines_by_speed`), both inspired by [homeassistant-fritzmesh](https://github.com/werthdavid/homeassistant-fritzmesh) (experimental).
- **New (#49):** action `set_wlan_channel` (`band`, `channel`, `dry_run`) sets the radio channel; needs the FRITZ!Box control option (experimental).
- **New (experimental):** DNS filter; Wi-Fi environment and interference scan (#49).
- **Improved (experimental):** `max_visible_rows` now limits the height of every tab.

### 2.4.2 – deprecated device info, pull requests #53 and #55, feedback reviewed

- **Fixed (#54):** Home Assistant reported that `DeviceInfo` is changed by item assignment (`info["configuration_url"]`) and `update()`, which is deprecated and stops working in Home Assistant 2027.12.0. Repeater, device and data-usage devices now pass all fields to the constructor. Only checked against simulated data, not in a running Home Assistant.
- **Taken over from pull request #53 (thanks @Grandman1701):** devices behind an access point marked as WLAN show the Wi-Fi icon instead of the Ethernet icon in the table and the popup. One line in the card, untested.
- **Taken over from pull request #55 (experimental, thanks @Grandman1701):** `set_mesh_parent` optionally accepts `signal_dbm` (−120 to 0) and sets the device's signal strength; removing the assignment restores the box's value. Adjusted: indentation in `services.yaml`, translations (de, en, nl) added. The supplied tests are in the `tests` folder.
- **Verified (no longer experimental):** hide devices (`hide_devices`), band, link rate and source for mesh assignments (`mesh_meta`) and mobile-network rates (`mobile_rates`). Basis: "works" feedback without an open error report for the feature.
- **Open:** #51 (signal strength and transmit rate missing for a device behind a repeater; the box UI shows them, the mesh list does not), the feedback about mesh grouping and the FRITZ!Box 7560 behind a 7590.

### 2.4.1 – feedback reviewed, pull request #52, mobile-network rates

- **Verified (no longer experimental):** signal strength and rates behind repeaters (#51) and marking a station as Wi-Fi access point (#46). Basis: “works” feedback for 2.4.0 without an open error report.
- **Taken over from pull request #52 (experimental, thanks @Grandman1701, issue #47):** `set_mesh_parent` optionally accepts `band`, `link_mbit` and `source` (e.g. reported by an OpenWrt access point); the card shows the source instead of “manual”. Plus two README examples for syncing. Adjusted: `band` may also be `5`, `5.0` or `5 GHz`.
- **New (experimental, request from the feedback):** download/upload rate on mobile-network boxes (e.g. FRITZ!Box 6860 5G). If the box reports no or only zero rates over TR-064, the integration calculates the rate from the total counters; if only the sync rates are missing, the current rates are kept.
- The “works” feedback for switch detection and monthly volume was closed with 2.3.7; the error report about a FRITZ!Box 7560 behind a 7590 stays open (hint: option “cascaded FRITZ!Boxes”).
- Not yet tried on a real FRITZ!Box or a running Home Assistant.

### 2.4.0 – scroll bar, signal strength behind repeaters, hiding devices, access points

- **New:** When the card height is limited, the device list scrolls vertically with a bar at the edge (feedback).
- **Fixed (#50):** The “Mesh assignment” field in the device popup is no longer squeezed; select, checkbox, hint and port button now stack.
- **New (experimental, #51):** Signal strength (dBm) and separate send/receive rates for Wi-Fi devices from the mesh list, also behind repeaters: popup, `wifi` attribute, attributes of the repeater “link rate” sensor. Without the box's percentage value, the dBm figure feeds the Wi-Fi rating.
- **New (experimental, feedback “delete devices”):** Hide devices in the list (popup, service `set_device_note` with `hidden`), “Hidden” filter. Stored in Home Assistant only; TR-064 cannot delete single devices on the box.
- **New (experimental, request from #46):** Mark a station as Wi-Fi access point (service `set_mesh_ap`, checkbox in the popup); devices behind it show as Wi-Fi.
- Not yet tried on a real FRITZ!Box or a running Home Assistant; the card was only checked in a browser with test data.

### 2.3.7 – feedback reviewed: four features verified

- **Verified (no longer experimental):** switch detection with “not a switch”, invert filters, monthly data volume (sensors “Download/Upload this month”), reused web session. Basis: “works” feedback for 2.3.6 with no open error report; the single error report on switch detection (2.3.2) was addressed by the “not a switch” option in 2.3.6.
- **Changed:** No experimental feature is left; the list in the card settings is gone, while “Give feedback” and “Suggest a wish” stay.
- Not yet tested on a real FRITZ!Box or a running Home Assistant.

### 2.3.6 – feedback implemented: invert filters, monthly data volume, “not a switch”

- **New (experimental):** invert a filter in the card with a second click, e.g. “Guest” → “not Guest” (Guest, Blocked, Update, Fixed IP, VPN, New, Lost). A third click removes the inversion.
- **New (experimental):** sensors “Download this month” and “Upload this month” (GB), counted from the box's TR-064 total counters without the web interface. They start at zero on the first of the month and keep the previous month as an attribute. After a box restart, traffic since the last poll is missing, so the values are minimums. The first month is incomplete (`vollstaendig: false`).
- **Fixed (experimental):** a device wrongly shown as a switch can be unticked in the device popup (“Treat as intermediate station” off = “not a switch”); devices behind it move to its uplink. Ticking it again restores the detection. If no switch is found, the mesh map explains that simple switches are invisible to the FRITZ!Box and can be added under “Own switches”.
- **Verified (no longer experimental):** cascaded FRITZ!Boxes, static IP, VPN peers, data usage per device, blocking internet access.
- **Still experimental:** reused web session, switch detection (changed), invert filters, monthly data volume.

### 2.3.5 – confirmed features, subscribe and support

- **Confirmed (no longer experimental):** “Wi-Fi 6 GHz” switch and online monitor (feedback on 2.3.4).
- **New:** subscribe and Linktree links in setup and options; “Support” link in the card settings; buttons in the README.
- **Changed:** YouTube links open the subscribe confirmation.
- **Still experimental:** data usage per device, blocking internet access, static IP, cascaded FRITZ!Boxes, VPN peers, reused web session.

### 2.3.4 – radio channel, mesh assignment and switch detection confirmed

- **Confirmed (no longer experimental):** radio channel sensors per band, manual mesh assignment, switch detection.
- **Cleanup:** removed “experimental” from action, option and card editor names, messages and README for features already confirmed.
- **Still experimental:** 6 GHz switch, online monitor, data usage per device, blocking internet access, static IP, cascaded FRITZ!Boxes, VPN peers, reused web session.

### 2.3.3 – fixes from feedback and issues

- **Fixed (#46):** after setting a mesh assignment, note or photo the card kept the old state; the “Mesh assignment” section now also appears without a mesh map, and detected intermediate stations show a hint.
- **Fixed (not verified on a real box, #48):** a 6 GHz switch that was not detected at startup appears on the next poll.
- **Fixed (not verified on a real box):** radio channel: a band missing on the first read is no longer cached as empty.
- **New (experimental):** if the web interface delivers no values (e.g. older FRITZ!OS), the online monitor shows total rates and, if the box reports it, total volume.
- **New:** after you send feedback, the “Experimental” label disappears at that control (per user and version).
- **Confirmed:** device photos, external IPv6, MAC filter/pairing, DNS settings. **Experimental again:** 6 GHz switch and online monitor.

### 2.3.2 – Meine smarte Welt, fixes

- **New:** feedback in a popup with image upload and a link to the ticket system; “Meine smarte Welt” section in the card settings.
- **Improved:** the list of experimental features is expanded; the MAC filter is labelled too.
- **Fixed:** long device names squeezed the values in the mesh list into a vertical column.
- **Fixed (not verified on a real installation):** device photos could fail with “HTTP 400” when the upload arrived in pieces.
- **Fixed:** FRITZ!Box 5690 Pro: all Wi-Fi devices were shown as 6 GHz (#48).
- **Fixed:** a device connected via Wi-Fi could appear as a switch.
- **Improved:** on tri-band boxes both 5 GHz channels are shown in the attribute `alle_kanaele` and the WLAN tab (#49).
- **Confirmed:** 6 GHz switch, controls, online monitor, Wi-Fi quality, own switches and ports, tracker pattern, repeater rate, changing a fixed IP, unused connections, access profiles, CPU/RAM/temperature, mesh restart.

### 2.3.1 – switch 6 GHz, labels for experimental features

- **New (experimental):** “Wi-Fi 6 GHz” switch.
- **Fixed:** on tri-band boxes the 6 GHz radio could be taken for the guest Wi-Fi.
- **Fixed:** experimental features are now labelled where they appear (e.g. CPU and RAM) and in action names.
- **Improved:** tidier settings and mesh tabs.

### 2.3.0 – Wi-Fi quality, own switches, radio channels, issues #40–#49

- **New (experimental):** Wi-Fi quality tab, channel sensors (#49), own switches and port notes (#46), rate per band (#43).
- **New:** feedback buttons in the card, version in the header and editor.
- **Fixed:** 6 GHz devices shown as 2.4 GHz (#48); removed repeaters could not be deleted (#45); mesh map not fitted in a hidden tab.
- **Changed:** card options `show_tabs` and `show_controls` are now on by default; your own settings stay.
- **Fixed:** the diagnostics export now also redacts MAC-derived mesh IDs and station names.

### 2.2.0 – Mesh assignment by drag & drop, device photos, CSV export, issues #42–#44

- **New – mesh assignment by drag & drop (issue #41):** edit mode in the *Mesh* tab (administrators), a selector and “Treat as intermediate station” in the popup, loop protection, “Reset all”. New services `set_mesh_parent`, `set_mesh_hub`, `reset_mesh_topology`. Stored in Home Assistant only; automatic detection unchanged from 2.1.2.
- **New – device photos:** upload or take a photo (camera app via `capture`, over http and https); scaled to 320 px in the browser and again on the server, EXIF removed. Desktop: upload only.
- **New – option “Device trackers for network devices” (pattern, issue #42).**
- **New – link-rate sensor per repeater (issue #43)**, updated at most every 5 minutes.
- **Fixed – `via_device` deprecation warning (issue #44).**
- **Fixed – CSV export with filter “All”** exported only active devices when “Hide disconnected devices” (`hide_inactive`) was set; the export now ignores that setting. Reproduced only with that setting.
- **Note:** untested on a real FRITZ!Box, browser or phone (simulated data and jsdom only). Issue #41: the display can now be corrected by hand; automatic detection is not improved.

### 2.1.2 – Switch detection as in 2.1.0, cascade detection only as an option

**Integration**

- **Fixed – switch no longer detected in the mesh map (after 2.1.1):** The cascade rule from 2.1.1 (issue #41) always applied and classified every cable-connected FRITZ!Box as a switch, even plain end devices, so the switch list and links differed from 2.1.0. It is now only active when the new option **"Detect cascaded FRITZ!Boxes as intermediate stations (experimental)"** is on (default: off). Without the option the switch detection behaves exactly as in 2.1.0, and switches with a FRITZ!Box model show the switch icon again.
- **New – option "Detect cascaded FRITZ!Boxes as intermediate stations (experimental)":** With it, a FRITZ!Box that hangs behind another one as its own router counts as an intermediate station with a single cable link (router icon), as in 2.1.1. The diagnostics export reports whether the option is on (`cascade_enabled`).

**Update notes:** Update via HACS, restart Home Assistant, clear the browser cache (Ctrl+F5). If you want to keep using the cascade detection from 2.1.1, turn the option on under Settings → Devices & services → FRITZ!Box Netzwerk → Configure.

**Known:** With the option off, switch detection and links give the same result as 2.1.0 in simulated topologies; this is not confirmed on a real box, only a test will show whether your switch is detected again. The cascade detection remains unverified. Issue #35 (login emails) stays open until feedback on 2.1.0 arrives.

### 2.1.1 – Card cleaned up after deactivation, cascaded FRITZ!Boxes in the mesh map

**Integration**

- **Fixed – browser error after deactivating (issue #40):** When the (last) box is deactivated or deleted, the integration now also removes the card from the Lovelace resources. Before, the entry stayed, the file was no longer served, and the browser reported "Failed to load Lovelace resource" on every load. Reloading the integration or restarting Home Assistant leaves the resources unchanged. Activating again creates the entry again. In YAML mode nothing is touched.
- **Changed – cascaded FRITZ!Boxes (issue #41):** A FRITZ!Box that hangs behind another one as its own router (not a mesh device) now counts as an intermediate station with a single cable link. A chain box → box → box therefore appears as a chain in the mesh map (router icon) instead of the last link showing up only as a device in the LAN cloud of the previous box. Like switches, these boxes do not count as repeaters (no effect on "Restart all").

**Update notes:** Update via HACS, restart Home Assistant, clear the browser cache (Ctrl+F5). A stale card entry left behind by an earlier deactivation is not removed automatically: delete it under Settings → Dashboards → Resources (or activate the integration once and deactivate it again).

**Known:** The cascade detection is an assumption and only checked against a rebuilt topology, not on a real cascade; the card is not tested in a browser. Issue #35 (login emails) stays open until feedback on 2.1.0 arrives.

### 2.1.0 – IP change is back, network card with zoom, switches in the mesh map, fewer login emails

**Integration**

- **Fixed – repeated “Change notice – login” (issue #35):** the web login is now reused (up to 15 minutes, checked via `login_sid.lua` first) and logged out when the integration unloads. Diagnostics show under `web_sessions` how often it logged in or reused a session.
- **New – “External IPv6” sensor (issue #36):** public IPv6 address of the box with prefix (attributes), also shown under Internet in the card.
- **New – switches in the mesh (issue #37):** nodes with several wired connections in the mesh data (second switch, daisy chain) are recognised as “Switch” and drawn as a chain in the mesh map. They do not count as repeaters (no effect on “Restart all”).

**Card**

- **Fixed – changing the IP (issue #38):** the “Fixed IP” row is visible again for all devices; for devices with a fixed IP the button reads “Change”.
- **Fixed – card without tabs/settings (issue #39):** new cards start with tabs and the control bar; when the options are off, a dismissible hint points to the areas (`show_more_hint: false` hides it).
- **New – zoom and pan on the mesh map** like the Zigbee2MQTT Manager card: slider 15–300 %, buttons zoom out/in/fit/100 %, Ctrl + wheel, pinch, mouse drag; the zoom is remembered in the browser.

**Update notes:** update via HACS, restart Home Assistant, clear the browser cache (Ctrl+F5).

**Known:** the box does not provide per-device IPv6 addresses via TR-064; they are not shown. Switch detection, session reuse and the IPv6 query are only tested against simulations, not on a real box; the card has not been tested in a browser.

### 2.0.3 – Vendor list download works again, “Devices total” sensor

**Integration**

- **Fixed – update vendor list (issue #33):** the IEEE register download failed with “HTTP 418” because `standards-oui.ieee.org` rejects Home Assistant's default User-Agent. The download now sends its own User-Agent `fritzbox_netzwerk/<version>` (as the GitHub version check already did).
- **New – “Devices total” sensor (issue #34):** number of all known devices, active and inactive – the same number as “Devices in total” under Home network in the card.

**Update notes:** update via HACS, restart Home Assistant, clear the browser cache (Ctrl+F5).

**Known:** the download with the new User-Agent has not been tested against the real IEEE server; the fix relies on the measurement in the issue (plain `curl` and `fritzbox_netzwerk/2.0.2` got 200, the Home Assistant User-Agent got 418).

### 2.0.2 – Title bar with icon and download/upload, “lost” devices, release unused IPs

Feedback and ideas for 2.0.1. **Tested:** the request of the FRITZ!Box button “Remove all unused connections” was **observed and intercepted** in the browser on a real FRITZ!Box 5690 Pro (FRITZ!OS 8.40) – never sent. The logic and the card run against test data / a simulated browser. **Not tested:** the actual cleanup on a real box, the “lost” function in a running Home Assistant, and the icon in a real browser.

- **New – title bar:** default title **“FRITZ!Box Netzwerk”**, icon before it, download ↓ / upload ↑ of the box on the right; each switchable in the UI (`show_icon`, `show_title`, `show_rates`). The icon (256 × 256 px) is shown at 28 px.
- **Fixed – cut-off names (mesh map):** names and types were truncated after a fixed number of characters. Nodes are wider, long lines are compressed, very long names get “…” and a tooltip.
- **Improved – static IP in the popup:** hidden when the device already reports a fixed IP.
- **New – “lost” devices:** option *Mark as “lost” after (days)* (default 7, 0 = off), filter, mark, popup row, sensor “Lost devices”, per-device *Ignore offline status* (`lost_ignore`).
- **New – “Release unused IPs”:** toolbar button and service `remove_unused_connections` (`dry_run` preview), behind the option *Allow removing unused connections (experimental)* (off by default).

**Update notes:** update via HACS, restart Home Assistant, clear the browser cache (Ctrl+F5).

### 2.0.1 – Access profiles with real names, Mesh map with cascade and clouds, FRITZ!Box name

Fixes and improvements to 2.0.0 based on feedback. **Tested:** the profile names and the profile list, read-only on a real FRITZ!Box 5690 Pro (FRITZ!OS 8.40). **Not tested on a real FRITZ!Box or in a running Home Assistant:** everything else – the mesh evaluation only ran against simulated topologies (built with the real `fritzconnection` classes), and the card against test data in a simulated browser.

**Card**

- **Fixed – profile names in the dropdown (feedback):** The access-profile selection showed `filtprof1`, `filtprof2` … instead of names. It now shows the box's names ("Standard", "Gast", "Unbeschränkt", plus your own profiles). If two profiles have the same name, the ID is appended in parentheses.
- **New – tree view ("Mesh" tab):** Repeaters behind a repeater (cascade) are drawn as a tree; the data rate is shown on every connection.
- **Fixed – repeater behind repeater (feedback):** All repeaters appeared to hang directly on the FRITZ!Box. If a repeater's uplink cannot be matched to any member, the card now hangs it under the uplink's name and only then under the box.
- **New – clouds per station:** Under the FRITZ!Box and under each repeater hang clouds with the connected devices, split into **WLAN** and **LAN** (plus "Other" where the type cannot be told). Devices behind a **switch** appear in the LAN cloud of the station the switch is connected to – the FRITZ!Box does not report switches individually.
- **New – total count at the FRITZ!Box:** The box shows "N devices total"; the expandable area shows "10 direct · 15 total". Repeaters in their station's list appear with "↳".
- **Fixed – name instead of model:** The FRITZ!Box appeared with its model designation ("FRITZ!Box 5530 Fiber"). It now shows its home-network name (the box's entry in the device list, otherwise the name from the mesh topology); the model is shown below.
- **Fixed – box not connected to itself:** The FRITZ!Box's own entry no longer appears in the device list of its own station.
- **Improved – speeds:** If the current data rate is missing (common with cable connections and some repeaters), the connection's maximum rate is used. The value is untested; with neither value, "—" remains.
- **Fixed – profile in the device popup:** The "Information" section showed the profile ID (`filtprof1`). It now shows the name ("Standard", "Gast", "Unbeschränkt"; your own profiles once the profile list has been loaded). Not verified on a real box.
- The "Connected via" column and popup show the station's name from the mesh.

**Integration**

- **Fixed – profile names and profile list (FRITZ!OS 8.40):** Names were only read from a `data-name` attribute, which the box does not provide. In addition, FRITZ!OS 8.40 answers the `kidPro` page with the overview only – the profile list could not be read there at all. Names are now read from the box's device selection (`edit_device`), from the path `api/v0/generic/filter_profile` (where the default profiles have an empty name), from `kidPro` and from `kidLis`; for the three built-in profiles "Standard" (`filtprof1`), "Gast" (`filtprof2`) and "Unbeschränkt" (`filtprof3`) are the last fallback. Confirmed read-only on a FRITZ!Box 5690 Pro (FRITZ!OS 8.40).
- **New – diagnostics for missing names:** If no name is found anywhere, the selection shows the ID, and the log gets one warning per start ("Zugangsprofile ohne Namen") with a short excerpt of the `kidPro` page (without session ID).
- **Fixed – cascaded repeaters:** The mesh evaluation used to skip every device with several active connections – exactly the repeaters with their own devices. The uplink of each device is now determined via the cheapest path to the main box: connections with a reported current data rate count for more than those without, and clients (phones, PCs …) never forward traffic. An additional connection marked as connected between a repeater and the main box (for example a stale entry without a current rate) therefore no longer beats the real path through another repeater. Whether the box actually reports such entries is untested. Repeaters now also get "Connected via" and a data rate. New attributes per device: `via_id`, `link_type`, `mesh_id`; mesh members carry `mesh_id`, `via_id`, `connected_via`, `link_mbit`, `link_type`.
- **New – name fallback for repeaters:** If a repeater's MAC address in the device list matches no interface of the mesh topology, it is matched by its unique name. With ambiguous names nothing is guessed.
- **New – diagnostics export:** Two new sections, `mesh_topology` (anonymised: nodes with role, model, distance and uplink, connections with type, state and rate) and `mesh_resolution` (how the card places each repeater). The mesh identifiers `mesh_id` and `via_id` (derived from the device MAC) are now redacted in the export.
- **Fixed – timeout in `get_access_profile` (feedback on the 5530):** `Read timed out (read timeout=10)`. The device is now looked up in the lightweight device list first (the same route as the fixed IP address); the heavy web-interface pages (`netDev`, `edit_device`, `kidPro`) may take up to 40 seconds. Whether this removes the timeout on the 5530 is untested.

**Update notes:** Update via HACS, restart Home Assistant, clear the browser cache (Ctrl+F5).

**Known:** In its own device selection the FRITZ!Box does not offer the "Gast" (guest) profile (observed on one device); the integration lists it anyway. Whether the box accepts the assignment is untested – otherwise the message that the profile was not applied appears. How the box reports devices behind a switch depends on FRITZ!OS; the assignment to a station is untested. If the mesh view stays flat, please attach the entry's diagnostics download (menu ⋮ → "Download diagnostics") with the sections `mesh_topology` and `mesh_resolution`; they contain neither names nor addresses.

### 2.0.0 – Online monitor and Mesh map, FRITZ!Box info with temperature, Notification Center, data usage per device, static IP via REST

First stable version of the 2.0 series. Builds on 1.9.1 and contains everything from the preceding pre-releases (betas), which are no longer published. **Not tested on a real FRITZ!Box or in a running Home Assistant** – only against a simulated box, synthetic data and the card in a headless browser. The formats of *connection details* and the *online monitor* were read in the browser on a FRITZ!Box 5690 Pro (FRITZ!OS 8.40), read-only; the layout of the *online counters* is unknown and read tolerantly.

**Card**

- **New – Online monitor:** the **top consumers** can be tapped and open the device popup.
- **New – Mesh:** tapping the FRITZ!Box or a repeater opens its popup. “N devices” expands the node's device list, and every device in it opens its popup. Long lists scroll inside the section so the view stays tidy.
- **New – Settings:** expandable sections **FRITZ!Box** (model, FRITZ!OS, IP address, uptime, **temperature**, CPU and RAM load), **Internet connection** (status, external IP, online time, rates, maximum speed) and **Home network** (device counts, mesh state). Temperature, CPU and RAM only appear with the option “Read CPU and RAM of the box”; otherwise a hint is shown. The uptime is read via TR-064 (`DeviceInfo`); untested on a real box.
- **New – “Online monitor” tab** (`mdi:chart-areaspline`): current download/upload rate with history, load by priority, top consumers, **connection details** (user name and password are never taken over) and **online counters**. Only shown with data usage capture enabled.
- **New – “Mesh” tab** (`mdi:router-network`): map like *Home network → Mesh* of the box with FRITZ!Box, repeaters and the connected devices including link rate. Only shown with at least one repeater.
- **Changed:** the “Controls” tab is now **“Settings”** (gear, always the last tab); the app version is an expandable section there.
- **New:** filter button **VPN** (devices the box marks as VPN and entries kept as `VPN:<IP>`; hide with `filter_vpn: false`, icon color `color_cat_vpn`).
- **New:** column “Data (7 days)”, popup rows with a daily trend, CSV export in bytes (`show_traffic`).

**Integration**

- **New – data usage per device (experimental, #26 partly):** options “Record data usage per device” and “Unit of the online monitor values”. The integration reads the per-device data rates of the online monitor (`api/v0/monitor/online/0`, other paths as fallback), integrates them into daily and 7-day totals and stores them permanently. Sensors: *Data usage status* (names the reason when values are missing), *Data usage 7 days (all devices)*, *Biggest data consumer (7 days)* and per device *Data 7 days* and *Data today*. Values are estimates; unit, window length and mapping are untested. Diagnostics: `traffic`, `traffic.online_extras`.
- **New – Notification Center (optional):** messages *Connection to FRITZ!Box lost*, *Monitored device offline* and *New device on the network* over the event bus, texts in five languages, two switches under *Configure*. Without a Notification Center nothing changes. See [Notification Center](#notification-center-optional).
- **Improved:** with a beta or release candidate installed, the update check also considers pre-releases; with a final version installed you still only see final versions.
- **New – documentation:** the README is available in five languages (de, en, nl, fr, es) with a language bar and screenshots.

**Fixed**

- **Mesh map:** repeaters showed up in their node's device list as ordinary devices because the card did not know the integration's `repeater` flag. Repeaters now only count as nodes.
- **Changing the IP address:** `set_static_ip` and the “Static IP” row in the card did not work because the `data.lua` form fields were only assumed. The integration now writes via the REST route a third-party project describes for FRITZ!OS 8.25 (`PUT /api/v0/generic/landevice/landevice/<UID>`), reads the result back, reports a dropped change as an error and restores the previous assignment. The `ip` field of the request is untested even in the third-party project.
- **#30:** `set_dns_settings` reverted the IPv4 value on a FRITZ!Box 6591 Cable because an IPv6 address was compared as a string (the box shortens `:0:` to `::`). IP addresses are now compared as addresses.
- **#31:** devices with “always assign the same IPv4 address” inside the DHCP range were missing from the “Fixed IP” filter. The integration now also reads the reservations from the web interface; whether your FRITZ!OS delivers the flag is untested (diagnostics: `reservations`).
- **#29 (likely cause):** entries without a MAC address (e.g. WireGuard peers) were discarded. Peers marked as VPN that have an IP address are now kept as `VPN:<IP>`.
- **#24 (one possible cause):** “Hide disconnected devices” also emptied the “Inactive” and “Long offline” views. The setting now only applies to the mixed views.

**Update notes:** update via HACS, restart Home Assistant, clear the browser cache (Ctrl+F5).

**Known:** whether the online counters are recognised on your box only shows in testing; if not, the diagnostics download helps. #26 (data volume per device) stays an estimate, TR-064 does not provide it.

### 1.9.1 – Selectable guest Wi-Fi service, IPv6 DNS with HTTP 400, extended diagnostics

Builds on 1.9.0. **None of it was tested on a real FRITZ!Box or in a running Home Assistant** – only against synthetic data.

- **New (#20):** setting **“Guest Wi-Fi service”** (automatic, 1–4). The card passes the known service number to `gast_wlan_info` (attribute `controls.guest_service`); the guest switch and QR code follow the same number. The diagnostics download lists `wlan_service_bands`. The suggestion from the issue (fixed service 4) was not adopted because the guest network is service 3 on other boxes.
- **Fixed (#30):** `set_dns_settings` rolled back the IPv4 value on a FRITZ!Box 6591 Cable because writing `home_ipv6_dns` answers with HTTP 400 although the box applies the value. An HTTP error while writing IPv6 now counts as written if re-reading shows the wanted value (with a `hinweis` in the response); otherwise nothing changes. Untested on a box.
- **Fixed (#17):** the **card title** jumped back to “Netzwerkgeräte” in the editor when deleting the last character. Cause: current Home Assistant reports a cleared text field as `undefined` instead of an empty string, which was not recognised as “deliberately cleared”. An **empty title is now allowed**: it stays empty, is saved as an empty string and the card then shows no header. A new card without a title still shows “Netzwerkgeräte”. Tested in the browser against simulated Home Assistant behaviour, not in a real dashboard.
- **Improved (#24):** the diagnostics download and the debug log state how many devices the box delivered (`box_hosts`: `raw_total`, `raw_active`, `raw_without_mac`). **The cause of vanishing offline devices has not been found or fixed.**
- **Documentation:** troubleshooting for #28 (HACS shows updates only after “Update information”) and #24; note on VPN devices (#29) under known limitations.
- **Not implemented:** #29 (VPN peers in the device list) – cannot be verified without a box or sample data; #26 (data volume per device) – not available via TR-064; #28 is a HACS matter, not the integration's.

### 1.9.0 – Mesh detection, guest Wi-Fi service, bulk “reserved” marker, repeater login

Addresses the open GitHub issues as far as possible without a real box. **None of it was tested on a real FRITZ!Box or in a running Home Assistant** – only against synthetic data.

- **New (#27):** group the list by **mesh connection** (`group_by: mesh`).
- **Improved (load):** fewer requests to the FRITZ!Box. Rarely changing data (band per device, mesh topology, external IP, line sync rates) is fetched at most every 5 minutes instead of on every update (roughly 10–20 fewer TR-064 calls per cycle, depending on setup). The smallest polling interval is now 30 s (was 15 s); smaller stored values are raised to 30 s. The effect is calculated, not measured on a box or in Home Assistant.
- **Improved (card):** the list is redrawn at most every `refresh_interval` seconds (default 15, `0` = immediately as before), waits while you scroll or interact and keeps the scroll position – the card no longer jumps to the top. Small fluctuations of the link rate no longer trigger a redraw. Untested in a browser (only a Node test of the throttle).
- **Fixed (#21):** the **Wi-Fi band** was missing for devices behind a repeater; it is now also read from the mesh topology (interface name such as `AP:5G:0` – assumption untested). A band from the box's own Wi-Fi list takes precedence.
- **Fixed (#16):** **not all mesh repeaters were detected**: besides the model name, every mesh member per the topology (`is_meshed`) now counts (untested).
- **Fixed (#20):** the **guest Wi-Fi QR code** showed a main network on boxes with more than three Wi-Fi services. The guest service is now detected (highest service from 3 up that reports no band, otherwise 3 as before); the guest switch follows the same choice; `gast_wlan_info` accepts an optional `service` and returns `dienst`. The assumption "guest reports no band" is untested.
- **Fixed (#25):** **repeater restart** failed for repeaters with a password only: after a rejected login it retries with an empty user name.
- **New (#22, #23):** service `mark_devices_reserved` marks many devices as “reserved” by IP pattern (Home Assistant only). The box does not report reservations *inside* the DHCP range via TR-064, so such devices show as “dynamic” - an interface limit, not a bug.
- **Not fixed (#24):** *offline devices disappear* - no cause found in the code; the diagnostics download now includes active/inactive counts.
- **Not implemented (#26):** *data volume per device* - TR-064 provides no per-device traffic.
- **Already fixed, issue still open (#17):** the title no longer jumps back when deleting the last character (fixed in 1.6.3); new test `tests/test_card_editor_title.js`.

### 1.8.0 – DNS settings and static IP address (experimental)

- **New:** services `get_dns_settings` and `set_dns_settings` (option “Change DNS settings of the box (experimental)”, preview with `dry_run`).
- **New:** service `set_static_ip` and a “Static IP” row in the card popup (option “Set static IP address (experimental)”): fixed IPv4 address with a check against duplicate addresses and a restart notice. Category switch `show_static_ip`.
- **Basis:** web interface (REST `/api/v0/generic/…` for DNS, `data.lua` for static IP), not TR-064. **Writing is not tested on any real box; the static-IP field names are assumed.**
- Translations (de/en/nl) and tests against simulated boxes (47 cases).

Older versions: see the German [README.md](README.md#versionshistorie).

## License

MIT
