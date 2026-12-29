**🌍 Sprache · Language · Taal · Langue · Idioma**

| 🇩🇪 [Deutsch](README.md) | 🇬🇧 [English](README.en.md) | 🇳🇱 [Nederlands](README.nl.md) | 🇫🇷 [Français](README.fr.md) | 🇪🇸 **Español** |
|:---:|:---:|:---:|:---:|:---:|

[![Suscribirse en YouTube](https://img.shields.io/badge/YouTube-Suscribirse-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1)
[![Facebook](https://img.shields.io/badge/Facebook-Seguir-1877F2?logo=facebook&logoColor=white)](https://www.facebook.com/meinesmartewelt)
[![Instagram](https://img.shields.io/badge/Instagram-Seguir-E4405F?logo=instagram&logoColor=white)](https://www.instagram.com/meinesmartewelt)
[![TikTok](https://img.shields.io/badge/TikTok-Seguir-000000?logo=tiktok&logoColor=white)](https://www.tiktok.com/@meinesmartewelt)
[![Blog](https://img.shields.io/badge/Blog-Leer-3b6642)](https://meinesmartewelt.de)
[![Apoyar](https://img.shields.io/badge/Apoyar-Linktree-ed8c2a)](https://meinesmartewelt.de/linktree)

# FRITZ!Box Netzwerk

Una integración de Home Assistant que muestra todos los dispositivos de la red doméstica de la FRITZ!Box en tu panel como una tabla ordenable – con dirección IP, dirección MAC, tipo de conexión y el nombre del dispositivo de Home Assistant correspondiente.

![Version](https://img.shields.io/badge/Version-2.5.1-blue)
![HACS](https://img.shields.io/badge/HACS-Custom-orange)

📺 **Vídeo y guía de la tarjeta de red (en alemán):** [meinesmartewelt.de – FRITZ!Box Netzwerk para Home Assistant](https://meinesmartewelt.de/fritzbox-netzwerk-home-assistant/)

> Esta es la edición en español del README, disponible en cinco idiomas (consulta la barra de idiomas de arriba). El [README.md](README.md) alemán es el archivo principal y contiene la referencia completa de la tarjeta, el capítulo de solución de problemas y el historial completo de versiones. Las secciones marcadas «solo en alemán» aún no están traducidas. La integración y la tarjeta están traducidas al alemán, inglés y neerlandés.

---

## Contenido

- [Capturas de pantalla](#capturas-de-pantalla)
- [Funciones](#funciones)
- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Configuración inicial](#configuración-inicial)
- [Ajustes](#ajustes)
- [Sensores](#sensores)
- [Eventos](#eventos)
- [Mesh y repetidores](#mesh-y-repetidores)
- [Filtro MAC y emparejamiento](#filtro-mac-y-emparejamiento)
- [Control parental: perfiles de acceso](#control-parental-perfiles-de-acceso)
- [CPU y RAM de la caja](#cpu-y-ram-de-la-caja)
- [Ajustes DNS](#ajustes-dns)
- [Dirección IP estática](#dirección-ip-estática)
- [Centro de notificaciones (opcional)](#centro-de-notificaciones-opcional)
- [La tarjeta del panel](#la-tarjeta-del-panel)
- [Servicios](#servicios)
- [Blueprints](#blueprints)
- [Indicación de versión y aviso de actualización](#indicación-de-versión-y-aviso-de-actualización)
- [Idiomas](#idiomas)
- [Seguridad](#seguridad)
- [Limitaciones conocidas](#limitaciones-conocidas)
- [Solución de problemas](#solución-de-problemas)
- [Integridad de los archivos](#integridad-de-los-archivos)
- [Desarrollo y pruebas](#desarrollo-y-pruebas)
- [Historial de versiones](#historial-de-versiones)
- [Licencia](#licencia)

---

## Capturas de pantalla

<p align="center"><img src="docs/images/banner.png" alt="FRITZ!Box Netzwerk" width="360"></p>

**Pestaña «Red»** – todos los dispositivos en una tabla ordenable con barra de filtros (Activo, Inactivo, Invitado, Bloqueado, Actualización, IP fija, VPN, Nuevo, Sin conexión desde hace tiempo), direcciones IP y MAC, fabricante, conexión, enlace al dispositivo de Home Assistant, etiqueta y nota.

![Pestaña Red: lista de dispositivos con barra de filtros](docs/images/netzwerk.png)

**Pestaña «Monitor en línea»** – velocidad actual de descarga y subida con historial, carga por prioridad y mayores consumidores. Tocar un consumidor abre la ventana del dispositivo.

![Pestaña Monitor en línea](docs/images/online-monitor.png)

**Ventana de detalles** – aquí para la FRITZ!Box: nombre, direcciones IP y MAC, estado, tipo de IP, acceso a Internet, perfil de filtro, actualización de firmware, características y última conexión, con los botones *Abrir la interfaz web* y *Bloquear Internet*.

<img src="docs/images/geraete-popup.png" alt="Ventana de detalles de un dispositivo" width="320">

**Pestaña «Ajustes»** – interruptores Wi-Fi, código QR, filtro MAC, reconectar, reiniciar, grupo mesh con contador en línea y secciones desplegables (versión de la app, FRITZ!Box con temperatura, conexión a Internet, red doméstica).

![Pestaña Ajustes](docs/images/einstellungen.png)

Más en el vídeo y la guía (en alemán): [meinesmartewelt.de – FRITZ!Box Netzwerk para Home Assistant](https://meinesmartewelt.de/fritzbox-netzwerk-home-assistant/).

---

## Funciones

- Todos los dispositivos de red conocidos de la FRITZ!Box en **una** tabla en el panel
- **Ordenable** haciendo clic en cualquier encabezado de columna, también con el teclado; **búsqueda** por nombre, IP, MAC, modelo y nombre de Home Assistant
- **Barra de filtros**: Todos, Activos, Inactivos, Invitados, Bloqueados, Actualización, IP fija, VPN – cada botón se puede ocultar por separado
- **Banda Wi-Fi** (2,4 / 5 GHz), **fabricante según la dirección MAC** (lista incluida, sin acceso a Internet), **copiar la MAC con un clic**
- **Filtro IP con comodines** (`192.168.2.*`) para repartir una red grande en varias tarjetas
- **Ventana de detalles** por dispositivo con todos los campos, Wake-on-LAN, cambio de nombre, etiqueta/nota/marca «reservado» y salto al dispositivo de Home Assistant
- **Última vez visto**, **interruptor de acceso a Internet** (verificado desde 2.3.6), **tipo de IP** (fija o dinámica)
- **Sensores de conexión** (velocidad de subida/bajada, velocidades de sincronización de la línea, IP externa, tiempo en línea, estado de la conexión) y **eventos** («dispositivo nuevo», «IP externa cambiada»)
- **Grupo Mesh**: FRITZ!Box y repetidores como una unidad, botón «Reiniciar todos los dispositivos FRITZ!»
- **Asignación mesh con arrastrar y soltar (desde 2.2.0):** cuelga dispositivos, switches y repetidores/FRITZ!Box en cascada de otra estación en el mapa mesh – solo se guarda en Home Assistant. **Fotos de dispositivos (desde 2.2.0):** sube una foto por dispositivo o hazla con la cámara del móvil; se reduce a 320 px.
- **Filtro MAC Wi-Fi** activado/desactivado y liberación temporal («emparejamiento»)
- **Control parental**: cambiar perfiles de acceso por dispositivo, también de forma temporal
- **Ajustes DNS** de la caja (desde 1.8.0): lectura y modificación
- **Dirección IP estática** por dispositivo (desde 1.8.0, verificada desde 2.3.6): asignación con comprobación de direcciones duplicadas, botón en la ventana de detalles; la vía de escritura se rehízo en 2.0.0 (interfaz REST, comprobación por relectura)
- **Reservas de la caja** (desde 2.0.0, sin probar en una caja): los dispositivos con «Asignar siempre la misma dirección IPv4 a este dispositivo de red» se leen de la caja y se cuentan como fijos
- **Dispositivos VPN** (desde 2.0.0, sin probar en una caja): los pares que la caja notifica con el indicador VPN pero sin dirección MAC (p. ej. WireGuard) ya no desaparecen de la lista; el botón de filtro **VPN** (`filter_vpn: false` lo oculta) muestra solo estos dispositivos
- **Indicación de versión y aviso de actualización** en la página de control de la tarjeta
- Totalmente configurable desde la interfaz, incluidos **colores libres**, tres idiomas (de, en, nl)

La tarjeta se entrega con la integración y se registra automáticamente como recurso de Lovelace.

---

## Requisitos

- Home Assistant 2024.11 o posterior
- Una FRITZ!Box con **«Permitir el acceso para aplicaciones»** activado (Red doméstica → Red → Ajustes de red)
- Un usuario de la FRITZ!Box con el permiso **«Ajustes de la FRITZ!Box»**

---

## Instalación

### Mediante HACS (recomendado)

1. HACS → Integraciones → menú arriba a la derecha → **Repositorios personalizados**
2. Añadir `https://github.com/Meine-smarte-Welt/fritzbox_netzwerk` como categoría *Integración*
3. Instalar «FRITZ!Box Netzwerk»
4. Reiniciar Home Assistant

**Versiones preliminares (beta, release candidate):** HACS solo las muestra si activas **«Mostrar versiones beta»** al descargar. Con una beta instalada, la indicación de versión de la tarjeta también avisa de betas más recientes.

### Manualmente

Copia la carpeta `custom_components/fritzbox_netzwerk` en el directorio `config` de Home Assistant y reinicia.

---

## Configuración inicial

Ajustes → Dispositivos y servicios → **Añadir integración** → «FRITZ!Box Netzwerk».

| Campo | Significado |
| --- | --- |
| Dirección | Nombre de host o dirección IP, normalmente `fritz.box` |
| Nombre de usuario | Usuario de la FRITZ!Box con el permiso «Ajustes de la FRITZ!Box» |
| Contraseña | La contraseña correspondiente |
| Conexión cifrada | HTTPS en lugar de HTTP hacia la FRITZ!Box |
| Puerto | `0` usa los puertos predeterminados; o introduce uno propio |
| Acceso remoto mediante MyFRITZ!/HTTPS | Usa HTTPS y el prefijo de ruta TR-064 `/tr064` |

Las credenciales se comprueban de inmediato (accesible, inicio de sesión válido, servicio de hosts utilizable). Si algo falla, el diálogo indica la causa concreta.

Para el acceso remoto introduce la dirección de MyFRITZ! o DynDNS **sin protocolo, puerto ni ruta**, indica el puerto HTTPS por separado y activa «Acceso remoto mediante MyFRITZ!/HTTPS». **Atención:** `fritzconnection` no verifica el certificado TLS; por Internet abierto, una VPN hacia tu propia FRITZ!Box es la opción más segura (detalles en el README alemán).

---

## Ajustes

Mediante *Configurar* en la integración:

| Ajuste | Valor por defecto | Significado |
| --- | --- | --- |
| Intervalo de consulta | 60 s | Con qué frecuencia se obtiene la lista de dispositivos (30–3600 s) |
| Registrar el tipo de IP | activado | Si se determina DHCP/estática |
| Intervalo del tipo de IP | 15 min | Ciclo de la recogida del tipo de IP |
| Registrar la banda Wi-Fi por dispositivo | activado | Lee los dispositivos conectados por red Wi-Fi para que la tarjeta muestre la banda |
| Crear rastreadores de dispositivos | desactivado | Un `device_tracker` por dispositivo de red |
| Crear repetidores como dispositivos propios | activado | Un dispositivo de Home Assistant por repetidor AVM, sensor mesh, botón «reiniciar todo» |
| Control de la FRITZ!Box | desactivado | Interruptor Wi-Fi, interruptor del filtro MAC, botón de emparejamiento, botones de reconexión/reinicio |
| Servicio Wi-Fi de invitados (desde 1.9.1) | Automático | Número (1–4) del servicio Wi-Fi de la caja que es la red de invitados. «Automático» lo detecta solo; cámbialo únicamente si el interruptor de invitados o el código QR muestran la red equivocada |
| Comprobar a diario si hay una versión nueva | activado | Consulta GitHub una vez al día por la última versión; no se envían datos sobre ti ni sobre la caja |
| Controlar los perfiles de acceso del control parental | desactivado | Activa los servicios y la selección de perfil en la ventana de detalles |
| Cambiar los ajustes DNS de la caja | desactivado | Permite que `set_dns_settings` escriba; la lectura y la vista previa siempre funcionan |
| Establecer dirección IP estática | desactivado | Permite que `set_static_ip` y el botón de la tarjeta escriban; la vista previa (`dry_run`) siempre funciona |
| Leer CPU y RAM de la caja | desactivado | Tres sensores de la interfaz web de la caja |
| Crear dispositivos de red como dispositivos propios | desactivado | Un dispositivo HA por dispositivo seleccionado, elegido por patrón |
| Enviar mensajes al centro de notificaciones (desde 2.0.0) | activado | Interruptor principal de la conexión opcional, véase [Centro de notificaciones](#centro-de-notificaciones-opcional) |
| Tipos de mensaje a enviar (desde 2.0.0) | todos | Qué tipos de mensaje van al centro de notificaciones (conexión perdida, dispositivo vigilado sin conexión, dispositivo nuevo) |
| Duración del emparejamiento | 5 min | Cuánto tiempo permanece desactivado el filtro MAC durante el emparejamiento (1–120 min) |
| «Perdido» tras (días) (desde 2.0.2) | 7 | Un dispositivo sin conexión y no visto desde hace más de estos días se considera «perdido» (filtro, marca, sensor). 0 = desactivado. Se puede desactivar por dispositivo en la ventana con «Ignorar estado sin conexión» |
| Permitir eliminar conexiones no utilizadas (desde 2.0.2) | desactivado | Habilita el servicio `remove_unused_connections` y el botón «Liberar IP no utilizadas» de la tarjeta |
| Detectar FRITZ!Box en cascada como estación intermedia (desde 2.1.2, verificado desde 2.3.6) | desactivado | Una FRITZ!Box conectada por cable detrás de otra cuenta en el mapa mesh como estación intermedia con una sola conexión por cable (símbolo de router). Sin verificar; sin la opción, la detección de switches funciona como en 2.1.0 |
| Device trackers para dispositivos de red (patrón, desde 2.2.0) | vacío = todos | Como en «Dispositivos de red como dispositivos»: solo los dispositivos que coinciden con el patrón (IP, MAC, nombre, nombre de host, etiqueta; `*` comodín, `!` excluye) reciben un device tracker. Los existentes se conservan (issue #42). |

---

## Sensores

| Sensor | Estado | Utilidad |
| --- | --- | --- |
| `sensor.<name>_gerate` | Número de dispositivos conectados | Lleva la lista completa de dispositivos en el atributo `hosts`; fuente de datos de la tarjeta |
| `sensor.<name>_gerate_mit_update` | Cantidad | Automatización «nuevo firmware disponible» |
| `sensor.<name>_gerate_gesamt` | Cantidad | Todos los dispositivos conocidos (activos e inactivos): el mismo número que «Dispositivos en total» en Red doméstica de la tarjeta (desde 2.0.3) |
| `sensor.<name>_gesperrte_gerate` | Cantidad | Supervisión del control parental |
| `sensor.<name>_download` / `_upload` | kB/s | Velocidad de transferencia actual |
| `sensor.<name>_mesh` | Cantidad en línea | Dispositivos FRITZ! accesibles (caja + repetidores); solo con repetidores |
| `sensor.<name>_download_leitungsrate` / `_upload_leitungsrate` | Mbit/s | Velocidad máxima de sincronización de la línea |
| `sensor.<name>_externe_ip` | Dirección IPv4 | IP pública actual |
| `sensor.<name>_externe_ipv6` | Dirección IPv6 | Dirección IPv6 pública de la caja; atributos `prefix`, `prefix_length` (desde 2.1.0) |
| `sensor.<name>_online_seit` | Marca de tiempo | Desde cuándo está activa la conexión |
| `sensor.<name>_download_diesen_monat` | Volumen (GB) | Descarga de Internet en el mes en curso, a partir de los contadores TR-064 de la caja; atributos `monat`, `vollstaendig`, `vormonat`, `vormonat_bytes` (verificado desde 2.3.7) |
| `sensor.<name>_upload_diesen_monat` | Volumen (GB) | Subida en el mes en curso, como arriba (desde 2.3.6) |
| `binary_sensor.<name>_internet_verbunden` | Conectado/No conectado | ¿Está la caja en línea? |

Si falta el servicio WAN (p. ej. la caja funciona solo como punto de acceso), estos sensores quedan «desconocido» sin afectar a la lista de dispositivos. El atributo `hosts` está excluido del recorder.

## Eventos

Desde 1.6.2: «dispositivo nuevo» en su primera aparición en la red doméstica e «IP externa cambiada», utilizables en automatizaciones sin llamadas TR-064 adicionales.

---

## Mesh y repetidores

La FRITZ!Box y sus repetidores AVM forman el mesh. La integración los trata como **un solo grupo**: los repetidores aparecen como dispositivos propios bajo la caja, hay un contador en línea y el botón «Reiniciar todos los dispositivos FRITZ!» (primero los repetidores, la caja al final). Desde 1.6.3 la tarjeta muestra en «Conectado a través de» a qué vecino mesh está unido un dispositivo, con la velocidad del enlace. Sin intensidad de señal en dBm (la lista mesh no la ofrece). Desde 1.9.0 un dispositivo también se trata como repetidor si la topología mesh de la caja lo lista como miembro del mesh, la banda Wi-Fi de los dispositivos detrás de un repetidor se lee del nombre de la interfaz mesh (dos suposiciones sin probar en hardware real), a los repetidores que solo tienen contraseña (sin nombre de usuario) se les reintenta con un nombre de usuario vacío, y la lista puede agruparse por conexión mesh (`group_by: mesh`). Detalles: README alemán.

## Asignación mesh y fotos de dispositivos (desde 2.2.0)

**Asignación mesh.** Si la topología no se detecta bien (un switch, una FRITZ!Box en cascada), defínela tú en el mapa mesh. Se guarda **solo en Home Assistant**; la FRITZ!Box no se modifica.

- **Editar (solo administradores):** abre la pestaña *Mesh* y pulsa **«Editar asignación»**. Arrastra repetidores, switches y dispositivos a otra estación (caja, repetidor, switch), en el dibujo o en las listas. Los destinos posibles tienen borde discontinuo; el destino bajo el puntero se pone verde. En el móvil: mantén pulsado un momento y arrastra. **«Listo»** termina el modo.
- **Sin arrastrar:** la ventana del dispositivo tiene la sección **«Asignación mesh»** con un selector «Colgado de la estación» (por defecto «Automático»).
- **Estación intermedia:** **«Tratar como estación intermedia»** convierte un dispositivo (switch, FRITZ!Box en cascada) en una estación de la que se pueden colgar otros (issue #41). La detección automática de FRITZ!Box en cascada es una opción (verificada desde 2.3.6).
- **Protección contra bucles:** una estación no puede colgarse de sí misma ni de uno de sus hijos.
- **Restablecer:** «Automático» restablece un dispositivo, **«Restablecer todo»** todas las asignaciones manuales. Las manuales se marcan como «manual».
- **Servicios:** `set_mesh_parent`, `set_mesh_hub`, `reset_mesh_topology` (solo administradores).

**Fotos de dispositivos.** La ventana del dispositivo tiene la sección **«Foto»** (subir/quitar solo administradores). El navegador reduce la imagen a 320 px como máximo (lado largo) y envía un JPEG; el servidor la recodifica y elimina EXIF/GPS. En Android e iOS/iPadOS hay además un botón **«Cámara»** que abre la app de cámara del dispositivo (`<input type="file" capture>`) – funciona con **http y https**, porque la página no necesita acceso propio a la cámara. En el escritorio solo hay **«Subir»**. Ruta: `<config>/fritzbox_netzwerk/images/<entry_id>/<mac>.jpg`.

> **Estado de las pruebas:** fotos verificadas desde 2.3.3, asignación mesh manual desde 2.3.4 (comentarios de la comunidad). La cámara y el arrastre táctil no están confirmados por separado.

## Novedades de 2.3.0: calidad Wi-Fi, switches propios, canales de radio

El estado de pruebas de cada función figura en [EXPERIMENTELL.md](EXPERIMENTELL.md) (alemán).

- **Calidad Wi-Fi (pestaña Wi-Fi):** una nota de 0 a 100 por dispositivo Wi-Fi activo según señal y velocidad (solo velocidad si la caja no informa la señal), valores por banda, consejos y un esquema por estación. Opción de la integración activada por defecto, opción de tarjeta `show_wlan`.
- **Canales de radio (#49):** un sensor de diagnóstico por banda con el canal actual. Sin fuentes de interferencia ni botón de actualización.
- **Switches propios y puertos (#46):** añade switches sin dirección IP en la tarjeta (ajustes), arrastra dispositivos debajo en la pestaña *Mesh* y anota los puertos en la ventana del dispositivo. Nuevos servicios `add_mesh_switch`, `remove_mesh_switch`, `set_mesh_port` (administradores, guardado solo en Home Assistant).
- **Dispositivos huérfanos (#45):** los repetidores retirados y los dispositivos inactivos se pueden borrar en su página. No se borra nada automáticamente.
- **Velocidad por banda (#43):** atributo `raten_je_band` del sensor del repetidor.

La interfaz de la tarjeta sigue disponible en alemán, inglés y neerlandés.

---

## Comentarios y privacidad

Comentarios y deseos: **https://feedback.meinesmartewelt.de/**.

La tarjeta **no envía nada por sí sola**. ✕ y los botones de comentarios abren esa página en una ventana; solo se carga tras tu clic (el servidor ve entonces tu dirección IP, como en cualquier visita). La dirección contiene el tipo, el proyecto, la versión, la función y la versión de Home Assistant; tu texto y hasta tres imágenes solo salen al enviar. Con ✓ una ventana muestra antes lo que se enviará. La tarjeta no incluye nombres de dispositivos ni direcciones IP o MAC; no los escribas y revisa tus capturas. Además, la integración consulta GitHub una vez al día la última versión (se puede desactivar).

**Ayuda individual:** [mis tickets](https://meinesmartewelt.de/meine-tickets)

**Meine smarte Welt** – seguirme apoya mi trabajo: [YouTube](https://www.youtube.com/@meinesmartewelt?sub_confirmation=1) · [Facebook](https://www.facebook.com/meinesmartewelt) · [Instagram](https://www.instagram.com/meinesmartewelt) · [TikTok](https://www.tiktok.com/@meinesmartewelt) · [GitHub](https://github.com/meine-smarte-welt) · [Blog](https://meinesmartewelt.de) · [Apoyar](https://meinesmartewelt.de/linktree)

---

## Filtro DNS y entorno wifi (desde 2.5.0)

**Filtro DNS.** Muestra y controla el filtro DNS de la FRITZ!Box: activarlo, listas de filtros y excepciones de dominios. Necesita la opción para cambiar los ajustes DNS. Acciones `get_dns_filter` y `change_dns_filter` (solo administradores).

**Entorno wifi e interferencias (#49).** `get_wlan_environment` devuelve las redes cercanas y las fuentes de interferencia de la última búsqueda; `scan_wlan_environment` (`confirm: true`) inicia una nueva. **Todas las conexiones wifi se cortan brevemente.**

## Filtro MAC y emparejamiento

Con *Control de la FRITZ!Box* activado obtienes `switch.<name>_mac_filter` (activado/desactivado de forma permanente) y `button.<name>_pairing_starten` (desactiva el filtro durante el tiempo configurado y lo **vuelve a activar automáticamente**). Los servicios `set_mac_filter` y `start_pairing` hacen lo mismo desde automatizaciones.

## Control parental: perfiles de acceso

La integración **cambia entre perfiles de acceso existentes** (Internet → Filtros → Perfiles de acceso); los sigues creando y editando en la FRITZ!Box. Activa la opción y usa la fila **Perfil de acceso** en la ventana de detalles o los servicios `list_access_profiles`, `get_access_profile`, `set_access_profile`. Con un número de minutos, el perfil se aplica solo ese tiempo y después se restablece el anterior. La fila puede ocultarse con `show_parental: false`. Usa la interfaz web no documentada, no TR-064.

## CPU y RAM de la caja

La opción «Leer CPU y RAM de la caja» (desactivada por defecto) crea tres sensores: carga de CPU, carga de RAM, temperatura de la CPU. Proceden de la página `ecoStat` de la interfaz web, no de TR-064; verificado desde 2.3.2 – en caso de duda, compáralos con Sistema → Monitor de energía.

Los valores – también la **temperatura** – aparecen además en la tarjeta, en la pestaña *Ajustes*, dentro de la sección desplegable *FRITZ!Box*. Con la opción desactivada se muestra allí una indicación en lugar de los valores.

---

## Consumo de datos por dispositivo

Opción «Registrar el consumo de datos» (desactivada por defecto). Responde a **qué dispositivo transfirió cuántos datos durante la última semana**, para encontrar dispositivos que hablan demasiado con Internet o saturan el Wi-Fi (petición de #26).

**Cómo funciona:** TR-064 no ofrece cifras de consumo por dispositivo. Por eso la integración lee el **monitor en línea** de la caja (interfaz web, API REST no documentada `api/v0/monitor/…`), que da una **tasa de datos** por dispositivo, y la integra en el tiempo en totales diarios y de 7 días (descarga y subida por separado). Los valores son **estimaciones**, no contadores de la caja.

**Requisitos y límites:**
- En la FRITZ!Box debe estar activado **«Guardar velocidades de datos de Internet»** por dispositivo (Red doméstica → Red → dispositivo → detalles; «Dispositivos individuales» en el monitor en línea, FRITZ!OS 7.90/8.0 o posterior). Los dispositivos sin este ajuste no aparecen.
- El recuento empieza al activar la opción; la caja no entrega valores pasados. Una semana completa requiere 7 días.
- Los totales se guardan en el almacenamiento de Home Assistant (8 días). Si Home Assistant o la consulta se interrumpen un tiempo, ese tiempo falta en los totales (el diagnóstico cuenta los huecos en `traffic.stats`).
- **Unidad solo verificada en plausibilidad:** bytes por segundo; en una FRITZ!Box 5690 Pro (FRITZ!OS 8.40) el orden de magnitud encaja con los contadores de la caja, falta una comparación exacta. Si las cifras no cuadran, ajuste «Unidad de los valores del monitor en línea» a bits por segundo en las opciones. El diagnóstico muestra valores crudos en `traffic.shape.sample_values` para compararlos con el monitor en línea de la caja.

**Sensores:** La opción crea *Estado del consumo de datos* (diagnóstico; muestra «Datos disponibles», «Esperando mediciones», «Ninguna fuente asignada», «Sin mediciones coincidentes» o «Error de lectura»; la causa está en los atributos), *Consumo de datos 7 días (todos los dispositivos)* y *Mayor consumidor de datos (7 días)* (nombre del dispositivo, ranking de los cinco primeros en los atributos). Cada dispositivo con valores recibe además *<dispositivo> Daten 7 Tage* y *<dispositivo> Daten heute* (unidad byte, visualización en GB; descarga, subida y evolución diaria como atributos). Los sensores de dispositivo solo aparecen cuando hay valores. **Si no ves nada, mira primero el sensor de estado.**

**En la tarjeta:** columna **Datos (7 días)** con barra (un clic en el encabezado ordena por mayor consumidor); la ventana de detalle muestra «Datos (7 días)» con descarga/subida, «Datos hoy» y una evolución diaria. La columna solo aparece si hay valores; ocultar con `show_traffic: false`. La exportación CSV contiene el valor de 7 días en bytes.

---

## Ajustes DNS

Desde 1.8.0 la integración lee los ajustes DNS de la FRITZ!Box y – solo después de activar la opción – puede modificarlos.

| Lugar en la FRITZ!Box | Campo del servicio |
| --- | --- |
| Internet → Datos de acceso → Servidor DNS (IPv4) | `internet_ipv4_custom`, `internet_ipv4_dns1`, `internet_ipv4_dns2` |
| Internet → Datos de acceso → Servidor DNS (IPv6) | `internet_ipv6_custom`, `internet_ipv6_dns1`, `internet_ipv6_dns2` |
| Red doméstica → Red → Ajustes de red → Ampliado → IPv4 | `home_ipv4_dns` |
| Red doméstica → Red → Ajustes de red → Ampliado → IPv6 | `home_ipv6_dns`, `home_ipv6_advertise` |

- `fritzbox_netzwerk.get_dns_settings` solo lee y devuelve los valores como respuesta.
- `fritzbox_netzwerk.set_dns_settings` modifica únicamente los campos que indiques. Las direcciones se validan, la caja se lee primero, se comprueba tras escribir y se restablece el estado anterior si hay discrepancia. Si la caja pide una confirmación en dos pasos, no se cambia nada.
- `dry_run: true` muestra qué cambiaría y funciona sin la opción.

**Estado de las pruebas (con honestidad):** la estructura de las respuestas `dnscfg` e `ipv6`, el inicio de sesión y el formato de escritura solo se **leyeron** en una FRITZ!Box 5690 Pro. **La escritura no está probada en ninguna caja real.** La interfaz REST (`/api/v0/generic/…`) no está documentada por AVM, no es TR-064 y puede cambiar con FRITZ!OS. Unos servidores DNS erróneos pueden perturbar la resolución de nombres en toda la red doméstica – anota antes los valores.

Desde 2.3.3 los ajustes DNS se consideran verificados (comentarios de la comunidad).

## Dirección IP estática

Desde 1.8.0 la integración puede asignar una dirección IPv4 fija a un dispositivo – equivale en la FRITZ!Box a *Red doméstica → Red → editar dispositivo → «Asignar siempre la misma dirección IPv4 a este dispositivo de red»*. Activa la opción «Establecer dirección IP estática».

- **Servicio:** `fritzbox_netzwerk.set_static_ip` con `mac`, `ip` y `dry_run: true` opcional (vista previa, funciona sin la opción).
- **Botón en la tarjeta:** en la ventana de detalles, la fila «IP estática» → *Establecer* → introducir la dirección → *Comprobar* (solo comprobación) o *Aplicar*. Se puede ocultar con `show_static_ip: false`.
- **Sin direcciones duplicadas:** la solicitud se rechaza si la dirección pertenece a otro dispositivo activo, fijo o marcado como «reservado», es la de la propia caja, está fuera de la red doméstica, es una dirección de red/difusión o no es una dirección de dispositivo válida. Un dispositivo sin conexión con la misma dirección y una dirección dentro del rango DHCP solo producen una advertencia.
- **Reinicio necesario:** la nueva dirección solo se aplica después de reiniciar el dispositivo o de volver a conectarlo a la red.
- **Red de seguridad:** tras escribir, se vuelve a leer el estado (`query.lua`, si no REST o `edit_device`). Si la asignación no está activa después, el servicio informa de un error y – si estaba activa antes – restablece el estado anterior. Un HTTP 200 por sí solo no cuenta como éxito. Si el estado no puede releerse, la respuesta indica `verified: false` con una nota.
- **Confirmación en dos pasos:** si la caja pide una confirmación, no se cambia nada. Un usuario con la confirmación adicional activada puede hacer que la caja descarte los cambios sin ningún aviso – usa para la integración un usuario sin ella.

**Cómo escribe (desde 2.0.0):** a través de la interfaz REST de la interfaz web, tal como la describe un proyecto de terceros para FRITZ!OS 8.25 (`jvejmelka/fritzbox-static-lease`): `PUT /api/v0/generic/landevice/landevice/<UID>` con `{"static_dhcp": "1"}`; la dirección deseada se añade como `"ip"`. Hasta 1.9.x la integración usaba campos de formulario de `data.lua` que solo eran *supuestos* y que la caja no aceptaba – el cambio de dirección no funcionaba. La vía antigua queda ahora solo como alternativa si la caja responde a la solicitud REST con un error HTTP (FRITZ!OS más antiguo).

**Estado de las pruebas (con honestidad):** la comprobación de duplicados y todo el flujo de escritura están cubiertos por pruebas contra una caja **simulada**. **No** probado en una FRITZ!Box real: el campo `ip` de la solicitud REST no está probado ni siquiera en el proyecto de terceros, y los nombres de campo de la alternativa son supuestos. Muchas cajas siguen notificando la dirección antigua hasta que el dispositivo se reconecta – el servicio lo indica. Si en tu caja falla, abre un issue con el texto del error y la descarga de diagnóstico.

---

## Centro de notificaciones (opcional)

La integración puede enviar mensajes al **centro de notificaciones** – una integración «Meine smarte Welt» aparte, también opcional, que recoge, ordena y entrega mensajes. **Sin el centro de notificaciones instalado no ocurre nada:** ni errores, ni entradas de registro adicionales, ni solicitudes adicionales a la FRITZ!Box.

Informa a través del bus de eventos de Home Assistant (sin MQTT, sin broker). Los textos se envían una sola vez, al registrarse, en cinco idiomas (de, en, nl, fr, es); el centro de notificaciones elige el idioma de visualización. Al arrancar solo se notifica el **estado inicial** (visible, sin push) y después solo los cambios de estado – sin repeticiones.

| Tipo de mensaje | Urgencia | Se dispara cuando … | Se cierra |
| --- | --- | --- | --- |
| Conexión con la FRITZ!Box perdida | Advertencia | falla una solicitud a la caja (las entidades pasan a la vez a «no disponible») | en la siguiente solicitud correcta |
| Dispositivo vigilado sin conexión | Info | un dispositivo vigilado ya no está activo en la lista de dispositivos | cuando vuelve a estar activo |
| Dispositivo nuevo en la red | Info | un dispositivo aparece por primera vez en la red doméstica (mismo disparador que la entidad de evento «Dispositivo nuevo») | mensaje único, permanece hasta confirmarlo en el centro de notificaciones |

**Se vigilan** exactamente los dispositivos a los que la integración ya da un estado «conectado»: los repetidores (ajuste «Crear repetidores como dispositivos propios») y los dispositivos de red elegidos por patrón de IP (ajuste «Crear dispositivos de red como dispositivos propios»). Todos los demás dispositivos solo notifican «Dispositivo nuevo».

**Ajustes** en *Configurar*: un interruptor principal «Enviar mensajes al centro de notificaciones» y una selección de «Tipos de mensaje a enviar» (ordenados por urgencia). Desactivado significa que no se envía nada, y el centro de notificaciones cierra los mensajes ya abiertos de ese tipo. Un cambio recarga la integración como cualquier otro ajuste. Los interruptores existen **solo en este diálogo**, no en la tarjeta del panel.

**Qué contienen los mensajes:** el nombre del dispositivo (en «Dispositivo nuevo» también la dirección IP), nada más – ni credenciales, ni datos del fabricante o de la conexión. La dirección MAC sirve como identificador técnico para poder cerrar un mensaje más tarde; está en el evento, no en el texto del mensaje. Ni nombres ni direcciones acaban en el registro o en la descarga de diagnóstico; esta solo lista el estado de los interruptores y cuántos mensajes por tipo se han enviado desde el arranque.

**Límites:**

- Deliberadamente **no hay retardo propio** ni umbral nuevo: si la caja notifica un dispositivo vigilado como inactivo en una consulta, el mensaje aparece y se cierra en la siguiente consulta en la que esté activo. Si resulta demasiado ruidoso, desactiva el tipo de mensaje «Dispositivo vigilado sin conexión».
- «Dispositivo nuevo» notifica un dispositivo que apareció mientras Home Assistant estaba apagado como estado inicial tras el arranque (visible, sin push). Justo después de la configuración no notifica nada – igual que la entidad de evento.
- Si el inicio de sesión falla repetidamente y Home Assistant pide una nueva autenticación, eso no es un mensaje de «conexión perdida»; Home Assistant muestra para ello su propio aviso.
- **Estado de las pruebas:** comprobado solo contra un bus de eventos **simulado** (puente y disparadores, 44 pruebas). **No** contra un centro de notificaciones real, ni en una FRITZ!Box real o en un Home Assistant en marcha. Se agradecen mucho los comentarios.

---

## La tarjeta del panel

La tarjeta se entrega con la integración (`custom:fritzbox-netzwerk-card`). Tiene un editor gráfico; cada columna, filtro, la barra de control y las filas de la ventana de detalles pueden activarse o desactivarse por separado, los colores son libres, tres idiomas. La referencia completa (columnas, ordenación, filtro IP, pestañas, agrupación, exportación CSV, código QR del Wi-Fi de invitados, deslizamiento en el móvil, colores) está en el README alemán.

**Pestañas (opcional):** con *Mostrar categorías como pestañas* la tarjeta recibe una barra de pestañas. **Red** contiene la tabla de dispositivos. **Monitor en línea** muestra la velocidad actual, la carga por prioridad, los detalles de conexión y los contadores en línea; toca un gran consumidor para abrir la ventana de ese dispositivo. **Mesh** dibuja la FRITZ!Box, los repetidores y sus dispositivos: toca la caja o un repetidor para abrir su ventana, toca «N dispositivos» para desplegar la lista de dispositivos del nodo y toca un dispositivo para su ventana. **Ajustes** (siempre la última pestaña) contiene los interruptores y las secciones desplegables *Versión de la app*, *FRITZ!Box* (modelo, FRITZ!OS, dirección IP, tiempo de actividad, más temperatura, CPU y RAM con la opción «Leer CPU y RAM de la caja»), *Conexión a Internet* y *Red doméstica*. Vídeo y guía (en alemán): [meinesmartewelt.de](https://meinesmartewelt.de/fritzbox-netzwerk-home-assistant/).

**Novedad en 2.0.2 – barra de título:** el encabezado de la tarjeta tiene un icono (`show_icon`), el título (`show_title`, por defecto **«FRITZ!Box Netzwerk»** en lugar de «Netzwerkgeräte»; el título anterior por defecto se sustituye automáticamente, los títulos propios se conservan) y, a la derecha, la descarga ↓ y la subida ↑ actuales de la caja (`show_rates`). Los tres se ajustan en el editor. El icono mide 256 × 256 px (512 × 512 en @2x) y se muestra a 28 px – no hay que reducirlo.

**Novedad en 2.0.2 – dispositivos perdidos:** *«Perdido» tras (días)* en las opciones (por defecto 7, 0 = desactivado). La tarjeta recibe un filtro **Perdido** (`filter_verloren`), una marca tras el nombre (`color_lost`) y una fila en la ventana; *Ignorar estado sin conexión* lo desactiva por dispositivo (también `set_device_note` con `lost_ignore`). Probado solo con datos de prueba.

**Novedad en 2.0.2 – liberar IP no utilizadas:** el botón de la barra de herramientas ejecuta en la FRITZ!Box *Eliminar todas las conexiones no utilizadas* (Red doméstica → Red → Conexiones de red). Solo aparece con la opción *Permitir eliminar conexiones no utilizadas* y pide dos clics. Las entradas eliminadas no se pueden recuperar. **Estado de las pruebas:** la petición de la interfaz web (`PUT /api/v0/generic/landevice`, `{"cleanup_landevices":"1"}`) se observó en el navegador en una FRITZ!Box 5690 Pro real (FRITZ!OS 8.40). Verificado desde 2.3.2.

**También en 2.0.2:** los nombres y tipos del mapa Mesh ya no se cortan; la fila «IP estática – Definir» se oculta si el dispositivo o la caja ya informa de una IP fija.

```yaml
type: custom:fritzbox-netzwerk-card
entity: sensor.fritz_box_5690_pro_netzwerk_gerate
title: Red doméstica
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
ip_filter: ""           # p. ej. "192.168.2.*"
show_parental: true     # fila del perfil de acceso en la ventana de detalles
show_static_ip: true    # fila de IP estática en la ventana de detalles
sort_by: ip
sort_dir: asc
```

---

## Servicios

> **Desde 2.5.0:** `gast_wlan_info` y todos los servicios que cambian algo exigen una cuenta de administrador. Excepciones (solo lectura): `list_access_profiles`, `get_access_profile`, `get_dns_settings`. Las automatizaciones sin usuario siguen funcionando.

Si hay varias cajas configuradas, todos los servicios aceptan un campo opcional `config_entry` que selecciona la caja.

| Servicio | Utilidad |
| --- | --- |
| `set_device_name` | Cambiar el nombre de un dispositivo en la caja |
| `wake_on_lan` | Despertar un dispositivo |
| `set_internet_access` | Bloquear/permitir el acceso a Internet de un dispositivo |
| `set_mac_filter`, `start_pairing` | Filtro MAC Wi-Fi y emparejamiento temporal |
| `reboot_mesh` | Reiniciar repetidores y caja |
| `gast_wlan_info` | Datos del Wi-Fi de invitados (para el código QR), solo administradores, solo la red de invitados |
| `set_wlan_channel` | Fijar el canal de radio de una banda |
| `set_device_note` | Etiqueta, nota y marca «reservado» (solo se guarda en Home Assistant) |
| `set_mesh_parent`, `set_mesh_hub`, `reset_mesh_topology` (desde 2.2.0) | Asignación mesh manual (solo en Home Assistant, administradores) |
| `remove_unused_connections` (desde 2.0.2) | Ejecuta «Eliminar todas las conexiones no utilizadas» en la caja; `dry_run` muestra una vista previa. Para escribir hace falta la opción *Permitir eliminar conexiones no utilizadas*. `set_device_note` también admite `lost_ignore` |
| `mark_devices_reserved` | Marcar muchos dispositivos como «reservados» por patrón de IP (solo en Home Assistant; `dry_run` muestra una vista previa) |
| `list_access_profiles`, `get_access_profile`, `set_access_profile` | Perfiles del control parental |
| `get_dns_settings`, `set_dns_settings` | Ajustes DNS de la caja |
| `set_static_ip` | Dirección IPv4 fija para un dispositivo |
| `install_blueprints`, `update_oui` | Instalar blueprints, actualizar la lista de fabricantes |

## Blueprints

La integración incluye blueprints y un script; el botón «Instalar blueprints» los copia en tu configuración de Home Assistant. Detalles: README alemán.

---

## Indicación de versión y aviso de actualización

La versión instalada se muestra en la tarjeta (pestaña del engranaje → versión de la aplicación), en el editor de la tarjeta y en el diálogo de opciones. Si existe una versión más reciente en GitHub (comprobada una vez al día), se resalta en naranja con un enlace a las notas de la versión.

## Idiomas

Alemán, inglés y neerlandés – en el config flow, las entidades, los servicios y la tarjeta (idioma tomado de Home Assistant, alternativa: inglés). El **README** está disponible en cinco idiomas: alemán, inglés, neerlandés, francés y español (barra de idiomas al principio de cada archivo).

## Seguridad

Las acciones de escritura requieren derechos de administrador; las entradas se validan en el backend; los textos de la tarjeta se escapan. Las opciones de las funciones de escritura experimentales están **desactivadas por defecto**, y las acciones arriesgadas tienen modos de vista previa (`dry_run`) siempre que es posible.

---

## Limitaciones conocidas

Las funciones sin verificar, con pasos de prueba, figuran en [EXPERIMENTELL.md](EXPERIMENTELL.md) (alemán).

- **El volumen mensual (desde 2.3.6, verificado desde 2.3.7)** se cuenta a partir de los contadores totales TR-064 de la caja. Si la caja se reinicia, falta el tráfico desde la última consulta; son valores mínimos y pueden diferir del contador en línea de la caja. El primer mes registrado está incompleto.
- **Los switches simples (no gestionados)** son invisibles para la FRITZ!Box. La detección automática solo encuentra nodos con varias conexiones por cable en los datos mesh; añade los demás en «Switches propios». Desde 2.3.6, una detección errónea se puede desmarcar en la ventana de detalles.
- **«Eliminar todas las conexiones no utilizadas» (desde 2.0.2):** TR-064 no tiene una acción para ello; la integración usa la interfaz REST de la interfaz web. La petición se observó en una FRITZ!Box 5690 Pro real; verificado desde 2.3.2.
- **«Perdido» (desde 2.0.2)** se basa en la hora «última conexión» que la propia integración registra; sin ella un dispositivo nunca está perdido. Probado solo con datos de prueba.
- **IP estática en la ventana:** desde 2.0.2 se oculta si el dispositivo o la caja ya informa de una IP fija. No existe una función para cambiar o liberar una reserva existente.
- **Centro de notificaciones (desde 2.0.0)** solo está probado contra un bus de eventos simulado, no contra un centro de notificaciones real ni hardware real; los interruptores existen solo en el diálogo Configurar, no en la tarjeta, véase [Centro de notificaciones](#centro-de-notificaciones-opcional).
- **La IP estática está confirmada por usuarios desde 2.3.6** y, como los ajustes DNS (verificados desde 2.3.3), usa la interfaz web no documentada de la caja. La ruta REST de la IP estática sigue la descripción de un proyecto de terceros para FRITZ!OS 8.25. Pueden dejar de funcionar con cualquier actualización de FRITZ!OS.
- **Reservas DHCP reconocidas solo en parte.** La caja no notifica por TR-064 las reservas *dentro* del rango DHCP. Desde 2.0.0 la integración las lee además de la interfaz web (mismo ciclo que el tipo de IP, `query.lua`, si no `netDev`); que tu FRITZ!OS entregue el indicador no está probado. Si no, esos dispositivos siguen apareciendo como «dinámicos» – la descarga de diagnóstico (`reservations`) indica qué vía funcionó. Como alternativa, márcalos a mano o en bloque (`mark_devices_reserved`).
- **Asignación mesh y fotos (desde 2.2.0)** solo están probadas con datos simulados y en jsdom, no en una FRITZ!Box, navegador ni móvil reales. La detección automática de switches/cascada sigue siendo una heurística; la asignación manual la sustituye donde falla.
- **Mesh solo en parte:** sin intensidad de señal en dBm.
- **El volumen de datos por dispositivo** no lo ofrece la caja por TR-064.
- **Dispositivos VPN (issue #29):** las entradas sin dirección MAC se descartaban antes como obsoletas; los pares que la caja marca como VPN (indicador `X_AVM-DE_VPN` o tipo de interfaz VPN/WireGuard/IPsec) y que tienen dirección IP se conservan ahora, con el identificador `VPN:<IP>`. Aparecen en la lista y en los contadores, pero no tienen entidades ni acciones que requieran una dirección MAC (despertar, bloquear, renombrar, IP estática). **No está probado que la caja liste así los pares WireGuard**; no existe una interfaz documentada para consultarlos por separado. La descarga de diagnóstico (`box_hosts.without_mac_samples`) muestra cómo marca la caja esas entradas.
- Los dispositivos se asocian con los dispositivos de Home Assistant solo por la dirección MAC.
- La lista completa está en el README alemán.

## Solución de problemas

Solo en alemán: véase el capítulo «Fehlerbehebung» en [README.md](README.md#fehlerbehebung). Dos notas: HACS decide por sí mismo cuándo muestra una versión nueva (issue #28) – usa ⋮ → *Actualizar información* en el repositorio dentro de HACS; y para los dispositivos sin conexión que faltan (issue #24), comprueba primero el ajuste «Ocultar dispositivos desconectados» y el filtro predeterminado de la tarjeta – hasta 2.0.0 ese ajuste también vaciaba las vistas «Inactivos» y «Sin conexión desde hace tiempo». Si aún faltan dispositivos, adjunta al issue la descarga de diagnóstico y el registro de depuración – indica cuántas entradas entregó la caja (`box_hosts`). Logger: `custom_components.fritzbox_netzwerk`; la descarga de diagnóstico está anonimizada.

## Integridad de los archivos

Cada archivo `.py`, `.js` y `.yaml` empieza con una cabecera SHA-256 sobre su contenido (desde la línea 2). Se comprueba con `tail -n +2 file.py | sha256sum`. Los hashes de los archivos JSON figuran en el [README.md](README.md#datei-integrität) alemán.

## Desarrollo y pruebas

```bash
pip install fritzconnection==1.15.1 segno==1.6.6 pytest
python3 -m pytest -q tests
node tests/test_card_editor_title.js custom_components/fritzbox_netzwerk/www/fritzbox-netzwerk-card.js
```

Las pruebas de 2.0.0 (`test_issue30_dns.py`, `test_static_ip.py`, `test_vpn_and_reservations.py`, con un `conftest.py` que carga los módulos sin Home Assistant) también se entregan como paquete aparte, no en el repositorio. Se ejecutan contra una FRITZ!Box simulada.

Las pruebas del centro de notificaciones en 2.0.0 (`test_notification_bridge.py`, `test_nc_catalog.py`, `test_coordinator_nc.py`, `test_updates_prerelease.py`, con su propio `conftest.py` que sustituye Home Assistant por dobles) se entregan con la versión como paquete aparte, no en el repositorio.

El repositorio contiene las pruebas de 1.9.0 (`tests/test_issues_1_9_0.py`, `tests/conftest.py`, `tests/test_card_editor_title.js`); se ejecutan con datos sintéticos, no con hardware real. Las pruebas de 1.8.0 para `dns_settings.py` y `static_ip.py` no están incluidas.

## Historial de versiones

### 2.5.1 – comentarios evaluados, leyenda de colores en el mapa mesh

- **Verificado (ya no experimental):** filtro DNS, entorno wifi e interferencias, señal y velocidades tras repetidores (#51), protección del wifi de invitados, powerline, sensores de repetidor, `set_wlan_channel`. Base: comentarios «funciona» sobre la 2.5.0.
- **Nuevo:** una leyenda bajo el mapa mesh explica los colores de las líneas.
- **Corregido:** con varios repetidores, un color tapaba el tramo común de las demás líneas.
- **Siguen experimentales:** colorear las líneas según la velocidad (a confirmar de nuevo tras la corrección) y el límite de filas en todas las pestañas (sin comentarios aún).

### 2.5.0 – seguridad: se requiere administrador, Wi-Fi de invitados protegido, nuevos sensores de repetidor, canal de radio

- **Seguridad:** `gast_wlan_info` y todos los servicios que cambian algo exigen ahora una cuenta de administrador. Solo `list_access_profiles`, `get_access_profile` y `get_dns_settings` (solo lectura, sin contraseñas) siguen abiertos. Las automatizaciones siguen funcionando.
- **Seguridad:** `gast_wlan_info` ya no tiene el parámetro `service` y nunca devuelve una red con el nombre de la red principal.
- **Corregido (#51):** se usan los valores de señal que la caja entrega directamente en dBm (experimental).
- **Corregido:** ambos adaptadores powerline aparecen en el mapa mesh (experimental).
- **Nuevo:** sensores «dispositivos conectados» y «enlace ascendente» por repetidor, líneas mesh coloreadas por velocidad (opción de la tarjeta `color_lines_by_speed`), inspirados en [homeassistant-fritzmesh](https://github.com/werthdavid/homeassistant-fritzmesh) (experimental).
- **Nuevo (#49):** el servicio `set_wlan_channel` (`band`, `channel`, `dry_run`) fija el canal de radio; requiere la opción de control de FRITZ!Box (experimental).
- **Nuevo (experimental):** filtro DNS; entorno wifi e interferencias (#49).
- **Mejorado (experimental):** `max_visible_rows` limita ahora la altura de todas las pestañas.

### 2.4.2 – datos de dispositivo obsoletos, pull requests #53 y #55, comentarios evaluados

- **Corregido (#54):** Home Assistant avisaba de que `DeviceInfo` se modifica mediante asignación (`info["configuration_url"]`) y `update()`, algo obsoleto que dejará de funcionar en Home Assistant 2027.12.0. Los dispositivos de repetidor, equipo y consumo de datos pasan ahora todos los campos al constructor. Solo comprobado con datos simulados, no en un Home Assistant en marcha.
- **Incorporado de la pull request #53 (gracias @Grandman1701):** los dispositivos tras un punto de acceso marcado como WLAN muestran el icono Wi-Fi en lugar de Ethernet en la tabla y la ventana. Una línea en la tarjeta, sin probar.
- **Incorporado de la pull request #55 (experimental, gracias @Grandman1701):** `set_mesh_parent` acepta opcionalmente `signal_dbm` (−120 a 0) y fija la intensidad de señal del dispositivo; al quitar la asignación vuelve el valor de la caja. Ajustado: sangría en `services.yaml`, traducciones (de, en, nl) añadidas. Las pruebas incluidas están en la carpeta `tests`.
- **Comprobado (ya no experimental):** ocultar dispositivos (`hide_devices`), banda, velocidad y fuente de la asignación mesh (`mesh_meta`) y velocidades móviles (`mobile_rates`). Base: comentarios «funciona» sin error abierto para la función.
- **Abierto:** #51 (faltan intensidad de señal y velocidad de envío en un dispositivo tras un repetidor; la interfaz de la caja los muestra, la lista mesh no), el comentario sobre la agrupación mesh y la FRITZ!Box 7560 tras una 7590.

### 2.4.1 – comentarios evaluados, pull request #52, velocidades de cajas móviles

- **Verificado (ya no experimental):** intensidad de señal y velocidades tras repetidores (#51) y marcar una estación como punto de acceso Wi-Fi (#46). Base: comentarios «funciona» de 2.4.0 sin error abierto.
- **Incorporado de la pull request #52 (experimental, gracias @Grandman1701, issue #47):** `set_mesh_parent` acepta opcionalmente `band`, `link_mbit` y `source` (p. ej. notificados por un punto de acceso OpenWrt); la tarjeta muestra la fuente en lugar de «manual». Ejemplos en los README alemán e inglés. Ajustado: `band` también puede ser `5`, `5.0` o `5 GHz`.
- **Nuevo (experimental, deseo de los comentarios):** velocidad de descarga/subida en cajas móviles (p. ej. FRITZ!Box 6860 5G). Si la caja no notifica velocidades o solo 0 por TR-064, la integración la calcula a partir de los contadores totales.
- Aún no probado en una FRITZ!Box real ni en un Home Assistant en funcionamiento.

### 2.4.0 – barra de desplazamiento, intensidad de señal tras repetidores, ocultar dispositivos, puntos de acceso

- **Nuevo:** Si la altura de la tarjeta está limitada, la lista de dispositivos se desplaza verticalmente con una barra en el borde (comentario de usuarios).
- **Corregido (#50):** El campo «Asignación mesh» de la ventana del dispositivo ya no se comprime; lista, casilla, nota y botón de puerto aparecen uno bajo otro.
- **Nuevo (experimental, #51):** Intensidad de señal (dBm) y velocidades de envío/recepción por separado para dispositivos Wi-Fi según la lista mesh, también tras repetidores: ventana, atributo `wifi`, atributos del sensor «velocidad de enlace» del repetidor. Sin el valor porcentual de la caja, el valor en dBm cuenta en la valoración Wi-Fi.
- **Nuevo (experimental, comentario «eliminar dispositivos»):** Ocultar dispositivos en la lista (ventana, servicio `set_device_note` con `hidden`), filtro «Oculto». Solo se guarda en Home Assistant; TR-064 no puede eliminar dispositivos sueltos en la caja.
- **Nuevo (experimental, petición de #46):** Marcar una estación como punto de acceso Wi-Fi (servicio `set_mesh_ap`, casilla en la ventana); los dispositivos detrás aparecen como Wi-Fi.
- Aún no probado en una FRITZ!Box real ni en un Home Assistant en funcionamiento; la tarjeta solo se comprobó en un navegador con datos de prueba.

### 2.3.7 – comentarios evaluados: cuatro funciones verificadas

- **Verificadas (ya no experimentales):** detección de switch con «no es un switch», invertir filtros, volumen mensual (sensores «Descarga/Subida este mes»), sesión web reutilizada. Base: comentarios «funciona» para 2.3.6 sin informe de error abierto; el único informe sobre la detección de switch (2.3.2) quedó atendido con «no es un switch» en 2.3.6.
- **Cambiado:** Ya no queda ninguna función experimental; la lista en los ajustes de la tarjeta desaparece, «Dar opinión» y «Proponer un deseo» se mantienen.
- Aún no probado en una FRITZ!Box real ni en un Home Assistant en funcionamiento.

### 2.3.6 – comentarios aplicados: invertir filtros, volumen mensual, «no es un switch»

- **Nuevo (experimental):** un segundo clic invierte un filtro de la tarjeta, p. ej. «Invitado» → «no Invitado» (Invitado, Bloqueado, Actualización, IP fija, VPN, Nuevo, Perdido). Un tercer clic quita la inversión. La tarjeta está en alemán, inglés y neerlandés; los textos siguen esos idiomas.
- **Nuevo (experimental):** sensores «Download diesen Monat» y «Upload diesen Monat» (GB), contados a partir de los contadores totales TR-064 de la caja, sin interfaz web. Empiezan en cero el día 1 de cada mes y guardan el mes anterior como atributo. Tras reiniciar la caja falta el tráfico desde la última consulta: son valores mínimos. El primer mes está incompleto (`vollstaendig: false`).
- **Corregido (experimental):** un dispositivo mostrado por error como switch se puede desmarcar en la ventana de detalles («Tratar como estación intermedia» desactivado = «no es un switch»); los dispositivos detrás pasan a su enlace superior. Volver a marcarlo restablece la detección. Si no hay switch, el mapa mesh explica que los switches simples son invisibles para la FRITZ!Box y se pueden añadir en «Switches propios».
- **Verificado (ya no experimental):** FRITZ!Box en cascada, IP estática, equipos VPN, consumo de datos por dispositivo, bloqueo de Internet.
- **Siguen experimentales:** sesión web reutilizada, detección de switches (modificada), invertir filtros, volumen mensual.

### 2.3.5 – funciones verificadas, suscripción y apoyo

- **Verificado (ya no experimental):** interruptor Wi-Fi 6 GHz y monitor en línea (comentarios sobre la 2.3.4).
- **Nuevo:** enlaces de suscripción y Linktree en la configuración y las opciones; enlace de apoyo en los ajustes de la tarjeta; botones en el README.
- **Cambiado:** los enlaces de YouTube abren la confirmación de suscripción.
- **Siguen experimentales:** consumo de datos, bloqueo de Internet, IP estática, FRITZ!Box en cascada, equipos VPN, sesión web reutilizada.

### 2.3.4 – canal de radio, asignación mesh y detección de switches verificados

- **Verificado (ya no experimental):** sensores de canal por banda, asignación mesh manual, detección de switches.
- **Limpieza:** se quitó «experimental» de nombres de acciones, opciones y editor de la tarjeta, mensajes y README en funciones ya verificadas.
- **Siguen experimentales:** interruptor 6 GHz, monitor en línea, consumo de datos, bloqueo de Internet, IP estática, FRITZ!Box en cascada, equipos VPN, sesión web reutilizada.

### 2.3.3 – correcciones a partir de comentarios e issues

- **Corregido (#46):** tras definir una asignación mesh, nota o foto, la tarjeta conservaba el estado anterior; la sección de asignación mesh aparece ahora también sin mapa mesh.
- **Corregido (sin verificar en una caja real, #48):** un interruptor de 6 GHz no detectado al arrancar aparece en la siguiente consulta.
- **Corregido (sin verificar en una caja real):** canal de radio: una banda ausente en la primera lectura ya no se guarda como vacía.
- **Nuevo (experimental):** si la interfaz web no da valores, el monitor en línea muestra las tasas totales y, si la caja lo indica, el volumen total.
- **Nuevo:** tras enviar un comentario, la etiqueta «Experimental» desaparece en ese control (por usuario y versión).
- **Verificado:** fotos de dispositivos, IPv6 externa, filtro MAC/emparejamiento, ajustes DNS. **De nuevo experimental:** interruptor de 6 GHz y monitor en línea.

### 2.3.2 – Meine smarte Welt, correcciones

- **Nuevo:** comentarios en una ventana con imágenes y enlace al sistema de tickets; sección “Meine smarte Welt” en los ajustes.
- **Mejorado:** la lista de funciones experimentales aparece desplegada; el filtro MAC también está marcado.
- **Corregido:** los nombres largos aplastaban los valores en la lista mesh.
- **Corregido (sin probar en una instalación real):** las fotos podían fallar con “HTTP 400”.
- **Corregido:** FRITZ!Box 5690 Pro: todos los dispositivos Wi-Fi aparecían como 6 GHz (#48).
- **Corregido:** un dispositivo conectado por Wi-Fi podía aparecer como switch.
- **Mejorado:** en cajas tribanda se muestran los dos canales de 5 GHz (#49).
- **Confirmado:** interruptor de 6 GHz, controles, monitor en línea, calidad Wi-Fi, switches y puertos propios, patrón de rastreadores, velocidad de repetidores, cambio de IP fija, conexiones sin usar, perfiles de acceso, CPU/RAM/temperatura, reinicio mesh.

### 2.3.1 – conmutar 6 GHz, marcas de funciones experimentales

- **Nuevo (experimental):** interruptor Wi-Fi 6 GHz.
- **Corregido:** en equipos tribanda la radio de 6 GHz podía tomarse por la red de invitados.
- **Corregido:** las funciones experimentales se marcan allí donde aparecen.
- **Mejorado:** pestañas de ajustes y mesh más ordenadas.

### 2.3.0 – Calidad Wi-Fi, switches propios, canales de radio, issues #40–#49

- **Nuevo (experimental):** pestaña de calidad Wi-Fi, sensores de canal (#49), switches propios y puertos (#46), velocidad por banda (#43).
- **Nuevo:** botones de comentarios en la tarjeta, versión en la cabecera y el editor.
- **Corregido:** dispositivos de 6 GHz mostrados como 2,4 GHz (#48); no se podían borrar repetidores retirados (#45); mapa mesh mal ajustado en una pestaña oculta.
- **Cambiado:** `show_tabs` y `show_controls` activados por defecto; tus ajustes se mantienen.
- **Corregido:** la exportación de diagnóstico ahora oculta también los ID de mesh derivados de la MAC y los nombres de las estaciones.

### 2.2.0 – Asignación mesh con arrastrar y soltar, fotos de dispositivos, exportación CSV, issues #42–#44

- **Nuevo – asignación mesh con arrastrar y soltar (issue #41):** modo de edición en la pestaña *Mesh* (administradores), selector y «Tratar como estación intermedia» en la ventana, protección contra bucles, «Restablecer todo». Nuevos servicios `set_mesh_parent`, `set_mesh_hub`, `reset_mesh_topology`. Solo en Home Assistant; la detección automática no cambia respecto a 2.1.2.
- **Nuevo – fotos de dispositivos:** subir o hacer una foto (app de cámara mediante `capture`, con http y https); reducida a 320 px en el navegador y de nuevo en el servidor, sin EXIF. Escritorio: solo subir.
- **Nuevo – opción «Device trackers para dispositivos de red» (patrón, issue #42).**
- **Nuevo – sensor de velocidad de enlace por repetidor (issue #43)**, actualizado como máximo cada 5 minutos.
- **Corregido – aviso de `via_device` (issue #44).**
- **Corregido – exportación CSV con filtro «Todos»:** solo incluía los activos si «Ocultar dispositivos no conectados» (`hide_inactive`) estaba activado; ahora la exportación ignora ese ajuste. Reproducido solo con ese ajuste.
- **Nota:** sin probar en una FRITZ!Box, navegador ni móvil reales (solo datos simulados y jsdom). Issue #41: la vista ahora se corrige a mano; la detección automática no ha mejorado.

### 2.1.2 – Detección de switches como en 2.1.0, detección en cascada solo como opción

**Integración**

- **Corregido – el switch ya no se detectaba en el mapa mesh (tras 2.1.1):** La regla de cascada de 2.1.1 (issue #41) se aplicaba siempre y clasificaba como switch cualquier FRITZ!Box conectada por cable, incluso simples dispositivos finales, por lo que la lista de switches y las conexiones diferían de 2.1.0. Ahora solo está activa con la nueva opción **«Detectar FRITZ!Box en cascada como estación intermedia (experimental)»** (por defecto: desactivada). Sin la opción, la detección de switches se comporta exactamente como en 2.1.0, y los switches con modelo FRITZ!Box vuelven a mostrar el símbolo de switch.
- **Nuevo – opción «Detectar FRITZ!Box en cascada como estación intermedia (experimental)»:** Con ella, una FRITZ!Box que cuelga de otra como router propio cuenta como estación intermedia con una sola conexión por cable (símbolo de router), como en 2.1.1. La exportación de diagnóstico indica si la opción está activada (`cascade_enabled`).

**Notas de actualización:** Actualizar mediante HACS, reiniciar Home Assistant, vaciar la caché del navegador (Ctrl+F5). Quien quiera seguir usando la detección en cascada de 2.1.1 activa la opción en Ajustes → Dispositivos y servicios → FRITZ!Box Netzwerk → Configurar.

**Conocido:** Con la opción desactivada, la detección de switches y las conexiones dan el mismo resultado que 2.1.0 en topologías simuladas; no está confirmado en una caja real, solo una prueba mostrará si tu switch vuelve a detectarse. La detección en cascada sigue sin verificar. El issue #35 (correos de inicio de sesión) sigue abierto hasta recibir comentarios sobre 2.1.0.

### 2.1.1 – Tarjeta limpiada tras desactivar, FRITZ!Box en cascada en el mapa mesh

**Integración**

- **Corregido – error en el navegador tras desactivar (issue #40):** Al desactivar o eliminar la (última) caja, la integración también quita la tarjeta de los recursos de Lovelace. Antes la entrada permanecía, el archivo ya no se servía y el navegador mostraba «Failed to load Lovelace resource» en cada carga. Recargar la integración o reiniciar Home Assistant no cambia los recursos. Al activarla de nuevo se vuelve a crear la entrada. En modo YAML no se toca nada.
- **Cambiado – FRITZ!Box en cascada (issue #41):** Una FRITZ!Box que cuelga de otra como router propio (no es un dispositivo mesh) cuenta ahora como estación intermedia con una sola conexión por cable. Una cadena caja → caja → caja aparece así como cadena en el mapa mesh (icono de router), en lugar de que el último eslabón figure solo como dispositivo en la nube LAN de la anterior. Como los switches, estas cajas no cuentan como repetidores (sin efecto en «Reiniciar todo»).

**Notas de actualización:** Actualiza con HACS, reinicia Home Assistant y vacía la caché del navegador (Ctrl+F5). Una entrada de tarjeta obsoleta que quedó de una desactivación anterior no se elimina automáticamente: bórrala en Ajustes → Paneles → Recursos (o activa la integración una vez y desactívala de nuevo).

**Conocido:** La detección de cascadas es una suposición y solo se ha comprobado con una topología simulada, no en una cascada real; la tarjeta no se ha probado en un navegador. La issue #35 (correos de inicio de sesión) sigue abierta hasta que haya respuesta sobre 2.1.0.

### 2.1.0 – Vuelve el cambio de IP, tarjeta de red con zoom, switches en el mapa mesh, menos correos de inicio de sesión

**Integración**

- **Corregido – «Nota de cambio – inicio de sesión» repetida (issue #35):** el inicio de sesión web se reutiliza (hasta 15 minutos, comprobado antes con `login_sid.lua`) y se cierra al descargar la integración. El diagnóstico muestra en `web_sessions` cuántas veces se inició sesión o se reutilizó.
- **Nuevo – sensor «IPv6 externa» (issue #36):** dirección IPv6 pública de la caja con prefijo (atributos), también en Internet de la tarjeta.
- **Nuevo – switches en el mesh (issue #37):** los nodos con varias conexiones por cable en los datos mesh (segundo switch, conexión en cadena) se reconocen como «Switch» y se dibujan como cadena en el mapa mesh. No cuentan como repetidores.

**Tarjeta**

- **Corregido – cambiar la IP (issue #38):** la fila «IP fija» vuelve a verse en todos los dispositivos; con IP fija el botón dice «Cambiar».
- **Corregido – tarjeta sin pestañas/ajustes (issue #39):** las tarjetas nuevas empiezan con pestañas y barra de control; con las opciones desactivadas, un aviso cerrable indica las áreas (`show_more_hint: false` lo oculta).
- **Nuevo – zoom y desplazamiento en el mapa mesh** como en la tarjeta Zigbee2MQTT Manager: control 15–300 %, botones, Ctrl + rueda, pellizco, arrastrar con el ratón; el zoom se recuerda en el navegador.

**Notas de actualización:** actualizar con HACS, reiniciar Home Assistant, vaciar la caché del navegador (Ctrl+F5).

**Conocido:** la caja no ofrece por TR-064 las IPv6 de cada dispositivo. La detección de switches, la reutilización de sesión y la consulta IPv6 solo se probaron con simulaciones, no en una caja real; la tarjeta no se probó en un navegador.

### 2.0.3 – La lista de fabricantes vuelve a descargarse, sensor «Dispositivos en total»

**Integración**

- **Corregido – actualizar la lista de fabricantes (issue #33):** la descarga de los registros IEEE fallaba con «HTTP 418» porque `standards-oui.ieee.org` rechaza el User-Agent estándar de Home Assistant. La descarga envía ahora su propio User-Agent `fritzbox_netzwerk/<versión>` (como ya hacía la comprobación de versión en GitHub).
- **Nuevo – sensor «Dispositivos en total» (issue #34):** número de todos los dispositivos conocidos, activos e inactivos; el mismo número que «Dispositivos en total» en Red doméstica de la tarjeta.

**Notas de actualización:** actualizar con HACS, reiniciar Home Assistant, vaciar la caché del navegador (Ctrl+F5).

**Conocido:** la descarga con el nuevo User-Agent no se ha probado con el servidor real de IEEE; la corrección se basa en la medición del issue (`curl` normal y `fritzbox_netzwerk/2.0.2` recibieron 200, el User-Agent de Home Assistant 418).

### 2.0.2 – Barra de título con icono y descarga/subida, dispositivos «perdidos», liberar IP no utilizadas

Comentarios e ideas para 2.0.1. **Probado:** la petición del botón «Eliminar todas las conexiones no utilizadas» se **observó e interceptó** en el navegador en una FRITZ!Box 5690 Pro real (FRITZ!OS 8.40) – nunca se envió. La lógica y la tarjeta se ejecutan con datos de prueba / un navegador simulado. **No probado:** la limpieza real en una caja, la función «perdido» en un Home Assistant en funcionamiento y el icono en un navegador real.

- **Nuevo – barra de título:** título por defecto **«FRITZ!Box Netzwerk»**, icono delante, descarga ↓ / subida ↑ de la caja a la derecha; cada uno ajustable (`show_icon`, `show_title`, `show_rates`).
- **Corregido – nombres cortados (mapa Mesh):** nodos más anchos, líneas largas comprimidas, información emergente con el nombre completo.
- **Mejorado – IP estática en la ventana:** oculta si el dispositivo ya informa de una IP fija.
- **Nuevo – dispositivos «perdidos»:** opción *«Perdido» tras (días)* (7, 0 = desactivado), filtro, marca, sensor, *Ignorar estado sin conexión* (`lost_ignore`).
- **Nuevo – «Liberar IP no utilizadas»:** botón y servicio `remove_unused_connections` (vista previa `dry_run`), tras la opción *Permitir eliminar conexiones no utilizadas (experimental)* (desactivada por defecto).

**Actualización:** mediante HACS, reiniciar Home Assistant, vaciar la caché del navegador (Ctrl+F5).

### 2.0.1 – Perfiles de acceso con sus nombres reales, mapa Mesh con cascada y nubes, nombre de la FRITZ!Box

Correcciones y mejoras respecto a 2.0.0 según los comentarios recibidos. **Probado:** los nombres de los perfiles y la lista de perfiles, solo lectura en una FRITZ!Box 5690 Pro real (FRITZ!OS 8.40). **No probado en una FRITZ!Box real ni en un Home Assistant en funcionamiento:** todo lo demás – la evaluación del mesh solo se ejecutó contra topologías simuladas (con las clases reales de `fritzconnection`) y la tarjeta contra datos de prueba en un navegador simulado.

**Tarjeta**

- **Corregido – nombres de perfil en la lista (comentario):** La selección de perfiles de acceso mostraba `filtprof1`, `filtprof2` … en lugar de los nombres. Ahora muestra los nombres de la caja («Standard», «Gast», «Unbeschränkt», más tus propios perfiles). Si dos perfiles tienen el mismo nombre, se añade el ID entre paréntesis.
- **Nuevo – vista en árbol (pestaña «Mesh»):** Los repetidores detrás de otro repetidor (cascada) se dibujan como árbol; en cada conexión figura la velocidad.
- **Corregido – repetidor detrás de un repetidor (comentario):** Todos los repetidores aparecían como si estuvieran conectados directamente a la FRITZ!Box. Si el enlace ascendente de un repetidor no se puede asignar a ningún miembro, la tarjeta lo cuelga bajo el nombre de su enlace ascendente y solo después de la caja.
- **Nuevo – nubes por estación:** Bajo la FRITZ!Box y bajo cada repetidor cuelgan nubes con los dispositivos conectados, separados en **WLAN** y **LAN** (más «Otros» si no se reconoce el tipo). Los dispositivos tras un **switch** aparecen en la nube LAN de la estación a la que está conectado el switch – la FRITZ!Box no notifica los switches por separado.
- **Nuevo – cantidad total en la FRITZ!Box:** La caja muestra «N dispositivos en total»; el área desplegable indica «10 directos · 15 en total». Los repetidores en la lista de su estación aparecen con «↳».
- **Corregido – nombre en lugar del modelo:** La FRITZ!Box aparecía con la denominación del modelo («FRITZ!Box 5530 Fiber»). Ahora muestra su nombre de la red doméstica (entrada de la caja en la lista de dispositivos, si no el nombre de la topología Mesh); el modelo figura debajo.
- **Corregido – caja no conectada consigo misma:** La entrada propia de la FRITZ!Box ya no aparece en la lista de dispositivos de su propia estación.
- **Mejorado – velocidades:** Si falta la velocidad actual (frecuente en conexiones por cable y en algunos repetidores), se usa la velocidad máxima de la conexión. El valor no está comprobado; sin ninguno de los dos valores queda «—».
- La columna y la ventana «Conectado a través de» muestran el nombre de la estación del mesh.
- **Corregido – perfil en la ventana del dispositivo:** La sección «Información» mostraba el ID del perfil (`filtprof1`). Ahora muestra el nombre («Standard», «Gast», «Unbeschränkt»; sus perfiles una vez cargada la lista). No comprobado en una caja real.

**Integración**

- **Corregido – nombres y lista de perfiles (FRITZ!OS 8.40):** Los nombres solo se leían de un atributo `data-name`, que la caja no ofrece. Además, FRITZ!OS 8.40 responde a la página `kidPro` solo con la vista general – la lista de perfiles no se podía leer allí en absoluto. Ahora los nombres se leen de la selección de dispositivo de la caja (`edit_device`), de la ruta `api/v0/generic/filter_profile` (donde los perfiles estándar tienen un nombre vacío), de `kidPro` y de `kidLis`; para los tres perfiles integrados, «Standard» (`filtprof1`), «Gast» (`filtprof2`) y «Unbeschränkt» (`filtprof3`) son el último recurso. Confirmado en solo lectura en una FRITZ!Box 5690 Pro (FRITZ!OS 8.40).
- **Nuevo – diagnóstico si faltan nombres:** Si no se encuentra ningún nombre, la selección muestra el ID y el registro contiene, una vez por inicio, una advertencia («Zugangsprofile ohne Namen») con un breve extracto de la página `kidPro` (sin ID de sesión).
- **Corregido – repetidores en cascada:** La evaluación del mesh omitía hasta ahora todos los dispositivos con varias conexiones activas – justamente los repetidores con dispositivos propios. Ahora el enlace ascendente de cada dispositivo se determina por el camino más favorable hacia la caja principal: las conexiones con velocidad actual notificada cuentan más que las que no la tienen, y los clientes (móviles, PC …) nunca reenvían. Una conexión adicional marcada como conectada entre un repetidor y la caja principal (por ejemplo una entrada obsoleta sin velocidad actual) ya no gana al camino real a través de otro repetidor. Si la caja notifica realmente tales entradas no está comprobado. Los repetidores también reciben «Conectado a través de» y una velocidad. Atributos nuevos por dispositivo: `via_id`, `link_type`, `mesh_id`; los miembros del mesh llevan `mesh_id`, `via_id`, `connected_via`, `link_mbit`, `link_type`.
- **Nuevo – respaldo por nombre para repetidores:** Si la dirección MAC de un repetidor en la lista de dispositivos no coincide con ninguna interfaz de la topología Mesh, se asigna por su nombre único. Con nombres ambiguos no se adivina nada.
- **Nuevo – exportación de diagnóstico:** Dos secciones nuevas, `mesh_topology` (anonimizada: nodos con rol, modelo, distancia y enlace ascendente, conexiones con tipo, estado y velocidad) y `mesh_resolution` (cómo la tarjeta sitúa cada repetidor). Los identificadores Mesh `mesh_id` y `via_id` (derivados de la MAC del dispositivo) ahora se ocultan en la exportación.
- **Corregido – timeout en `get_access_profile` (comentario sobre la 5530):** `Read timed out (read timeout=10)`. El dispositivo se busca ahora primero en la lista ligera (la misma vía que la dirección IP fija); las páginas pesadas de la interfaz web (`netDev`, `edit_device`, `kidPro`) pueden responder hasta 40 segundos. Que esto elimine el timeout en la 5530 no está probado.

**Notas de actualización:** Actualizar vía HACS, reiniciar Home Assistant, vaciar la caché del navegador (Ctrl+F5).

**Conocido:** En su propia selección de dispositivo, la FRITZ!Box no ofrece el perfil «Gast» (invitados) (observado en un dispositivo); la integración lo lista de todos modos. Si la caja acepta la asignación no está comprobado – de lo contrario aparece el mensaje de que el perfil no se aplicó. La forma en que la caja notifica los dispositivos tras un switch depende de FRITZ!OS; la asignación a una estación no está comprobada. Si la vista Mesh sigue plana, adjunte la descarga de diagnóstico de la entrada (menú ⋮ → «Descargar diagnósticos») con las secciones `mesh_topology` y `mesh_resolution`; no contienen nombres ni direcciones.

### 2.0.0 – Monitor en línea y mapa Mesh, información de la FRITZ!Box con temperatura, centro de notificaciones, consumo de datos por dispositivo, IP estática mediante REST

Primera versión estable de la serie 2.0. Se basa en 1.9.1 y contiene todo lo de las versiones previas (betas) anteriores, que ya no se publican. **No probado en una FRITZ!Box real ni en un Home Assistant en marcha** – solo contra una caja simulada, datos sintéticos y la tarjeta en un navegador sin interfaz. Los formatos de *detalles de conexión* y *monitor en línea* se leyeron en el navegador en una FRITZ!Box 5690 Pro (FRITZ!OS 8.40), solo lectura; la estructura de los *contadores en línea* es desconocida y se lee con tolerancia.

**Tarjeta**

- **Nuevo – Monitor en línea:** los **mayores consumidores** se pueden tocar y abren la ventana del dispositivo.
- **Nuevo – Mesh:** tocar la FRITZ!Box o un repetidor abre su ventana. «N dispositivos» despliega la lista de dispositivos del nodo y cada dispositivo de la lista abre su ventana. Las listas largas se desplazan dentro de la sección y la vista sigue siendo clara.
- **Nuevo – Ajustes:** secciones desplegables **FRITZ!Box** (modelo, FRITZ!OS, dirección IP, tiempo de actividad, **temperatura**, carga de CPU y RAM), **Conexión a Internet** (estado, IP externa, tiempo en línea, velocidades, velocidad máxima) y **Red doméstica** (número de dispositivos, estado del mesh). Temperatura, CPU y RAM solo aparecen con la opción «Leer CPU y RAM de la caja»; si no, se muestra una indicación. El tiempo de actividad se lee mediante TR-064 (`DeviceInfo`); no probado en una caja real.
- **Nuevo – pestaña «Monitor en línea»** (`mdi:chart-areaspline`): velocidad actual de descarga/subida con historial, carga por prioridad, mayores consumidores, **detalles de conexión** (nombre de usuario y contraseña nunca se toman) y **contadores en línea**. Solo aparece con el registro del consumo de datos activado.
- **Nuevo – pestaña «Mesh»** (`mdi:router-network`): mapa como *Red doméstica → Mesh* de la caja con FRITZ!Box, repetidores y los dispositivos conectados, incluida la velocidad de enlace. Solo aparece con al menos un repetidor.
- **Cambiado:** la pestaña «Control» se llama ahora **«Ajustes»** (rueda dentada, siempre la última pestaña); la versión de la app está allí como sección desplegable.
- **Nuevo:** botón de filtro **VPN** (dispositivos que la caja marca como VPN y entradas guardadas como `VPN:<IP>`; ocultar con `filter_vpn: false`, color de icono `color_cat_vpn`).
- **Nuevo:** columna «Datos (7 días)», filas de la ventana con evolución diaria, exportación CSV en bytes (`show_traffic`).

**Integración**

- **Nuevo – consumo de datos por dispositivo (experimental, #26 en parte):** opciones «Registrar el consumo de datos por dispositivo» y «Unidad de los valores del monitor en línea». La integración lee las velocidades por dispositivo del monitor en línea (`api/v0/monitor/online/0`, otras rutas como alternativa), las acumula en totales diarios y de 7 días y las guarda de forma permanente. Sensores: *Estado del consumo de datos* (indica el motivo si faltan valores), *Consumo de datos 7 días (todos los dispositivos)*, *Mayor consumidor de datos (7 días)* y, por dispositivo, *Datos 7 días* y *Datos hoy*. Los valores son estimaciones; unidad, longitud de ventana y asignación no están probadas. Diagnóstico: `traffic`, `traffic.online_extras`.
- **Nuevo – centro de notificaciones (opcional):** mensajes *Conexión con la FRITZ!Box perdida*, *Dispositivo vigilado sin conexión* y *Dispositivo nuevo en la red* mediante el bus de eventos, textos en cinco idiomas, dos interruptores en *Configurar*. Sin centro de notificaciones no cambia nada. Véase [Centro de notificaciones](#centro-de-notificaciones-opcional).
- **Mejorado:** con una beta o release candidate instalada, la comprobación de actualizaciones también tiene en cuenta las versiones preliminares; con una versión final instalada sigues viendo solo versiones finales.
- **Nuevo – documentación:** el README existe en cinco idiomas (de, en, nl, fr, es) con barra de idiomas y capturas de pantalla.

**Corregido**

- **Mapa Mesh:** los repetidores aparecían en la lista de dispositivos de su nodo como dispositivos normales, porque la tarjeta no conocía el indicador `repeater` de la integración. Los repetidores ahora solo cuentan como nodos.
- **Cambiar la dirección IP:** `set_static_ip` y la fila «IP estática» de la tarjeta no funcionaban, porque los campos de formulario de `data.lua` solo se habían supuesto. La integración escribe ahora mediante la ruta REST que describe un proyecto de terceros para FRITZ!OS 8.25 (`PUT /api/v0/generic/landevice/landevice/<UID>`), vuelve a leer el resultado, informa de un cambio descartado como error y restablece la asignación anterior. El campo `ip` de la petición no está probado ni siquiera en el proyecto de terceros.
- **#30:** `set_dns_settings` revertía el valor IPv4 en una FRITZ!Box 6591 Cable, porque una dirección IPv6 se comparaba como cadena (la caja abrevia `:0:` a `::`). Las direcciones IP se comparan ahora como direcciones.
- **#31:** los dispositivos con «asignar siempre la misma dirección IPv4» dentro del rango DHCP faltaban en el filtro «IP fija». La integración lee ahora también las reservas de la interfaz web; que tu FRITZ!OS entregue el indicador no está probado (diagnóstico: `reservations`).
- **#29 (causa probable):** las entradas sin dirección MAC (p. ej. pares WireGuard) se descartaban. Los pares marcados como VPN con dirección IP se conservan ahora como `VPN:<IP>`.
- **#24 (una posible causa):** «Ocultar dispositivos desconectados» vaciaba también las vistas «Inactivo» y «Sin conexión desde hace tiempo». El ajuste solo se aplica ya a las vistas mixtas.

**Actualización:** actualizar mediante HACS, reiniciar Home Assistant, vaciar la caché del navegador (Ctrl+F5).

**Conocido:** si los contadores en línea se reconocen en tu caja solo se ve al probar; si no, ayuda la descarga de diagnóstico. #26 (volumen de datos por dispositivo) sigue siendo una estimación, TR-064 no lo ofrece.

### 1.9.1 – Servicio Wi-Fi de invitados seleccionable, DNS IPv6 con HTTP 400, diagnóstico ampliado

Se basa en 1.9.0. **Nada de esto se probó en una FRITZ!Box real ni en un Home Assistant en marcha** – solo contra datos sintéticos.

- **Nuevo (#20):** ajuste **«Servicio Wi-Fi de invitados»** (automático, 1–4). La tarjeta transmite el número de servicio conocido a `gast_wlan_info` (atributo `controls.guest_service`); el interruptor de invitados y el código QR siguen el mismo número. La descarga de diagnóstico lista `wlan_service_bands`. La sugerencia del issue (servicio 4 fijo) no se adoptó porque en otras cajas la red de invitados es el servicio 3.
- **Corregido (#30):** `set_dns_settings` revertía el valor IPv4 en una FRITZ!Box 6591 Cable porque la escritura de `home_ipv6_dns` responde con HTTP 400 aunque la caja aplica el valor. Un error HTTP al escribir IPv6 cuenta ahora como escrito si la relectura muestra el valor deseado (con un `hinweis` en la respuesta); si no, no cambia nada. Sin probar en una caja.
- **Corregido (#17):** el **título de la tarjeta** volvía a «Netzwerkgeräte» en el editor al borrar el último carácter. Causa: el Home Assistant actual notifica un campo de texto vaciado como `undefined` en lugar de una cadena vacía, lo que no se reconocía como «vaciado a propósito». Ahora se permite un **título vacío**: permanece vacío, se guarda como cadena vacía y la tarjeta no muestra entonces ninguna cabecera. Una tarjeta nueva sin título sigue mostrando «Netzwerkgeräte». Probado en el navegador contra un comportamiento simulado de Home Assistant, no en un panel real.
- **Mejorado (#24):** la descarga de diagnóstico y el registro de depuración indican cuántos dispositivos entregó la caja (`box_hosts`: `raw_total`, `raw_active`, `raw_without_mac`). **La causa de la desaparición de dispositivos sin conexión no se ha encontrado ni corregido.**
- **Documentación:** solución de problemas para #28 (HACS solo muestra actualizaciones tras «Actualizar información») y #24; nota sobre dispositivos VPN (#29) en las limitaciones conocidas.
- **No implementado:** #29 (pares VPN en la lista de dispositivos) – no verificable sin caja ni datos de ejemplo; #26 (volumen de datos por dispositivo) – no disponible por TR-064; #28 es cosa de HACS, no de la integración.

### 1.9.0 – Detección de mesh, servicio Wi-Fi de invitados, marca «reservado» en bloque, inicio de sesión del repetidor

Aborda los issues abiertos de GitHub en la medida de lo posible sin una caja real. **Nada de esto se probó en una FRITZ!Box real ni en un Home Assistant en marcha** – solo contra datos sintéticos.

- **Nuevo (#27):** agrupar la lista por **conexión mesh** (`group_by: mesh`).
- **Mejorado (carga):** menos solicitudes a la FRITZ!Box. Los datos que cambian poco (banda por dispositivo, topología mesh, IP externa, velocidades de sincronización) se obtienen como máximo cada 5 minutos en lugar de en cada actualización (aproximadamente 10–20 llamadas TR-064 menos por ciclo, según la configuración). El intervalo de consulta mínimo es ahora de 30 s (antes 15 s); los valores guardados más pequeños se elevan a 30 s. El efecto está calculado, no medido en una caja ni en Home Assistant.
- **Mejorado (tarjeta):** la lista se redibuja como máximo cada `refresh_interval` segundos (15 por defecto, `0` = inmediatamente como antes), espera mientras te desplazas o interactúas y conserva la posición de desplazamiento – la tarjeta ya no salta arriba. Las pequeñas fluctuaciones de la velocidad del enlace ya no provocan un redibujado. Sin probar en un navegador (solo una prueba de Node de la limitación).
- **Corregido (#21):** faltaba la **banda Wi-Fi** de los dispositivos detrás de un repetidor; ahora se lee también de la topología mesh (nombre de interfaz como `AP:5G:0` – suposición sin probar). Una banda de la propia lista Wi-Fi de la caja tiene prioridad.
- **Corregido (#16):** **no se detectaban todos los repetidores mesh**: además del nombre del modelo, ahora cuenta cada miembro mesh según la topología (`is_meshed`) (sin probar).
- **Corregido (#20):** el **código QR del Wi-Fi de invitados** mostraba una red principal en cajas con más de tres servicios Wi-Fi. El servicio de invitados se detecta ahora (el servicio más alto desde 3 que no notifica banda; si no, 3 como antes); el interruptor de invitados sigue la misma elección; `gast_wlan_info` acepta un `service` opcional y devuelve `dienst`. La suposición «los invitados no notifican banda» no está probada.
- **Corregido (#25):** el **reinicio del repetidor** fallaba en repetidores con solo contraseña: tras un inicio de sesión rechazado, reintenta con un nombre de usuario vacío.
- **Nuevo (#22, #23):** el servicio `mark_devices_reserved` marca muchos dispositivos como «reservados» por patrón de IP (solo Home Assistant). La caja no notifica por TR-064 las reservas *dentro* del rango DHCP, por lo que esos dispositivos aparecen como «dinámicos» – un límite de la interfaz, no un error.
- **No corregido (#24):** *los dispositivos sin conexión desaparecen* – no se encontró causa en el código; la descarga de diagnóstico incluye ahora los recuentos de activos/inactivos.
- **No implementado (#26):** *volumen de datos por dispositivo* – TR-064 no ofrece tráfico por dispositivo.
- **Ya corregido, issue aún abierto (#17):** el título ya no vuelve atrás al borrar el último carácter (corregido en 1.6.3); nueva prueba `tests/test_card_editor_title.js`.

### 1.8.0 – Ajustes DNS y dirección IP estática (experimental)

- **Nuevo:** servicios `get_dns_settings` y `set_dns_settings` (opción «Cambiar los ajustes DNS de la caja (experimental)», vista previa con `dry_run`).
- **Nuevo:** servicio `set_static_ip` y fila «IP estática» en la ventana de detalles de la tarjeta (opción «Establecer dirección IP estática (experimental)»): dirección IPv4 fija con comprobación de duplicados y aviso de reinicio. Interruptor de categoría `show_static_ip`.
- **Base:** interfaz web (REST `/api/v0/generic/…` para DNS, `data.lua` para IP estática), no TR-064. **La escritura no está probada en ninguna caja real; los nombres de campo de la IP estática son supuestos.**
- Traducciones (de/en/nl) y pruebas contra cajas simuladas (47 casos).

Versiones anteriores: véase el [README.md](README.md#versionshistorie) alemán.

## Licencia

MIT
