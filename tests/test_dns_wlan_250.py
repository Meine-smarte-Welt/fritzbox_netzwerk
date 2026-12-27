"""2.5.0: DNS-Filter und WLAN-Umgebung gegen eine nachgebaute Box."""
import json
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from custom_components.fritzbox_netzwerk import dns_filter, wlan_environment  # noqa: E402


class Response:
    def __init__(self, data, status=200):
        self.status_code, self.ok = status, status < 400
        self.text = json.dumps(data)
        self._data = data

    def json(self):
        return self._data


class Box:
    def __init__(self):
        self.calls = []
        self.dns = {
            "enabled": False,
            "filterlists": [],
            "domains": [],
            "automaticUpdate": {"interval": 86400, "enabled": False},
            "statistics": {"dnsQueryCount": {"blocked": 3, "total": 100}},
        }
        self.busy = 0

    def request(self, method, url, headers=None, data=None, timeout=None):
        body = json.loads(data) if data else None
        path = url.split("/api/v0/")[1]
        assert headers["AUTHORIZATION"] == "AVM-SID s1"
        self.calls.append((method, path, body))
        if path == "generic/wlan":
            if method == "PUT":
                self.busy = 2
                return Response({})
            self.busy = max(0, self.busy - 1)
            return Response(
                {
                    "APEnvStatus": "1" if self.busy else "0",
                    "pskvalue": "geheim",
                    "APEnv": [
                        {"params": '{ radiotype = 2,ssid = "Nach\\"bar",channels = {{ frequency = 2412,endch = 3,startch = 1,usedch = 1 }},channel_width = 20,mac = "11:22:33:44:55:66",radioband = 1,rssi = -81,caps = 4 }'},
                        {"params": "{ radiotype = 1,channels = {{ frequency = 2437,endch = 8,startch = 4,usedch = 6 }},radioband = 1,rssi = -60 }"},
                        {"params": "kaputt"},
                    ],
                }
            )
        if method == "GET":
            return Response(self.dns)
        if path == "beta/dnsfilter":
            self.dns.update({k: v for k, v in body.items() if k != "manualUpdate"})
        elif method == "POST":
            self.dns[path.rsplit("/", 1)[1]].append({"UID": f"u{len(self.calls)}", **body})
        else:
            _, _, kind, uid = path.split("/")
            if method == "DELETE":
                self.dns[kind] = [i for i in self.dns[kind] if i["UID"] != uid]
            else:
                next(i for i in self.dns[kind] if i["UID"] == uid).update(body)
        return Response({})


def test_dns_filter_operations():
    box = Box()

    def do(operation, **data):
        dns_filter.apply(box, "http://box", "s1", operation, data)
        return dns_filter.parse(box.dns)

    state = do("settings", enabled=True)
    assert state["enabled"] and state["interval"] == 86400 and state["queries_blocked"] == 3
    state = do("add_list", url="https://example.org/l.txt", name="Liste")
    assert state["lists"][0]["name"] == "Liste"
    assert not do("set_list", list="https://example.org/l.txt", enabled=False)["lists"][0]["enabled"]
    assert do("remove_list", list=state["lists"][0]["id"])["lists"] == []
    assert do("add_domain", domain="Ads.Example.org.", action="allow")["domains"][0]["domain"] == "ads.example.org"
    with pytest.raises(dns_filter.DnsFilterError):
        do("add_domain", domain="ads.example.org")
    assert do("remove_domain", domain="ads.example.org")["domains"] == []
    do("update_lists")
    assert box.calls[-1] == ("PUT", "beta/dnsfilter", {"manualUpdate": {"trigger": True}})
    for bad in ({"url": "file:///etc/passwd"}, {"url": "nur text"}):
        with pytest.raises(dns_filter.DnsFilterError):
            do("add_list", **bad)
    for bad in ("a b.de", "x/../y", "localhost"):
        with pytest.raises(dns_filter.DnsFilterError):
            do("add_domain", domain=bad)
    with pytest.raises(dns_filter.DnsFilterError):
        do("settings", interval=5)


def test_wlan_environment(monkeypatch):
    box = Box()
    page = {"data": {"24ghz": {"usedChannel": 1, "channels": [{"value": 1}, {"value": 6, "interference": True}]}, "lastScantime": "heute"}}
    monkeypatch.setattr(wlan_environment, "login", lambda *a: "s1")
    monkeypatch.setattr(wlan_environment, "logout", lambda *a: None)
    monkeypatch.setattr(wlan_environment, "data_lua", lambda *a, **k: page)
    result = wlan_environment.scan_wlan_environment(box, "http://box", "u", "p", pause=0)
    assert ("PUT", "generic/wlan", {"scan_apenv": 1}) in box.calls
    assert result["networks"] == [{"band": "2.4", "ssid": 'Nach"bar', "mac": "11:22:33:44:55:66", "channel": 1, "from": 1, "to": 3, "rssi": -81}]
    assert result["interferers"][0]["channel"] == 6
    assert result["bands"]["2.4"] == {"channel": 1, "interference": [6], "noise": []}
    assert "geheim" not in json.dumps(result)
