#!/usr/bin/env python3
"""REQ-06 — Vẽ nền bản đồ dự phòng (assets/img/map/nen-ban-do.webp) từ dữ liệu OpenStreetMap (ODbL).
Chạy lại khi cần: python3 scripts/make-basemap.py <tệp Overpass JSON "out geom">   (cần Pillow, chỉ dùng khi soạn nội dung)
Truy vấn Overpass: highway, waterway, natural=water|wood, landuse, railway=rail, node place trong BBOX dưới đây.
BBOX phải khớp SD.basemap trong data/places.js."""
import json, math, sys
from PIL import Image, ImageDraw, ImageFont
S, W, N, E = 21.53, 105.78, 21.69, 106.00
WIDTH, K = 2600, 2  # K: vẽ gấp đôi rồi thu nhỏ cho mịn
my = lambda la: math.log(math.tan(math.pi / 4 + math.radians(la) / 2))
SC = WIDTH * K / math.radians(E - W)
H = round((my(N) - my(S)) * SC / K)
P = lambda p: ((math.radians(p["lon"] - W)) * SC, (my(N) - my(p["lat"])) * SC)
im = Image.new("RGB", (WIDTH * K, H * K), "#f1eee2"); d = ImageDraw.Draw(im)
els = json.load(open(sys.argv[1]))["elements"]
def rings(e):
    """Vòng khép kín; quan hệ OSM: nối các đoạn 'outer'/'inner' theo điểm đầu – cuối."""
    if e["type"] == "way": return [("outer", e["geometry"])]
    out = []
    for role in ("outer", "inner"):
        segs = [m["geometry"] for m in e.get("members", []) if m.get("role") == role and m.get("geometry")]
        while segs:
            r = segs.pop(0)[:]
            while r[0] != r[-1]:
                for i, s in enumerate(segs):
                    if s[0] == r[-1]: r += s[1:]; segs.pop(i); break
                    if s[-1] == r[-1]: r += s[::-1][1:]; segs.pop(i); break
                else: break
            if r[0] == r[-1]: out.append((role, r))
    return out
def fill(test, col):
    for e in els:
        if e["type"] != "node" and test(e.get("tags", {})):
            for role, r in rings(e):
                r = [q for q in r if q]
                if len(r) > 3 and r[0] == r[-1]: d.polygon([P(q) for q in r], fill=col if role == "outer" else "#f1eee2")
def line(test, col, w):
    for e in els:
        if e["type"] == "way" and test(e.get("tags", {})):
            pts = [P(q) for q in e["geometry"] if q]
            if len(pts) > 1:
                d.line(pts, fill=col, width=w * K, joint="curve")
fill(lambda t: t.get("landuse") == "residential", "#e6e1d6")
fill(lambda t: t.get("landuse") == "industrial", "#e4dce4")
fill(lambda t: t.get("landuse") in ("forest", "orchard") or t.get("natural") == "wood", "#cfe3bd")
line(lambda t: t.get("waterway") == "stream", "#a9cfe0", 2)
line(lambda t: t.get("waterway") in ("river", "canal"), "#a9cfe0", 7)
fill(lambda t: t.get("natural") == "water", "#a9cfe0")
hw = lambda *a: (lambda t: t.get("highway") in a)
line(hw("residential", "unclassified"), "#d8d1c2", 3); line(hw("residential", "unclassified"), "#ffffff", 2)
line(lambda t: t.get("railway") == "rail", "#9a958c", 2)
for a, w, c, f in [(("tertiary",), 5, "#cfc4a6", "#fffbe6"), (("secondary",), 7, "#c9ab66", "#f9e3a4"),
                   (("primary", "primary_link", "trunk", "trunk_link"), 8, "#c98a55", "#f8c795"), (("motorway", "motorway_link"), 9, "#b85f56", "#ee9c8e")]:
    line(hw(*a), c, w); line(hw(*a), f, w - 2)
font = lambda s, b=True: ImageFont.truetype("/usr/share/fonts/truetype/noto/NotoSans-%s.ttf" % ("Bold" if b else "Regular"), s * K)
for e in els:
    t = e.get("tags", {})
    if e["type"] == "node" and t.get("name"):
        d.text(P(e), t["name"], font=font({"city": 24, "town": 22}.get(t["place"], 16), t["place"] in ("city", "town")), fill="#3d3a4a", anchor="mm", stroke_width=3 * K, stroke_fill="#fbf9f2")
im.resize((WIDTH, H), Image.LANCZOS).save("assets/img/map/nen-ban-do.webp", quality=72, method=6)
print("nen-ban-do.webp", WIDTH, H)
