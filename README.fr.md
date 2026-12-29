**🌍 Sprache · Language · Taal · Langue · Idioma**

| 🇩🇪 [Deutsch](README.md) | 🇬🇧 [English](README.en.md) | 🇳🇱 [Nederlands](README.nl.md) | 🇫🇷 **Français** | 🇪🇸 [Español](README.es.md) |
|:---:|:---:|:---:|:---:|:---:|

[![S'abonner sur YouTube](https://img.shields.io/badge/YouTube-S%27abonner-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1)
[![Facebook](https://img.shields.io/badge/Facebook-Suivre-1877F2?logo=facebook&logoColor=white)](https://www.facebook.com/meinesmartewelt)
[![Instagram](https://img.shields.io/badge/Instagram-Suivre-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/meinesmartewelt)
[![TikTok](https://img.shields.io/badge/TikTok-Suivre-000000?logo=tiktok&logoColor=white)](https://www.tiktok.com/@meinesmartewelt)
[![Blog](https://img.shields.io/badge/Blog-Lire-3b6642)](https://meinesmartewelt.de)
[![Soutenir](https://img.shields.io/badge/Soutenir-Linktree-ed8c2a)](https://meinesmartewelt.de/linktree)

# FRITZ!Box Netzwerk

Une intégration Home Assistant qui affiche tous les appareils du réseau domestique FRITZ!Box sur votre tableau de bord sous forme de tableau triable – avec adresse IP, adresse MAC, type de connexion et nom de l'appareil Home Assistant correspondant.

![Version](https://img.shields.io/badge/Version-2.5.1-blue)
![HACS](https://img.shields.io/badge/HACS-Custom-orange)

📺 **Vidéo et guide de la carte réseau (en allemand) :** [meinesmartewelt.de – FRITZ!Box Netzwerk pour Home Assistant](https://meinesmartewelt.de/fritzbox-netzwerk-home-assistant/)

> Ceci est l'édition française du README, disponible en cinq langues (voir la barre de langues ci-dessus). Le [README.md](README.md) allemand est le fichier principal : il contient la référence complète de la carte, le chapitre de dépannage et l'historique complet des versions. Les sections marquées « en allemand uniquement » ne sont pas encore traduites. L'intégration et la carte elles-mêmes sont traduites en allemand, anglais et néerlandais.

---

## Sommaire

- [Captures d'écran](#captures-décran)
- [Fonctionnalités](#fonctionnalités)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Configuration](#configuration)
- [Paramètres](#paramètres)
- [Capteurs](#capteurs)
- [Événements](#événements)
- [Mesh et répéteurs](#mesh-et-répéteurs)
- [Filtre MAC et appairage](#filtre-mac-et-appairage)
- [Contrôle parental : profils d'accès](#contrôle-parental--profils-daccès)
- [CPU et RAM de la box](#cpu-et-ram-de-la-box)
- [Paramètres DNS](#paramètres-dns)
- [Adresse IP statique](#adresse-ip-statique)
- [Centre de notifications (facultatif)](#centre-de-notifications-facultatif)
- [La carte du tableau de bord](#la-carte-du-tableau-de-bord)
- [Services](#services)
- [Blueprints](#blueprints)
- [Affichage de la version et avis de mise à jour](#affichage-de-la-version-et-avis-de-mise-à-jour)
- [Langues](#langues)
- [Sécurité](#sécurité)
- [Limites connues](#limites-connues)
- [Dépannage](#dépannage)
- [Intégrité des fichiers](#intégrité-des-fichiers)
- [Développement et tests](#développement-et-tests)
- [Historique des versions](#historique-des-versions)
- [Licence](#licence)

---

## Captures d'écran

<p align="center"><img src="docs/images/banner.png" alt="FRITZ!Box Netzwerk" width="360"></p>

**Onglet « Réseau »** – tous les appareils dans un tableau triable avec barre de filtres (Actif, Inactif, Invité, Bloqué, Mise à jour, IP fixe, VPN, Nouveau, Hors ligne depuis longtemps), adresses IP et MAC, fabricant, connexion, lien vers l'appareil Home Assistant, étiquette et note.

![Onglet Réseau : liste des appareils avec barre de filtres](docs/images/netzwerk.png)

**Onglet « Moniteur en ligne »** – débit actuel en téléchargement et en envoi avec historique, charge par priorité et plus gros consommateurs. Toucher un consommateur ouvre la fenêtre de l'appareil.

![Onglet Moniteur en ligne](docs/images/online-monitor.png)

**Fenêtre de détails** – ici pour la FRITZ!Box : nom, adresses IP et MAC, état, type d'IP, accès à Internet, profil de filtre, mise à jour du firmware, caractéristiques et dernière connexion, avec les boutons *Ouvrir l'interface web* et *Bloquer Internet*.

<img src="docs/images/geraete-popup.png" alt="Fenêtre de détails d'un appareil" width="320">

**Onglet « Paramètres »** – interrupteurs Wi-Fi, code QR, filtre MAC, reconnexion, redémarrage, groupe mesh avec compteur en ligne et sections dépliables (version de l'app, FRITZ!Box avec température, connexion Internet, réseau domestique).

![Onglet Paramètres](docs/images/einstellungen.png)

Plus de détails dans la vidéo et le guide (en allemand) : [meinesmartewelt.de – FRITZ!Box Netzwerk pour Home Assistant](https://meinesmartewelt.de/fritzbox-netzwerk-home-assistant/).

---

## Fonctionnalités

- Tous les appareils réseau connus de la FRITZ!Box dans **un seul** tableau sur le tableau de bord
- **Triable** en cliquant sur n'importe quel en-tête de colonne, également au clavier ; **recherche** sur le nom, l'IP, la MAC, le modèle et le nom Home Assistant
- **Barre de filtres** : Tous, Actifs, Inactifs, Invités, Bloqués, Mise à jour, IP fixe, VPN – chaque bouton peut être masqué individuellement
- **Bande Wi-Fi** (2,4 / 5 GHz), **fabricant d'après l'adresse MAC** (liste fournie, sans accès Internet), **copie de la MAC en un clic**
- **Filtre IP avec jokers** (`192.168.2.*`) pour répartir un grand réseau sur plusieurs cartes
- **Fenêtre de détails** par appareil avec tous les champs, Wake-on-LAN, renommage, étiquette/note/marqueur « réservé » et accès à l'appareil Home Assistant
- **Dernière présence**, **interrupteur d'accès à Internet** (vérifié depuis 2.3.6), **type d'IP** (fixe ou dynamique)
- **Capteurs de connexion** (débit montant/descendant, débits de synchronisation de la ligne, IP externe, durée de connexion, état de la connexion) et **événements** (« nouvel appareil », « IP externe modifiée »)
- **Groupe Mesh** : FRITZ!Box et répéteurs comme une seule unité, bouton « Redémarrer tous les appareils FRITZ! »
- **Affectation mesh par glisser-déposer (depuis 2.2.0) :** accrocher appareils, switches et répéteurs/FRITZ!Box en cascade à une autre station dans la carte mesh – enregistré uniquement dans Home Assistant. **Photos d'appareils (depuis 2.2.0) :** envoyer une photo par appareil ou la prendre avec l'appareil photo du téléphone ; réduite à 320 px.
- **Filtre MAC Wi-Fi** activé/désactivé et libération temporaire (« appairage »)
- **Contrôle parental** : changer le profil d'accès par appareil, aussi temporairement
- **Paramètres DNS** de la box (depuis 1.8.0) : lecture et modification
- **Adresse IP statique** par appareil (depuis 1.8.0, vérifiée depuis 2.3.6) : attribution avec vérification des doublons, bouton dans la fenêtre de détails ; le chemin d'écriture a été revu en 2.0.0 (interface REST, relecture de contrôle)
- **Réservations de la box** (depuis 2.0.0, non testé sur une box) : les appareils avec « Toujours attribuer la même adresse IPv4 à cet appareil réseau » sont lus depuis la box et comptés comme fixes
- **Appareils VPN** (depuis 2.0.0, non testé sur une box) : les pairs que la box signale avec l'indicateur VPN mais sans adresse MAC (par ex. WireGuard) ne disparaissent plus de la liste ; le bouton de filtre **VPN** (`filter_vpn: false` le masque) n'affiche que ces appareils
- **Affichage de la version et avis de mise à jour** sur la page de commande de la carte
- Entièrement configurable via l'interface, y compris des **couleurs libres**, trois langues (de, en, nl)

La carte est fournie avec l'intégration et enregistrée automatiquement comme ressource Lovelace.

---

## Prérequis

- Home Assistant 2024.11 ou plus récent
- Une FRITZ!Box avec **« Autoriser l'accès pour les applications »** activé (Réseau domestique → Réseau → Paramètres réseau)
- Un utilisateur FRITZ!Box avec le droit **« Paramètres de la FRITZ!Box »**

---

## Installation

### Via HACS (recommandé)

1. HACS → Intégrations → menu en haut à droite → **Dépôts personnalisés**
2. Ajouter `https://github.com/Meine-smarte-Welt/fritzbox_netzwerk` dans la catégorie *Intégration*
3. Installer « FRITZ!Box Netzwerk »
4. Redémarrer Home Assistant

**Préversions (bêta, release candidate) :** HACS ne les affiche que si vous activez **« Afficher les versions bêta »** lors du téléchargement. Avec une bêta installée, l'affichage de la version dans la carte signale aussi les bêtas plus récentes.

### Manuellement

Copier le dossier `custom_components/fritzbox_netzwerk` dans le répertoire `config` de Home Assistant, puis redémarrer.

---

## Configuration

Paramètres → Appareils et services → **Ajouter une intégration** → « FRITZ!Box Netzwerk ».

| Champ | Signification |
| --- | --- |
| Adresse | Nom d'hôte ou adresse IP, en général `fritz.box` |
| Nom d'utilisateur | Utilisateur FRITZ!Box avec le droit « Paramètres de la FRITZ!Box » |
| Mot de passe | Le mot de passe correspondant |
| Connexion chiffrée | HTTPS au lieu de HTTP vers la FRITZ!Box |
| Port | `0` utilise les ports par défaut ; ou saisir le vôtre |
| Accès à distance via MyFRITZ!/HTTPS | Utilise HTTPS et le préfixe de chemin TR-064 `/tr064` |

Les identifiants sont vérifiés immédiatement (joignable, connexion valide, service des hôtes utilisable). En cas d'échec, la boîte de dialogue indique la cause précise.

Pour l'accès à distance, saisissez l'adresse MyFRITZ! ou DynDNS **sans protocole, port ni chemin**, indiquez le port HTTPS séparément et activez « Accès à distance via MyFRITZ!/HTTPS ». **Attention :** `fritzconnection` ne vérifie pas le certificat TLS ; sur l'Internet ouvert, un VPN vers votre propre FRITZ!Box est le choix le plus sûr (détails dans le README allemand).

---

## Paramètres

Via *Configurer* sur l'intégration :

| Paramètre | Valeur par défaut | Signification |
| --- | --- | --- |
| Intervalle d'interrogation | 60 s | Fréquence de récupération de la liste des appareils (30–3600 s) |
| Enregistrer le type d'IP | activé | Détermine si l'adresse est DHCP/statique |
| Intervalle du type d'IP | 15 min | Cycle de collecte du type d'IP |
| Enregistrer la bande Wi-Fi par appareil | activé | Lit les appareils connectés par réseau Wi-Fi pour que la carte affiche la bande |
| Créer des suivis d'appareils | désactivé | Un `device_tracker` par appareil réseau |
| Créer les répéteurs comme appareils distincts | activé | Un appareil Home Assistant par répéteur AVM, capteur mesh, bouton « tout redémarrer » |
| Commande de la FRITZ!Box | désactivé | Interrupteur Wi-Fi, interrupteur du filtre MAC, bouton d'appairage, boutons de reconnexion/redémarrage |
| Service Wi-Fi invité (depuis 1.9.1) | Automatique | Numéro (1–4) du service Wi-Fi de la box qui est le réseau invité. « Automatique » le détecte lui-même ; ne le modifier que si l'interrupteur invité ou le code QR montre le mauvais réseau |
| Vérifier chaque jour une nouvelle version | activé | Interroge GitHub une fois par jour pour la dernière version ; aucune donnée sur vous ou la box n'est envoyée |
| Commander les profils d'accès du contrôle parental | désactivé | Active les services et le choix du profil dans la fenêtre de détails |
| Modifier les paramètres DNS de la box | désactivé | Autorise `set_dns_settings` à écrire ; la lecture et l'aperçu fonctionnent toujours |
| Définir l'adresse IP statique | désactivé | Autorise `set_static_ip` et le bouton de la carte à écrire ; l'aperçu (`dry_run`) fonctionne toujours |
| Lire le CPU et la RAM de la box | désactivé | Trois capteurs issus de l'interface web de la box |
| Créer des appareils réseau comme appareils distincts | désactivé | Un appareil HA par appareil sélectionné, choisi par motif |
| Envoyer des messages au centre de notifications (depuis 2.0.0) | activé | Interrupteur principal de la liaison facultative, voir [Centre de notifications](#centre-de-notifications-facultatif) |
| Types de messages à envoyer (depuis 2.0.0) | tous | Quels types de messages vont au centre de notifications (connexion perdue, appareil surveillé hors ligne, nouvel appareil) |
| Durée d'appairage | 5 min | Durée pendant laquelle le filtre MAC reste désactivé lors de l'appairage (1–120 min) |
| « Perdu » après (jours) (depuis 2.0.2) | 7 | Un appareil hors ligne et non vu depuis plus de ce nombre de jours est « perdu » (filtre, marque, capteur). 0 = désactivé. Désactivable par appareil dans la fenêtre avec « Ignorer l'état hors ligne » |
| Autoriser la suppression des connexions inutilisées (depuis 2.0.2) | désactivé | Active le service `remove_unused_connections` et le bouton « Libérer les IP inutilisées » de la carte |
| Détecter les FRITZ!Box en cascade comme station intermédiaire (depuis 2.1.2, vérifié depuis 2.3.6) | désactivé | Une FRITZ!Box reliée par câble derrière une autre compte dans la carte mesh comme station intermédiaire avec une seule liaison câblée (symbole routeur). Non vérifié ; sans l'option, la détection des switches fonctionne comme en 2.1.0 |
| Device trackers pour appareils réseau (motif, depuis 2.2.0) | vide = tous | Comme pour « Appareils réseau comme appareils » : seuls les appareils correspondant au motif (IP, MAC, nom, nom d'hôte, étiquette ; `*` joker, `!` exclut) reçoivent un device tracker. Les existants sont conservés (issue #42). |

---

## Capteurs

| Capteur | État | Utilité |
| --- | --- | --- |
| `sensor.<name>_gerate` | Nombre d'appareils connectés | Porte la liste complète des appareils dans l'attribut `hosts` ; source de données de la carte |
| `sensor.<name>_gerate_mit_update` | Nombre | Automatisation « nouveau firmware disponible » |
| `sensor.<name>_gerate_gesamt` | Nombre | Tous les appareils connus (actifs et inactifs) – même nombre que « Appareils au total » sous Réseau domestique dans la carte (depuis 2.0.3) |
| `sensor.<name>_gesperrte_gerate` | Nombre | Surveillance du contrôle parental |
| `sensor.<name>_download` / `_upload` | kB/s | Débit de transfert actuel |
| `sensor.<name>_mesh` | Nombre en ligne | Appareils FRITZ! joignables (box + répéteurs) ; uniquement avec des répéteurs |
| `sensor.<name>_download_leitungsrate` / `_upload_leitungsrate` | Mbit/s | Débit de synchronisation maximal de la ligne |
| `sensor.<name>_externe_ip` | Adresse IPv4 | IP publique actuelle |
| `sensor.<name>_externe_ipv6` | Adresse IPv6 | Adresse IPv6 publique de la box ; attributs `prefix`, `prefix_length` (depuis 2.1.0) |
| `sensor.<name>_online_seit` | Horodatage | Depuis quand la connexion est établie |
| `sensor.<name>_download_diesen_monat` | Volume (Go) | Téléchargement Internet du mois en cours, d'après les compteurs TR-064 de la box ; attributs `monat`, `vollstaendig`, `vormonat`, `vormonat_bytes` (vérifié depuis 2.3.7) |
| `sensor.<name>_upload_diesen_monat` | Volume (Go) | Envoi du mois en cours, comme ci-dessus (depuis 2.3.6) |
| `binary_sensor.<name>_internet_verbunden` | Connecté/Non connecté | La box est-elle en ligne ? |

Si le service WAN est absent (par ex. la box fonctionne uniquement comme point d'accès), ces capteurs restent « inconnu » sans affecter la liste des appareils. L'attribut `hosts` est exclu de l'enregistreur (recorder).

## Événements

Depuis 1.6.2 : « nouvel appareil » à sa première apparition dans le réseau domestique et « IP externe modifiée », utilisables dans des automatisations sans appel TR-064 supplémentaire.

---

## Mesh et répéteurs

La FRITZ!Box et ses répéteurs AVM forment le mesh. L'intégration les traite comme **un seul groupe** : les répéteurs apparaissent comme des appareils distincts sous la box, il y a un compteur en ligne et le bouton « Redémarrer tous les appareils FRITZ! » (répéteurs d'abord, box en dernier). Depuis 1.6.3, la carte indique dans « Connecté via » à quel voisin mesh un appareil est rattaché, avec le débit de la liaison. Pas de puissance du signal en dBm (la liste mesh ne la fournit pas). Depuis 1.9.0, un appareil est aussi traité comme répéteur si la topologie mesh de la box le liste comme membre du mesh, la bande Wi-Fi des appareils derrière un répéteur est lue d'après le nom de l'interface mesh (deux hypothèses non testées sur du matériel réel), les répéteurs qui n'ont qu'un mot de passe (sans nom d'utilisateur) sont retentés avec un nom d'utilisateur vide, et la liste peut être regroupée par connexion mesh (`group_by: mesh`). Détails : README allemand.

## Affectation mesh et photos d'appareils (depuis 2.2.0)

**Affectation mesh.** Si la topologie n'est pas bien détectée (un switch, une FRITZ!Box en cascade), définis-la toi-même dans la carte mesh. Enregistrée **uniquement dans Home Assistant** ; la FRITZ!Box n'est pas modifiée.

- **Modifier (administrateurs uniquement) :** ouvre l'onglet *Mesh* et touche **« Modifier l'affectation »**. Fais glisser répéteurs, switches et appareils vers une autre station (box, répéteur, switch), dans le dessin ou dans les listes. Les cibles possibles ont un contour en pointillés, la cible sous le pointeur devient verte. Sur téléphone : maintiens brièvement, puis fais glisser. **« Terminé »** quitte le mode.
- **Sans glisser :** la fenêtre de l'appareil a une section **« Affectation mesh »** avec un sélecteur « Rattaché à la station » (par défaut « Automatique »).
- **Station intermédiaire :** **« Traiter comme station intermédiaire »** transforme un appareil (switch, FRITZ!Box en cascade) en station à laquelle d'autres peuvent être rattachés (issue #41). La détection automatique des FRITZ!Box en cascade est une option (vérifiée depuis 2.3.6).
- **Protection contre les boucles :** une station ne peut pas être rattachée à elle-même ni à l'un de ses enfants.
- **Réinitialiser :** « Automatique » réinitialise un appareil, **« Tout réinitialiser »** toutes les affectations manuelles. Les manuelles sont marquées « manuel ».
- **Services :** `set_mesh_parent`, `set_mesh_hub`, `reset_mesh_topology` (administrateurs uniquement).

**Photos d'appareils.** La fenêtre de l'appareil a une section **« Photo »** (envoi/suppression pour les administrateurs). Le navigateur réduit l'image à 320 px au maximum (plus grand côté) et envoie un JPEG ; le serveur la ré-encode et supprime EXIF/GPS. Sur Android et iOS/iPadOS, un bouton **« Appareil photo »** ouvre l'application photo de l'appareil (`<input type="file" capture>`) – cela fonctionne en **http et https**, car la page n'a pas besoin d'accès propre à la caméra. Sur ordinateur, seulement **« Envoyer »**. Emplacement : `<config>/fritzbox_netzwerk/images/<entry_id>/<mac>.jpg`.

> **État des tests :** photos vérifiées depuis 2.3.3, affectation mesh manuelle depuis 2.3.4 (retours de la communauté). L'appareil photo et le glisser tactile ne sont pas confirmés séparément.

## Nouveau en 2.3.0 : qualité Wi-Fi, switches personnels, canaux radio

L'état des tests de chaque fonction figure dans [EXPERIMENTELL.md](EXPERIMENTELL.md) (allemand).

- **Qualité Wi-Fi (onglet Wi-Fi) :** une note de 0 à 100 par appareil Wi-Fi actif selon le signal et le débit (débit seul si la box n'indique pas de signal), valeurs par bande, conseils et schéma par station. Option d'intégration activée par défaut, option de carte `show_wlan`.
- **Canaux radio (#49) :** un capteur de diagnostic par bande avec le canal actuel. Pas de sources d'interférences ni de bouton d'actualisation.
- **Switches personnels et ports (#46) :** ajoutez des switches sans adresse IP dans la carte (réglages), glissez des appareils en dessous dans l'onglet *Mesh* et notez les ports dans la fenêtre de l'appareil. Nouveaux services `add_mesh_switch`, `remove_mesh_switch`, `set_mesh_port` (administrateurs, stockés uniquement dans Home Assistant).
- **Appareils orphelins (#45) :** les répéteurs retirés et les appareils inactifs peuvent être supprimés depuis leur page. Rien n'est supprimé automatiquement.
- **Débit par bande (#43) :** attribut `raten_je_band` du capteur de répéteur.

L'interface de la carte reste disponible en allemand, anglais et néerlandais.

---

## Retours et confidentialité

Retours et souhaits : **https://feedback.meinesmartewelt.de/**.

La carte n'envoie **rien d'elle-même**. ✕ et les boutons de retour ouvrent cette page dans une fenêtre ; elle n'est chargée qu'après votre clic (le serveur voit alors votre adresse IP, comme pour toute visite). L'adresse contient le type, le projet, la version, la fonction et la version de Home Assistant ; votre texte et jusqu'à trois images ne partent qu'à l'envoi. Pour ✓, une fenêtre montre d'abord ce qui sera envoyé. La carte ne joint aucun nom d'appareil ni adresse IP ou MAC ; ne les saisissez pas et vérifiez vos captures. L'intégration interroge aussi GitHub une fois par jour pour la dernière version (désactivable).

**Aide individuelle :** [mes tickets](https://meinesmartewelt.de/meine-tickets)

**Meine smarte Welt** – me suivre soutient mon travail : [YouTube](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1) · [Facebook](https://www.facebook.com/meinesmartewelt) · [Instagram](https://www.instagram.com/meinesmartewelt) · [TikTok](https://www.tiktok.com/@meinesmartewelt) · [GitHub](https://github.com/meine-smarte-welt) · [Blog](https://meinesmartewelt.de) · [Soutenir](https://meinesmartewelt.de/linktree)

---

## Filtre DNS et environnement Wi-Fi (depuis 2.5.0)

**Filtre DNS.** Affiche et pilote le filtre DNS de la FRITZ!Box : activation, listes de filtres et exceptions de domaines. Nécessite l'option de modification des réglages DNS. Actions `get_dns_filter` et `change_dns_filter` (administrateurs uniquement).

**Environnement Wi-Fi et interférences (#49).** `get_wlan_environment` renvoie les réseaux voisins et les sources d'interférences de la dernière recherche ; `scan_wlan_environment` (`confirm: true`) en lance une nouvelle. **Toutes les connexions Wi-Fi sont brièvement coupées.**

## Filtre MAC et appairage

Avec *Commande de la FRITZ!Box* activée, vous obtenez `switch.<name>_mac_filter` (activé/désactivé en permanence) et `button.<name>_pairing_starten` (désactive le filtre pour la durée définie, puis le **réactive automatiquement**). Les services `set_mac_filter` et `start_pairing` font de même depuis des automatisations.

## Contrôle parental : profils d'accès

L'intégration **bascule entre des profils d'accès existants** (Internet → Filtres → Profils d'accès) ; vous les créez et les modifiez toujours dans la FRITZ!Box. Activez l'option, puis utilisez la ligne **Profil d'accès** dans la fenêtre de détails ou les services `list_access_profiles`, `get_access_profile`, `set_access_profile`. Avec un nombre de minutes, le profil ne s'applique que pendant ce temps, puis le précédent est rétabli. La ligne peut être masquée avec `show_parental: false`. Utilise l'interface web non documentée, pas TR-064.

## CPU et RAM de la box

L'option « Lire le CPU et la RAM de la box » (désactivée par défaut) crée trois capteurs : charge CPU, charge RAM, température du CPU. Ils proviennent de la page `ecoStat` de l'interface web, pas de TR-064 ; vérifié depuis 2.3.2 – en cas de doute, comparer avec Système → Suivi énergétique.

Les valeurs – y compris la **température** – apparaissent aussi dans la carte, onglet *Paramètres*, dans la section dépliable *FRITZ!Box*. Si l'option est désactivée, une indication s'y affiche à la place des valeurs.

---

## Consommation de données par appareil

Option « Enregistrer la consommation de données » (désactivée par défaut). Elle indique **quel appareil a transféré combien de données au cours de la dernière semaine**, afin de repérer les appareils qui communiquent trop avec Internet ou saturent le Wi-Fi (demande issue de #26).

**Fonctionnement :** TR-064 ne fournit aucun chiffre de consommation par appareil. L'intégration lit donc le **moniteur en ligne** de la box (interface web, API REST non documentée `api/v0/monitor/…`), qui fournit un **débit** par appareil, et l'intègre dans le temps en totaux journaliers et sur 7 jours (téléchargement et envoi séparés). Les valeurs sont des **estimations**, pas des compteurs de la box.

**Conditions et limites :**
- Dans la FRITZ!Box, **« Enregistrer les débits Internet »** doit être activé pour chaque appareil (Réseau domestique → Réseau → appareil → détails ; « Appareils individuels » dans le moniteur en ligne, FRITZ!OS 7.90/8.0 ou plus récent). Les appareils sans ce réglage n'apparaissent pas.
- Le comptage commence à l'activation de l'option ; la box ne fournit pas de valeurs passées. Une semaine complète demande 7 jours.
- Les totaux sont conservés dans le stockage de Home Assistant (8 jours). Si Home Assistant ou l'interrogation est interrompu un moment, ce temps manque dans les totaux (le diagnostic compte les lacunes sous `traffic.stats`).
- **Unité vérifiée seulement pour la plausibilité :** octets par seconde ; sur une FRITZ!Box 5690 Pro (FRITZ!OS 8.40) l'ordre de grandeur correspond aux compteurs de la box, une comparaison exacte manque encore. Si les chiffres semblent faux, réglez « Unité des valeurs du moniteur en ligne » sur bits par seconde dans les options. Le diagnostic montre des valeurs brutes sous `traffic.shape.sample_values` pour comparer avec le moniteur en ligne de la box.

**Capteurs :** L'option crée *Statut de la consommation de données* (diagnostic ; affiche « Données disponibles », « En attente de mesures », « Aucune source associée », « Aucune mesure correspondante » ou « Erreur de lecture » ; la cause est dans les attributs), *Consommation de données 7 jours (tous les appareils)* et *Plus gros consommateur (7 jours)* (nom de l'appareil, classement des cinq premiers dans les attributs). Chaque appareil avec des valeurs reçoit aussi *<appareil> Daten 7 Tage* et *<appareil> Daten heute* (unité octet, affichage en Go ; téléchargement, envoi et évolution quotidienne en attributs). Les capteurs d'appareil n'apparaissent qu'une fois des valeurs disponibles. **Si vous ne voyez rien, regardez d'abord le capteur de statut.**

**Dans la carte :** colonne **Données (7 jours)** avec barre (un clic sur l'en-tête trie par plus gros consommateur) ; la fenêtre détaillée affiche « Données (7 jours) » avec téléchargement/envoi, « Données aujourd'hui » et une évolution quotidienne. La colonne n'apparaît que si des valeurs existent ; masquer avec `show_traffic: false`. L'export CSV contient la valeur sur 7 jours en octets.

---

## Paramètres DNS

Depuis 1.8.0, l'intégration lit les paramètres DNS de la FRITZ!Box et peut – uniquement après activation de l'option – les modifier.

| Emplacement dans la FRITZ!Box | Champ du service |
| --- | --- |
| Internet → Informations du compte → Serveur DNS (IPv4) | `internet_ipv4_custom`, `internet_ipv4_dns1`, `internet_ipv4_dns2` |
| Internet → Informations du compte → Serveur DNS (IPv6) | `internet_ipv6_custom`, `internet_ipv6_dns1`, `internet_ipv6_dns2` |
| Réseau domestique → Réseau → Paramètres réseau → Avancé → IPv4 | `home_ipv4_dns` |
| Réseau domestique → Réseau → Paramètres réseau → Avancé → IPv6 | `home_ipv6_dns`, `home_ipv6_advertise` |

- `fritzbox_netzwerk.get_dns_settings` ne fait que lire et renvoie les valeurs en réponse.
- `fritzbox_netzwerk.set_dns_settings` ne modifie que les champs que vous transmettez. Les adresses sont validées, la box est lue d'abord, vérifiée après l'écriture et l'état précédent est rétabli en cas d'écart. Si la box demande une confirmation à deux facteurs, rien n'est modifié.
- `dry_run: true` montre ce qui changerait et fonctionne sans l'option.

**État des tests (en toute honnêteté) :** la structure des réponses `dnscfg` et `ipv6`, la connexion et le format d'écriture n'ont été que **lus** sur une FRITZ!Box 5690 Pro. **L'écriture n'est testée sur aucune box réelle.** L'interface REST (`/api/v0/generic/…`) n'est pas documentée par AVM, ce n'est pas TR-064, et elle peut changer avec FRITZ!OS. De mauvais serveurs DNS peuvent perturber la résolution de noms dans tout le réseau domestique – notez d'abord les valeurs.

Depuis 2.3.3, les paramètres DNS sont considérés comme vérifiés (retour de la communauté).

## Adresse IP statique

Depuis 1.8.0, l'intégration peut attribuer une adresse IPv4 fixe à un appareil – cela correspond, dans la FRITZ!Box, à *Réseau domestique → Réseau → modifier l'appareil → « Toujours attribuer la même adresse IPv4 à cet appareil réseau »*. Activez l'option « Définir l'adresse IP statique ».

- **Service :** `fritzbox_netzwerk.set_static_ip` avec `mac`, `ip` et `dry_run: true` facultatif (aperçu, fonctionne sans l'option).
- **Bouton dans la carte :** dans la fenêtre de détails, la ligne « IP statique » → *Définir* → saisir l'adresse → *Vérifier* (vérification seule) ou *Appliquer*. Peut être masqué avec `show_static_ip: false`.
- **Pas d'adresses en double :** la demande est refusée si l'adresse appartient à un autre appareil actif, fixe ou marqué « réservé », si c'est celle de la box, si elle est en dehors du réseau domestique, si c'est une adresse de réseau/diffusion ou si ce n'est pas une adresse d'appareil valide. Un appareil hors ligne avec la même adresse et une adresse dans la plage DHCP ne produisent qu'un avertissement.
- **Redémarrage nécessaire :** la nouvelle adresse ne s'applique qu'après le redémarrage de l'appareil ou sa reconnexion au réseau.
- **Filet de sécurité :** après l'écriture, l'état est relu (`query.lua`, sinon REST ou `edit_device`). Si l'attribution n'est pas active ensuite, le service signale une erreur et – si elle était active avant – rétablit l'état précédent. Un simple HTTP 200 ne compte pas comme un succès. Si l'état ne peut pas être relu, la réponse indique `verified: false` avec une remarque.
- **Confirmation à deux facteurs :** si la box demande une confirmation, rien n'est modifié. Un utilisateur avec la confirmation supplémentaire activée peut amener la box à rejeter les modifications sans aucun message – utilisez pour l'intégration un utilisateur sans cette confirmation.

**Méthode d'écriture (depuis 2.0.0) :** via l'interface REST de l'interface web, telle qu'un projet tiers la décrit pour FRITZ!OS 8.25 (`jvejmelka/fritzbox-static-lease`) : `PUT /api/v0/generic/landevice/landevice/<UID>` avec `{"static_dhcp": "1"}`, l'adresse souhaitée s'ajoute en tant que `"ip"`. Jusqu'à 1.9.x, l'intégration utilisait des champs de formulaire de `data.lua` qui n'étaient que *supposés* et que la box n'acceptait pas – la modification de l'adresse ne fonctionnait pas. L'ancien chemin n'est plus qu'une solution de repli si la box répond à la requête REST par une erreur HTTP (FRITZ!OS plus ancien).

**État des tests (en toute honnêteté) :** la vérification des doublons et tout le déroulement de l'écriture sont couverts par des tests contre une box **simulée**. **Non** testé sur une FRITZ!Box réelle : le champ `ip` de la requête REST n'est pas testé, même dans le projet tiers, et les noms de champs de la solution de repli sont supposés. De nombreuses box continuent d'indiquer l'ancienne adresse jusqu'à ce que l'appareil se reconnecte – le service le signale alors. Si cela échoue sur votre box, ouvrez un ticket avec le texte de l'erreur et le téléchargement des diagnostics.

---

## Centre de notifications (facultatif)

L'intégration peut envoyer des messages au **centre de notifications** – une intégration « Meine smarte Welt » distincte, elle aussi facultative, qui collecte, trie et distribue les messages. **Sans centre de notifications installé, il ne se passe rien :** pas d'erreur, pas d'entrée de journal supplémentaire, pas de requête supplémentaire vers la FRITZ!Box.

Elle communique via le bus d'événements de Home Assistant (pas de MQTT, pas de broker). Les textes sont envoyés une seule fois, à l'enregistrement, en cinq langues (de, en, nl, fr, es) ; le centre de notifications choisit la langue d'affichage. Au démarrage, seul l'**état initial** est signalé (visible, sans notification push), ensuite uniquement les changements d'état – sans répétitions.

| Type de message | Urgence | Se déclenche quand … | Se ferme |
| --- | --- | --- | --- |
| Connexion à la FRITZ!Box perdue | Avertissement | une requête vers la box échoue (les entités passent en même temps à « indisponible ») | à la requête réussie suivante |
| Appareil surveillé hors ligne | Info | un appareil surveillé n'est plus actif dans la liste des appareils | quand il est de nouveau actif |
| Nouvel appareil sur le réseau | Info | un appareil apparaît pour la première fois dans le réseau domestique (même déclencheur que l'entité d'événement « Nouvel appareil ») | message unique, reste jusqu'à acquittement dans le centre de notifications |

**Sont surveillés** exactement les appareils auxquels l'intégration donne déjà un état « connecté » : les répéteurs (paramètre « Créer les répéteurs comme appareils distincts ») et les appareils réseau choisis par motif d'IP (paramètre « Créer des appareils réseau comme appareils distincts »). Tous les autres appareils ne signalent que « Nouvel appareil ».

**Paramètres** sous *Configurer* : un interrupteur principal « Envoyer des messages au centre de notifications » et un choix des « Types de messages à envoyer » (triés par urgence). Désactivé signifie que rien n'est envoyé, et le centre de notifications ferme les messages déjà ouverts de ce type. Une modification recharge l'intégration comme tout autre paramètre. Les interrupteurs n'existent **que dans cette boîte de dialogue**, pas dans la carte du tableau de bord.

**Contenu des messages :** le nom de l'appareil (pour « Nouvel appareil » aussi l'adresse IP), rien d'autre – ni identifiants, ni détails sur le fabricant ou la connexion. L'adresse MAC sert d'identifiant technique pour pouvoir fermer un message plus tard ; elle figure dans l'événement, pas dans le texte du message. Ni les noms ni les adresses n'apparaissent dans le journal ou le téléchargement des diagnostics ; ce dernier ne liste que l'état des interrupteurs et le nombre de messages par type envoyés depuis le démarrage.

**Limites :**

- Il n'y a volontairement **aucun délai propre** et aucun nouveau seuil : si la box signale un appareil surveillé comme inactif lors d'une interrogation, le message apparaît et se ferme à l'interrogation suivante où il est actif. Si c'est trop bruyant, désactivez le type de message « Appareil surveillé hors ligne ».
- « Nouvel appareil » signale un appareil apparu pendant que Home Assistant était éteint comme un état initial après le démarrage (visible, sans push). Juste après la configuration, il ne signale rien – comme l'entité d'événement.
- Si la connexion échoue à répétition et que Home Assistant demande une nouvelle authentification, ce n'est pas un message « connexion perdue » ; Home Assistant affiche pour cela son propre avis.
- **État des tests :** vérifié uniquement contre un bus d'événements **simulé** (pont et déclencheurs, 44 tests). **Pas** contre un vrai centre de notifications, ni sur une FRITZ!Box réelle ou dans un Home Assistant en fonctionnement. Retours vivement souhaités.

---

## La carte du tableau de bord

La carte est fournie avec l'intégration (`custom:fritzbox-netzwerk-card`). Elle dispose d'un éditeur graphique ; chaque colonne, filtre, la barre de commande et les lignes de la fenêtre de détails peuvent être activés ou désactivés individuellement, les couleurs sont libres, trois langues. La référence complète (colonnes, tri, filtre IP, onglets, regroupement, export CSV, code QR du Wi-Fi invité, balayage sur téléphone, couleurs) se trouve dans le README allemand.

**Onglets (facultatif) :** avec *Afficher les catégories en onglets*, la carte reçoit une barre d'onglets. **Réseau** contient le tableau des appareils. **Moniteur en ligne** montre le débit actuel, la charge par priorité, les détails de connexion et les compteurs en ligne ; touchez un gros consommateur pour ouvrir la fenêtre de cet appareil. **Mesh** dessine la FRITZ!Box, les répéteurs et leurs appareils : touchez la box ou un répéteur pour ouvrir sa fenêtre, touchez « N appareils » pour déplier la liste des appareils du nœud, puis un appareil pour sa fenêtre. **Paramètres** (toujours le dernier onglet) contient les interrupteurs et les sections dépliables *Version de l'app*, *FRITZ!Box* (modèle, FRITZ!OS, adresse IP, durée de fonctionnement, plus température, CPU et RAM avec l'option « Lire CPU et RAM de la box »), *Connexion Internet* et *Réseau domestique*. Vidéo et guide (en allemand) : [meinesmartewelt.de](https://meinesmartewelt.de/fritzbox-netzwerk-home-assistant/).

**Nouveau en 2.0.2 – barre de titre :** l'en-tête de la carte comporte une icône (`show_icon`), le titre (`show_title`, par défaut **« FRITZ!Box Netzwerk »** au lieu de « Netzwerkgeräte » ; l'ancien titre par défaut est remplacé automatiquement, les titres personnalisés restent) et, à droite, le débit descendant ↓ et montant ↑ actuel de la box (`show_rates`). Les trois se règlent dans l'éditeur. L'icône fait 256 × 256 px (512 × 512 en @2x) et s'affiche à 28 px – aucun redimensionnement nécessaire.

**Nouveau en 2.0.2 – appareils perdus :** *« Perdu » après (jours)* dans les options (par défaut 7, 0 = désactivé). La carte reçoit un filtre **Perdu** (`filter_verloren`), une marque derrière le nom (`color_lost`) et une ligne dans la fenêtre ; *Ignorer l'état hors ligne* le désactive par appareil (aussi `set_device_note` avec `lost_ignore`). Testé uniquement avec des données de test.

**Nouveau en 2.0.2 – libérer les IP inutilisées :** le bouton de la barre d'outils exécute dans la FRITZ!Box *Supprimer toutes les connexions inutilisées* (Réseau domestique → Réseau → Connexions réseau). Il n'apparaît qu'avec l'option *Autoriser la suppression des connexions inutilisées* et demande deux clics. Les entrées supprimées ne sont pas récupérables. **État des tests :** la requête de l'interface web (`PUT /api/v0/generic/landevice`, `{"cleanup_landevices":"1"}`) a été observée dans le navigateur sur une vraie FRITZ!Box 5690 Pro (FRITZ!OS 8.40). Vérifié depuis 2.3.2.

**Aussi en 2.0.2 :** les noms et types de la carte Mesh ne sont plus tronqués ; la ligne « IP statique – Définir » est masquée si l'appareil ou la box signale déjà une IP fixe.

```yaml
type: custom:fritzbox-netzwerk-card
entity: sensor.fritz_box_5690_pro_netzwerk_gerate
title: Réseau domestique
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
ip_filter: ""           # par ex. "192.168.2.*"
show_parental: true     # ligne du profil d'accès dans la fenêtre de détails
show_static_ip: true    # ligne IP statique dans la fenêtre de détails
sort_by: ip
sort_dir: asc
```

---

## Services

> **Depuis 2.5.0 :** `gast_wlan_info` et tous les services qui modifient quelque chose exigent un compte administrateur. Exceptions (lecture seule) : `list_access_profiles`, `get_access_profile`, `get_dns_settings`. Les automatisations sans utilisateur continuent de fonctionner.

Si plusieurs box sont configurées, tous les services acceptent un champ facultatif `config_entry` qui sélectionne la box.

| Service | Utilité |
| --- | --- |
| `set_device_name` | Renommer un appareil dans la box |
| `wake_on_lan` | Réveiller un appareil |
| `set_internet_access` | Bloquer/autoriser l'accès Internet d'un appareil |
| `set_mac_filter`, `start_pairing` | Filtre MAC Wi-Fi et appairage temporaire |
| `reboot_mesh` | Redémarrer les répéteurs et la box |
| `gast_wlan_info` | Données du Wi-Fi invité (pour le code QR), administrateurs uniquement, réseau invité uniquement |
| `set_wlan_channel` | Régler le canal radio d'une bande |
| `set_device_note` | Étiquette, note et marqueur « réservé » (enregistrés uniquement dans Home Assistant) |
| `set_mesh_parent`, `set_mesh_hub`, `reset_mesh_topology` (depuis 2.2.0) | Affectation mesh manuelle (enregistrée uniquement dans Home Assistant, administrateurs) |
| `remove_unused_connections` (depuis 2.0.2) | Exécute « Supprimer toutes les connexions inutilisées » dans la box ; `dry_run` donne un aperçu. L'option *Autoriser la suppression des connexions inutilisées* est requise pour écrire. `set_device_note` accepte aussi `lost_ignore` |
| `mark_devices_reserved` | Marquer plusieurs appareils comme « réservés » par motif d'IP (enregistré uniquement dans Home Assistant ; `dry_run` en aperçu) |
| `list_access_profiles`, `get_access_profile`, `set_access_profile` | Profils du contrôle parental |
| `get_dns_settings`, `set_dns_settings` | Paramètres DNS de la box |
| `set_static_ip` | Adresse IPv4 fixe pour un appareil |
| `install_blueprints`, `update_oui` | Installer les blueprints, mettre à jour la liste des fabricants |

## Blueprints

L'intégration fournit des blueprints et un script ; le bouton « Installer les blueprints » les copie dans votre configuration Home Assistant. Détails : README allemand.

---

## Affichage de la version et avis de mise à jour

La version installée est affichée dans la carte (onglet engrenage → version de l'application), dans l'éditeur de la carte et dans la boîte de dialogue des options. Si une version plus récente existe sur GitHub (vérifiée une fois par jour), elle est mise en évidence en orange avec un lien vers les notes de version.

## Langues

Allemand, anglais et néerlandais – dans le config flow, les entités, les services et la carte (langue issue de Home Assistant, repli sur l'anglais). Le **README** est disponible en cinq langues : allemand, anglais, néerlandais, français et espagnol (barre de langues en haut de chaque fichier).

## Sécurité

Les actions d'écriture exigent des droits d'administrateur ; les saisies sont validées côté serveur ; les textes de la carte sont échappés. Les options des fonctions d'écriture expérimentales sont **désactivées par défaut**, et les actions risquées disposent si possible de modes d'aperçu (`dry_run`).

---

## Limites connues

Les fonctions non vérifiées, avec étapes de test, sont listées dans [EXPERIMENTELL.md](EXPERIMENTELL.md) (allemand).

- **Le volume mensuel (depuis 2.3.6, vérifié depuis 2.3.7)** est calculé à partir des compteurs totaux TR-064 de la box. Si la box redémarre, le trafic depuis la dernière interrogation manque ; ce sont des valeurs minimales, qui peuvent différer du compteur en ligne de la box. Le premier mois enregistré est incomplet.
- **Les switches simples (non administrés)** sont invisibles pour la FRITZ!Box. La détection automatique ne trouve que les nœuds avec plusieurs liaisons filaires dans les données mesh ; ajoute les autres sous « Switches personnels ». Depuis 2.3.6, une détection erronée peut être décochée dans la fenêtre de détails.
- **« Supprimer toutes les connexions inutilisées » (depuis 2.0.2) :** TR-064 n'a pas d'action pour cela ; l'intégration utilise l'interface REST de l'interface web. La requête a été observée sur une vraie FRITZ!Box 5690 Pro ; vérifié depuis 2.3.2.
- **« Perdu » (depuis 2.0.2)** repose sur l'heure « dernière connexion » enregistrée par l'intégration ; sans elle, un appareil n'est jamais perdu. Testé avec des données de test uniquement.
- **IP statique dans la fenêtre :** masquée depuis 2.0.2 si l'appareil ou la box signale déjà une IP fixe. Il n'existe pas de fonction pour modifier ou lever une réservation existante.
- **Centre de notifications (depuis 2.0.0)** n'est testé que contre un bus d'événements simulé, pas contre un vrai centre de notifications ni du matériel réel ; les interrupteurs n'existent que dans la boîte de dialogue Configurer, pas dans la carte, voir [Centre de notifications](#centre-de-notifications-facultatif).
- **L'IP statique est confirmée par des utilisateurs depuis 2.3.6** et, comme les paramètres DNS (vérifiés depuis 2.3.3), utilise l'interface web non documentée de la box. La route REST pour l'IP statique suit la description d'un projet tiers pour FRITZ!OS 8.25. Elles peuvent cesser de fonctionner à chaque mise à jour de FRITZ!OS.
- **Réservations DHCP reconnues seulement en partie.** La box ne signale pas via TR-064 les réservations *à l'intérieur* de la plage DHCP. Depuis 2.0.0, l'intégration les lit en plus depuis l'interface web (même cycle que le type d'IP, `query.lua`, sinon `netDev`) ; que votre FRITZ!OS fournisse l'indicateur n'est pas testé. Sinon, ces appareils restent affichés comme « dynamiques » – le téléchargement des diagnostics (`reservations`) indique quelle voie a fonctionné. Vous pouvez aussi les marquer à la main ou en masse (`mark_devices_reserved`).
- **Affectation mesh et photos (depuis 2.2.0)** sont seulement testées avec des données simulées et dans jsdom, pas sur une vraie FRITZ!Box, un vrai navigateur ou un téléphone. La détection automatique des switches/cascades reste une heuristique ; l'affectation manuelle la remplace là où elle se trompe.
- **Mesh seulement en partie :** pas de puissance du signal en dBm.
- **Le volume de données par appareil** n'est pas fourni par la box via TR-064.
- **Appareils VPN (ticket #29) :** les entrées sans adresse MAC étaient auparavant écartées comme périmées ; les pairs que la box marque comme VPN (indicateur `X_AVM-DE_VPN` ou type d'interface VPN/WireGuard/IPsec) et qui ont une adresse IP sont désormais conservés, avec l'identifiant `VPN:<IP>`. Ils apparaissent dans la liste et les compteurs mais n'ont pas d'entités ni d'actions nécessitant une adresse MAC (réveil, blocage, renommage, IP statique). **Que la box liste ainsi les pairs WireGuard n'est pas testé** ; il n'existe aucune interface documentée pour les interroger séparément. Le téléchargement des diagnostics (`box_hosts.without_mac_samples`) montre comment la box marque ces entrées.
- Les appareils ne sont associés aux appareils Home Assistant que par l'adresse MAC.
- La liste complète figure dans le README allemand.

## Dépannage

En allemand uniquement : voir le chapitre « Fehlerbehebung » dans [README.md](README.md#fehlerbehebung). Deux remarques : HACS décide lui-même quand il affiche une nouvelle version (ticket #28) – utilisez ⋮ → *Mettre à jour les informations* sur le dépôt dans HACS ; et pour les appareils hors ligne manquants (ticket #24), vérifiez d'abord le paramètre « Masquer les appareils déconnectés » et le filtre par défaut de la carte – jusqu'à 2.0.0, ce paramètre vidait aussi les vues « Inactifs » et « Hors ligne depuis longtemps ». S'il manque encore des appareils, joignez au ticket le téléchargement des diagnostics et le journal de débogage – il indique combien d'entrées la box a fournies (`box_hosts`). Logger : `custom_components.fritzbox_netzwerk` ; le téléchargement des diagnostics est anonymisé.

## Intégrité des fichiers

Chaque fichier `.py`, `.js` et `.yaml` commence par un en-tête SHA-256 sur son contenu (à partir de la ligne 2). Vérification avec `tail -n +2 file.py | sha256sum`. Les empreintes des fichiers JSON figurent dans le [README.md](README.md#datei-integrität) allemand.

## Développement et tests

```bash
pip install fritzconnection==1.15.1 segno==1.6.6 pytest
python3 -m pytest -q tests
node tests/test_card_editor_title.js custom_components/fritzbox_netzwerk/www/fritzbox-netzwerk-card.js
```

Les tests pour 2.0.0 (`test_issue30_dns.py`, `test_static_ip.py`, `test_vpn_and_reservations.py`, avec un `conftest.py` qui charge les modules sans Home Assistant) sont également fournis comme paquet séparé, pas dans le dépôt. Ils s'exécutent contre une FRITZ!Box simulée.

Les tests du centre de notifications dans 2.0.0 (`test_notification_bridge.py`, `test_nc_catalog.py`, `test_coordinator_nc.py`, `test_updates_prerelease.py`, avec leur propre `conftest.py` qui remplace Home Assistant par des doublures) sont fournis avec la version comme paquet séparé, pas dans le dépôt.

Le dépôt contient les tests pour 1.9.0 (`tests/test_issues_1_9_0.py`, `tests/conftest.py`, `tests/test_card_editor_title.js`) ; ils s'exécutent sur des données synthétiques, pas sur du matériel réel. Les tests de 1.8.0 pour `dns_settings.py` et `static_ip.py` ne sont pas versionnés.

## Historique des versions

### 2.5.1 – retours exploités, légende des couleurs dans la carte mesh

- **Vérifié (plus expérimental) :** filtre DNS, environnement Wi-Fi et interférences, signal et débits derrière les répéteurs (#51), protection du Wi-Fi invité, CPL, capteurs de répéteur, `set_wlan_channel`. Base : retours « fonctionne » sur la 2.5.0.
- **Nouveau :** une légende sous la carte mesh explique les couleurs des lignes.
- **Corrigé :** avec plusieurs répéteurs, une couleur recouvrait le tronc commun des autres lignes.
- **Toujours expérimental :** coloration des lignes selon le débit (à reconfirmer après la correction) et limite de lignes pour tous les onglets (aucun retour).

### 2.5.0 – sécurité : administrateur requis, Wi-Fi invité protégé, nouveaux capteurs de répéteur, canal radio

- **Sécurité :** `gast_wlan_info` et tous les services qui modifient quelque chose exigent désormais un compte administrateur. Seuls `list_access_profiles`, `get_access_profile` et `get_dns_settings` (lecture seule, sans mots de passe) restent ouverts. Les automatisations continuent de fonctionner.
- **Sécurité :** `gast_wlan_info` n'a plus de paramètre `service` et ne renvoie jamais un réseau portant le nom du réseau principal.
- **Corrigé (#51) :** les valeurs de signal fournies directement en dBm sont reprises (expérimental).
- **Corrigé :** les deux adaptateurs CPL apparaissent dans la carte mesh (expérimental).
- **Nouveau :** capteurs « appareils connectés » et « liaison montante » par répéteur, lignes mesh colorées selon le débit (option de carte `color_lines_by_speed`), inspirés de [homeassistant-fritzmesh](https://github.com/werthdavid/homeassistant-fritzmesh) (expérimental).
- **Nouveau (#49) :** le service `set_wlan_channel` (`band`, `channel`, `dry_run`) règle le canal radio ; l'option de commande FRITZ!Box est requise (expérimental).

### 2.4.2 – informations d'appareil obsolètes, pull requests #53 et #55, retours évalués

- **Corrigé (#54) :** Home Assistant signalait que `DeviceInfo` est modifié par affectation (`info["configuration_url"]`) et `update()`, ce qui est obsolète et ne fonctionnera plus à partir de Home Assistant 2027.12.0. Les appareils répéteur, appareil et consommation de données transmettent désormais tous les champs au constructeur. Vérifié uniquement avec des données simulées, pas dans un Home Assistant en marche.
- **Repris de la pull request #53 (merci @Grandman1701) :** les appareils derrière un point d'accès marqué WLAN affichent l'icône Wi-Fi au lieu d'Ethernet dans le tableau et la fenêtre. Une ligne dans la carte, non testée.
- **Repris de la pull request #55 (expérimental, merci @Grandman1701) :** `set_mesh_parent` accepte en option `signal_dbm` (−120 à 0) et définit la puissance du signal de l'appareil ; en supprimant l'attribution, la valeur de la box est rétablie. Adapté : indentation dans `services.yaml`, traductions (de, en, nl) ajoutées. Les tests fournis se trouvent dans le dossier `tests`.
- **Vérifié (plus expérimental) :** masquer des appareils (`hide_devices`), bande, débit et source de l'attribution mesh (`mesh_meta`) et débits mobiles (`mobile_rates`). Base : retours « fonctionne » sans signalement d'erreur ouvert pour la fonction.
- **Ouvert :** #51 (puissance du signal et débit d'émission manquants pour un appareil derrière un répéteur ; l'interface de la box les affiche, la liste mesh non), le retour sur le regroupement mesh et la FRITZ!Box 7560 derrière une 7590.

### 2.4.1 – retours évalués, pull request #52, débits des box mobiles

- **Vérifié (plus expérimental) :** puissance du signal et débits derrière les répéteurs (#51) et marquage d'une station comme point d'accès Wi-Fi (#46). Base : retours « fonctionne » pour 2.4.0 sans erreur ouverte.
- **Repris de la pull request #52 (expérimental, merci @Grandman1701, issue #47) :** `set_mesh_parent` accepte en option `band`, `link_mbit` et `source` (p. ex. signalés par un point d'accès OpenWrt) ; la carte affiche la source au lieu de « manuel ». Exemples dans les README allemand et anglais. Adapté : `band` peut aussi être `5`, `5.0` ou `5 GHz`.
- **Nouveau (expérimental, souhait issu des retours) :** débit de téléchargement/envoi sur les box mobiles (p. ex. FRITZ!Box 6860 5G). Si la box ne signale aucun débit ou seulement 0 via TR-064, l'intégration le calcule à partir des compteurs totaux.
- Pas encore essayé sur une vraie FRITZ!Box ni sur un Home Assistant en fonctionnement.

### 2.4.0 – barre de défilement, puissance du signal derrière les répéteurs, masquer des appareils, points d'accès

- **Nouveau :** Lorsque la hauteur de la carte est limitée, la liste des appareils défile verticalement avec une barre sur le bord (retour d'utilisateur).
- **Corrigé (#50) :** Le champ « Affectation mesh » de la fenêtre de l'appareil n'est plus écrasé ; liste, case, indication et bouton de port sont empilés.
- **Nouveau (expérimental, #51) :** Puissance du signal (dBm) et débits d'émission/réception séparés pour les appareils Wi-Fi d'après la liste mesh, aussi derrière les répéteurs : fenêtre, attribut `wifi`, attributs du capteur « débit de liaison » du répéteur. Sans valeur en pourcentage de la box, la valeur en dBm entre dans l'évaluation Wi-Fi.
- **Nouveau (expérimental, retour « supprimer des appareils ») :** Masquer des appareils dans la liste (fenêtre, service `set_device_note` avec `hidden`), filtre « Masqué ». Enregistré uniquement dans Home Assistant ; TR-064 ne peut pas supprimer d'appareils isolés sur la box.
- **Nouveau (expérimental, demande de #46) :** Marquer une station comme point d'accès Wi-Fi (service `set_mesh_ap`, case dans la fenêtre) ; les appareils derrière s'affichent en Wi-Fi.
- Pas encore essayé sur une vraie FRITZ!Box ni sur un Home Assistant en fonctionnement ; la carte n'a été vérifiée que dans un navigateur avec des données de test.

### 2.3.7 – retours évalués : quatre fonctions vérifiées

- **Vérifiées (plus expérimentales) :** détection de switch avec « pas un switch », inversion des filtres, volume mensuel (capteurs « Téléchargement/Envoi ce mois »), session web réutilisée. Base : retours « ça marche » pour 2.3.6 sans signalement d'erreur ouvert ; le seul signalement sur la détection de switch (2.3.2) a été traité par « pas un switch » dans 2.3.6.
- **Modifié :** Plus aucune fonction expérimentale ; la liste dans les réglages de la carte disparaît, « Donner un retour » et « Proposer une idée » restent.
- Pas encore testé sur une vraie FRITZ!Box ni sur un Home Assistant en fonctionnement.

### 2.3.6 – retours mis en œuvre : inverser les filtres, volume mensuel, « pas un switch »

- **Nouveau (expérimental) :** un second clic inverse un filtre de la carte, p. ex. « Invité » → « pas Invité » (Invité, Bloqué, Mise à jour, IP fixe, VPN, Nouveau, Perdu). Un troisième clic annule l'inversion. La carte est en allemand, anglais et néerlandais ; les libellés suivent ces langues.
- **Nouveau (expérimental) :** capteurs « Download diesen Monat » et « Upload diesen Monat » (Go), calculés à partir des compteurs totaux TR-064 de la box, sans interface web. Ils repartent de zéro le premier du mois et gardent le mois précédent en attribut. Après un redémarrage de la box, le trafic depuis la dernière interrogation manque : ce sont des valeurs minimales. Le premier mois est incomplet (`vollstaendig: false`).
- **Corrigé (expérimental) :** un appareil affiché à tort comme switch peut être décoché dans la fenêtre de détails (« Traiter comme station intermédiaire » désactivé = « pas un switch ») ; les appareils derrière lui passent à son lien amont. Le recocher rétablit la détection. Sans switch, la carte mesh indique que les switches simples sont invisibles pour la FRITZ!Box et peuvent être ajoutés sous « Switches personnels ».
- **Vérifié (plus expérimental) :** FRITZ!Box en cascade, IP statique, pairs VPN, consommation de données par appareil, blocage d'Internet.
- **Toujours expérimental :** session web réutilisée, détection des switches (modifiée), inversion des filtres, volume mensuel.

### 2.3.5 – fonctions vérifiées, abonnement et soutien

- **Vérifié (plus expérimental) :** interrupteur Wi-Fi 6 GHz et moniteur en ligne (retours sur la 2.3.4).
- **Nouveau :** liens d'abonnement et Linktree dans la configuration et les options ; lien de soutien dans les paramètres de la carte ; boutons dans le README.
- **Modifié :** les liens YouTube ouvrent la confirmation d'abonnement.
- **Toujours expérimental :** consommation de données, blocage Internet, IP statique, FRITZ!Box en cascade, pairs VPN, session web réutilisée.

### 2.3.4 – canal radio, affectation mesh et détection des switches vérifiés

- **Vérifié (plus expérimental) :** capteurs de canal par bande, affectation mesh manuelle, détection des switches.
- **Nettoyage :** « expérimental » retiré des noms d'actions, d'options et de l'éditeur de carte, des messages et du README pour les fonctions déjà vérifiées.
- **Toujours expérimental :** interrupteur 6 GHz, moniteur en ligne, consommation de données, blocage Internet, IP statique, FRITZ!Box en cascade, pairs VPN, session web réutilisée.

### 2.3.3 – corrections issues des retours et des tickets

- **Corrigé (#46) :** après une affectation mesh, une note ou une photo, la carte gardait l'ancien état ; la section d'affectation mesh apparaît désormais aussi sans carte mesh.
- **Corrigé (non vérifié sur une vraie box, #48) :** un interrupteur 6 GHz non détecté au démarrage apparaît à l'interrogation suivante.
- **Corrigé (non vérifié sur une vraie box) :** canal radio : une bande absente à la première lecture n'est plus mémorisée comme vide.
- **Nouveau (expérimental) :** si l'interface web ne fournit aucune valeur, le moniteur en ligne affiche les débits totaux et, si la box l'indique, le volume total.
- **Nouveau :** après l'envoi d'un retour, l'étiquette « Expérimental » disparaît à cet endroit (par utilisateur et version).
- **Vérifié :** photos d'appareils, IPv6 externe, filtre MAC/appairage, paramètres DNS. **De nouveau expérimentaux :** interrupteur 6 GHz et moniteur en ligne.

### 2.3.2 – Meine smarte Welt, corrections

- **Nouveau :** retours dans une fenêtre avec images et lien vers le système de tickets ; section « Meine smarte Welt » dans les réglages.
- **Amélioré :** la liste des fonctions expérimentales est dépliée ; le filtre MAC est aussi signalé.
- **Corrigé :** les noms longs écrasaient les valeurs dans la liste mesh.
- **Corrigé (non vérifié sur une installation réelle) :** les photos pouvaient échouer avec « HTTP 400 ».
- **Corrigé :** FRITZ!Box 5690 Pro : tous les appareils Wi-Fi apparaissaient en 6 GHz (#48).
- **Corrigé :** un appareil connecté en Wi-Fi pouvait apparaître comme switch.
- **Amélioré :** sur les box tri-bande, les deux canaux 5 GHz sont indiqués (#49).
- **Amélioré (expérimental) :** `max_visible_rows` limite désormais la hauteur de tous les onglets.
- **Confirmé :** commutateur 6 GHz, commandes, moniteur en ligne, qualité Wi-Fi, switches et ports, motif de trackers, débit des répéteurs, changement d'IP fixe, connexions inutilisées, profils d'accès, CPU/RAM/température, redémarrage mesh.

### 2.3.1 – commutation 6 GHz, repérage des fonctions expérimentales

- **Nouveau (expérimental) :** interrupteur Wi-Fi 6 GHz.
- **Corrigé :** sur les box tribande, la radio 6 GHz pouvait être prise pour le Wi-Fi invité.
- **Corrigé :** les fonctions expérimentales sont signalées là où elles apparaissent.
- **Amélioré :** onglets Réglages et Mesh plus clairs.

### 2.3.0 – Qualité Wi-Fi, switches personnels, canaux radio, issues #40–#49

- **Nouveau (expérimental) :** onglet qualité Wi-Fi, capteurs de canal (#49), switches personnels et ports (#46), débit par bande (#43).
- **Nouveau :** boutons de retour dans la carte, version dans l'en-tête et l'éditeur.
- **Corrigé :** appareils 6 GHz affichés en 2,4 GHz (#48) ; répéteurs retirés impossibles à supprimer (#45) ; carte mesh mal ajustée dans un onglet masqué.
- **Modifié :** `show_tabs` et `show_controls` activés par défaut ; vos réglages restent.
- **Corrigé :** l'export de diagnostic masque désormais aussi les identifiants mesh dérivés des adresses MAC et les noms des stations.

### 2.2.0 – Affectation mesh par glisser-déposer, photos d'appareils, export CSV, issues #42–#44

- **Nouveau – affectation mesh par glisser-déposer (issue #41) :** mode d'édition dans l'onglet *Mesh* (administrateurs), sélecteur et « Traiter comme station intermédiaire » dans la fenêtre, protection contre les boucles, « Tout réinitialiser ». Nouveaux services `set_mesh_parent`, `set_mesh_hub`, `reset_mesh_topology`. Uniquement dans Home Assistant ; détection automatique inchangée par rapport à 2.1.2.
- **Nouveau – photos d'appareils :** envoyer ou prendre une photo (application photo via `capture`, en http et https) ; réduite à 320 px dans le navigateur puis sur le serveur, EXIF supprimé. Ordinateur : envoi seulement.
- **Nouveau – option « Device trackers pour appareils réseau » (motif, issue #42).**
- **Nouveau – capteur de débit de liaison par répéteur (issue #43)**, mis à jour au plus toutes les 5 minutes.
- **Corrigé – avertissement `via_device` (issue #44).**
- **Corrigé – export CSV avec le filtre « Tous » :** il ne contenait que les appareils actifs si « Masquer les appareils non connectés » (`hide_inactive`) était activé ; l'export ignore désormais ce réglage. Reproduit seulement avec ce réglage.
- **Remarque :** non testé sur une vraie FRITZ!Box, un vrai navigateur ou un téléphone (données simulées et jsdom). Issue #41 : l'affichage peut maintenant être corrigé à la main ; la détection automatique n'est pas améliorée.

### 2.1.2 – Détection des switches comme en 2.1.0, détection en cascade seulement en option

**Intégration**

- **Corrigé – switch n'est plus détecté dans la carte mesh (après 2.1.1) :** La règle de cascade de 2.1.1 (issue #41) s'appliquait toujours et classait comme switch toute FRITZ!Box reliée par câble, même un simple terminal, de sorte que la liste des switches et les liaisons différaient de 2.1.0. Elle n'est désormais active qu'avec la nouvelle option **« Détecter les FRITZ!Box en cascade comme station intermédiaire (expérimental) »** (par défaut : désactivée). Sans l'option, la détection des switches se comporte exactement comme en 2.1.0, et les switches avec un modèle FRITZ!Box affichent de nouveau le symbole de switch.
- **Nouveau – option « Détecter les FRITZ!Box en cascade comme station intermédiaire (expérimental) » :** Avec elle, une FRITZ!Box branchée derrière une autre comme routeur propre compte comme station intermédiaire avec une seule liaison câblée (symbole routeur), comme en 2.1.1. L'export de diagnostic indique si l'option est activée (`cascade_enabled`).

**Remarques de mise à jour :** Mettre à jour via HACS, redémarrer Home Assistant, vider le cache du navigateur (Ctrl+F5). Pour continuer à utiliser la détection en cascade de 2.1.1, activer l'option sous Paramètres → Appareils et services → FRITZ!Box Netzwerk → Configurer.

**Connu :** Avec l'option désactivée, la détection des switches et les liaisons donnent le même résultat que 2.1.0 dans des topologies simulées ; ce n'est pas confirmé sur une vraie box, seul un test montrera si ton switch est de nouveau détecté. La détection en cascade reste non vérifiée. L'issue #35 (e-mails de connexion) reste ouverte jusqu'à un retour sur 2.1.0.

### 2.1.1 – Carte nettoyée après désactivation, FRITZ!Box en cascade dans la carte mesh

**Intégration**

- **Corrigé – erreur dans le navigateur après désactivation (issue #40) :** Quand la (dernière) box est désactivée ou supprimée, l'intégration retire aussi la carte des ressources Lovelace. Auparavant l'entrée restait, le fichier n'était plus servi et le navigateur affichait « Failed to load Lovelace resource » à chaque chargement. Recharger l'intégration ou redémarrer Home Assistant ne modifie pas les ressources. En la réactivant, l'entrée est recréée. En mode YAML, rien n'est touché.
- **Modifié – FRITZ!Box en cascade (issue #41) :** Une FRITZ!Box branchée derrière une autre comme routeur propre (pas un appareil mesh) compte désormais comme station intermédiaire dès une seule liaison filaire. Une chaîne box → box → box apparaît ainsi comme chaîne dans la carte mesh (icône de routeur), au lieu que le dernier maillon n'apparaisse que comme appareil dans le nuage LAN de la précédente. Comme les switchs, ces box ne comptent pas comme répéteurs (aucun effet sur « Tout redémarrer »).

**Notes de mise à jour :** Mettez à jour via HACS, redémarrez Home Assistant, videz le cache du navigateur (Ctrl+F5). Une entrée de carte obsolète laissée par une désactivation antérieure n'est pas supprimée automatiquement : supprimez-la sous Paramètres → Tableaux de bord → Ressources (ou activez l'intégration une fois puis désactivez-la de nouveau).

**Connu :** La détection des cascades est une hypothèse, vérifiée uniquement sur une topologie reconstituée, pas sur une vraie cascade ; la carte n'a pas été testée dans un navigateur. L'issue #35 (e-mails de connexion) reste ouverte jusqu'à un retour sur 2.1.0.

### 2.1.0 – Retour du changement d'IP, carte réseau avec zoom, switchs dans la carte mesh, moins d'e-mails de connexion

**Intégration**

- **Corrigé – « Note de modification – connexion » répétée (issue #35) :** la connexion web est réutilisée (jusqu'à 15 minutes, vérifiée d'abord via `login_sid.lua`) et fermée au déchargement de l'intégration. Le diagnostic indique sous `web_sessions` combien de connexions et de réutilisations ont eu lieu.
- **Nouveau – capteur « IPv6 externe » (issue #36) :** adresse IPv6 publique de la box avec préfixe (attributs), aussi affichée sous Internet dans la carte.
- **Nouveau – switchs dans le mesh (issue #37) :** les nœuds ayant plusieurs liaisons filaires dans les données mesh (deuxième switch, montage en chaîne) sont reconnus comme « Switch » et dessinés en chaîne dans la carte mesh. Ils ne comptent pas comme répéteurs.

**Carte**

- **Corrigé – changer l'IP (issue #38) :** la ligne « IP fixe » est de nouveau visible pour tous les appareils ; pour une IP fixe, le bouton indique « Modifier ».
- **Corrigé – carte sans onglets/réglages (issue #39) :** les nouvelles cartes démarrent avec onglets et barre de commande ; options désactivées, un indice fermable signale les zones (`show_more_hint: false` le masque).
- **Nouveau – zoom et déplacement dans la carte mesh** comme dans la carte Zigbee2MQTT Manager : curseur 15–300 %, boutons, Ctrl + molette, pincement, glisser à la souris ; le zoom est mémorisé dans le navigateur.

**Remarques de mise à jour :** mettre à jour via HACS, redémarrer Home Assistant, vider le cache du navigateur (Ctrl+F5).

**Connu :** la box ne fournit pas par TR-064 les IPv6 des appareils. La détection des switchs, la réutilisation de session et l'interrogation IPv6 ne sont testées que sur des simulations, pas sur une vraie box ; la carte n'a pas été testée dans un navigateur.

### 2.0.3 – La liste des fabricants se télécharge de nouveau, capteur « Appareils au total »

**Intégration**

- **Corrigé – mise à jour de la liste des fabricants (issue #33) :** le téléchargement des registres IEEE échouait avec « HTTP 418 », car `standards-oui.ieee.org` refuse le User-Agent par défaut de Home Assistant. Le téléchargement envoie désormais son propre User-Agent `fritzbox_netzwerk/<version>` (comme le faisait déjà la vérification de version sur GitHub).
- **Nouveau – capteur « Appareils au total » (issue #34) :** nombre de tous les appareils connus, actifs et inactifs – même nombre que « Appareils au total » sous Réseau domestique dans la carte.

**Notes de mise à jour :** mettre à jour via HACS, redémarrer Home Assistant, vider le cache du navigateur (Ctrl+F5).

**Connu :** le téléchargement avec le nouveau User-Agent n'a pas été testé sur le vrai serveur IEEE ; la correction repose sur la mesure du issue (`curl` standard et `fritzbox_netzwerk/2.0.2` ont reçu 200, le User-Agent de Home Assistant 418).

### 2.0.2 – Barre de titre avec icône et débit, appareils « perdus », libérer les IP inutilisées

Retours et idées pour 2.0.1. **Testé :** la requête du bouton « Supprimer toutes les connexions inutilisées » a été **observée et interceptée** dans le navigateur sur une vraie FRITZ!Box 5690 Pro (FRITZ!OS 8.40) – jamais envoyée. La logique et la carte tournent avec des données de test / un navigateur simulé. **Non testé :** le nettoyage réel sur une box, la fonction « perdu » dans un Home Assistant en fonctionnement et l'icône dans un vrai navigateur.

- **Nouveau – barre de titre :** titre par défaut **« FRITZ!Box Netzwerk »**, icône devant, débit ↓ / ↑ de la box à droite ; chacun réglable (`show_icon`, `show_title`, `show_rates`).
- **Corrigé – noms tronqués (carte Mesh) :** nœuds plus larges, lignes longues compressées, info-bulle avec le nom complet.
- **Amélioré – IP statique dans la fenêtre :** masquée si l'appareil signale déjà une IP fixe.
- **Nouveau – appareils « perdus » :** option *« Perdu » après (jours)* (7, 0 = désactivé), filtre, marque, capteur, *Ignorer l'état hors ligne* (`lost_ignore`).
- **Nouveau – « Libérer les IP inutilisées » :** bouton et service `remove_unused_connections` (aperçu `dry_run`), derrière l'option *Autoriser la suppression des connexions inutilisées (expérimental)* (désactivée par défaut).

**Mise à jour :** via HACS, redémarrer Home Assistant, vider le cache du navigateur (Ctrl+F5).

### 2.0.1 – Profils d’accès avec leurs vrais noms, carte Mesh avec cascade et nuages, nom de la FRITZ!Box

Corrections et améliorations par rapport à 2.0.0 d’après les retours. **Testé :** les noms des profils et la liste des profils, en lecture seule sur une vraie FRITZ!Box 5690 Pro (FRITZ!OS 8.40). **Non testé sur une vraie FRITZ!Box ni dans un Home Assistant en fonctionnement :** tout le reste – l’évaluation du mesh n’a été exécutée que sur des topologies simulées (avec les vraies classes de `fritzconnection`) et la carte sur des données de test dans un navigateur simulé.

**Carte**

- **Corrigé – noms des profils dans la liste (retour) :** La sélection des profils d’accès affichait `filtprof1`, `filtprof2` … au lieu des noms. Elle affiche maintenant les noms de la box (« Standard », « Gast », « Unbeschränkt », plus vos propres profils). Si deux profils portent le même nom, l’ID est ajouté entre parenthèses.
- **Nouveau – vue en arbre (onglet « Mesh ») :** Les répéteurs derrière un répéteur (cascade) sont dessinés en arbre ; le débit figure sur chaque liaison.
- **Corrigé – répéteur derrière un répéteur (retour) :** Tous les répéteurs apparaissaient comme directement reliés à la FRITZ!Box. Si la liaison montante d’un répéteur ne peut être associée à aucun membre, la carte le rattache au nom de sa liaison montante, puis seulement à la box.
- **Nouveau – nuages par station :** Sous la FRITZ!Box et sous chaque répéteur pendent des nuages avec les appareils connectés, séparés en **WLAN** et **LAN** (plus « Autres » si le type n’est pas reconnaissable). Les appareils derrière un **switch** figurent dans le nuage LAN de la station à laquelle le switch est relié – la FRITZ!Box ne signale pas les switches individuellement.
- **Nouveau – nombre total sur la FRITZ!Box :** La box affiche « N appareils au total » ; la zone dépliable indique « 10 directs · 15 au total ». Les répéteurs dans la liste de leur station apparaissent avec « ↳ ».
- **Corrigé – nom au lieu du modèle :** La FRITZ!Box apparaissait avec sa désignation de modèle (« FRITZ!Box 5530 Fiber »). Elle affiche maintenant son nom du réseau domestique (entrée de la box dans la liste des appareils, sinon nom issu de la topologie Mesh) ; le modèle figure en dessous.
- **Corrigé – box non reliée à elle-même :** L’entrée propre de la FRITZ!Box n’apparaît plus dans la liste d’appareils de sa propre station.
- **Amélioré – débits :** Si le débit actuel manque (fréquent avec les liaisons filaires et certains répéteurs), le débit maximal de la liaison est utilisé. La valeur n’est pas vérifiée ; sans aucune des deux valeurs, « — » reste affiché.
- La colonne et la fenêtre « Connecté via » affichent le nom de la station issu du mesh.
- **Corrigé – profil dans la fenêtre de l’appareil :** La section « Informations » affichait l’ID du profil (`filtprof1`). Elle affiche maintenant le nom (« Standard », « Gast », « Unbeschränkt » ; vos profils une fois la liste chargée). Non vérifié sur une vraie box.

**Intégration**

- **Corrigé – noms et liste des profils (FRITZ!OS 8.40) :** Les noms n’étaient lus que dans un attribut `data-name`, que la box ne fournit pas. De plus, FRITZ!OS 8.40 ne répond à la page `kidPro` que par la vue d’ensemble – la liste des profils n’y était pas lisible du tout. Les noms sont maintenant lus dans la sélection d’appareil de la box (`edit_device`), dans le chemin `api/v0/generic/filter_profile` (où les profils par défaut ont un nom vide), dans `kidPro` et dans `kidLis` ; pour les trois profils intégrés, « Standard » (`filtprof1`), « Gast » (`filtprof2`) et « Unbeschränkt » (`filtprof3`) servent de dernier recours. Confirmé en lecture seule sur une FRITZ!Box 5690 Pro (FRITZ!OS 8.40).
- **Nouveau – diagnostic en cas de noms manquants :** Si aucun nom n’est trouvé, la sélection affiche l’ID et le journal contient, une fois par démarrage, un avertissement (« Zugangsprofile ohne Namen ») avec un court extrait de la page `kidPro` (sans ID de session).
- **Corrigé – répéteurs en cascade :** L’évaluation du mesh ignorait jusqu’ici tous les appareils ayant plusieurs liaisons actives – donc justement les répéteurs avec leurs propres appareils. La liaison montante de chaque appareil est maintenant déterminée par le chemin le plus avantageux vers la box principale : les liaisons avec un débit actuel signalé comptent plus que celles sans, et les clients (smartphones, PC …) ne relaient jamais. Une liaison supplémentaire marquée comme connectée entre un répéteur et la box principale (par exemple une entrée périmée sans débit actuel) ne l’emporte donc plus sur le vrai chemin via un autre répéteur. Que la box signale réellement de telles entrées n’est pas vérifié. Les répéteurs reçoivent aussi « Connecté via » et un débit. Nouveaux attributs par appareil : `via_id`, `link_type`, `mesh_id` ; les membres du mesh portent `mesh_id`, `via_id`, `connected_via`, `link_mbit`, `link_type`.
- **Nouveau – repli par le nom pour les répéteurs :** Si l’adresse MAC d’un répéteur dans la liste des appareils ne correspond à aucune interface de la topologie Mesh, il est associé par son nom unique. Si le nom est ambigu, rien n’est deviné.
- **Nouveau – export de diagnostic :** Deux nouvelles sections, `mesh_topology` (anonymisée : nœuds avec rôle, modèle, distance et liaison montante, liaisons avec type, état et débit) et `mesh_resolution` (comment la carte place chaque répéteur). Les identifiants Mesh `mesh_id` et `via_id` (dérivés de la MAC de l’appareil) sont désormais masqués dans l’export.
- **Corrigé – timeout dans `get_access_profile` (retour sur la 5530) :** `Read timed out (read timeout=10)`. L’appareil est maintenant d’abord cherché dans la liste légère (même voie que l’adresse IP fixe) ; les pages lourdes de l’interface web (`netDev`, `edit_device`, `kidPro`) peuvent répondre jusqu’à 40 secondes. Que cela supprime le timeout sur la 5530 n’est pas testé.

**Notes de mise à jour :** Mettre à jour via HACS, redémarrer Home Assistant, vider le cache du navigateur (Ctrl+F5).

**Connu :** Dans sa propre sélection d’appareil, la FRITZ!Box ne propose pas le profil « Gast » (invité) (observé sur un appareil) ; l’intégration le liste quand même. Que la box accepte l’attribution n’est pas vérifié – sinon le message indiquant que le profil n’a pas été appliqué apparaît. La façon dont la box signale les appareils derrière un switch dépend de FRITZ!OS ; l’association à une station n’est pas vérifiée. Si la vue Mesh reste à plat, joignez le téléchargement du diagnostic de l’entrée (menu ⋮ → « Télécharger les diagnostics ») avec les sections `mesh_topology` et `mesh_resolution` ; elles ne contiennent ni noms ni adresses.

### 2.0.0 – Moniteur en ligne et carte Mesh, infos FRITZ!Box avec température, centre de notifications, consommation de données par appareil, IP statique via REST

Première version stable de la série 2.0. S'appuie sur 1.9.1 et contient tout ce que contenaient les préversions (bêtas) précédentes, qui ne sont plus publiées. **Non testé sur une FRITZ!Box réelle ni dans un Home Assistant en fonctionnement** – uniquement contre une box simulée, des données synthétiques et la carte dans un navigateur sans interface. Les formats des *détails de connexion* et du *moniteur en ligne* ont été lus dans le navigateur sur une FRITZ!Box 5690 Pro (FRITZ!OS 8.40), en lecture seule ; la structure des *compteurs en ligne* est inconnue et lue de façon tolérante.

**Carte**

- **Nouveau – Moniteur en ligne :** les **plus gros consommateurs** sont cliquables et ouvrent la fenêtre de l'appareil.
- **Nouveau – Mesh :** toucher la FRITZ!Box ou un répéteur ouvre sa fenêtre. « N appareils » déplie la liste des appareils du nœud, et chaque appareil de la liste ouvre sa fenêtre. Les longues listes défilent dans la section, la vue reste claire.
- **Nouveau – Paramètres :** sections dépliables **FRITZ!Box** (modèle, FRITZ!OS, adresse IP, durée de fonctionnement, **température**, charge CPU et RAM), **Connexion Internet** (état, IP externe, durée en ligne, débits, débit maximal) et **Réseau domestique** (nombre d'appareils, état du mesh). Température, CPU et RAM n'apparaissent qu'avec l'option « Lire CPU et RAM de la box (expérimental) » ; sinon une indication s'affiche. La durée de fonctionnement est lue via TR-064 (`DeviceInfo`) ; non testé sur une box réelle.
- **Nouveau – onglet « Moniteur en ligne »** (`mdi:chart-areaspline`) : débit actuel en téléchargement/envoi avec historique, charge par priorité, plus gros consommateurs, **détails de connexion** (nom d'utilisateur et mot de passe ne sont jamais repris) et **compteurs en ligne**. N'apparaît qu'avec la saisie de la consommation de données activée.
- **Nouveau – onglet « Mesh »** (`mdi:router-network`) : carte comme *Réseau domestique → Mesh* de la box avec FRITZ!Box, répéteurs et appareils connectés, débit de liaison inclus. N'apparaît qu'avec au moins un répéteur.
- **Modifié :** l'onglet « Commande » s'appelle désormais **« Paramètres »** (roue dentée, toujours le dernier onglet) ; la version de l'app y figure comme section dépliable.
- **Nouveau :** bouton de filtre **VPN** (appareils que la box marque comme VPN et entrées conservées sous `VPN:<IP>` ; masquer avec `filter_vpn: false`, couleur d'icône `color_cat_vpn`).
- **Nouveau :** colonne « Données (7 jours) », lignes de la fenêtre avec évolution quotidienne, export CSV en octets (`show_traffic`).

**Intégration**

- **Nouveau – consommation de données par appareil (expérimental, #26 en partie) :** options « Enregistrer la consommation de données par appareil » et « Unité des valeurs du moniteur en ligne ». L'intégration lit les débits par appareil du moniteur en ligne (`api/v0/monitor/online/0`, autres chemins en repli), les cumule en totaux journaliers et sur 7 jours et les conserve durablement. Capteurs : *Statut de la consommation de données* (indique la raison si des valeurs manquent), *Consommation de données 7 jours (tous les appareils)*, *Plus gros consommateur de données (7 jours)* et, par appareil, *Données 7 jours* et *Données aujourd'hui*. Les valeurs sont des estimations ; unité, longueur de fenêtre et association ne sont pas testées. Diagnostic : `traffic`, `traffic.online_extras`.
- **Nouveau – centre de notifications (facultatif) :** messages *Connexion à la FRITZ!Box perdue*, *Appareil surveillé hors ligne* et *Nouvel appareil sur le réseau* via le bus d'événements, textes en cinq langues, deux interrupteurs sous *Configurer*. Sans centre de notifications, rien ne change. Voir [Centre de notifications](#centre-de-notifications-facultatif).
- **Amélioré :** avec une bêta ou une release candidate installée, la vérification des mises à jour tient aussi compte des préversions ; avec une version finale installée, vous ne voyez toujours que des versions finales.
- **Nouveau – documentation :** le README existe en cinq langues (de, en, nl, fr, es) avec barre de langues et captures d'écran.

**Corrigé**

- **Carte Mesh :** les répéteurs apparaissaient dans la liste des appareils de leur nœud comme des appareils ordinaires, car la carte ne connaissait pas l'indicateur `repeater` de l'intégration. Les répéteurs ne comptent plus que comme nœuds.
- **Modifier l'adresse IP :** `set_static_ip` et la ligne « IP statique » de la carte ne fonctionnaient pas, car les champs de formulaire de `data.lua` n'étaient que supposés. L'intégration écrit désormais via la route REST qu'un projet tiers décrit pour FRITZ!OS 8.25 (`PUT /api/v0/generic/landevice/landevice/<UID>`), relit le résultat, signale une modification ignorée comme une erreur et rétablit l'attribution précédente. Le champ `ip` de la requête n'est pas testé, même dans le projet tiers.
- **#30 :** `set_dns_settings` annulait la valeur IPv4 sur une FRITZ!Box 6591 Cable, car une adresse IPv6 était comparée comme chaîne (la box abrège `:0:` en `::`). Les adresses IP sont désormais comparées comme adresses.
- **#31 :** les appareils avec « toujours attribuer la même adresse IPv4 » dans la plage DHCP manquaient dans le filtre « IP fixe ». L'intégration lit désormais aussi les réservations depuis l'interface web ; que votre FRITZ!OS fournisse l'indicateur n'est pas testé (diagnostic : `reservations`).
- **#29 (cause probable) :** les entrées sans adresse MAC (p. ex. pairs WireGuard) étaient rejetées. Les pairs marqués VPN avec une adresse IP sont désormais conservés sous `VPN:<IP>`.
- **#24 (une cause possible) :** « Masquer les appareils déconnectés » vidait aussi les vues « Inactif » et « Hors ligne depuis longtemps ». Le réglage ne s'applique plus qu'aux vues mixtes.

**Mise à jour :** mettre à jour via HACS, redémarrer Home Assistant, vider le cache du navigateur (Ctrl+F5).

**Connu :** que les compteurs en ligne soient reconnus sur votre box ne se vérifie qu'à l'essai ; sinon, le téléchargement de diagnostic aide. #26 (volume de données par appareil) reste une estimation, TR-064 ne le fournit pas.

### 1.9.1 – Service Wi-Fi invité au choix, DNS IPv6 avec HTTP 400, diagnostics étendus

S'appuie sur 1.9.0. **Rien de tout cela n'a été testé sur une FRITZ!Box réelle ni dans un Home Assistant en fonctionnement** – uniquement contre des données synthétiques.

- **Nouveau (#20) :** paramètre **« Service Wi-Fi invité »** (automatique, 1–4). La carte transmet le numéro de service connu à `gast_wlan_info` (attribut `controls.guest_service`) ; l'interrupteur invité et le code QR suivent le même numéro. Le téléchargement des diagnostics liste `wlan_service_bands`. La suggestion du ticket (service 4 fixe) n'a pas été retenue, car le réseau invité est le service 3 sur d'autres box.
- **Corrigé (#30) :** `set_dns_settings` annulait la valeur IPv4 sur une FRITZ!Box 6591 Cable, car l'écriture de `home_ipv6_dns` répond par HTTP 400 alors que la box applique la valeur. Une erreur HTTP lors de l'écriture IPv6 compte désormais comme écrite si la relecture montre la valeur souhaitée (avec un `hinweis` dans la réponse) ; sinon rien ne change. Non testé sur une box.
- **Corrigé (#17) :** le **titre de la carte** revenait à « Netzwerkgeräte » dans l'éditeur lors de la suppression du dernier caractère. Cause : le Home Assistant actuel signale un champ de texte vidé comme `undefined` au lieu d'une chaîne vide, ce qui n'était pas reconnu comme « vidé volontairement ». Un **titre vide est désormais autorisé** : il reste vide, est enregistré comme chaîne vide et la carte n'affiche alors aucun en-tête. Une nouvelle carte sans titre affiche toujours « Netzwerkgeräte ». Testé dans le navigateur contre un comportement simulé de Home Assistant, pas dans un vrai tableau de bord.
- **Amélioré (#24) :** le téléchargement des diagnostics et le journal de débogage indiquent combien d'appareils la box a fournis (`box_hosts` : `raw_total`, `raw_active`, `raw_without_mac`). **La cause de la disparition des appareils hors ligne n'a été ni trouvée ni corrigée.**
- **Documentation :** dépannage pour #28 (HACS n'affiche les mises à jour qu'après « Mettre à jour les informations ») et #24 ; remarque sur les appareils VPN (#29) dans les limites connues.
- **Non implémenté :** #29 (pairs VPN dans la liste des appareils) – invérifiable sans box ni données d'exemple ; #26 (volume de données par appareil) – indisponible via TR-064 ; #28 relève de HACS, pas de l'intégration.

### 1.9.0 – Détection du mesh, service Wi-Fi invité, marqueur « réservé » en masse, connexion du répéteur

Traite autant que possible les tickets GitHub ouverts sans box réelle. **Rien de tout cela n'a été testé sur une FRITZ!Box réelle ni dans un Home Assistant en fonctionnement** – uniquement contre des données synthétiques.

- **Nouveau (#27) :** regrouper la liste par **connexion mesh** (`group_by: mesh`).
- **Amélioré (charge) :** moins de requêtes vers la FRITZ!Box. Les données qui changent rarement (bande par appareil, topologie mesh, IP externe, débits de synchronisation) sont récupérées au plus toutes les 5 minutes au lieu de chaque mise à jour (environ 10 à 20 appels TR-064 de moins par cycle, selon la configuration). L'intervalle d'interrogation minimal est désormais de 30 s (auparavant 15 s) ; les valeurs enregistrées plus petites sont relevées à 30 s. L'effet est calculé, pas mesuré sur une box ni dans Home Assistant.
- **Amélioré (carte) :** la liste est redessinée au plus toutes les `refresh_interval` secondes (15 par défaut, `0` = immédiatement comme avant), attend pendant que vous faites défiler ou interagissez et conserve la position de défilement – la carte ne remonte plus en haut. De petites fluctuations du débit de la liaison ne déclenchent plus de redessin. Non testé dans un navigateur (seulement un test Node de la limitation).
- **Corrigé (#21) :** la **bande Wi-Fi** manquait pour les appareils derrière un répéteur ; elle est désormais aussi lue depuis la topologie mesh (nom d'interface comme `AP:5G:0` – hypothèse non testée). Une bande issue de la propre liste Wi-Fi de la box est prioritaire.
- **Corrigé (#16) :** **tous les répéteurs mesh n'étaient pas détectés** : en plus du nom de modèle, chaque membre mesh selon la topologie (`is_meshed`) compte désormais (non testé).
- **Corrigé (#20) :** le **code QR du Wi-Fi invité** montrait un réseau principal sur les box ayant plus de trois services Wi-Fi. Le service invité est désormais détecté (service le plus élevé à partir de 3 qui ne signale pas de bande, sinon 3 comme avant) ; l'interrupteur invité suit le même choix ; `gast_wlan_info` accepte un `service` facultatif et renvoie `dienst`. L'hypothèse « l'invité ne signale pas de bande » n'est pas testée.
- **Corrigé (#25) :** le **redémarrage du répéteur** échouait pour les répéteurs avec mot de passe seul : après une connexion rejetée, il réessaie avec un nom d'utilisateur vide.
- **Nouveau (#22, #23) :** le service `mark_devices_reserved` marque plusieurs appareils comme « réservés » par motif d'IP (Home Assistant uniquement). La box ne signale pas via TR-064 les réservations *à l'intérieur* de la plage DHCP, ces appareils apparaissent donc comme « dynamiques » – une limite de l'interface, pas un bogue.
- **Non corrigé (#24) :** *les appareils hors ligne disparaissent* – aucune cause trouvée dans le code ; le téléchargement des diagnostics comprend désormais les nombres d'actifs/inactifs.
- **Non implémenté (#26) :** *volume de données par appareil* – TR-064 ne fournit pas de trafic par appareil.
- **Déjà corrigé, ticket encore ouvert (#17) :** le titre ne revient plus en arrière lors de la suppression du dernier caractère (corrigé en 1.6.3) ; nouveau test `tests/test_card_editor_title.js`.

### 1.8.0 – Paramètres DNS et adresse IP statique (expérimental)

- **Nouveau :** services `get_dns_settings` et `set_dns_settings` (option « Modifier les paramètres DNS de la box (expérimental) », aperçu avec `dry_run`).
- **Nouveau :** service `set_static_ip` et ligne « IP statique » dans la fenêtre de détails de la carte (option « Définir l'adresse IP statique (expérimental) ») : adresse IPv4 fixe avec vérification des doublons et avis de redémarrage. Interrupteur de catégorie `show_static_ip`.
- **Base :** interface web (REST `/api/v0/generic/…` pour le DNS, `data.lua` pour l'IP statique), pas TR-064. **L'écriture n'est testée sur aucune box réelle ; les noms de champs de l'IP statique sont supposés.**
- Traductions (de/en/nl) et tests contre des box simulées (47 cas).

Versions plus anciennes : voir le [README.md](README.md#versionshistorie) allemand.

## Licence

MIT
