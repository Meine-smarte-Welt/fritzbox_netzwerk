# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 63c37260b08e33a75116a5459844e0b9e5a63d94ece41d7de132935d0524c144
"""WLAN-Qualitaet je Geraet und Funkkanaele (2.3.0, experimentell).

Ohne Home-Assistant-Importe, mit einfachen Dictionaries pruefbar.

ANNAHMEN (nicht an echter Hardware geprueft): Die WLAN-Geraeteliste der Box nennt die
Signalstaerke als Prozentwert (``X_AVM-DE_SignalStrength``) und die Datenrate in Mbit/s
(``X_AVM-DE_Speed``). Die Referenzraten je Band sind gewaehlt, nicht gemessen.
"""
from __future__ import annotations

from typing import Any

from .hosts import BAND_2_4, BAND_5, BAND_6, mac_key

REFERENCE_MBIT = {BAND_2_4: 144.0, BAND_5: 866.0, BAND_6: 1200.0}
_SIGNAL_TAGS = ("X_AVM-DE_SignalStrength", "AssociatedDeviceSignalStrength")
_SPEED_TAGS = ("X_AVM-DE_Speed",)


def _number(entry: dict[str, Any], tags: tuple[str, ...]) -> int | None:
    for tag in tags:
        try:
            return int(str(entry.get(tag, "")).strip())
        except ValueError:
            continue
    return None


def signal_values(devices: list[dict[str, str]]) -> dict[str, dict[str, int]]:
    """``mac_key`` -> ``signal`` (0-100) und/oder ``mbit`` aus einer WLAN-Geraeteliste."""
    result: dict[str, dict[str, int]] = {}
    for entry in devices or []:
        key = mac_key(entry.get("AssociatedDeviceMACAddress"))
        if not key:
            continue
        values: dict[str, int] = {}
        signal = _number(entry, _SIGNAL_TAGS)
        if signal is not None and 0 < signal <= 100:
            values["signal"] = signal
        speed = _number(entry, _SPEED_TAGS)
        if speed is not None and speed > 0:
            values["mbit"] = speed
        if values:
            result[key] = values
    return result


def score(signal: Any, mbit: Any, band: str) -> int | None:
    """Qualitaetswert 0-100 aus Signal (65 %) und Datenrate (35 %); ``None`` ohne beides."""
    rate = None
    if isinstance(mbit, (int, float)) and mbit > 0:
        rate = min(100.0, 100.0 * (mbit / REFERENCE_MBIT.get(band, REFERENCE_MBIT[BAND_5])) ** 0.5)
    strength = float(signal) if isinstance(signal, (int, float)) and 0 < signal <= 100 else None
    if strength is None and rate is None:
        return None
    if strength is None:
        return round(rate)
    if rate is None:
        return round(strength)
    return round(0.65 * strength + 0.35 * rate)


def apply_quality(
    hosts: list[dict[str, Any]],
    values: dict[str, dict[str, int]] | None,
    bands: dict[str, str] | None = None,
) -> list[dict[str, Any]]:
    """Setzt ``wifi`` (score, signal, mbit, band) an aktiven WLAN-Geraeten."""
    values = values or {}
    bands = bands or {}
    for host in hosts:
        host.pop("wifi", None)
        if not host.get("active"):
            continue
        key = mac_key(host.get("mac"))
        entry = values.get(key, {})
        band = host.get("band") or bands.get(key) or ""
        wireless = bool(entry) or bool(band) or host.get("connection") == "wlan"
        if not wireless:
            continue
        mbit = entry.get("mbit") or host.get("link_mbit")
        value = score(entry.get("signal"), mbit, band)
        if value is None:
            continue
        host["wifi"] = {"score": value, "signal": entry.get("signal"), "mbit": mbit, "band": band}
    return hosts
