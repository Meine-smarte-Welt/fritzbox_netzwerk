# SHA256 (Inhalt ab Zeile 2, d.h. dieser Datei ohne diese erste Zeile): 16f0a73bb1a6d8d2b8478b1c4440f5220781840a1ff1062a98d9602e919007cb
"""Down-/Upload-Rate aus den Gesamtzaehlern der FRITZ!Box (2.4.1, experimentell ``mobile_rates``).

Wunsch aus den Rueckmeldungen: Bei Mobilfunk-Boxen (z. B. FRITZ!Box 6860 5G) fehlen die
aktuellen Down-/Upload-Raten. ANNAHME (nicht an echter Hardware geprueft): ``GetAddonInfos``
liefert dort ``ByteSendRate``/``ByteReceiveRate`` leer oder 0, die 64-Bit-Zaehler
(``X_AVM_DE_TotalBytes*64``, dieselben wie bei „Download/Upload diesen Monat“) laufen aber weiter.
Aus zwei Messungen laesst sich dann die Rate berechnen.
"""

from __future__ import annotations

from typing import Any

MIN_INTERVAL_SECONDS: float = 5.0
MAX_INTERVAL_SECONDS: float = 600.0


class CounterRate:
    """Rechnet aus aufeinanderfolgenden Gesamtzaehlern ``{"down": Byte, "up": Byte}`` Byte/s aus."""

    def __init__(self) -> None:
        self._last: tuple[float, int, int] | None = None

    def update(self, totals: Any, now: float) -> tuple[float, float] | None:
        """Neue Messung ``now`` (Sekunden, monoton); liefert ``(down, up)`` in Byte/s oder ``None``.

        ``None`` bei der ersten Messung, bei zu kurzem oder zu langem Abstand und wenn ein Zaehler
        zurueckgesetzt wurde (Neueinwahl, Neustart); dann gilt die Messung als neue Ausgangsbasis.
        """
        if not isinstance(totals, dict):
            return None
        down, up = totals.get("down"), totals.get("up")
        if not isinstance(down, int) or not isinstance(up, int) or isinstance(down, bool) or isinstance(up, bool):
            return None
        last = self._last
        if last is not None and now - last[0] < MIN_INTERVAL_SECONDS:
            return None  # zu kurz: Basis behalten
        self._last = (now, down, up)
        if last is None:
            return None
        elapsed = now - last[0]
        if elapsed > MAX_INTERVAL_SECONDS or down < last[1] or up < last[2]:
            return None
        return (down - last[1]) / elapsed, (up - last[2]) / elapsed


def needs_counter_rate(down_rate: Any, up_rate: Any) -> bool:
    """Ob die TR-064-Raten unbrauchbar sind: beide fehlen oder beide sind 0."""
    values = [v for v in (down_rate, up_rate) if v is not None]
    return not values or all(v == 0 for v in values)
