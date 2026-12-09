# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): e2436b7c6a705eb155f75e9247f49972e20bbcaef261d47179fc0b4241f8ebc1
"""Datenmenge der Internetverbindung je Kalendermonat (EXPERIMENTELL, seit 2.3.6).

Wunsch aus den Rueckmeldungen: "Download und Upload in MB oder GB, um zu sehen, welche
Datenmenge pro Monat verbraucht wurde."

Quelle sind die Gesamtzaehler der FRITZ!Box ueber TR-064 (``WANCommonIFC1`` /
``GetAddonInfos``, Felder ``NewX_AVM_DE_TotalBytesReceived64`` und ``...Sent64``),
ohne Weboberflaeche. Diese Zaehler beginnen nach einem Neustart der Box (und je nach
Modell nach einer Neueinwahl) wieder bei null. Dieses Modul zaehlt deshalb selbst:
Es addiert je Abruf die Differenz zum vorigen Zaehlerstand. Faellt der Zaehler, wird der
neue Stand als Zuwachs gewertet (alles seit dem Neubeginn). Was zwischen dem letzten
Abruf vor und dem Neubeginn floss, fehlt - die Werte sind deshalb Mindestwerte.

ANNAHME (nicht an echter Hardware geprueft): die 64-Bit-Felder liefern Byte.

Das Modul enthaelt keine Home-Assistant-Importe.
"""
from __future__ import annotations

from typing import Any, Final

STORAGE_VERSION: Final = 1
# Ein Sprung ueber 10 TB zwischen zwei Abrufen ist kein Verkehr, sondern ein Messfehler.
MAX_STEP: Final = 10 * 1000**4


def _int(value: Any) -> int | None:
    try:
        number = int(value)
    except (TypeError, ValueError):
        return None
    return number if number >= 0 else None


class MonthlyVolume:
    """Fuehrt Download und Upload des laufenden Monats aus den Gesamtzaehlern der Box."""

    def __init__(self) -> None:
        self.month: str = ""
        self.down: int = 0
        self.up: int = 0
        # Monat, in dem die Erfassung begann: dieser Monat ist unvollstaendig.
        self.started: str = ""
        self.previous: dict[str, Any] = {}
        self._last: tuple[int, int] | None = None

    @property
    def known(self) -> bool:
        return bool(self.month)

    @property
    def complete(self) -> bool:
        """Ob der laufende Monat vom ersten Tag an erfasst wurde."""
        return bool(self.month) and self.month != self.started

    def update(self, totals: Any, month: str) -> bool:
        """Neuer Zaehlerstand ``{"down": .., "up": ..}`` im Monat ``JJJJ-MM``. True: geaendert."""
        if not isinstance(totals, dict) or not month:
            return False
        down, up = _int(totals.get("down")), _int(totals.get("up"))
        if down is None or up is None:
            return False
        changed = False
        if not self.month:
            self.month = self.started = month
            changed = True
        elif month != self.month:
            self.previous = {"month": self.month, "down": self.down, "up": self.up, "complete": self.complete}
            self.month, self.down, self.up = month, 0, 0
            changed = True
        if self._last is not None:
            add_down = self._step(self._last[0], down)
            add_up = self._step(self._last[1], up)
            if add_down or add_up:
                self.down += add_down
                self.up += add_up
                changed = True
        if self._last != (down, up):
            self._last = (down, up)
            changed = True
        return changed

    @staticmethod
    def _step(before: int, now: int) -> int:
        step = now - before if now >= before else now
        return step if 0 <= step <= MAX_STEP else 0

    def to_dict(self) -> dict[str, Any]:
        return {
            "month": self.month,
            "down": self.down,
            "up": self.up,
            "started": self.started,
            "previous": dict(self.previous),
            "last": list(self._last) if self._last else None,
        }

    def load(self, stored: Any) -> None:
        """Liest den gespeicherten Stand tolerant; Unbrauchbares wird verworfen."""
        if not isinstance(stored, dict):
            return
        month = str(stored.get("month") or "")
        down, up = _int(stored.get("down")), _int(stored.get("up"))
        if len(month) != 7 or down is None or up is None:
            return
        self.month, self.down, self.up = month, down, up
        self.started = str(stored.get("started") or "")
        previous = stored.get("previous")
        if isinstance(previous, dict) and _int(previous.get("down")) is not None and _int(previous.get("up")) is not None:
            self.previous = {
                "month": str(previous.get("month") or ""),
                "down": int(previous["down"]),
                "up": int(previous["up"]),
                "complete": bool(previous.get("complete")),
            }
        last = stored.get("last")
        if isinstance(last, list) and len(last) == 2:
            a, b = _int(last[0]), _int(last[1])
            if a is not None and b is not None:
                self._last = (a, b)
