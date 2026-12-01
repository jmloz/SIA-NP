#!/usr/bin/env python3
"""Genera los diagramas del trabajo final del SIA-NP (SVG a mano + rsvg-convert):
  figuras/casos_uso.png y figuras/estructura_modular.png (y sus .svg).
Uso: python3 scripts/final/diagramas_final.py   (requiere rsvg-convert)
Todo en negro sobre blanco, Arial; gris #E6E6E6 solo en raíz y encabezados de módulo."""
import math, os, subprocess, textwrap
from xml.sax.saxutils import escape

AQUI = os.path.dirname(os.path.abspath(__file__))
FIG = os.path.join(AQUI, "figuras")
FUENTE = 'font-family="Arial, Liberation Sans, sans-serif"'
GRIS = "#E6E6E6"


class Svg:
    def __init__(self, w, h):
        self.w, self.h, self.p = w, h, []

    def add(self, s):
        self.p.append(s)

    def line(self, x1, y1, x2, y2, dash=False, sw=2):
        d = ' stroke-dasharray="8 6"' if dash else ""
        self.add(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="#000" stroke-width="{sw}"{d}/>')

    def text(self, x, y, lineas, size=17, anchor="middle", bold=False, lh=None):
        lh = lh or size * 1.2
        y0 = y - (len(lineas) - 1) * lh / 2
        w = ' font-weight="bold"' if bold else ""
        for i, t in enumerate(lineas):
            self.add(f'<text x="{x:.1f}" y="{y0 + i * lh + size * 0.35:.1f}" {FUENTE} font-size="{size}" '
                     f'text-anchor="{anchor}"{w} fill="#000">{escape(t)}</text>')

    def rect(self, x, y, w, h, fill="#fff", rx=0, sw=2):
        self.add(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx}" fill="{fill}" stroke="#000" stroke-width="{sw}"/>')

    def ellipse(self, cx, cy, rx, ry):
        self.add(f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{rx}" ry="{ry}" fill="#fff" stroke="#000" stroke-width="2"/>')

    def guardar(self, nombre, dpi=200):
        svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" viewBox="0 0 {self.w} {self.h}">'
               f'<rect width="{self.w}" height="{self.h}" fill="#fff"/>' + "".join(self.p) + "</svg>")
        ruta = os.path.join(FIG, nombre + ".svg")
        open(ruta, "w", encoding="utf-8").write(svg)
        png = os.path.join(FIG, nombre + ".png")
        # el SVG está a 96 dpi (1 px = 1/96 in); se escala a ~200 dpi
        subprocess.run(["rsvg-convert", "-z", str(dpi / 96), ruta, "-o", png], check=True)
        return png


def monigote(s, cx, top, nombre, arriba=False):
    r = 12
    s.add(f'<circle cx="{cx}" cy="{top + r}" r="{r}" fill="#fff" stroke="#000" stroke-width="2"/>')
    s.line(cx, top + 2 * r, cx, top + 62)
    s.line(cx - 22, top + 40, cx + 22, top + 40)
    s.line(cx, top + 62, cx - 18, top + 88)
    s.line(cx, top + 62, cx + 18, top + 88)
    lin = textwrap.wrap(nombre, 16)
    if arriba:
        s.text(cx, top - 14 - 10 * (len(lin) - 1), lin, size=17)
    else:
        s.text(cx, top + 108, lin, size=17)
    return (cx, top + 45)  # punto central del cuerpo


def flecha(s, x1, y1, x2, y2, dash=True, tam=11):
    """Línea de (x1,y1) a (x2,y2) con punta abierta en el extremo 2."""
    s.line(x1, y1, x2, y2, dash=dash)
    a = math.atan2(y2 - y1, x2 - x1)
    for d in (0.45, -0.45):
        s.line(x2, y2, x2 - tam * math.cos(a + d), y2 - tam * math.sin(a + d))


def borde_elipse(cx, cy, rx, ry, px, py):
    """Punto de la elipse en dirección al punto (px,py)."""
    a = math.atan2((py - cy) / ry, (px - cx) / rx)
    return cx + rx * math.cos(a), cy + ry * math.sin(a)


# ------------------------------------------------------------------ casos de uso
def triangulo(s, x, y, dir_):
    """Triángulo hueco de generalización con la punta en (x,y), apuntando a dir_ (+1 derecha, -1 izquierda)."""
    t = 18
    s.add(f'<polygon points="{x},{y} {x - dir_ * t * 1.6},{y - t / 1.3} {x - dir_ * t * 1.6},{y + t / 1.3}" fill="#fff" stroke="#000" stroke-width="2"/>')


def casos_uso():
    W, H = 940, 1390
    s = Svg(W, H)
    bx0, bx1, by0, by1 = 225, 695, 20, 1190
    s.rect(bx0, by0, bx1 - bx0, by1 - by0)
    s.text((bx0 + bx1) / 2, by0 + 26, ["SIA-NP"], size=22, bold=True)

    cx, rx, ry = 460, 190, 44
    filas = [
        ("CU1", ["CU1. Registrar", "Movimientos"], 125),
        ("CU3", ["CU3. Realizar", "Inventario Físico"], 235),
        ("CU4", ["CU4. Registrar Devolución", "de Cliente"], 345),
        ("CU2", ["CU2. Consultar Kardex"], 455),
        ("EXP", ["Exportar a Excel o CSV"], 570),
        ("CU7", ["CU7. Visualizar", "Dashboard de KPIs"], 685),
        ("CU5", ["CU5. Generar Orden", "de Compra"], 795),
        ("REO", ["Precargar Sugerencia", "de Reorden"], 905),
        ("CU6", ["CU6. Recibir Mercancía contra", "Orden de Compra"], 1015),
        ("CU8", ["CU8. Autenticar Usuario"], 1120),
    ]
    pos = {}
    for k, nom, y in filas:
        s.ellipse(cx, y, rx, ry)
        s.text(cx, y, nom, size=17)
        pos[k] = y

    ax_i, ax_d = 105, 805
    tops = {"E": 330, "A": 160, "D": 595, "C": 830, "X": 1010}
    nombres = {"E": "Encargado de Almacén", "A": "Auxiliar de Almacén", "D": "Dirección General",
               "C": "Encargada de Compras", "X": "Administrador"}
    centro = {k: monigote(s, ax_i if k == "E" else ax_d, t, nombres[k], arriba=(k == "E")) for k, t in tops.items()}

    asoc = {"E": ["CU1", "CU3", "CU4", "CU2", "CU7", "CU6"],
            "A": ["CU1", "CU3", "CU4", "CU2"],
            "D": ["CU2", "CU7"],
            "C": ["CU2", "CU7", "CU5", "CU6"]}
    for a, cus in asoc.items():
        ax, ay = centro[a]
        for cu in cus:
            if a == "E":
                s.line(ax + 22, ay, cx - rx, pos[cu])
            else:
                s.line(ax - 22, ay, cx + rx, pos[cu])

    def ext(a, b):
        ya, yb = pos[a], pos[b]
        sg = 1 if yb > ya else -1
        flecha(s, cx, ya + sg * ry, cx, yb - sg * ry)
        s.add(f'<rect x="{cx + 6:.1f}" y="{(ya + yb) / 2 - 11:.1f}" width="104" height="22" fill="#fff"/>')
        s.text(cx + 10, (ya + yb) / 2, ["«extend»"], size=17, anchor="start")
    ext("EXP", "CU2")
    ext("EXP", "CU7")
    ext("REO", "CU5")

    # CU8: asociación con el actor general "Usuario del sistema"; los 5 roles lo especializan
    utop = 1230
    ux, uy = monigote(s, cx, utop, "Usuario del sistema")
    s.line(cx, pos["CU8"] + ry, cx, utop)
    yg = uy + 20
    tr_i, tr_d = 30, 915
    for k, (x, y) in centro.items():
        if k == "E":
            s.line(x - 22, y, tr_i, y)
        else:
            s.line(x + 22, y, tr_d, y)
    s.line(tr_i, centro["E"][1], tr_i, yg)
    s.line(tr_i, yg, ux - 22 - 29, yg)
    triangulo(s, ux - 22, yg, 1)
    s.line(tr_d, centro["A"][1], tr_d, yg)
    s.line(tr_d, yg, ux + 22 + 29, yg)
    triangulo(s, ux + 22, yg, -1)
    return s.guardar("casos_uso")


# ------------------------------------------------------------ estructura modular
def estructura_modular():
    W = 920
    mods = [
        ("Seguridad", ["Autenticar usuario (CU8)", "Usuarios y roles", "Bitácora de auditoría"]),
        ("Catálogos", ["Productos", "Ubicaciones físicas", "Proveedores", "Clientes"]),
        ("Almacén", ["Registrar movimientos (CU1)", "Nota de salida", "Consultar kardex y existencias (CU2)",
                     "Realizar inventario físico (CU3)", "Registrar devolución de cliente (CU4)"]),
        ("Compras", ["Generar orden de compra (CU5)", "Recibir mercancía contra orden de compra (CU6)",
                     "Sugerencias de reorden"]),
        ("Dirección", ["Visualizar dashboard de KPIs (CU7)", "Exportación a Excel o CSV"]),
    ]
    n, gap, mx = 5, 12, 10
    cw = (W - 2 * mx - gap * (n - 1)) / n
    size, lh = 17, 20.5
    raiz_h, y_mod, mod_h = 70, 135, 56
    y_sub0, vgap, pad = y_mod + mod_h + 34, 26, 12

    def envolver(t):
        return textwrap.wrap(t, 17)

    # alturas
    altos = []
    ymax = 0
    for _, subs in mods:
        y = y_sub0
        col = []
        for t in subs:
            l = envolver(t)
            h = len(l) * lh + 2 * pad
            col.append((y, h, l))
            y += h + vgap
        altos.append(col)
        ymax = max(ymax, y - vgap)
    H = int(ymax + 20)
    s = Svg(W, H)
    rw = 480
    rxo = (W - rw) / 2
    s.rect(rxo, 15, rw, raiz_h, fill=GRIS, rx=10)
    s.text(W / 2, 15 + raiz_h / 2, ["Sistema de Inventario y Almacén", "(SIA-NP)"], size=19, bold=True)
    busy = (15 + raiz_h + y_mod) / 2
    xs = [mx + i * (cw + gap) + cw / 2 for i in range(n)]
    s.line(W / 2, 15 + raiz_h, W / 2, busy)
    s.line(xs[0], busy, xs[-1], busy)
    for i, (nom, _) in enumerate(mods):
        x = xs[i]
        s.line(x, busy, x, y_mod)
        s.rect(x - cw / 2, y_mod, cw, mod_h, fill=GRIS, rx=8)
        s.text(x, y_mod + mod_h / 2, ["Módulo", nom], size=size, bold=True)
        prev = y_mod + mod_h
        for (y, h, l) in altos[i]:
            s.line(x, prev, x, y)
            s.rect(x - cw / 2, y, cw, h, rx=8)
            s.text(x, y + h / 2, l, size=size, lh=lh)
            prev = y + h
    return s.guardar("estructura_modular"), (W, H)


if __name__ == "__main__":
    os.makedirs(FIG, exist_ok=True)
    print(casos_uso())
    print(estructura_modular())
