"""Dựng làng 3D từ bố cục đo trên ảnh: địa hình, sông, nhà, tường, cầu, thuyền, chòi canh, cây, đá, đạo cụ.
Xuất GLB (cho Galacean / web) + FBX 7.4 (Unity / Blender / Unreal). 1 đơn vị = 1 m, Y lên, mặt trước nhà quay về +Z."""
import numpy as np, cv2, math, json, os, sys, struct
sys.path.insert(0, '/home/claude/map3d/tools'); sys.path.insert(0, '/home/claude/map25d/tools')
from layout import *
ROOT = '/home/claude/map3d'; A = ROOT + '/assets'; TEX = A + '/tex'
rng = np.random.default_rng(11)
IW, IH = 1344, 756; SX, SZ = 0.1, 0.13
def W(px, py): return ((px - 672) * SX, (py - 378) * SZ)
def L(px): return px * SX

# ============================================================ lưới
class Mesh:
    def __init__(s): s.P, s.N, s.U, s.I = [], [], [], []; s.n = 0
    def add(s, P, N, U, I):
        s.I += [i + s.n for i in I]; s.P += P; s.N += N; s.U += U; s.n += len(P)
    def tf(s, yaw=0.0, t=(0, 0, 0), start=0):
        c, si = math.cos(math.radians(yaw)), math.sin(math.radians(yaw))
        for k in range(start, len(s.P)):
            x, y, z = s.P[k]; s.P[k] = (c * x + si * z + t[0], y + t[1], -si * x + c * z + t[2])
            x, y, z = s.N[k]; s.N[k] = (c * x + si * z, y, -si * x + c * z)
class Obj:
    def __init__(s, name): s.name, s.parts = name, {}
    def m(s, mat): return s.parts.setdefault(mat, Mesh())
    def tf(s, yaw, t, marks=None):
        for mat, me in s.parts.items(): me.tf(yaw, t, (marks or {}).get(mat, 0))
    def marks(s): return {k: len(v.P) for k, v in s.parts.items()}

def nrm(v): v = np.asarray(v, float); return tuple(v / (np.linalg.norm(v) + 1e-12))
def quad(me, a, b, c, d, us=1.0, uv=None):
    """a-b-c-d ngược chiều kim đồng hồ nhìn từ phía mặt; UV theo kích thước thật / us (m)"""
    a, b, c, d = map(np.asarray, (a, b, c, d)); n = nrm(np.cross(b - a, d - a))
    if uv is None: w = np.linalg.norm(b - a) / us; h = np.linalg.norm(d - a) / us; uv = [(0, h), (w, h), (w, 0), (0, 0)]
    me.add([tuple(a), tuple(b), tuple(c), tuple(d)], [n] * 4, uv, [0, 1, 2, 0, 2, 3])
def tri(me, a, b, c, us=1.0):
    a, b, c = map(np.asarray, (a, b, c)); n = nrm(np.cross(b - a, c - a)); e = (b - a); L1 = np.linalg.norm(e); ex = e / L1; ey = np.cross(n, ex)
    uv = [(float((p - a) @ ex) / us, -float((p - a) @ ey) / us) for p in (a, b, c)]
    me.add([tuple(a), tuple(b), tuple(c)], [n] * 3, uv, [0, 1, 2])
def box(me, cx, cy, cz, w, h, d, us=1.0, top=True, bottom=False):
    x0, x1, y0, y1, z0, z1 = cx - w / 2, cx + w / 2, cy, cy + h, cz - d / 2, cz + d / 2
    quad(me, (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1), us)   # trước +Z
    quad(me, (x1, y0, z0), (x0, y0, z0), (x0, y1, z0), (x1, y1, z0), us)   # sau
    quad(me, (x1, y0, z1), (x1, y0, z0), (x1, y1, z0), (x1, y1, z1), us)   # phải
    quad(me, (x0, y0, z0), (x0, y0, z1), (x0, y1, z1), (x0, y1, z0), us)   # trái
    if top: quad(me, (x0, y1, z1), (x1, y1, z1), (x1, y1, z0), (x0, y1, z0), us)
    if bottom: quad(me, (x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1), us)
def seg_box(me, p0, p1, y, h, th, us=1.0):
    """hộp dọc đoạn p0→p1 (mặt phẳng XZ) cao h, dày th, đáy ở y (có thể là (y0,y1) cho 2 đầu)"""
    p0, p1 = np.array(p0, float), np.array(p1, float); L_ = np.linalg.norm(p1 - p0); yaw = math.degrees(math.atan2(-(p1[1] - p0[1]), p1[0] - p0[0]))
    k = len(me.P); y0, y1 = (y, y) if np.isscalar(y) else y
    box(me, 0, 0, 0, L_, h, th, us)
    for i in range(k, len(me.P)):
        x, yy, z = me.P[i]; f = (x + L_ / 2) / L_; me.P[i] = (x, yy + y0 + (y1 - y0) * f, z)
    me.tf(yaw, ((p0[0] + p1[0]) / 2, 0, (p0[1] + p1[1]) / 2), k)
def cyl(me, cx, cy, cz, r0, r1, h, seg=8, us=1.0, cap=True):
    P, N, U, I = [], [], [], []
    for i in range(seg + 1):
        a = 2 * math.pi * i / seg; c, s = math.cos(a), math.sin(a); sl = (r0 - r1) / max(h, 1e-6)
        n = nrm((c, sl, s)); P += [(cx + r0 * c, cy, cz + r0 * s), (cx + r1 * c, cy + h, cz + r1 * s)]; N += [n, n]; U += [(i / seg * 2 * math.pi * r0 / us, h / us), (i / seg * 2 * math.pi * r0 / us, 0)]
    for i in range(seg): a = 2 * i; I += [a, a + 1, a + 2, a + 1, a + 3, a + 2]
    me.add(P, N, U, I)
    if cap and r1 > 0:
        k = []; c0 = (cx, cy + h, cz)
        P2 = [c0] + [(cx + r1 * math.cos(2 * math.pi * i / seg), cy + h, cz + r1 * math.sin(2 * math.pi * i / seg)) for i in range(seg)]
        me.add(P2, [(0, 1, 0)] * (seg + 1), [(0.5, 0.5)] + [(0.5 + 0.5 * math.cos(2 * math.pi * i / seg), 0.5 + 0.5 * math.sin(2 * math.pi * i / seg)) for i in range(seg)],
               sum([[0, 1 + (i + 1) % seg, 1 + i] for i in range(seg)], []))
def blob(me, cx, cy, cz, rx, ry, rz, sub=2, jit=0.22, us=1.0, seed=None, flat_bottom=False):
    r = np.random.default_rng(seed); t = (1 + 5 ** 0.5) / 2
    V = [(-1, t, 0), (1, t, 0), (-1, -t, 0), (1, -t, 0), (0, -1, t), (0, 1, t), (0, -1, -t), (0, 1, -t), (t, 0, -1), (t, 0, 1), (-t, 0, -1), (-t, 0, 1)]
    F = [(0, 11, 5), (0, 5, 1), (0, 1, 7), (0, 7, 10), (0, 10, 11), (1, 5, 9), (5, 11, 4), (11, 10, 2), (10, 7, 6), (7, 1, 8), (3, 9, 4), (3, 4, 2), (3, 2, 6), (3, 6, 8), (3, 8, 9), (4, 9, 5), (2, 4, 11), (6, 2, 10), (8, 6, 7), (9, 8, 1)]
    V = [np.array(v, float) / np.linalg.norm(v) for v in V]
    for _ in range(sub):
        cache = {}; F2 = []
        def mid(a, b):
            k = (min(a, b), max(a, b))
            if k not in cache: m = V[a] + V[b]; V.append(m / np.linalg.norm(m)); cache[k] = len(V) - 1
            return cache[k]
        for a, b, c in F: ab, bc, ca = mid(a, b), mid(b, c), mid(c, a); F2 += [(a, ab, ca), (b, bc, ab), (c, ca, bc), (ab, bc, ca)]
        F = F2
    D = 1 + jit * (r.random(len(V)) - 0.5) * 2
    P = []; Nn = []; U = []
    for v, d in zip(V, D):
        y = v[1] * ry * d
        if flat_bottom and y < -ry * 0.25: y = -ry * 0.25
        p = (cx + v[0] * rx * d, cy + y, cz + v[2] * rz * d); P.append(p); Nn.append(nrm((v[0] / rx, v[1] / ry, v[2] / rz)))
        U.append(((math.atan2(v[2], v[0]) / (2 * math.pi) + 0.5) * 2 * math.pi * max(rx, rz) / us, (0.5 - math.asin(max(-1, min(1, v[1]))) / math.pi) * math.pi * ry / us))
    me.add(P, Nn, U, [i for f in F for i in f])
def roof_hip(me, cap, W_, D_, y0, rise, ov, up=0.35, us=1.2, gable=False, thick=0.0):
    """mái: gable=False → mái bốn mái (ridge dọc X); gable=True → mái hai mái + đầu hồi. Góc mái hơi cong vểnh lên (up)."""
    w, d = W_ / 2 + ov, D_ / 2 + ov; rl = max(0.0, w - d) if not gable else w
    yr = y0 + rise
    A0, B0, C0, D0 = (-w, y0 + up, d), (w, y0 + up, d), (w, y0 + up, -d), (-w, y0 + up, -d)
    E0, F0 = (-rl, yr, 0), (rl, yr, 0)
    if gable: A0, B0, C0, D0 = (-w, y0, d), (w, y0, d), (w, y0, -d), (-w, y0, -d)
    # 2 mái lớn (trước/sau) chia 3 dải để giữa võng nhẹ
    def slope(a, b, f, e):
        for k in range(3):
            t0, t1 = k / 3, (k + 1) / 3
            def lp(p, q, t, sag=0.0): return tuple(np.array(p) + (np.array(q) - np.array(p)) * t + np.array([0, -sag * math.sin(math.pi * t), 0]))
            sag = rise * 0.12
            quad(me, lp(a, e, t0, sag), lp(b, f, t0, sag), lp(b, f, t1, sag), lp(a, e, t1, sag), us)
    slope(A0, B0, F0, E0); slope(C0, D0, E0, F0)
    if gable:
        tri(cap, (w * 0.96, y0, d - ov), (w * 0.96, y0, -d + ov), (w * 0.96, yr, 0), us) if False else None
    else:
        quad(me, B0, C0, F0, F0, us) if False else tri(me, B0, C0, F0, us); tri(me, D0, A0, E0, us)
    if thick > 0:   # mép dày (mái tranh)
        for p, q in [(A0, B0), (C0, D0)]:
            p, q = np.array(p), np.array(q); quad(me, tuple(p - [0, thick, 0]), tuple(q - [0, thick, 0]), tuple(q), tuple(p), us)
    # bờ nóc
    L_ = 2 * rl if rl > 0 else 0.4
    k = len(cap.P); box(cap, 0, yr - 0.05, 0, L_ + 0.3, 0.28, 0.32, 0.5)
    if not thick:   # đầu đao hai đầu nóc
        box(cap, -L_ / 2 - 0.1, yr, 0, 0.3, 0.55, 0.3, 0.5); box(cap, L_ / 2 + 0.1, yr, 0, 0.3, 0.55, 0.3, 0.5)
    return yr
def gable_ends(me, W_, D_, y0, rise, us=1.0, ov=0.0):
    w, d = W_ / 2, D_ / 2
    tri(me, (w, y0, d), (w, y0, -d), (w, y0 + rise * 0.97, 0), us); tri(me, (-w, y0, -d), (-w, y0, d), (-w, y0 + rise * 0.97, 0), us)

# ============================================================ địa hình
src = cv2.imread('/home/claude/map25d/work/map_src.png'); MK = np.load('/home/claude/map25d/work/masks.npz')
water_m = MK['water'].astype(np.uint8)
din = cv2.distanceTransform(water_m, cv2.DIST_L2, 5) * 0.11       # m vào trong sông
dout = cv2.distanceTransform(1 - water_m, cv2.DIST_L2, 5) * 0.11
from textures import tnoise
nz = cv2.resize(tnoise(256, ((4, 1), (8, .5), (16, .25)), 31), (IW, IH))
hill = np.clip(1 - np.mgrid[0:IH, 0:IW][0] / 140, 0, 1) ** 2 * 1.4      # mé rừng phía trên cao hơn
Hpx = np.where(water_m > 0, -0.55 - np.minimum(1.3, din * 0.32), np.minimum(1.0, dout * 0.25) * 0.25 + nz * 0.55 + hill)
Hpx = cv2.GaussianBlur(Hpx.astype(np.float32), (0, 0), 2.0)
WATER_Y = -0.32
def hT(X, Z):
    px = X / SX + 672; py = Z / SZ + 378; px = min(IW - 1.001, max(0, px)); py = min(IH - 1.001, max(0, py))
    x0, y0 = int(px), int(py); fx, fy = px - x0, py - y0
    return float(Hpx[y0, x0] * (1 - fx) * (1 - fy) + Hpx[y0, x0 + 1] * fx * (1 - fy) + Hpx[y0 + 1, x0] * (1 - fx) * fy + Hpx[y0 + 1, x0 + 1] * fx * fy)
OBJS = {}
def group(g): return OBJS.setdefault(g, [])
# phẳng hoá nền nhà (san nền)
def flatten(px, py, wpx, dpx, h=None):
    x0, x1, y0, y1 = int(px - wpx / 2 - 6), int(px + wpx / 2 + 6), int(py - dpx / 2 - 6), int(py + dpx / 2 + 6)
    x0, y0 = max(0, x0), max(0, y0); reg = Hpx[y0:y1, x0:x1]
    if reg.size == 0: return
    v = float(np.median(reg)) if h is None else h
    m = np.zeros_like(Hpx); m[y0:y1, x0:x1] = 1; m = cv2.GaussianBlur(m, (0, 0), 4); Hpx[:] = Hpx * (1 - m) + v * m
for (n, px, py, wp, dp, *_r) in HOUSES: flatten(px, py + 6, wp, dp)
flatten(700, 120, 250, 130)   # sân chính điện
flatten(640, 340, 200, 90)    # quảng trường
terr = Obj('DiaHinh')
step = 6; xs = list(range(0, IW + 1, step)); ys = list(range(0, IH + 1, step)); nx = len(xs)
P, Nn, U, I = [], [], [], []
for py in ys:
    for px in xs:
        X, Z = W(px, py); P.append((X, hT(X, Z), Z)); U.append((px / IW, py / IH))
Pa = np.array(P).reshape(len(ys), nx, 3); gx = np.gradient(Pa[..., 1], step * SX, axis=1); gz = np.gradient(Pa[..., 1], step * SZ, axis=0)
for j in range(len(ys)):
    for i in range(nx): Nn.append(nrm((-gx[j, i], 1, -gz[j, i])))
for j in range(len(ys) - 1):
    for i in range(nx - 1): a = j * nx + i; I += [a, a + nx, a + 1, a + 1, a + nx, a + nx + 1]
terr.m('ground').add(P, Nn, U, I); group('DiaHinh').append(terr)
# nước
wobj = Obj('MatNuoc'); me = wobj.m('water'); wst = 12
for py in range(0, IH, wst):
    for px in range(0, IW, wst):
        if water_m[py:py + wst + 1, px:px + wst + 1].max() == 0 and dout[min(IH - 1, py + 6), min(IW - 1, px + 6)] > 0.6: continue
        X0, Z0 = W(px, py); X1, Z1 = W(px + wst, py + wst)
        quad(me, (X0, WATER_Y, Z1), (X1, WATER_Y, Z1), (X1, WATER_Y, Z0), (X0, WATER_Y, Z0), uv=[(X0 / 8, Z1 / 8), (X1 / 8, Z1 / 8), (X1 / 8, Z0 / 8), (X0 / 8, Z0 / 8)])
group('Nuoc').append(wobj)

# ============================================================ nhà cửa
def house(name, px, py, wpx, dpx, roof, yaw, hw):
    o = Obj(name); X, Z = W(px, py + 6); y = hT(X, Z)
    Wd, Dd = max(3.0, L(wpx) - 1.2), max(3.0, dpx * SZ - 1.3)
    if yaw == 90: Wd, Dd = max(3.0, dpx * SZ - 1.2), max(3.0, L(wpx) - 1.2)
    big = name == 'ChinhDien'; pl = 0.75 if big else 0.42
    box(o.m('stone'), 0, -0.6, 0, Wd + (2.4 if big else 0.7), pl + 0.6, Dd + (2.6 if big else 0.7), 1.0)
    thatch = roof.startswith('thatch'); wallmat = 'wood' if thatch else 'plaster'
    box(o.m(wallmat), 0, pl, 0, Wd, hw, Dd, 1.6 if thatch else 2.0)
    for sx in (-1, 1):
        for sz in (-1, 1): box(o.m('wood'), sx * Wd / 2, pl, sz * Dd / 2, 0.3, hw + 0.05, 0.3, 1.0)
    box(o.m('wood'), 0, pl + hw - 0.3, 0, Wd + 0.12, 0.3, Dd + 0.12, 1.0)
    box(o.m('wood'), 0, pl + 0.9, Dd / 2 + 0.02, Wd + 0.1, 0.12, 0.06, 1.0, top=False)   # dầm ngang
    # cửa + cửa sổ mặt trước
    box(o.m('wood_dark'), 0, pl, Dd / 2, 1.3 if not big else 2.2, 2.1, 0.12, 1.0)
    for sx in (-1, 1):
        if Wd > 4.5: box(o.m('wood_dark'), sx * Wd * 0.3, pl + 1.0, Dd / 2, 1.0, 0.9, 0.1, 0.5)
    box(o.m('stone'), 0, -0.3, Dd / 2 + (1.6 if big else 0.55), 2.4 if big else 1.6, pl + 0.3, 0.9 if big else 0.6, 0.8)  # bậc
    if big:   # hiên cột đỏ
        for k in range(6): box(o.m('red'), -Wd / 2 + 0.5 + k * (Wd - 1) / 5, pl, Dd / 2 + 1.0, 0.35, hw + 0.1, 0.35, 1.0)
    rm = {'tile_hip': 'roof_tile', 'tile_gable': 'roof_tile', 'red': 'roof_red', 'thatch': 'thatch', 'thatch_old': 'thatch'}[roof]
    y0 = pl + hw; rise = (0.62 if thatch else 0.48) * Dd / 2 + (0.6 if big else 0.3); ov = 1.4 if big else (0.8 if thatch else 1.0)
    gable = roof != 'tile_hip'
    roof_hip(o.m(rm), o.m('roof_tile' if not thatch else 'thatch'), Wd + (1.4 if big else 0), Dd + (1.6 if big else 0), y0, rise, ov, up=0.0 if thatch else (0.45 if big else 0.3), gable=gable, thick=0.35 if thatch else 0.0)
    if gable: gable_ends(o.m('wood' if thatch else 'plaster'), Wd + (1.4 if big else 0), Dd + (1.6 if big else 0), y0, rise, 1.5, ov)
    if big:   # mái phụ tầng dưới (trùng thiềm)
        roof_hip(o.m('roof_tile'), o.m('roof_tile'), Wd + 2.6, Dd + 3.0, pl + hw * 0.62, 0.9, 0.6, up=0.35, gable=False)
    o.tf(yaw, (X, y, Z))
    group('NhaCua').append(o)
for h in HOUSES: house(*h)
def gate(name, px, py, wpx, roof, yaw):
    o = Obj(name); X, Z = W(px, py); y = hT(X, Z); w = L(wpx) * 0.7
    for sx in (-1, 1): box(o.m('red' if roof == 'red' else 'wood'), sx * w / 2, 0, 0, 0.4, 3.2, 0.4, 1.0)
    box(o.m('wood_dark'), 0, 0, 0, w - 0.4, 2.6, 0.12, 1.0); box(o.m('wood'), 0, 2.9, 0, w + 0.4, 0.35, 0.5, 1.0)
    rm = 'roof_red' if roof == 'red' else 'roof_tile'
    roof_hip(o.m(rm), o.m('roof_tile'), w + 0.2, 1.6, 3.2, 0.9, 0.6, up=0.25, gable=False)
    if roof == 'red': box(o.m('plaster'), 0, 0, -1.4, w + 1.0, 3.0, 2.2, 2.0)
    o.tf(yaw, (X, y, Z)); group('NhaCua').append(o)
for g_ in GATES: gate(*g_)
for (px, py, wpx) in PAIFANG:
    o = Obj('CongChao'); X, Z = W(px, py); y = hT(X, Z); w = L(wpx)
    for k in range(4): box(o.m('stone'), -w / 2 + k * w / 3, 0, 0, 0.55, 4.6 - (0.8 if k in (0, 3) else 0), 0.55, 1.0)
    box(o.m('stone'), 0, 3.8, 0, w + 0.6, 0.5, 0.7, 1.0); box(o.m('stone'), 0, 4.6, 0, w * 0.5, 0.45, 0.6, 1.0)
    roof_hip(o.m('roof_tile'), o.m('roof_tile'), w * 0.55, 0.8, 5.05, 0.7, 0.5, up=0.25); roof_hip(o.m('roof_tile'), o.m('roof_tile'), w + 0.6, 0.8, 4.3, 0.5, 0.35, up=0.2)
    o.tf(-25, (X, y, Z)); group('NhaCua').append(o)
for i, (px, py) in enumerate(TOWERS):
    o = Obj(f'ChoiCanh_{i + 1}'); X, Z = W(px, py); y = hT(X, Z); s = 1.6
    for sx in (-1, 1):
        for sz in (-1, 1): seg_box(o.m('wood'), (sx * s * 1.25, sz * s * 1.25), (sx * s * 0.9, sz * s * 0.9), 0, 6.2, 0.28) if False else cyl(o.m('wood'), sx * s, 0, sz * s, 0.17, 0.13, 7.2, 6, 1.0, False)
    for hgt in (1.8, 3.8):
        seg_box(o.m('wood'), (-s, s), (s, s), (hgt, hgt + 1.6), 0.12, 0.12); seg_box(o.m('wood'), (-s, -s), (s, -s), (hgt + 1.6, hgt), 0.12, 0.12)
    box(o.m('wood'), 0, 5.6, 0, 2 * s + 0.8, 0.25, 2 * s + 0.8, 1.2)
    for sx in (-1, 1): box(o.m('wood'), sx * (s + 0.35), 5.85, 0, 0.12, 0.9, 2 * s + 0.8, 1.0); box(o.m('wood'), 0, 5.85, sx * (s + 0.35), 2 * s + 0.8, 0.9, 0.12, 1.0)
    roof_hip(o.m('thatch'), o.m('thatch'), 0.01, 0.01, 7.2, 1.6, s + 0.8, up=0.0, thick=0.25)
    for k in range(9): box(o.m('wood'), 0, 0.3 + k * 0.6, s + 0.2, 0.9, 0.08, 0.08, 0.5)
    o.tf(0, (X, y, Z)); group('ChoiCanh').append(o)
# tường
wo = Obj('Tuong');
for kind, pts in WALLS:
    for a, b in zip(pts[:-1], pts[1:]):
        pa, pb = W(*a), W(*b); ya, yb = hT(*pa), hT(*pb)
        if kind == 'plaster':
            seg_box(wo.m('plaster'), pa, pb, (ya - 0.3, yb - 0.3), 2.5, 0.45, 2.0)
            v = np.array(pb) - np.array(pa); Ln = np.linalg.norm(v); n = 1
            k = len(wo.m('roof_tile').P); roof_hip(wo.m('roof_tile'), wo.m('roof_tile'), Ln, 0.45, 0, 0.35, 0.28, up=0.0, gable=True)
            yaw = math.degrees(math.atan2(-(pb[1] - pa[1]), pb[0] - pa[0])); me = wo.m('roof_tile')
            for i in range(k, len(me.P)):
                x, yy, z = me.P[i]; f = (x + Ln / 2) / Ln; me.P[i] = (x, yy + (ya + (yb - ya) * f) + 2.2, z)
            me.tf(yaw, ((pa[0] + pb[0]) / 2, 0, (pa[1] + pb[1]) / 2), k)
        else:
            seg_box(wo.m('stone'), pa, pb, (ya - 0.2, yb - 0.2), 1.2, 0.8, 1.0)
group('Tuong').append(wo)
fo = Obj('HangRao')
for pts in FENCES:
    for a, b in zip(pts[:-1], pts[1:]):
        pa, pb = np.array(W(*a)), np.array(W(*b)); Ln = np.linalg.norm(pb - pa); n = max(1, int(Ln / 1.6))
        for k in range(n + 1):
            p = pa + (pb - pa) * k / n; box(fo.m('wood'), p[0], hT(*p) - 0.2, p[1], 0.14, 1.45, 0.14, 1.0)
        for hh in (0.45, 0.95): seg_box(fo.m('wood'), pa, pb, (hT(*pa) + hh, hT(*pb) + hh), 0.1, 0.07, 1.0)
group('HangRao').append(fo)
# cầu
for i, (kind, a, b, wpx) in enumerate(BRIDGES):
    o = Obj(f'Cau_{i + 1}'); pa, pb = np.array(W(*a)), np.array(W(*b)); v = pb - pa; Ln = np.linalg.norm(v); w = L(wpx)
    yaw = math.degrees(math.atan2(-v[1], v[0])); ya, yb = max(hT(*pa), WATER_Y + 0.3), max(hT(*pb), WATER_Y + 0.3)
    rise = 0.8 if kind == 'wood' else 1.8; n = 10
    for k in range(n):
        t0, t1 = k / n, (k + 1) / n; h0 = ya + (yb - ya) * t0 + rise * math.sin(math.pi * t0); h1 = ya + (yb - ya) * t1 + rise * math.sin(math.pi * t1)
        x0, x1 = -Ln / 2 + Ln * t0, -Ln / 2 + Ln * t1
        mat = 'wood' if kind == 'wood' else 'stone'
        seg_box(o.m(mat), (x0, 0), (x1, 0), (h0 - 0.25, h1 - 0.25), 0.3 if kind == 'wood' else 0.6, w, 1.0)
        for sz in (-1, 1):
            if kind == 'wood':
                box(o.m('wood'), x0, h0 - 0.1, sz * (w / 2 - 0.1), 0.12, 1.1, 0.12, 1.0); seg_box(o.m('wood'), (x0, sz * (w / 2 - 0.1)), (x1, sz * (w / 2 - 0.1)), (h0 + 0.85, h1 + 0.85), 0.1, 0.1)
            else: seg_box(o.m('stone'), (x0, sz * (w / 2 - 0.15)), (x1, sz * (w / 2 - 0.15)), (h0, h1), 0.6, 0.3)
    if kind == 'wood':
        for t in (0.3, 0.5, 0.7): cyl(o.m('wood'), -Ln / 2 + Ln * t, WATER_Y - 1.2, 0, 0.18, 0.18, ya + rise * math.sin(math.pi * t) - WATER_Y + 0.9, 6, 1.0, False)
    o.tf(yaw, ((pa[0] + pb[0]) / 2, 0, (pa[1] + pb[1]) / 2)); group('Cau').append(o)
for i, (a, b, wpx) in enumerate(DOCKS):
    o = Obj(f'BenThuyen_{i + 1}'); pa, pb = np.array(W(*a)), np.array(W(*b)); v = pb - pa; Ln = np.linalg.norm(v); w = L(wpx); yaw = math.degrees(math.atan2(-v[1], v[0])); y = WATER_Y + 0.45
    box(o.m('wood'), 0, y, 0, Ln, 0.18, w, 1.2)
    for t in (-0.45, 0, 0.45):
        for sz in (-1, 1): cyl(o.m('wood'), t * Ln, WATER_Y - 1.0, sz * w / 2, 0.12, 0.12, 1.9, 6, 1.0, False)
    o.tf(yaw, ((pa[0] + pb[0]) / 2, 0, (pa[1] + pb[1]) / 2)); group('BenThuyen').append(o)
for i, (px, py, yaw) in enumerate(BOATS):
    o = Obj(f'Thuyen_{i + 1}'); X, Z = W(px, py); me = o.m('wood'); Lb, Wb, Hb = 4.6, 1.3, 0.55
    secs = [(-Lb / 2, 0.15, 0.25), (-Lb / 4, 0.85, 0.05), (0, 1.0, 0.0), (Lb / 4, 0.85, 0.05), (Lb / 2, 0.15, 0.28)]
    for (x0, s0, l0), (x1, s1, l1) in zip(secs[:-1], secs[1:]):
        for sz in (-1, 1):
            a, b = (x0, l0 + Hb, sz * Wb / 2 * s0), (x1, l1 + Hb, sz * Wb / 2 * s1); c, d = (x1, 0, sz * Wb / 4 * s1), (x0, 0, sz * Wb / 4 * s0)
            quad(me, d, c, b, a, 0.8) if sz > 0 else quad(me, c, d, a, b, 0.8)
        quad(me, (x0, 0, -Wb / 4 * s0), (x1, 0, -Wb / 4 * s1), (x1, 0, Wb / 4 * s1), (x0, 0, Wb / 4 * s0), 0.8)
    if i in (0, 3): roof_hip(o.m('thatch'), o.m('thatch'), 1.6, 0.9, 0.9, 0.5, 0.15, up=0.0, gable=True, thick=0.1)
    o.tf(yaw, (X, WATER_Y - 0.12, Z)); group('Thuyen').append(o)
# ruộng, mái che, cờ, hình nhân, giá binh khí, đá, lửa trại, giếng, thùng
po = Obj('DaoCu')
for (px, py, wp, dp, yaw) in FIELDS:
    k = {m: len(v.P) for m, v in po.parts.items()}; X, Z = W(px, py); y = hT(X, Z)
    box(po.m('crops'), X, y - 0.1, Z, L(wp), 0.28, dp * SZ, 6.0)
for (px, py, wp, dp) in AWNINGS:
    X, Z = W(px, py); y = hT(X, Z); w, d = L(wp), dp * SZ
    for sx in (-1, 1):
        for sz in (-1, 1): cyl(po.m('wood'), X + sx * w / 2, y, Z + sz * d / 2, 0.08, 0.08, 2.4 if sz > 0 else 2.9, 5, 1.0, False)
    quad(po.m('cloth_beige'), (X - w / 2 - 0.2, y + 2.3, Z + d / 2 + 0.3), (X + w / 2 + 0.2, y + 2.3, Z + d / 2 + 0.3), (X + w / 2 + 0.2, y + 2.95, Z - d / 2 - 0.2), (X - w / 2 - 0.2, y + 2.95, Z - d / 2 - 0.2), 2.0)
    box(po.m('wood'), X, y, Z, w * 0.8, 0.85, d * 0.5, 1.0)   # sạp hàng
for (px, py) in FLAGS:
    X, Z = W(px, py); y = hT(X, Z); cyl(po.m('wood'), X, y, Z, 0.07, 0.06, 4.2, 5, 1.0, True)
    box(po.m('wood'), X + 0.45, y + 3.95, Z, 1.0, 0.08, 0.08, 1.0)
    quad(po.m('cloth_red'), (X + 0.05, y + 1.9, Z + 0.02), (X + 0.9, y + 1.9, Z + 0.02), (X + 0.9, y + 3.9, Z + 0.02), (X + 0.05, y + 3.9, Z + 0.02), uv=[(0, 1), (1, 1), (1, 0), (0, 0)])
for (px, py) in DUMMIES:
    X, Z = W(px, py); y = hT(X, Z); cyl(po.m('wood'), X, y, Z, 0.08, 0.08, 1.9, 5, 1.0, True); box(po.m('wood'), X, y + 1.35, Z, 1.2, 0.1, 0.1, 1.0)
    cyl(po.m('thatch'), X, y + 0.75, Z, 0.28, 0.25, 0.8, 8, 1.0, True); blob(po.m('thatch'), X, y + 1.85, Z, 0.2, 0.22, 0.2, 1, 0.05, 1.0, 1)
for (px, py) in RACKS:
    X, Z = W(px, py); y = hT(X, Z)
    for sx in (-1, 1): box(po.m('wood'), X + sx * 0.8, y, Z, 0.12, 1.7, 0.12, 1.0)
    for hh in (0.6, 1.3): box(po.m('wood'), X, y + hh, Z, 1.8, 0.1, 0.1, 1.0)
    for k in range(4): box(po.m('wood_dark'), X - 0.55 + k * 0.37, y + 0.05, Z + 0.1, 0.05, 1.6, 0.05, 1.0)
for (px, py, s) in ROCKS:
    X, Z = W(px, py); y = hT(X, Z); r = s * 0.55
    for k in range(int(rng.integers(1, 4))):
        ox, oz = rng.normal(0, r * 0.6, 2); rr = r * rng.uniform(0.6, 1.1)
        blob(po.m('rock'), X + ox, y + rr * 0.25, Z + oz, rr * 1.2, rr * 0.8, rr, 1, 0.3, 1.5, int(rng.integers(1e6)), True)
for (px, py) in CAMPFIRES:
    X, Z = W(px, py); y = hT(X, Z)
    for k in range(8): a = k * math.pi / 4; blob(po.m('rock'), X + math.cos(a) * 0.75, y + 0.05, Z + math.sin(a) * 0.75, 0.22, 0.16, 0.2, 1, 0.2, 1.0, k, True)
    for k in range(4): a = k * math.pi / 2 + 0.4; seg_box(po.m('wood_dark'), (X + math.cos(a) * 0.5, Z + math.sin(a) * 0.5), (X - math.cos(a) * 0.1, Z - math.sin(a) * 0.1), (y + 0.05, y + 0.35), 0.14, 0.14)
for (px, py) in WELLS:
    X, Z = W(px, py); y = hT(X, Z); cyl(po.m('stone'), X, y, Z, 0.9, 0.9, 0.85, 12, 1.0, False); cyl(po.m('water'), X, y + 0.5, Z, 0.75, 0.0, 0.01, 12, 1.0, False)
    for sx in (-1, 1): box(po.m('wood'), X + sx * 0.9, y, Z, 0.14, 2.2, 0.14, 1.0)
    box(po.m('wood'), X, y + 2.0, Z, 2.1, 0.12, 0.12, 1.0); roof_hip(po.m('roof_tile'), po.m('roof_tile'), 2.1, 0.9, 2.2, 0.6, 0.3, gable=True)
for (px, py) in CRATES:
    X, Z = W(px, py); y = hT(X, Z); s = rng.uniform(0.6, 0.9)
    (box(po.m('wood'), X, y, Z, s, s, s, 0.6) if rng.random() < 0.6 else cyl(po.m('wood'), X, y, Z, s * 0.45, s * 0.45, s * 1.1, 8, 0.6, True))
group('DaoCu').append(po)

# ============================================================ cây (rải theo vùng cây cỏ trên ảnh)
g = cv2.cvtColor(src, cv2.COLOR_BGR2GRAY).astype(np.float32); mu = cv2.blur(g, (9, 9)); sd = np.sqrt(np.maximum(cv2.blur(g * g, (9, 9)) - mu * mu, 0))
veg = MK['veg']; excl = np.zeros((IH, IW), np.uint8)
for (n, px, py, wp, dp, *_r) in HOUSES: cv2.rectangle(excl, (int(px - wp / 2 - 18), int(py - dp / 2 - 22)), (int(px + wp / 2 + 18), int(py + dp / 2 + 26)), 1, -1)
for (n, px, py, wp, *_r) in GATES: cv2.rectangle(excl, (int(px - wp / 2), py - 15), (int(px + wp / 2), py + 15), 1, -1)
for kind, pts in WALLS: cv2.polylines(excl, [np.array(pts, np.int32)], False, 1, 12)
for pts in FENCES: cv2.polylines(excl, [np.array(pts, np.int32)], False, 1, 6)
for (px, py) in TOWERS: cv2.circle(excl, (px, py), 26, 1, -1)
for (k, a, b, w) in BRIDGES: cv2.line(excl, a, b, 1, 26)
for (px, py, wp, dp, yaw) in FIELDS: cv2.rectangle(excl, (int(px - wp / 2), int(py - dp / 2)), (int(px + wp / 2), int(py + dp / 2)), 1, -1)
for (px, py, s) in ROCKS: cv2.circle(excl, (px, py), 12, 1, -1)
excl = excl | (MK['dirt'] > 0) | (MK['stone'] > 0) | (water_m > 0)
excl = cv2.dilate(excl.astype(np.uint8), np.ones((9, 9), np.uint8))
dark = cv2.GaussianBlur((g < 95).astype(np.float32), (0, 0), 5)
trees = []
occ = np.zeros((IH, IW), np.uint8)
cand = [(int(x), int(y)) for y in range(4, IH - 4, 7) for x in range(4, IW - 4, 7)]; rng.shuffle(cand)
for (x, y) in cand:
    x += int(rng.integers(-3, 4)); y += int(rng.integers(-3, 4)); x = min(IW - 1, max(0, x)); y = min(IH - 1, max(0, y))
    if not veg[y, x] or excl[y, x] or occ[y, x]: continue
    village = 330 < x < 1110 and 40 < y < 500
    if sd[y, x] < (19 if village else 13) or dark[y, x] < (0.5 if village else 0.25): continue
    if village and rng.random() < 0.45: continue
    near_w = dout[y, x] < 3.5; edge_forest = y < 70 or x < 40 or x > 1300 or y > 735
    kind = 'willow' if near_w and rng.random() < 0.6 else ('bamboo' if edge_forest and rng.random() < 0.45 else 'broad')
    r = int(rng.integers(26, 36)) if kind != 'bamboo' else 18
    cv2.circle(occ, (x, y), r, 1, -1); trees.append((x, y, kind))
print('cây:', len(trees), {k: sum(1 for t in trees if t[2] == k) for k in ('broad', 'willow', 'bamboo')})
# gộp cây theo ô 4×4 để engine cắt khung nhìn (frustum culling) được
chunks = {}
for (x, y, kind) in trees:
    key = (x * 14 // IW, y * 10 // IH)
    o = chunks.get(key) or chunks.setdefault(key, Obj(f'Cay_{key[0]}_{key[1]}'))
    X, Z = W(x, y); Z -= 1.2; yb = hT(X, Z); s = rng.uniform(0.8, 1.25); sd_ = int(rng.integers(1e6))
    if kind == 'broad':
        th = 2.6 * s; cyl(o.m('bark'), X, yb - 0.2, Z, 0.32 * s, 0.22 * s, th + 0.6, 7, 1.0, False)
        lm = 'leaves_dark' if rng.random() < 0.45 else 'leaves'
        for k in range(int(rng.integers(3, 6))):
            ox, oz = rng.normal(0, 0.9 * s, 2); oy = rng.uniform(0, 1.4) * s; rr = rng.uniform(1.2, 1.9) * s
            blob(o.m(lm), X + ox, yb + th + 0.9 * s + oy, Z + oz, rr, rr * 0.8, rr, 1, 0.28, 2.5, sd_ + k)
    elif kind == 'willow':
        th = 2.4 * s; cyl(o.m('bark'), X, yb - 0.2, Z, 0.3 * s, 0.2 * s, th + 0.5, 7, 1.0, False)
        for k in range(3):
            ox, oz = rng.normal(0, 0.7 * s, 2); blob(o.m('leaves_willow'), X + ox, yb + th + 0.6 * s, Z + oz, 1.7 * s, 1.9 * s, 1.7 * s, 1, 0.25, 2.5, sd_ + k)
    else:
        for k in range(int(rng.integers(5, 9))):
            ox, oz = rng.normal(0, 0.6, 2); hh = rng.uniform(5, 8); cyl(o.m('bamboo'), X + ox, yb - 0.2, Z + oz, 0.07, 0.05, hh, 5, 0.6, False)
            blob(o.m('leaves'), X + ox, yb + hh - 0.6, Z + oz, 0.9, 1.4, 0.9, 1, 0.3, 2.0, sd_ + k)
for o in chunks.values(): group('CayCoi').append(o)

# ============================================================ vật liệu
MATS = {   # tên: (texture, normal, roughness, metallic, màu nhân, alpha, 2 mặt)
    'ground': ('ground', 'ground_n', 0.95, 0, (1, 1, 1), 1, False), 'water': ('water', 'water_n', 0.25, 0, (0.55, 0.85, 0.9), 0.75, True),
    'roof_tile': ('roof_tile', 'roof_tile_n', 0.7, 0, (1, 1, 1), 1, True), 'roof_red': ('roof_red', 'roof_red_n', 0.7, 0, (1, 1, 1), 1, True),
    'thatch': ('thatch', 'thatch_n', 0.95, 0, (1, 1, 1), 1, True), 'wood': ('wood', 'wood_n', 0.85, 0, (1, 1, 1), 1, True), 'wood_dark': ('wood', 'wood_n', 0.85, 0, (0.45, 0.38, 0.34), 1, True),
    'red': ('wood', 'wood_n', 0.6, 0, (0.95, 0.35, 0.28), 1, False), 'plaster': ('plaster', 'plaster_n', 0.95, 0, (1, 1, 1), 1, True), 'stone': ('stone', 'stone_n', 0.9, 0, (1, 1, 1), 1, False),
    'rock': ('stone', 'stone_n', 0.9, 0, (0.95, 0.95, 0.9), 1, False), 'leaves': ('leaves', 'leaves_n', 0.9, 0, (1, 1, 1), 1, False), 'leaves_dark': ('leaves_dark', 'leaves_dark_n', 0.9, 0, (1, 1, 1), 1, False),
    'leaves_willow': ('leaves_willow', 'leaves_willow_n', 0.9, 0, (1, 1, 1), 1, False), 'bark': ('bark', 'bark_n', 0.95, 0, (1, 1, 1), 1, False), 'bamboo': ('bark', 'bark_n', 0.6, 0, (0.75, 1.05, 0.55), 1, False),
    'cloth_red': ('cloth_red', 'cloth_red_n', 0.9, 0, (1, 1, 1), 1, True), 'cloth_beige': ('cloth_beige', 'cloth_beige_n', 0.9, 0, (1, 1, 1), 1, True), 'crops': ('crops', 'crops_n', 0.95, 0, (1, 1, 1), 1, False),
}
def texpath(n): return (A if n.startswith('ground') else TEX) + f'/{n}.jpg'

# ============================================================ xuất GLB
def write_glb(path):
    bin_ = bytearray(); bviews, accs, meshes, nodes, images, textures, materials = [], [], [], [], [], [], []
    def bv(data, target=None):
        while len(bin_) % 4: bin_.append(0)
        o = len(bin_); bin_.extend(data); d = {'buffer': 0, 'byteOffset': o, 'byteLength': len(data)}
        if target: d['target'] = target
        bviews.append(d); return len(bviews) - 1
    def acc(arr, typ, comp, target, mm=False):
        v = bv(arr.tobytes(), target); a = {'bufferView': v, 'componentType': comp, 'count': len(arr), 'type': typ}
        if mm: a['min'] = arr.min(0).tolist(); a['max'] = arr.max(0).tolist()
        accs.append(a); return len(accs) - 1
    img_idx = {}
    def image(n):
        if n not in img_idx: v = bv(open(texpath(n), 'rb').read()); images.append({'bufferView': v, 'mimeType': 'image/jpeg', 'name': n}); textures.append({'source': len(images) - 1, 'sampler': 0}); img_idx[n] = len(textures) - 1
        return img_idx[n]
    mat_idx = {}
    def material(m):
        if m not in mat_idx:
            t, tn, r, me_, c, al, ds = MATS[m]
            d = {'name': m, 'pbrMetallicRoughness': {'baseColorTexture': {'index': image(t)}, 'baseColorFactor': [*c, al], 'metallicFactor': me_, 'roughnessFactor': r}, 'normalTexture': {'index': image(tn)}, 'doubleSided': ds}
            if al < 1: d['alphaMode'] = 'BLEND'
            materials.append(d); mat_idx[m] = len(materials) - 1
        return mat_idx[m]
    root_children = []
    for gname, objs in OBJS.items():
        kids = []
        for o in objs:
            prims = []
            for m, me in o.parts.items():
                if not me.I: continue
                P = np.array(me.P, np.float32); Nn = np.array(me.N, np.float32); U = np.array(me.U, np.float32); I = np.array(me.I, np.uint32)
                prims.append({'attributes': {'POSITION': acc(P, 'VEC3', 5126, 34962, True), 'NORMAL': acc(Nn, 'VEC3', 5126, 34962), 'TEXCOORD_0': acc(U, 'VEC2', 5126, 34962)}, 'indices': acc(I, 'SCALAR', 5125, 34963), 'material': material(m)})
            if not prims: continue
            meshes.append({'name': o.name, 'primitives': prims}); nodes.append({'name': o.name, 'mesh': len(meshes) - 1}); kids.append(len(nodes) - 1)
        nodes.append({'name': gname, 'children': kids}); root_children.append(len(nodes) - 1)
    nodes.append({'name': 'LangVoLam3D', 'children': root_children})
    gl = {'asset': {'version': '2.0', 'generator': 'map3d gen.py'}, 'scene': 0, 'scenes': [{'nodes': [len(nodes) - 1]}], 'nodes': nodes, 'meshes': meshes, 'accessors': accs, 'bufferViews': bviews,
          'buffers': [{'byteLength': len(bin_)}], 'materials': materials, 'textures': textures, 'images': images, 'samplers': [{'magFilter': 9729, 'minFilter': 9987, 'wrapS': 10497, 'wrapT': 10497}]}
    js = json.dumps(gl, separators=(',', ':')).encode(); js += b' ' * ((4 - len(js) % 4) % 4)
    while len(bin_) % 4: bin_.append(0)
    out = struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(bin_)) + struct.pack('<II', len(js), 0x4E4F534A) + js + struct.pack('<II', len(bin_), 0x004E4942) + bytes(bin_)
    open(path, 'wb').write(out); return len(out)

# ============================================================ xuất FBX
def write_fbx(path):
    from fbxw import Scene
    sc = Scene('LangVoLam3D'); root = sc.null('LangVoLam3D'); mats = {}
    for gname, objs in OBJS.items():
        gid = sc.null(gname, parent=root)
        for o in objs:
            parts = [(m, me) for m, me in o.parts.items() if me.I]
            if not parts: continue
            par = sc.null(o.name, parent=gid) if len(parts) > 1 else gid
            for m, me in parts:
                if m not in mats:
                    t, tn, r, me_, c, al, ds = MATS[m]
                    mats[m] = sc.material(('M_' + m + ('_alpha' if al < 1 else '')), diffuse=texpath(t), normal=texpath(tn), color=c, rough=r, blend='alpha' if al < 1 else 'opaque')
                P = [v for p in me.P for v in p]; Nn = [v for n in me.N for v in n]; U = [v for (u, w) in me.U for v in (u, 1 - w)]
                g = sc.geometry(o.name + '_' + m, P, Nn, U, me.I)
                sc.mesh(o.name + ('_' + m if len(parts) > 1 else ''), g, mats[m], parent=par)
    return sc.write(path)

if __name__ == '__main__':
    os.makedirs(ROOT + '/out', exist_ok=True)
    nv = sum(len(me.P) for objs in OBJS.values() for o in objs for me in o.parts.values()); nt = sum(len(me.I) // 3 for objs in OBJS.values() for o in objs for me in o.parts.values())
    print('đối tượng', sum(len(v) for v in OBJS.values()), 'đỉnh', nv, 'tam giác', nt)
    print('glb', write_glb('/home/claude/mvl/assets/map/LangVoLam3D.glb'))
    json.dump({'water_y': WATER_Y, 'size_m': [IW * SX, IH * SZ], 'px_to_world': 'X=(px-672)*0.1, Z=(py-378)*0.13'}, open(ROOT + '/out/map_info.json', 'w'))
