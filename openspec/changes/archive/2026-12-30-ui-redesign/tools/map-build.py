#!/usr/bin/env python3
"""Draws the two maps of the site from mock/mapa.json (data: OpenStreetMap contributors, ODbL).

Run from any folder: python3 openspec/changes/archive/2026-12-30-ui-redesign/tools/map-build.py

The heavy layers (streets, buildings, green areas) become SVG files in public/images/mapa/.
The houses of the cooperative and the street names go to src/lib/data/map.ts and stay inline:
visitors select the houses, and an SVG file cannot use the fonts of the page.

The stored domy.svg is 9 KB smaller than the file that this tool writes, because the shapes outside the
picture were removed after the run. Both files draw the same picture.
"""
import json, math, pathlib, re

HERE = pathlib.Path(__file__).resolve()
REPO = HERE.parents[5]
MAP = json.loads((HERE.parents[1] / "mock" / "mapa.json").read_text())

# x, y, width, height in map units. The history frame is larger than the 1330x790 of the mock,
# because phones and tablets show another part of the map (see BuildingsMap.module.css).
HISTORY = (150, 90, 1460, 810)
OFFICE = (900, 415, 430, 300)

# full street name: label, positions along the street in percent, font size
STREETS = {
    "Prezydenta Gabriela Narutowicza": ("Narutowicza", [36, 77], 17), "Graniczna": ("Graniczna", [30], 14), "Solna": ("Solna", [50], 12),
    "Orla": ("Orla", [38], 12), "Konopnicka": ("Konopnicka", [30], 12), "Fryderyka Chopina": ("Chopina", [22, 70], 14), "Środkowa": ("Środkowa", [30], 12),
    "Lipowa": ("Lipowa", [28, 66], 16), "Okopowa": ("Okopowa", [50], 14), "Marii Skłodowskiej-Curie": ("Skłodowskiej-Curie", [62], 14),
    "Uniwersytecka": ("Uniwersytecka", [30], 12), "Krakowskie Przedmieście": ("Krakowskie Przedmieście", [56], 16), "Aleje Racławickie": ("Aleje Racławickie", [62], 16),
    "Idziego Radziszewskiego": ("Radziszewskiego", [55], 13), "Dolna Panny Marii": ("Dolna Panny Marii", [50], 13), "Aleja Józefa Piłsudskiego": ("Al. Piłsudskiego", [36], 16),
    "Akademicka": ("Akademicka", [50], 13), "Głęboka": ("Głęboka", [40], 15), "Obrońców Pokoju": ("Obrońców Pokoju", [50], 13), "Górna": ("Górna", [50], 12),
}


def inside(d, frame, margin=8):
    """Only the shapes that touch the frame."""
    x0, y0, w, h = frame
    out = []
    for shape in re.findall(r"M[^M]+", d):
        n = [float(v) for v in re.findall(r"-?\d+\.?\d*", shape)]
        if any(x0 - margin < x < x0 + w + margin and y0 - margin < y < y0 + h + margin for x, y in zip(n[::2], n[1::2])):
            out.append(shape)
    return "".join(out)


def labels(frame, places={}):
    """Names on a straight line along the street: easier to read than on a curve."""
    x0, y0, w, h = frame
    out = []
    for full, (text, where, size) in STREETS.items():
        _, line = MAP["nazwy"][full]
        if line[-1][0] < line[0][0]:
            line = line[::-1]
        at = [0]
        for a, b in zip(line, line[1:]):
            at.append(at[-1] + math.dist(a, b))

        def point(s):
            k = min(max(i for i, v in enumerate(at) if v <= s), len(line) - 2)
            u = (s - at[k]) / (at[k + 1] - at[k] or 1)
            return [line[k][i] + (line[k + 1][i] - line[k][i]) * u for i in (0, 1)]

        for percent in places.get(text, where):
            c = at[-1] * percent / 100
            x, y = point(c)
            if not (x0 + 30 < x < x0 + w - 30 and y0 + 12 < y < y0 + h - 12):
                continue
            half = len(text) * size * .30
            (ax, ay), (bx, by) = point(max(0, c - half)), point(min(at[-1], c + half))
            out.append({"text": text, "size": size, "x": round((ax + bx) / 2, 1), "y": round((ay + by) / 2, 1), "angle": round(math.degrees(math.atan2(by - ay, bx - ax)), 1)})
    return out


def streets(frame, line, line_opacity, road):
    path = lambda color, extra, opacity="": "".join(
        f'<path stroke="{color}" stroke-width="{float(k) + extra:g}"{opacity} d="{inside(d, frame, 40)}"/>' for k, d in MAP["ulice"].items())
    return path(line, 1.8, f' opacity="{line_opacity}"') + path(road, 0)


def write_svg(name, frame, body, scale):
    # Firefox draws an SVG file on a canvas only if the root has a width and a height.
    x, y, w, h = frame
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {w} {h}" width="{w * scale}" height="{h * scale}">'
           f'<g fill="none" stroke-linecap="round" stroke-linejoin="round">{body}</g></svg>\n')
    path = REPO / "public" / "images" / "mapa" / name
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(svg, encoding="utf-8")
    print(f"{path.relative_to(REPO)} {len(svg) // 1024} KB")


# ---- /historia: gold lines on black
write_svg("domy.svg", HISTORY, "".join([
    f'<path fill="#24241b" d="{inside(MAP["ziel"], HISTORY, 400)}"/>',
    streets(HISTORY, "#62543c", .75, "#161616"),
    f'<path fill="#1c1a17" d="{inside(MAP["pelne"], HISTORY)}"/>',
    f'<path stroke="#7b6e4c" stroke-width=".8" opacity=".85" d="{inside(MAP["reszta"], HISTORY)}"/>',
]), 1)

# ---- /kontakt: ink on white, once without and once with colors
x0, y0, w, h = OFFICE
near = {k: v for k, v in MAP["domy"].items() if x0 < v["c"][0] < x0 + w and y0 < v["c"][1] < y0 + h}
roads = streets(OFFICE, "#302f2d", .55, "#fff")
lines = f'<path stroke="#302f2d" stroke-width=".7" opacity=".8" d="{inside(MAP["reszta"], OFFICE)}"/>'
house_lines = "".join(f'<path stroke="#302f2d" stroke-width="{1.5 if k == "graniczna-23" else .8}" d="{v["k"]}"/>' for k, v in near.items())
house_fills = "".join(f'<path fill="{"#cf5a32" if k == "graniczna-23" else "#f1ecd9"}" d="{v["d"]}"/>' for k, v in near.items())
write_svg("biuro-linie.svg", OFFICE, roads + lines + house_lines, 4)
write_svg("biuro-kolor.svg", OFFICE, "".join([
    f'<path fill="#b9cf95" opacity=".75" d="{inside(MAP["ziel"], OFFICE, 400)}"/>', roads,
    f'<path fill="#f1ecd9" d="{inside(MAP["pelne"], OFFICE)}"/>', lines, house_fills, house_lines]), 4)

# ---- inline shapes
houses = {k: {"x": v["c"][0], "y": v["c"][1], "fill": v["d"], "line": v["k"]} for k, v in MAP["domy"].items()
          if HISTORY[0] < v["c"][0] < HISTORY[0] + HISTORY[2] and HISTORY[1] < v["c"][1] < HISTORY[1] + HISTORY[3]}
dump = lambda v: json.dumps(v, ensure_ascii=False, separators=(", ", ": "))
rows = lambda items: "".join(f"  {i},\n" for i in items)
ts = f'''// Generated by openspec/changes/archive/2026-12-30-ui-redesign/tools/map-build.py. Do not edit by hand.
// Map data: © OpenStreetMap contributors, https://www.openstreetmap.org/copyright

export interface StreetLabel {{
  text: string;
  size: number;
  x: number;
  y: number;
  angle: number;
}}

export interface HouseShape {{
  /** Centre of the house */
  x: number;
  y: number;
  fill: string;
  line: string;
}}

/** Frame of public/images/mapa/domy.svg */
export const historyMapViewBox = "{' '.join(map(str, HISTORY))}";

export const historyMapLabels: StreetLabel[] = [
{rows(dump(i) for i in labels(HISTORY))}];

/** Houses of the cooperative by their id from buildings.ts. Houses that are missing here stand outside the frame. */
export const houseShapes: Record<string, HouseShape> = {{
{rows(f'{dump(k)}: {dump(v)}' for k, v in houses.items())}}};

/** Frame of public/images/mapa/biuro-*.svg */
export const officeMapViewBox = "{' '.join(map(str, OFFICE))}";

export const officeMapLabels: StreetLabel[] = [
{rows(dump(i) for i in labels(OFFICE, {"Górna": [62]}))}];

/** Point of the office at Graniczna 23 */
export const officePoint = {dump({"x": MAP["domy"]["graniczna-23"]["c"][0], "y": MAP["domy"]["graniczna-23"]["c"][1]})};
'''
(REPO / "src" / "lib" / "data" / "map.ts").write_text(ts, encoding="utf-8")
print(f"src/lib/data/map.ts {len(ts) // 1024} KB, {len(houses)} houses")
