// Lõi thế giới 3D Mộng Võ Lâm (Galacean 1.6): bản đồ, lưới đi, nhân vật, quái, chiến đấu, camera, điều khiển, lớp HUD nổi.
// Dùng chung cho gameplay.html (làng), pho-ban.html và loi-dai.html (đấu trường dựng bằng code).
import * as G from "@galacean/engine";
import { applyLook } from "./looks.js";
import { VLVfx, SECT as VSECT } from "./vfx/vl-vfx.js";
VSECT.magiao ||= { ...VSECT.thiennhan, id: "magiao", name: "Ma Giáo" };
VSECT.tieudao ||= { ...VSECT.vodang, id: "tieudao", name: "Tiêu Dao", colors: { core: "#f2fffa", main: "#7ff0d0", edge: "#1fa886" }, motif: "taiji", buff: "taiji" };
import { SECT, SECT_BUFF, SECT_DEBUFF, skillInfo, MOBS, fmtDmg, heMul, HE_KHAC, HE_LIST } from "./data.js";
import { quality, FpsGovernor, readSettings, PRESETS, setRuntimeQuality } from "./perf.js";
import { CityModules } from "./city-modules.js";
const { Vector3, Vector2, Color } = G;
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const angDiff = (a, b) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; };

/* ============================================================ MODEL
   scale: hệ số để chiều cao = 1 m (đo bằng Chrome); yaw: bù hướng mặt (độ); anims: tên clip */
export const MODELS = {
  hero: { url: "assets/char/hero.glb", h0: 1.8, anims: { idle: "Idle", walk: "Walk", run: "Run", atk: ["Attack"], dead: "Dead" }, combo: ["AttackComboVer2", "AttackCombo2Ver3", "AttackDownward"] },
  quai: { url: "assets/char/quai.glb", h0: 1.0, anims: { idle: "Idle", walk: "Walk", run: "Run", atk: ["Attack_Slash", "Attack_Punch"], dead: "Death", hit: "Hit", cast: "Cast", taunt: "Taunt", jump: "Jump" }, combo: ["Kick", "Attack_Slash"] },
  hoathuong: { url: "assets/char/hoathuong2.glb", h0: 2.0, anims: { idle: "Idle", walk: "Walk", run: "Run", atk: ["Attack"] }, combo: ["ToanPhongCuoc_FBX"] },
  kiemkhach: { url: "assets/char/kiemkhach.glb", h0: 2.0, anims: { idle: "Idle_FBX", walk: "Walk", run: "Run_FBX", atk: ["DocCoCuuKiem_FBX"] }, combo: ["DocCoCuuKiem_FBX"] },
  vosu: { url: "assets/char/vosu.glb", h0: 2.0, anims: { idle: "Idle", walk: "Walk", run: "Run", atk: ["ToanPhongCuoc_FBX"] }, combo: ["ToanPhongCuoc_FBX"] },
  // quái/boss mới (rig từ các bản trước của dự án): có chuỗi combo riêng
  monster1: { url: "assets/char/monster1.glb", h0: 1.471, anims: { idle: "Idle", walk: "Walk", run: "Run", atk: ["Attack"] }, combo: ["Combo1_LienHoanQuyen", "Combo2_CuocPhapLienHoan", "Combo3_PhanDon", "Combo4_BaoQuyen", "Combo5_LaHanQuyen"] },
  naraka: { url: "assets/char/naraka.glb", h0: 1.967, y0: -0.134, anims: { idle: "Idle", walk: "Walk", run: "Run", atk: ["Attack"] }, combo: ["Combo1_LienHoanQuyen", "Combo2_CuocPhapLienHoan", "Combo3_PhanDon", "Combo4_BaoQuyen", "Combo5_LaHanQuyen"] },
  ngua: { url: "assets/char/ngua.glb", h0: 1.8, y0: -0.9, anims: { idle: "Idle", walk: "Walk", run: "Run", atk: ["Attack"] }, combo: ["Combo1_ChomDaLienHoan", "Combo2_DaHauKep", "Combo3_ChomDapDaHau", "Combo4_SungDamLienTiep", "Combo5_CuongNo"] }
};

/* ============================================================ LƯỚI ĐI */
export class NavGrid {
  constructor(j) {
    Object.assign(this, { cs: j.cs, x0: j.x0, z0: j.z0, nx: j.nx, nz: j.nz });
    const b64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
    this.H = new Int16Array(b64(j.h).buffer); const wb = b64(j.w); this.W = new Uint8Array(this.nx * this.nz);
    for (let i = 0; i < this.W.length; i++) this.W[i] = (wb[i >> 3] >> (7 - (i & 7))) & 1;
    this.minX = this.x0; this.maxX = this.x0 + (this.nx - 1) * this.cs; this.minZ = this.z0; this.maxZ = this.z0 + (this.nz - 1) * this.cs;
  }
  ci(x) { return Math.round((x - this.x0) / this.cs); } cj(z) { return Math.round((z - this.z0) / this.cs); }
  okC(i, j) { return i >= 0 && j >= 0 && i < this.nx && j < this.nz && this.W[j * this.nx + i] === 1; }
  ok(x, z) { return this.okC(this.ci(x), this.cj(z)); }
  h(x, z) {
    const fx = clamp((x - this.x0) / this.cs, 0, this.nx - 1.001), fz = clamp((z - this.z0) / this.cs, 0, this.nz - 1.001), i = fx | 0, j = fz | 0, u = fx - i, v = fz - j, n = this.nx, H = this.H;
    return (H[j * n + i] * (1 - u) * (1 - v) + H[j * n + i + 1] * u * (1 - v) + H[(j + 1) * n + i] * (1 - u) * v + H[(j + 1) * n + i + 1] * u * v) / 100;
  }
  nearest(x, z, maxR = 40) {
    const i0 = this.ci(x), j0 = this.cj(z); if (this.okC(i0, j0)) return { x, z };
    for (let r = 1; r < maxR; r++) for (let k = -r; k <= r; k++) for (const [i, j] of [[i0 + k, j0 - r], [i0 + k, j0 + r], [i0 - r, j0 + k], [i0 + r, j0 + k]])
      if (this.okC(i, j)) return { x: this.x0 + i * this.cs, z: this.z0 + j * this.cs };
    return null;
  }
  los(ax, az, bx, bz) { const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / (this.cs * 0.2)); for (let k = 1; k <= n; k++) { const t = k / n; if (!this.ok(lerp(ax, bx, t), lerp(az, bz, t))) return false; } return true; }
  randomNear(x, z, r) { for (let k = 0; k < 30; k++) { const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * r, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d; if (this.ok(px, pz)) return { x: px, z: pz }; } return this.nearest(x, z); }
  /** A* 8 hướng, không cắt góc; trả mảng điểm đã làm mượt (string pulling) */
  path(ax, az, bx, bz, maxNodes = 60000, grid = false) {
    const e = this.nearest(bx, bz); if (!e) return null; bx = e.x; bz = e.z;
    if (!grid && this.los(ax, az, bx, bz)) return [{ x: bx, z: bz }];
    const s0 = this.nearest(ax, az); if (!s0) return null;
    const n = this.nx, si = this.ci(s0.x), sj = this.cj(s0.z), ti = this.ci(bx), tj = this.cj(bz), N = n * this.nz;
    const g = (this._g ||= new Float32Array(N)), par = (this._p ||= new Int32Array(N)), mark = (this._m ||= new Uint32Array(N)); this._gen = (this._gen || 0) + 1; const gen = this._gen;
    const heap = [], push = (f, id) => { heap.push([f, id]); let c = heap.length - 1; while (c > 0) { const p = (c - 1) >> 1; if (heap[p][0] <= heap[c][0]) break; [heap[p], heap[c]] = [heap[c], heap[p]]; c = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let c = 0; for (;;) { const l = 2 * c + 1, r = l + 1; let m = c; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === c) break; [heap[m], heap[c]] = [heap[c], heap[m]]; c = m; } } return top; };
    const hfn = (i, j) => { const dx = Math.abs(i - ti), dz = Math.abs(j - tj); return dx + dz + (1.4142 - 2) * Math.min(dx, dz); };
    const s = sj * n + si; g[s] = 0; par[s] = -1; mark[s] = gen; push(hfn(si, sj), s); let found = -1, cnt = 0;
    const D8 = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.4142], [1, -1, 1.4142], [-1, 1, 1.4142], [-1, -1, 1.4142]];
    while (heap.length && cnt++ < maxNodes) {
      const [, id] = pop(), i = id % n, j = (id / n) | 0; if (i === ti && j === tj) { found = id; break; }
      for (const [di, dj, c] of D8) {
        const a = i + di, b = j + dj; if (!this.okC(a, b)) continue; if (di && dj && (!this.okC(i + di, j) || !this.okC(i, j + dj))) continue;
        const nid = b * n + a, ng = g[id] + c; if (mark[nid] === gen && g[nid] <= ng) continue;
        mark[nid] = gen; g[nid] = ng; par[nid] = id; push(ng + hfn(a, b) * 1.05, nid);
      }
    }
    if (found < 0) return null;
    const raw = []; for (let id = found; id >= 0; id = par[id]) raw.push({ x: this.x0 + (id % n) * this.cs, z: this.z0 + ((id / n) | 0) * this.cs });
    raw.reverse(); raw[raw.length - 1] = { x: bx, z: bz };
    if (grid) return raw.filter((_, i) => i % 2 === 1 || i === raw.length - 1);
    const out = []; let cx = ax, cz = az, k = 0;
    while (k < raw.length) { let far = k; for (let m = Math.min(raw.length - 1, k + 48); m > k; m--) if (this.los(cx, cz, raw[m].x, raw[m].z)) { far = m; break; } out.push(raw[far]); cx = raw[far].x; cz = raw[far].z; k = far + 1; }
    return out;
  }
}
/** đấu trường tròn phẳng */
export class CircleNav {
  constructor(R) { this.R = R; this.minX = this.minZ = -R; this.maxX = this.maxZ = R; }
  ok(x, z) { return x * x + z * z < this.R * this.R; } h() { return 0; }
  nearest(x, z) { const d = Math.hypot(x, z), m = this.R - 0.3; return d < m ? { x, z } : { x: x / d * m, z: z / d * m }; }
  los() { return true; } path(ax, az, bx, bz) { return [this.nearest(bx, bz)]; }
  randomNear(x, z, r) { for (let k = 0; k < 20; k++) { const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * r, p = { x: x + Math.cos(a) * d, z: z + Math.sin(a) * d }; if (this.ok(p.x, p.z)) return p; } return this.nearest(x, z); }
}

/** đoạn thẳng A→B có cắt hộp [mn,mx] không (slab) */
function segBox(A, B, mn, mx) { let t0 = 0, t1 = 1; const lo = [mn.x, mn.y, mn.z], hi = [mx.x, mx.y, mx.z];
  for (let k = 0; k < 3; k++) { const d = B[k] - A[k]; if (Math.abs(d) < 1e-6) { if (A[k] < lo[k] || A[k] > hi[k]) return false; continue; }
    let a = (lo[k] - A[k]) / d, b = (hi[k] - A[k]) / d; if (a > b) [a, b] = [b, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, b); if (t0 > t1) return false; } return true; }
const nearTree = () => true;

/* ============================================================ ACTOR */
let AID = 0;
export class Actor {
  constructor(w, o) {
    this.w = w; this.id = ++AID; Object.assign(this, { team: "m", name: "", lv: 1, h: 1.6, speed: 3, range: 2, crit: 0.05, atkCd: 1.5, yaw: 0, title: "" }, o);
    this.maxHp ??= this.hp; this.maxMp ??= this.mp ?? 0; this.hp ??= this.maxHp; this.mp ??= this.maxMp;
    this.e = w.actorRoot.createChild((this.team || "a") + "_" + this.id);
    this.cd = {}; this.buffs = {}; this.debuffs = {}; this.path = null; this.state = "idle"; this.lock = 0; this.dead = false; this.anim = null;
    // v1.7: hệ ngũ hành (phái → hệ; quái suy từ fxSect hoặc băm tên) + khiên hấp thụ
    this.he ||= SECT[this.sect]?.he || SECT[this.fxSect]?.he || HE_LIST[[...String(this.mobId || this.name || "x")].reduce((a, c) => a + c.charCodeAt(0), 0) % 5];
    this.shield = this.shield || 0;
    this.home = { x: this.x, z: this.z };
    this.setPos(this.x, this.z);
  }
  attachModel(inst, def) {
    this.mdef = def; this.model = inst; this.e.addChild(inst);
    const s = this.h / def.h0; inst.transform.setScale(s, s, s); inst.transform.setRotation(0, def.yaw || 0, 0); if (def.y0) inst.transform.setPosition(0, -def.y0 * s, 0); this.baseY = def.y0 ? -def.y0 * s : 0;
    this.animator = inst.getComponent(G.Animator) || inst.getComponentsIncludeChildren(G.Animator, [])[0];
    this.renderers = inst.getComponentsIncludeChildren(G.SkinnedMeshRenderer, []).concat(inst.getComponentsIncludeChildren(G.MeshRenderer, []).filter((r) => !(r instanceof G.SkinnedMeshRenderer)));
    for (const r of this.renderers) { r.castShadows = this.w.q.shadow; r.receiveShadows = true; }
    if (this.tint || this.flash !== false) {
      this.mats = [];
      for (const r of this.renderers) for (let i = 0; i < r.getMaterials().length; i++) {
        const m = r.getMaterials()[i].clone(); if (this.tint && m.baseColor) m.baseColor.set(m.baseColor.r * this.tint[0], m.baseColor.g * this.tint[1], m.baseColor.b * this.tint[2], m.baseColor.a);
        r.setMaterial(i, m); this.mats.push(m);
      }
    }
    this.play("idle");
  }
  /** v2.2.3 lazy: gỡ model khỏi entity (giải phóng skinned mesh), giữ vỏ actor/HUD để gắn lại khi gần */
  detachModel() {
    if (!this.model) return;
    try { this.model.destroy(); } catch {}
    this.model = null; this.animator = null; this.renderers = []; this.mats = null;
    this.anim = null; this.animStarted = false;
    if (this.ui) this.ui.style.display = "none";
  }
  clip(k) { const a = this.mdef?.anims[k]; return Array.isArray(a) ? a[Math.floor(Math.random() * a.length)] : a; }
  play(key, { speed = 1, fade = 0.15, force = false, name = null } = {}) {
    if (!this.animator) return 0; const nm = name || this.clip(key); if (!nm) return 0;
    if (!force && this.anim === nm && this.animator.speed === speed) return this.clipLen(nm) / speed;
    this.anim = nm; this.animator.speed = speed;
    try { if (fade > 0 && this.animStarted) this.animator.crossFade(nm, fade); else this.animator.play(nm); this.animStarted = true; } catch (e) { console.warn(e); }
    return this.clipLen(nm) / speed;
  }
  clipLen(nm) { const st = this.animator?.findAnimatorState(nm); return st?.clip ? st.clip.length : 1; }
  setPos(x, z) { this.x = x; this.z = z; this.y = this.w.nav ? this.w.nav.h(x, z) : 0; this.e.transform.setPosition(x, this.y, z); }
  face(yaw, inst = false) { this.yaw = inst ? yaw : this.yaw + angDiff(this.yaw, yaw) * 0.35; this.e.transform.setRotation(0, this.yaw * 57.2958, 0); }
  faceTo(o, inst = true) { this.face(Math.atan2(o.x - this.x, o.z - this.z), inst); }
  dist(o) { return Math.hypot(o.x - this.x, o.z - this.z); }
  get alive() { return !this.dead; }
  stat(k) { let v = this[k]; for (const b of Object.values(this.buffs)) if (b[k]) v *= 1 + b[k]; if (k === "speed" && this.debuffs.lamcham) v *= 0.5; return v; }
  hitFlash() { if (!this.mats) return; this._flash = 0.18; }
  update(dt) {
    if (this._flash > 0) { this._flash -= dt; const k = Math.max(0, this._flash) / 0.18; for (const m of this.mats) if (m.emissiveColor) m.emissiveColor.set(0.9 * k, 0.25 * k, 0.15 * k, 1); }
    for (const k in this.buffs) { const b = this.buffs[k]; if ((b.t -= dt) <= 0) { b.fx?.stop?.(); delete this.buffs[k]; } }
    for (const k in this.debuffs) { const b = this.debuffs[k];
      if (b.dot && !this.dead) { b.acc = (b.acc || 0) + dt; if (b.acc >= 1) { b.acc -= 1; this.w.damage(b.src, this, 0, { fixed: b.dot, noFx: true, color: "#9cf06a" }); } }
      if ((b.t -= dt) <= 0) { b.fx?.stop?.(); delete this.debuffs[k]; }
    }
    for (const k in this.cd) this.cd[k] = Math.max(0, this.cd[k] - dt);
    if (this.lock > 0) this.lock -= dt;
  }
  moveAlong(dt, run = true) {
    if (!this.path?.length) return false;
    const p = this.path[0], dx = p.x - this.x, dz = p.z - this.z, d = Math.hypot(dx, dz), sp = this.stat("speed") * (run ? 1 : 0.4) * dt;
    if (d < Math.max(0.15, sp)) { this.setPos(p.x, p.z); this.path.shift(); if (!this.path.length) return false; }
    else { const nav = this.w.nav, ux = dx / d * sp, uz = dz / d * sp, nx = this.x + ux, nz = this.z + uz;
      if (nav.ok(nx, nz) || !nav.ok(this.x, this.z)) this.setPos(nx, nz);
      else if (Math.abs(ux) > 0.02 && nav.ok(this.x + Math.sign(ux) * sp, this.z)) this.setPos(this.x + Math.sign(ux) * sp, this.z);
      else if (Math.abs(uz) > 0.02 && nav.ok(this.x, this.z + Math.sign(uz) * sp)) this.setPos(this.x, this.z + Math.sign(uz) * sp);
      else { const goal = this.path[this.path.length - 1]; this.path = (this._stuck = (this._stuck || 0) + 1) < 4 ? nav.path(this.x, this.z, goal.x, goal.z, 60000, true) : null; if (!this.path) { this._stuck = 0; return false; } }
      this.face(Math.atan2(dx, dz)); }
    this.play(run ? "run" : "walk"); return true;
  }
  /** di chuyển theo vector (joystick) có trượt dọc tường */
  moveDir(dx, dz, dt) {
    const sp = this.stat("speed") * dt, nav = this.w.nav, nx = this.x + dx * sp, nz = this.z + dz * sp;
    if (nav.ok(nx, nz)) this.setPos(nx, nz); else if (nav.ok(nx, this.z)) this.setPos(nx, this.z); else if (nav.ok(this.x, nz)) this.setPos(this.x, nz);
    this.face(Math.atan2(dx, dz)); this.play("run");
  }
  destroy() { this.ui?.remove(); this.e.destroy(); this.dead = true; this.gone = true; }
}

/* ============================================================ THẾ GIỚI */
export class World {
  static async create(o) { const w = new World(); await w.init(o); return w; }
  async init(o) {
    this.o = o; this.cv = document.getElementById(o.canvas || "c"); this.ov = document.getElementById(o.overlay || "ov");
    this.q = quality(); this.qCap = o.dpr || 1.5;
    // v2.1.2 chống đen màn hình (điện thoại thật Mali-G57): canvas nền trời, không alpha đen;
    // mất WebGL context (GPU hết bộ nhớ khi đông người/model) thì tự tải lại 1 lần ở mức nhẹ hơn.
    this.cv.style.background = o.alpha ? "transparent" : "linear-gradient(#8fb6cc,#c8d8c8)";
    // v2.2 (user chốt): mất context thì KHÔNG hiện chữ/bảng khôi phục — giữ nền sáng
    // và tự tải lại im lặng, người chơi chỉ thấy map hiện lại luôn. Tối đa 2 lần,
    // lần vào lại giữ nguyên vị trí (mvl_city_pos_v1), không reset về điểm xuất phát.
    this.cv.addEventListener("webglcontextlost", (e) => { e.preventDefault();
      try { this.onContextLost?.(); } catch {} // v2.2.3: lưu vị trí ngay khi mất context, reload giữ nguyên chỗ
      try { const n = +(sessionStorage.getItem("mvl_ctxlost") || 0);
        if (n < 2) { sessionStorage.setItem("mvl_ctxlost", String(n + 1)); sessionStorage.setItem("mvl_ctxlost_t", String(Date.now()));
          this.cv.style.background = "linear-gradient(#8fb6cc,#c8d8c8)";
          if (this.cv.parentElement) this.cv.parentElement.style.background = "linear-gradient(#8fb6cc,#c8d8c8)";
          setTimeout(() => location.reload(), 150); } } catch {} });
    this.cv.addEventListener("webglcontextrestored", () => { try { location.reload(); } catch {} });
    this.engine = await G.WebGLEngine.create({ canvas: this.cv, graphicDeviceOptions: { antialias: this.q.aa, alpha: o.alpha === true, premultipliedAlpha: false, powerPreference: "default" } });
    this.dpr = Math.min(this.qCap, this.q.dpr, devicePixelRatio || 1); this.engine.canvas.resizeByClientSize(this.dpr);
    try { this.engine.targetFrameRate = this.q.fpsCap || 60; } catch {} // v2.2.3 Thấp khóa 30 FPS tránh nóng máy yếu
    // v2.1.1 chống map lúc hiện lúc mất: thanh địa chỉ điện thoại ẩn/hiện + layout dựng dần làm canvas
    // đổi kích thước liên tục; mỗi lần đổi buffer là một khung hình trống/dựng lại. Gộp mọi lần đổi
    // trong 300ms, chỉ đổi khi kích thước đã ổn định và lệch thật > 2px.
    this._resizeT = null;
    const queueResize = () => { clearTimeout(this._resizeT); this._resizeT = setTimeout(() => {
      const cw = this.cv.clientWidth, ch = this.cv.clientHeight;
      if (cw && ch && (Math.abs(cw * this.dpr - this.cv.width) > 2 || Math.abs(ch * this.dpr - this.cv.height) > 2))
        this.engine.canvas.resizeByClientSize(this.dpr); }, 300); };
    addEventListener("resize", queueResize);
    // v1.8.1 sửa hình nhân vật bị lệch/bẹp: canvas trong khung flex được đo khi bảng dưới chưa dựng
    // xong → buffer lệch khung, hình ép dọc. ResizeObserver vẫn theo dõi nhưng qua hàng đợi gộp ở trên.
    if (window.ResizeObserver) new ResizeObserver(queueResize).observe(this.cv);
    const sc = (this.scene = this.engine.sceneManager.activeScene); this.root = sc.createRootEntity("Root");
    sc.background.mode = G.BackgroundMode.SolidColor; sc.background.solidColor.set(...(o.sky || [0.62, 0.76, 0.86]), o.alpha ? 0 : 1); // alpha: trong suốt thấy hiệu ứng nền CSS như cũ; còn lại nền trời sáng không đen
    sc.ambientLight.diffuseSolidColor.set(0.62, 0.64, 0.7, 1); sc.ambientLight.diffuseIntensity = 0.7;
    sc.castShadows = o.shadow !== false && this.q.shadow; sc.shadowResolution = G.ShadowResolution[this.q.shadowRes] ?? G.ShadowResolution.Medium; sc.shadowDistance = this.q.shadowDist; sc.shadowCascades = G.ShadowCascadesMode.NoCascades;
    // v2.1.1: KHÔNG phủ sương (user chốt) — vật ngoài tầm nhìn ẩn hẳn, mặt đất giữ nguyên, không lớp sương che
    sc.fogMode = G.FogMode.None ?? 0;
    this.viewDist = this.q.view || 40; // bán kính hiện vật thể quanh nhân vật theo mức chất lượng/tầm nhìn riêng
    const sunE = (this.sunE = this.root.createChild("Sun")); const sun = (this.sun = sunE.addComponent(G.DirectLight)); sun.color.set(1, 0.94, 0.82, 1); sun.intensity = 1.3;
    sun.shadowType = o.shadow !== false && this.q.shadow ? G.ShadowType.SoftLow : G.ShadowType.Off; sun.shadowStrength = 0.7; sun.shadowBias = 1; sun.shadowNormalBias = 1.5;
    sunE.transform.setPosition(40, 60, 30); sunE.transform.lookAt(new Vector3(0, 0, 0));
    const ce = (this.camE = this.root.createChild("Cam")); this.cam = ce.addComponent(G.Camera); this.cam.fieldOfView = 40; this.cam.nearClipPlane = 0.5;
    this.cam.farClipPlane = this.viewDist + 45; // mặt đất xa vẫn tới chân trời, nhà/cây/NPC xa đã ẩn theo bán kính
    this.view = { dist: o.camDist || 21, pitch: 55, yaw: o.camYaw || 0, tx: 0, tz: 0, ty: 0 };
    this.actorRoot = this.root.createChild("Actors"); this.fxRoot = this.root.createChild("FX");
    this.vfx = new VLVfx(this.engine, { camera: this.cam, root: this.fxRoot, damageNumbers: false }); this.vfx.particleScale = this.q.particles;
    setTimeout(() => { try { sessionStorage.removeItem("mvl_ctxlost"); } catch {} }, 10000); // v2.2.1 chạy ổn 10s thì xóa đếm mất context, lần sau vẫn tự hiện lại map
    this.maxDt = +(new URLSearchParams(location.search).get("dt") || 0.05); this.actors = []; this.res = {}; this.t = 0; this.paused = false; this.events = {}; this.timers = [];
    const self = this; class Tick extends G.Script { onUpdate(dt) { self._rawDt = dt; self._tick(Math.min(dt, self.maxDt)); } }
    this.root.addComponent(Tick);
    this._input();
  }
  on(ev, fn) { (this.events[ev] ||= []).push(fn); } emit(ev, ...a) { for (const f of this.events[ev] || []) f(...a); }
  after(t, fn) { this.timers.push({ t: this.t + t, fn }); }
  setShadow(on) { this.sun.shadowType = on ? G.ShadowType.SoftLow : G.ShadowType.Off; this.scene.castShadows = on; }
  /** áp preset chất lượng ngay trong trận (tự chỉnh theo FPS): dpr + bóng + hạt */
  applyQuality(q) { const sv = readSettings().view; // tầm nhìn người chơi tự chọn thì governor không đổi
    if (PRESETS[sv]) { q = { ...q, view: PRESETS[sv].view, viewMode: sv }; }
    this.q = setRuntimeQuality(q); const d = Math.min(this.qCap || 1.5, q.dpr, devicePixelRatio || 1);
    if (Math.abs(d - this.dpr) > 0.01) { this.dpr = d; this.engine.canvas.resizeByClientSize(d); }
    try { this.engine.targetFrameRate = q.fpsCap || 60; } catch {}
    if (this.o.shadow !== false) this.setShadow(q.shadow);
    this.scene.shadowDistance = q.shadowDist; if (this.vfx) this.vfx.particleScale = q.particles;
    this.viewDist = q.view || this.viewDist || 40; this.cam.farClipPlane = this.viewDist + 45;
    // v2.2.3 áp cả module radius/LOD/bóng + normal map + aniso + actor lazy khi đổi mức
    this.modules?.setQuality(q, this.viewDist);
    this._applyMapMaterials(q);
    for (const a of this.actors) for (const r of a.renderers || []) r.castShadows = !!q.shadow;
    this._lazyAcc = 9; this._cullAcc = 9; }
  /** Thấp: gỡ normal map (bớt tính fragment + texture GPU ở bản GLB low đã bỏ hẳn), hạ aniso */
  _applyMapMaterials(q) {
    if (!this.mapMats) return;
    for (const m of this.mapMats) {
      if (m._normalTex !== undefined) m.normalTexture = q.normalMap ? m._normalTex : null;
      if (m.baseTexture) try { m.baseTexture.anisoLevel = q.aniso || 2; } catch {}
    }
  }

  /* ---------------- tải tài nguyên */
  async loadModels(keys, onProg) {
    let n = 0; await Promise.all(keys.map(async (k) => { if (!this.res[k]) this.res[k] = await this.engine.resourceManager.load({ url: MODELS[k].url, type: G.AssetType.GLTF });
      const ctl = this.res[k]; for (const a of ctl.animations || []) { /* chỉnh wrapMode sau khi có animator */ } onProg?.(++n / keys.length); }));
  }
  async loadVillage(onProg) {
    // v2.2.3 chế độ Thấp tải bản GLB nhẹ (bỏ normal map, texture 256/ground 1024: 9,7MB -> 6,6MB,
    // texture GPU ước ~54MB -> ~8MB); Vừa/Cao giữ bản gốc. Geometry/UV/màu giữ nguyên.
    const mapUrl = this.q.tier === "low" ? "assets/map/LangVoLam3D_low.glb" : "assets/map/LangVoLam3D.glb";
    this.mapUrl = mapUrl;
    let glb; const navP = fetch("assets/map/navgrid.json").then((r) => r.json());
    try { glb = await this.engine.resourceManager.load({ url: mapUrl, type: G.AssetType.GLTF }); }
    catch (e) { if (mapUrl === "assets/map/LangVoLam3D.glb") throw e; this.mapUrl = "assets/map/LangVoLam3D.glb"; glb = await this.engine.resourceManager.load({ url: this.mapUrl, type: G.AssetType.GLTF }); }
    const nav = await navP;
    this.nav = new NavGrid(nav); const v = glb.instantiateSceneRoot(); this.root.addChild(v); this.mapRoot = v;
    // v2.1.2 mặt đất dự phòng luôn hiện dưới bản đồ: dù địa hình GLB bị ẩn/lỗi tải, màn hình không đen
    { const ge = this.root.createChild("MatDatDuPhong"); const gr = ge.addComponent(G.MeshRenderer);
      gr.mesh = G.PrimitiveMesh.createPlane(this.engine, 400, 400); ge.transform.setPosition(0, -0.08, 0);
      const gm = new G.PBRMaterial(this.engine); gm.baseColor.set(0.42, 0.52, 0.34, 1); gm.roughness = 1; gr.setMaterial(gm); gr.receiveShadows = true; }
    const renderers = v.getComponentsIncludeChildren(G.MeshRenderer, []);
    // vật liệu dùng chung của GLB (19 material): ghi normal gốc để Thấp gỡ/Vừa gắn lại, không clone
    this.mapMats = [];
    const seenMat = new Set();
    for (const r of renderers) for (const m of r.getMaterials()) {
      if (seenMat.has(m)) continue; seenMat.add(m); this.mapMats.push(m);
      m._normalTex = m.normalTexture || null;
      if (m.name === "water") { this.waterMat = m; m.isTransparent = true; m.renderState.depthState.writeEnabled = false; }
    }
    this._applyMapMaterials(this.q);
    // v2.2.3 module theo vùng: tâm + AABB + cờ đổ bóng + lớp lá phụ (LOD) từng renderer
    const byEntity = new Map();
    for (const r of renderers) { const a = byEntity.get(r.entity) || []; a.push(r); byEntity.set(r.entity, a); }
    this.cullItems = renderers.map((r) => {
      const b = r.bounds, cx = (b.min.x + b.max.x) / 2, cz = (b.min.z + b.max.z) / 2;
      const rad = Math.hypot(b.max.x - b.min.x, b.max.z - b.min.z) / 2;
      const matName = r.getMaterials()[0]?.name || "";
      const siblings = byEntity.get(r.entity) || [];
      const leafSecondary = matName.startsWith("leaves_dark") &&
        siblings.some((x) => (x.getMaterials()[0]?.name || "").startsWith("leaves") && !(x.getMaterials()[0]?.name || "").startsWith("leaves_dark"));
      return { r, cx, cz, rad, minX: b.min.x, maxX: b.max.x, minZ: b.min.z, maxZ: b.max.z,
        always: /DiaHinh|MatNuoc|Nuoc/.test(r.entity.name), on: true, leafSecondary,
        cast: !/DiaHinh|MatNuoc|Nuoc|La|Cay|Tree|Leaf|Co|Hoa/.test(r.entity.name) };
    });
    for (const it of this.cullItems) { it.r.receiveShadows = true; it.r.castShadows = !!(this.q.shadow && it.cast); it.r._cullItem = it; }
    this.modules = new CityModules(this.cullItems, this.q.modCell || 12);
    this.modules.setQuality(this.q, this.viewDist);
    this.moduleStats = this.modules.stats;
    this.cullStats = { total: this.cullItems.length, visible: this.modules.stats.renderersEnabled, viewDist: this.viewDist };
    if (typeof window !== "undefined") window.__cityModules = this.modules;
    this._cullAcc = 9;
    // cây mờ khi che nhân vật: chỉ Vừa/Cao (clone material từng cây); Thấp dùng chung material gốc, không clone
    this.treeTiles = [];
    for (const e of renderers.map((r) => r.entity)) {
      if (!/^Cay_/.test(e.name) || this.treeTiles.some((t) => t.e === e)) continue;
      const rs = e.getComponents(G.MeshRenderer, []), mats = [];
      // Vừa/Cao clone material để mờ dần; Thấp giữ material chung, cây che camera thì ẩn tạm (không clone)
      if (this.q.tier !== "low") for (const r of rs) for (let i = 0; i < r.getMaterials().length; i++) { const m = r.getMaterials()[i].clone(); r.setMaterial(i, m); mats.push(m); }
      this.treeTiles.push({ e, rs, mats, a: 1, want: 1, hidden: false });
    }
    onProg?.(1);
  }
  _treeFade(dt) {
    if (!this.treeTiles?.length || !this.player) return;
    if (this.q.tier === "low") { // Thấp: ẩn tạm cây nằm giữa camera và nhân vật, hết che hiện lại
      this._tfAcc = (this._tfAcc || 0) + dt;
      if (this._tfAcc < 0.2) return;
      this._tfAcc = 0;
      const p = this.player, c = this.camE.transform.worldPosition;
      const A = [p.x, p.y + 0.9, p.z], B = [c.x, c.y, c.z];
      for (const t of this.treeTiles) {
        let hit = false;
        for (const r of t.rs) { const it = r._cullItem; if (it && !it.on && !t.hidden) continue;
          if (segBox(A, B, r.bounds.min, r.bounds.max)) { hit = true; break; } }
        if (hit !== t.hidden) { t.hidden = hit;
          for (const r of t.rs) { const it = r._cullItem; if (it) { it.treeHidden = hit; this.modules?._refresh(it); } } }
      }
      return;
    }
    this._tfAcc = (this._tfAcc || 0) + dt;
    if (this._tfAcc > 0.15) { this._tfAcc = 0; const p = this.player, c = this.camE.transform.worldPosition;
      const A = [p.x, p.y + 0.9, p.z], B = [c.x, c.y, c.z];
      for (const t of this.treeTiles) { if (!t.rs.some((r) => r.enabled)) { t.want = 1; continue; } let hit = false; for (const r of t.rs) { const b = r.bounds; if (segBox(A, B, b.min, b.max) && nearTree(this.nav, p, c)) { hit = true; break; } } t.want = hit ? 0.28 : 1; } }
    for (const t of this.treeTiles) { if (Math.abs(t.a - t.want) < 0.01) continue; t.a += Math.sign(t.want - t.a) * Math.min(Math.abs(t.want - t.a), dt * 3);
      for (const m of t.mats) { const tr = t.a < 0.99; if (m.isTransparent !== tr) { m.isTransparent = tr; m.renderState.depthState.writeEnabled = !tr; } m.baseColor.a = t.a; } }
  }
  /** v2.2.3: module theo vùng bật/tắt qua hàng đợi mỗi khung + actor lazy spawn theo khoảng cách.
      Vật ngoài tầm ẩn hẳn (không sương), mặt đất luôn hiện. */
  _cullTick(dt) {
    if (!this.player) return;
    const p = this.player;
    if (this.modules) {
      this.modules.tick(dt, p.x, p.z, this._rawDt || dt);
      this.moduleStats = this.modules.stats;
      this.cullStats = { total: this.cullItems.length, visible: this.modules.stats.renderersEnabled, viewDist: this.viewDist };
    }
    this._lazyAcc = (this._lazyAcc || 0) + dt;
    if (this._lazyAcc >= 0.2) { this._lazyAcc = 0; this._actorScan(); }
    this._attachQueueTick();
  }
  /** quét actor lazy: gần + ưu tiên cao gắn model (hàng đợi), xa/quá trần gỡ model + ẩn HUD/animator */
  _actorScan() {
    const p = this.player; if (!p) return;
    const show = this.q.actorShow || 30, cap = this.q.actorCap || 24, vd = Math.max(24, this.viewDist || 40);
    const lazy = [];
    let shells = 0, attached = 0, animatorOn = 0;
    for (const a of this.actors) {
      if (a === p || a.gone) continue;
      if (!a.lazyModel) { // quái/NPC thường (thế giới mở): ẩn ngoài tầm như cũ
        if (a.team === "p") continue;
        const d = Math.hypot(a.x - p.x, a.z - p.z);
        const on = a._culled ? d <= vd : d <= vd + 3;
        if (on !== !a._culled) { a._culled = !on; a.e.isActive = on; if (!on && a.ui) a.ui.style.display = "none"; }
        continue;
      }
      shells++;
      a._dist = Math.hypot(a.x - p.x, a.z - p.z);
      lazy.push(a);
    }
    lazy.sort((x, y) => (x.lazyPrio - y.lazyPrio) || (x._dist - y._dist));
    this._attachQueue = [];
    let rank = 0;
    for (const a of lazy) {
      const want = a._dist <= show && rank < cap;
      if (a._dist <= show) rank++;
      if (want && !a.model) this._attachQueue.push(a);
      else if (!want && a.model && (a._dist > show + 6 || rank >= cap)) { // quá trần thì gỡ ngay, không vượt cap
        a.detachModel(); a._culled = true; a.e.isActive = false;
      }
      if (a.model) { attached++; a._culled = false; a.e.isActive = true; if (a.animator?.enabled) animatorOn++; }
      else if (!want) { a._culled = true; a.e.isActive = false; if (a.ui) a.ui.style.display = "none"; }
    }
    this.actorStats = { shells, attached, queued: this._attachQueue.length, cap, showDist: show, animatorOn };
    if (typeof window !== "undefined") window.__actorStats = this.actorStats;
  }
  _attachQueueTick() {
    if (!this._attachQueue?.length) return;
    // ngân sách gắn model theo thời gian khung thật: Thấp ~1/khung 30FPS, khung dài bù tối đa x4
    this._attachBudget = Math.min(8, (this._attachBudget || 0) +
      (this.q.actorPerFrame || 1) * Math.min(4, Math.max(0.5, (this._rawDt || 0.033) * 30)));
    let n = Math.floor(this._attachBudget); this._attachBudget -= n;
    while (n-- > 0 && this._attachQueue.length) {
      const a = this._attachQueue.shift();
      if (a.gone || a.model || !a.lazyModel) continue;
      this._instantiate(a, a.lazyModel);
      a._culled = false; a.e.isActive = true;
      if (this.actorStats) { this.actorStats.attached++; this.actorStats.queued = this._attachQueue.length; }
    }
  }
  _instantiate(a, model) {
    const def = MODELS[model], res = this.res[model];
    if (!res) return;
    const inst = res.instantiateSceneRoot(); a.attachModel(inst, def);
    if (a.hid) try { applyLook(a, a.hid); } catch (e) { console.warn(e); }
    if (!res._wrap) { res._wrap = true; for (const c of res.animations || []) { const st = a.animator?.findAnimatorState(c.name); if (st) st.wrapMode = /Idle|Walk|Run/i.test(c.name) ? G.WrapMode.Loop : G.WrapMode.Once; } }
  }
  buildArena(o = {}) {
    const R = o.radius || 16, E = this.engine; this.nav = new CircleNav(R); this.arenaRoot?.destroy(); const AR = (this.arenaRoot = this.root.createChild("Arena"));
    const cv = document.createElement("canvas"); cv.width = cv.height = 1024; const g = cv.getContext("2d");
    g.fillStyle = o.floor || "#5a4a3a"; g.fillRect(0, 0, 1024, 1024);
    for (let r = 0; r < 12; r++) for (let a = 0; a < 6 + r * 6; a++) { // đá lát vòng tròn
      const r0 = r * 44, r1 = r0 + 42, a0 = a / (6 + r * 6) * Math.PI * 2, a1 = (a + 0.95) / (6 + r * 6) * Math.PI * 2, l = 30 + Math.random() * 22;
      g.fillStyle = `hsl(${o.hue ?? 30},${o.sat ?? 14}%,${l}%)`; g.beginPath(); g.arc(512, 512, r1, a0, a1); g.arc(512, 512, r0 + 1, a1, a0, true); g.closePath(); g.fill(); }
    g.strokeStyle = o.line || "#c8a050"; g.lineWidth = 10; g.beginPath(); g.arc(512, 512, 500, 0, 7); g.stroke(); g.lineWidth = 4; g.beginPath(); g.arc(512, 512, 120, 0, 7); g.stroke();
    g.font = "bold 120px serif"; g.fillStyle = (o.line || "#c8a050") + "88"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(o.glyph || "武", 512, 512);
    const tex = new G.Texture2D(E, 1024, 1024); tex.setImageSource(cv); tex.generateMipmaps();
    const fl = AR.createChild("San"); const fr = fl.addComponent(G.MeshRenderer); fr.mesh = G.PrimitiveMesh.createCylinder(E, R + 1.2, R + 1.6, 0.6, 64); fl.transform.setPosition(0, -0.3, 0);
    const fm = new G.PBRMaterial(E); fm.baseTexture = tex; fm.roughness = 0.9; fm.metallic = 0; fr.setMaterial(fm); fr.receiveShadows = true;
    const top = AR.createChild("MatSan"); const tr = top.addComponent(G.MeshRenderer); tr.mesh = G.PrimitiveMesh.createPlane(E, 2 * (R + 1.2), 2 * (R + 1.2)); top.transform.setPosition(0, 0.01, 0); tr.setMaterial(fm); tr.receiveShadows = true;
    const outer = AR.createChild("Nen"); const orr = outer.addComponent(G.MeshRenderer); orr.mesh = G.PrimitiveMesh.createPlane(E, 300, 300); outer.transform.setPosition(0, -0.6, 0);
    const om = new G.PBRMaterial(E); om.baseColor.set(...(o.ground || [0.22, 0.26, 0.2]), 1); om.roughness = 1; orr.setMaterial(om); orr.receiveShadows = true;
    const stone = new G.PBRMaterial(E); stone.baseColor.set(0.55, 0.5, 0.45, 1); stone.roughness = 0.85;
    const red = new G.PBRMaterial(E); red.baseColor.set(0.6, 0.1, 0.08, 1); red.roughness = 0.6;
    const n = o.pillars ?? 12;
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, x = Math.cos(a) * (R + 1.6), z = Math.sin(a) * (R + 1.6);
      const p = AR.createChild("Cot"); p.transform.setPosition(x, 1.6, z); const pr = p.addComponent(G.MeshRenderer); pr.mesh = G.PrimitiveMesh.createCylinder(E, 0.35, 0.42, 3.8, 10); pr.setMaterial(i % 2 ? red : stone); pr.castShadows = true;
      const cap = p.createChild("Dinh"); cap.transform.setPosition(0, 2.0, 0); const cr = cap.addComponent(G.MeshRenderer); cr.mesh = G.PrimitiveMesh.createCuboid(E, 1.0, 0.25, 1.0); cr.setMaterial(stone);
      if (i % 3 === 0) { const L = p.createChild("Duoc"); L.transform.setPosition(0, 2.4, 0); const pl = L.addComponent(G.PointLight); pl.color.set(1, 0.6, 0.25, 1); pl.intensity = 1.6; pl.distance = 9;
        const f = L.createChild("Lua"); const frr = f.addComponent(G.MeshRenderer); frr.mesh = G.PrimitiveMesh.createSphere(E, 0.22, 10); const um = new G.UnlitMaterial(E); um.baseColor.set(1, 0.7, 0.3, 1); frr.setMaterial(um); } }
    // cờ
    for (let i = 0; i < 4; i++) { const a = (i + 0.5) / 4 * Math.PI * 2, f = AR.createChild("Co"); f.transform.setPosition(Math.cos(a) * (R + 4), 2.8, Math.sin(a) * (R + 4)); f.transform.setRotation(0, -a * 57.3, 0);
      const fr2 = f.addComponent(G.MeshRenderer); fr2.mesh = G.PrimitiveMesh.createCuboid(E, 0.05, 2.2, 1.4); fr2.setMaterial(red); fr2.castShadows = true;
      const pole = AR.createChild("Can"); pole.transform.setPosition(Math.cos(a) * (R + 4), 2.6, Math.sin(a) * (R + 4)); const p2 = pole.addComponent(G.MeshRenderer); p2.mesh = G.PrimitiveMesh.createCylinder(E, 0.06, 0.06, 5.2, 6); p2.setMaterial(stone); }
  }

  /* ---------------- tạo actor */
  spawn(model, o) {
    const a = new Actor(this, o);
    if (o.lazy) { // v2.2.3 vỏ nhẹ: chưa dựng model, gần mới gắn (NPC/người thật online)
      a.lazyModel = model; a.lazyPrio = o.lazyPrio ?? 2; a._culled = true; a.e.isActive = false;
      this.actors.push(a); this._makeUI(a); if (a.ui) a.ui.style.display = "none";
      this._lazyAcc = 9;
      return a;
    }
    this._instantiate(a, model);
    this.actors.push(a); this._makeUI(a); return a;
  }
  spawnMob(id, x, z, extra = {}) {
    const d = MOBS[id], lvk = extra.lvMul || 1;
    const a = this.spawn("quai", { team: "m", mobId: id, name: d.name, lv: d.lv, h: d.h, maxHp: Math.round(d.hp * lvk), atk: d.atk * lvk, def: d.def * lvk, crit: 0.05, speed: d.speed, range: d.range, atkCd: d.atkCd, tint: d.tint, x, z, boss: !!d.boss, zone: extra.zone, aggro: extra.aggro ?? d.aggro ?? (d.boss ? 9 : 7), ...extra });
    a.face(rand(-3.1, 3.1), true); return a;
  }
  enemiesOf(a) { return this.actors.filter((b) => !b.dead && b.team !== a.team && b.team !== "n" && a.team !== "n"); }
  nearestEnemy(a, maxD = 99) { let best = null, bd = maxD; for (const b of this.enemiesOf(a)) { const d = a.dist(b); if (d < bd) { bd = d; best = b; } } return best; }
  remove(a) { a.destroy(); this.actors = this.actors.filter((b) => b !== a); if (this.target === a) this.setTarget(null); }

  /* ---------------- chiến đấu */
  damage(src, tgt, mult, opt = {}) {
    if (!tgt || tgt.dead) return 0;
    if (tgt.buffs.vodich && tgt.buffs.vodich.invuln > 0) { this.floatText(tgt, "Vô địch", "#fff0a0"); return 0; }
    let dmg, crit = false;
    const effDodge = (tgt.dodge || 0) * (1 - Math.min(0.8, src?.accuracy || 0)); // v2.0 chính xác giảm né địch
    if (!opt.fixed && effDodge && Math.random() < effDodge) { this.floatText(tgt, "Né", "#bfe8ff", false, "miss"); this.emit?.("dodge", src, tgt); return 0; }
    if (opt.fixed) dmg = opt.fixed; else {
      const atk = src.stat("atk"), def = tgt.stat("def") * (1 - Math.min(0.7, src.armorPen || 0)); // v2.0 phá giáp
      crit = Math.random() < Math.max(0, src.stat("crit") + (src.buffs.tangtoc?.crit || 0) - (tgt.critResist || 0)); // kháng bạo
      dmg = atk * mult * (200 + src.lv * 30) / (200 + src.lv * 30 + def * 1.5) * (1 - Math.min(0.45, tgt.resist || 0)) * rand(0.92, 1.08)
        * (crit ? 1.8 + (src.critDmg || 0) : 1) * (1 - Math.min(0.6, tgt.dmgReduce || 0))
        * (tgt.boss ? 1 + (src.bossDmg || 0) : 1) * (opt.aoe ? 1 + (src.aoeDmg || 0) : 1);
      const hm = heMul(src.he, tgt.he); dmg *= hm; // v1.7 ngũ hành khắc chế +15% / bị khắc -10%
      if (hm > 1 && src && this.t - (src._khacT || -9) > 4) { src._khacT = this.t; this.floatText(tgt, `${src.he} khắc ${tgt.he}!`, "#ffe14a"); }
    }
    /* v2.1 Thông Thiên Nhất Kích: bộ Thông Thiên 4+ món, đòn thường/tuyệt kỹ 18% +60% sát thương (không áp đòn cố định/phản) */
    if (!opt.fixed && !opt.reflected && src?.ttFx && dmg > 0 && Math.random() < src.ttFx.rate) {
      const extra = Math.round(dmg * src.ttFx.mul); dmg += extra; src.ttProcs = (src.ttProcs || 0) + 1; src.ttDmg = (src.ttDmg || 0) + extra;
      this.floatText(tgt, "🌌 Thông Thiên Nhất Kích +" + fmtDmg(extra), "#19d3da", true, "crit"); }
    dmg = Math.max(1, Math.round(dmg));
    if (tgt.shield > 0 && !opt.reflected) { const ab = Math.min(tgt.shield, dmg); tgt.shield -= ab; dmg -= ab;
      if (ab > 0) this.floatText(tgt, "Khiên -" + fmtDmg(ab), "#8ad8ff", false, "miss"); if (dmg <= 0) { this.emit("damage", src, tgt, 0, crit); return 0; } }
    tgt.hp = Math.max(0, tgt.hp - dmg); tgt.lastHit = this.t; tgt.hitBy = src;
    /* v2.1 Cố Sơn Bất Động: bộ Cố Sơn 4+ món, máu tụt dưới 30% lần đầu mỗi trận → khiên 15% máu tối đa */
    if (tgt.csFx && !tgt.csUsed && tgt.hp > 0 && tgt.hp < tgt.maxHp * 0.3) { tgt.csUsed = true; tgt.csProcs = (tgt.csProcs || 0) + 1;
      tgt.shield = (tgt.shield || 0) + Math.round(tgt.maxHp * tgt.csFx.shield);
      this.floatText(tgt, "⛰️ Cố Sơn Bất Động! Khiên +" + fmtDmg(Math.round(tgt.maxHp * tgt.csFx.shield)), "#e8c87a", true); }
    const mine = tgt.team === "p" || tgt.side === "A";
    this.floatText(tgt, fmtDmg(dmg), opt.color || (mine ? "#ff5a4a" : crit ? "#ffd23a" : "#ffffff"), crit, crit ? "crit" : mine ? "hurt" : "hit");
    const ls = (src?.lifesteal || 0) + (crit ? (src?.bkFx?.critLifesteal || 0) : 0); // v1.7 bí kíp hút máu khi bạo kích
    if (src && ls && !opt.reflected && !src.dead) { const v = Math.round(dmg * ls); if (v > 0) { src.hp = Math.min(src.maxHp, src.hp + v); this.floatText(src, "+" + fmtDmg(v), "#6aff7a", false, "heal"); } }
    if (!opt.fixed && src && !tgt.dead && dmg > 0) { // v2.0 Băng Tâm đóng băng / Liệt Diệm thiêu đốt
      if (src.freeze && Math.random() < src.freeze) { const dur = (tgt.boss ? 0.4 : 1) * (1 - Math.min(0.8, tgt.ctrlResist || 0));
        if (tgt.side) tgt.stun = Math.max(tgt.stun || 0, dur); else this.addDebuff(tgt, "choang", src, dur);
        this.floatText(tgt, "❄️ Đóng băng", "#6ad8ff"); }
      if (src.burn) { const dotV = src.stat("atk") * src.burn;
        if (tgt.side) { tgt.dot = Math.max(tgt.dot || 0, 3); tgt.dotV = Math.max(tgt.dotV || 0, dotV); tgt.dotSrc = src; }
        else tgt.debuffs.bong = { t: 3, src, dot: dotV, acc: 0 }; } }
    tgt.hitFlash();
    const refl = (tgt.buffs.phandon?.reflect || 0) + (tgt.bkFx?.reflect || 0) + (tgt.buffs.b_guard?.reflect || 0) + (tgt.reflect || 0);
    if (refl && src && !src.dead && !opt.reflected) this.damage(tgt, src, 0, { fixed: Math.round(dmg * refl), reflected: true, color: "#ff7ab0" });
    if (tgt.team === "m" && !tgt.target && src) tgt.target = src;
    if (tgt.hp <= 0) this.kill(tgt, src); else if (!opt.noFx && tgt.mdef?.anims.hit && tgt.state !== "attack" && Math.random() < 0.35 && tgt.lock <= 0) { tgt.play("hit", { speed: 1.6, force: true }); tgt.lock = 0.35; }
    this.emit("damage", src, tgt, dmg, crit);
    return dmg;
  }
  kill(a, by) {
    if (a.dead) return; a.dead = true; a.state = "dead"; a.path = null; a.play("dead", { force: true, fade: 0.1 });
    for (const b of Object.values(a.buffs)) b.fx?.stop?.(); for (const b of Object.values(a.debuffs)) b.fx?.stop?.(); a.buffs = {}; a.debuffs = {};
    if (this.target === a) this.setTarget(null);
    this.emit("death", a, by);
    if (a.team === "m") this.after(2.4, () => this.remove(a));
  }
  heal(a, n) { if (a.dead) return; n *= 1 + (a.healEff || 0); const v = Math.round(Math.min(n, a.maxHp - a.hp)); a.hp += v; if (v > 0) { this.floatText(a, "+" + v.toLocaleString("vi-VN"), "#5ff08a", false, "heal"); this.emit("heal", a, v); } }
  addDebuff(a, id, src, dur = 4) {
    if (!id || a.dead) return; const old = a.debuffs[id]; old?.fx?.stop?.();
    const b = { t: dur, src }; if (id === "trungdoc" || id === "bong") b.dot = Math.round(src.stat("atk") * 0.25);
    if (id === "choang") b.t = dur * (a.boss ? 0.4 : 1) * (1 - Math.min(0.8, a.ctrlResist || 0));
    try { b.fx = this.vfx.status(id, a.e, { loop: true, height: a.h + 0.2 }); } catch {}
    a.debuffs[id] = b;
  }
  addBuff(a, sect, dur) {
    const B = SECT_BUFF[sect]; const old = a.buffs[B.state]; old?.fx?.stop?.();
    const b = { t: dur, atk: B.atk || 0, def: B.def || 0, speed: B.spd || 0, crit: B.crit || 0, reflect: B.reflect || 0, invuln: B.invuln || 0, mpRegen: B.mpRegen || 0 };
    if (B.invuln) this.after(B.invuln, () => { if (a.buffs.vodich) a.buffs.vodich.invuln = 0; });
    if (B.heal) { this.heal(a, a.maxHp * B.heal); b.regen = a.maxHp * B.heal * 0.06; }
    try { b.fx = this.vfx.status(B.state, a.e, { loop: true, height: a.h + 0.2 }); } catch {}
    a.buffs[B.state] = b;
  }
  /** đánh thường */
  basicAttack(a, t) {
    if (a.lock > 0 || a.cd.atk > 0 || a.dead) return false;
    a.faceTo(t); a.state = "attack"; const dur = a.play("atk", { speed: a.team === "p" || a.sect ? 1.7 : 1.25, force: true, fade: 0.08 });
    const hitT = Math.min(dur * 0.45, 0.55); a.lock = Math.min(dur * 0.8, 0.9); a.cd.atk = a.atkCd;
    if (a.sect && SECT[a.sect].range > 4) this.after(hitT * 0.5, () => { if (!t.dead && !a.dead) this.vfx.play(a.sect, "attack", { caster: a.e, target: t.e, damage: false, radius: 0.6 }); });
    this.after(hitT + (a.sect && SECT[a.sect].range > 4 ? 0.35 : 0), () => {
      if (a.dead || t.dead || a.dist(t) > a.range + 1.5) return;
      this.damage(a, t, a.sect ? 1 : 1); if (a.sect && SECT[a.sect].range <= 4) this.vfx.play(a.sect, "hit", { target: t.e, from: a.e, damage: false, height: t.h * 0.6 });
      else if (!a.sect) this.vfx.play(a.fxSect || "thiennhan", "hit", { target: t.e, from: a.e, damage: false, height: t.h * 0.6, scale: 0.7 });
    });
    this.after(a.lock, () => { if (a.state === "attack") a.state = "idle"; });
    return true;
  }
  /** dùng kỹ năng slot 0..3 */
  cast(a, slot, t) {
    const sk = skillInfo(a.sect, slot, a.skillLv?.[slot] || 1);
    if (a.dead || a.lock > 0 || (a.cd["s" + slot] || 0) > 0) return "cd";
    if (a.lv < sk.unlock) return "lock";
    if (a.mp < sk.mp) return "mp";
    if (!["buff", "heal", "guard"].includes(sk.kind) && (!t || t.dead)) return "notarget";
    if (!["buff", "heal", "guard"].includes(sk.kind) && a.dist(t) > sk.range + 0.5) return "range";
    a.mp -= sk.mp; a.cd["s" + slot] = sk.cd; const S = a.sect;
    const fx = sk.evoFx || {}; // v1.7 hiệu ứng tiến hóa mốc 50/100/150/200
    if (sk.kind === "buff" || sk.kind === "guard") { this.vfx.play(S, "buff", { caster: a.e }); this.addBuff(a, S, sk.dur || 10);
      if (sk.kind === "guard") { a.debuffs = {}; this.heal(a, a.maxHp * 0.08); }
      if (fx.heal) this.heal(a, a.maxHp * fx.heal);
      if (fx.shield) { a.shield = (a.shield || 0) + a.maxHp * fx.shield; this.floatText(a, "Khiên", "#8ad8ff"); }
      if (fx.reflect) a.buffs.b_guard = { t: sk.dur || 10, reflect: fx.reflect };
      if (fx.rage) a.mp = Math.min(a.maxMp, a.mp + a.maxMp * 0.2);
      a.lock = 0.4; this.emit("cast", a, slot); return "ok"; }
    if (sk.kind === "heal") { this.vfx.play(S, "buff", { caster: a.e }); a.debuffs = {}; this.heal(a, a.maxHp * (0.22 + 0.01 * (sk.lv - 1) + (fx.heal || 0)));
      if (fx.shield) a.shield = (a.shield || 0) + a.maxHp * fx.shield;
      if (fx.atkBuff) a.buffs.b_evo = { t: 8, atk: fx.atkBuff };
      a.mp = Math.min(a.maxMp, a.mp + a.maxMp * (0.25 + (fx.rage ? 0.2 : 0))); a.lock = 0.4; this.emit("cast", a, slot); return "ok"; }
    a.faceTo(t); a.state = "attack";
    const dur = a.play(null, { name: sk.anim, speed: sk.animSpeed, force: true, fade: 0.06 }); a.lock = dur * 0.92; const hitT = dur * sk.hitAt;
    const tp = { x: t.x, z: t.z, y: t.y };
    if (sk.kind === "single" || sk.kind === "stun") {
      this.after(hitT * 0.55, () => { if (!t.dead) this.vfx.play(S, "attack", { caster: a.e, target: t.e, damage: false }); });
      this.after(hitT + 0.3, () => { if (!t.dead && !a.dead) { const dealt = this.damage(a, t, sk.mult);
        if (fx.lifesteal && dealt) this.heal(a, dealt * fx.lifesteal);
        if (sk.kind === "stun" || fx.stun) { this.addDebuff(t, "choang", a, (sk.kind === "stun" ? 2 : 0) + (fx.stun || 0)); this.addDebuff(t, SECT_DEBUFF[S], a, 4); }
        if (fx.dot && !t.dead) this.addDebuff(t, "trungdoc", a, fx.dot);
        if (fx.extra) { const o = this.enemiesOf(a).filter((m) => m !== t && !m.dead).sort((x, y) => x.dist(t) - y.dist(t))[0];
          if (o && o.dist(t) < 6) { this.damage(a, o, sk.mult * 0.5); if (fx.stun) this.addDebuff(o, "choang", a, 1); } } } });
    } else if (sk.kind === "aoe") {
      const pos = new Vector3(tp.x, tp.y, tp.z);
      this.after(hitT * 0.3, () => this.vfx.play(S, "aoe", { at: pos, targets: this.enemiesOf(a).filter((m) => Math.hypot(m.x - tp.x, m.z - tp.z) < sk.radius).map((m) => m.e), radius: sk.radius * 0.8, damage: false }));
      this.after(hitT * 0.3 + 1.0, () => { if (a.dead) return; for (const m of this.enemiesOf(a)) if (Math.hypot(m.x - tp.x, m.z - tp.z) < sk.radius) { this.damage(a, m, sk.mult);
          if (Math.random() < 0.5) this.addDebuff(m, SECT_DEBUFF[S], a, 4); if (fx.dot) this.addDebuff(m, "trungdoc", a, fx.dot); if (fx.stun) this.addDebuff(m, "choang", a, fx.stun); }
        if (fx.wave) this.after(0.5, () => { if (a.dead) return; for (const m of this.enemiesOf(a)) if (Math.hypot(m.x - tp.x, m.z - tp.z) < sk.radius) this.damage(a, m, sk.mult * fx.wave); }); });
    } else if (sk.kind === "ult") {
      this.vfx.play(S, "circle", { caster: a.e, duration: hitT + 0.2, loop: false, radius: 2.6 });
      this.after(hitT * 0.6, () => { if (!t.dead) this.vfx.play(S, "attack", { caster: a.e, target: t.e, damage: false, shake: 0.25 }); });
      this.after(hitT + 0.35, () => { if (a.dead) return; this.vfx.play(S, "explosion", { at: new Vector3(t.x, t.y, t.z), radius: sk.radius * 0.7, shake: 0.3 });
        for (const m of this.enemiesOf(a)) if (Math.hypot(m.x - t.x, m.z - t.z) < sk.radius) { this.damage(a, m, m === t ? sk.mult : sk.mult * 0.6); this.addDebuff(m, SECT_DEBUFF[S], a, 3); if (fx.stun) this.addDebuff(m, "choang", a, fx.stun); }
        if (fx.wave) this.after(0.5, () => { if (a.dead) return; for (const m of this.enemiesOf(a)) if (Math.hypot(m.x - t.x, m.z - t.z) < sk.radius) this.damage(a, m, sk.mult * fx.wave * 0.6); }); });
    }
    this.after(a.lock, () => { if (a.state === "attack") a.state = "idle"; });
    this.emit("cast", a, slot); return "ok";
  }

  /* ---------------- AI quái */
  mobAI(m, dt) {
    if (m.dead || m.lock > 0 || m.debuffs.choang) return;
    const tgt = m.target && !m.target.dead ? m.target : null; m.think = (m.think || 0) - dt;
    if (!tgt) {
      if (m.think <= 0) { m.think = 0.4; const p = this.nearestEnemy(m, m.aggro); if (p && (p.team !== "p" || !this.o.peaceful)) { m.target = p; if (m.boss) { m.play("taunt", { force: true }); m.lock = 1; } return; } }
      if (m.returning) { if (!m.moveAlong(dt)) { m.returning = false; m.hp = m.maxHp; } return; }
      if (m.path?.length) { m.moveAlong(dt, false); return; }
      m.play("idle"); m.wander = (m.wander ?? rand(2, 6)) - dt;
      if (m.wander <= 0) { m.wander = rand(3, 7); const p = this.nav.randomNear(m.home.x, m.home.z, m.zone?.r || 5); if (p && this.nav.los(m.x, m.z, p.x, p.z)) m.path = [p]; }
      return;
    }
    if (Math.hypot(m.x - m.home.x, m.z - m.home.z) > (m.leash || 22)) { m.target = null; m.returning = true; m.path = this.nav.path(m.x, m.z, m.home.x, m.home.z) || [m.home]; return; }
    const d = m.dist(tgt);
    if (d <= m.range + 0.2) {
      m.path = null; m.faceTo(tgt, false);
      if ((m.cd.atk || 0) <= 0) {
        m.state = "attack"; const dur = m.play("atk", { speed: 1.25, force: true, fade: 0.08 }); m.cd.atk = m.atkCd; m.lock = Math.min(dur * 0.85, m.atkCd * 0.9);
        const big = m.boss && Math.random() < 0.3;
        if (big) { this.vfx.play(m.fxSect || "thiennhan", "circle", { caster: m.e, duration: 1.0, loop: false, radius: 3 }); }
        this.after(Math.min(dur * 0.42, 0.6), () => { if (m.dead) return;
          if (big) { this.vfx.play(m.fxSect || "thiennhan", "explosion", { at: new Vector3(m.x, m.y, m.z), radius: 2.2, shake: 0.2 }); for (const e of this.enemiesOf(m)) if (m.dist(e) < 4) this.damage(m, e, 1.8); }
          else if (!tgt.dead && m.dist(tgt) < m.range + 1) this.damage(m, tgt, 1); });
        this.after(m.lock, () => { if (m.state === "attack") m.state = "idle"; });
      } else if (m.state !== "attack") m.play("idle");
      return;
    }
    // đuổi
    m.repath = (m.repath || 0) - dt;
    if (!m.path?.length || m.repath <= 0) { m.repath = 0.6; m.path = this.nav.los(m.x, m.z, tgt.x, tgt.z) ? [{ x: tgt.x, z: tgt.z }] : this.nav.path(m.x, m.z, tgt.x, tgt.z, 8000) || []; }
    m.moveAlong(dt);
  }
  /** AI dùng chiêu (cho chế độ tự đánh của người chơi và đối thủ lôi đài) */
  autoFight(a, dt, o = {}) {
    if (a.dead || a.lock > 0 || a.debuffs.choang) return;
    let t = a.target && !a.target.dead ? a.target : null;
    if (!t || a.dist(t) > (o.search || 14)) { t = this.nearestEnemy(a, o.search || 14); a.target = t; if (a === this.player) this.setTarget(t); }
    if (!t) return false;
    const mobsNear = this.enemiesOf(a).filter((m) => Math.hypot(m.x - t.x, m.z - t.z) < 4.5).length;
    const order = [];
    if (a.hp < a.maxHp * 0.85 || mobsNear >= 2 || t.boss || t.team === "p") order.push(2);
    order.push(3); if (mobsNear >= 2 || t.boss || t.team === "p") order.push(1); order.push(0);
    for (const s of order) { const r = this.cast(a, s, t); if (r === "ok") return true; if (r === "range") break; }
    const rng = a.range;
    if (a.dist(t) > rng) { a.repath = (a.repath || 0) - dt; if (!a.path?.length || a.repath <= 0) { a.repath = 0.5; a.path = this.nav.los(a.x, a.z, t.x, t.z) ? [{ x: t.x, z: t.z }] : this.nav.path(a.x, a.z, t.x, t.z) || []; }
      const ux = t.x - a.x, uz = t.z - a.z, d = Math.hypot(ux, uz); if (a.path.length === 1) a.path[0] = { x: t.x - ux / d * rng * 0.8, z: t.z - uz / d * rng * 0.8 };
      a.moveAlong(dt); return true; }
    a.path = null; this.basicAttack(a, t); if (a.state !== "attack") a.play("idle"); return true;
  }

  /* ---------------- vòng lặp */
  _tick(dt) {
    if (this.paused) return; this.t += dt;
    (this._gov ||= new FpsGovernor((q) => this.applyQuality(q))).frame(this._rawDt || dt);
    for (let i = this.timers.length - 1; i >= 0; i--) if (this.timers[i].t <= this.t) { const f = this.timers[i].fn; this.timers.splice(i, 1); try { f(); } catch (e) { console.error(e); } }
    for (const a of this.actors) {
      if (a.gone) continue;
      if (this.player && a !== this.player && a.animator && (a.team === "n" || a.team === "m")) {
        const far = Math.hypot(a.x - this.player.x, a.z - this.player.z) > this.q.animFar;
        if (far !== !!a._animOff) { a._animOff = far; a.animator.enabled = !far; } }
      a.update(dt);
      if (!a.dead) { a.mp = Math.min(a.maxMp, a.mp + dt * (a.maxMp * 0.012 + (a.buffs.hoinoi?.mpRegen || 0)));
        if (a.team === "p" && this.t - (a.lastHit || -99) > 6) a.hp = Math.min(a.maxHp, a.hp + a.maxHp * 0.02 * dt);
        for (const b of Object.values(a.buffs)) if (b.regen) a.hp = Math.min(a.maxHp, a.hp + b.regen * dt); }
      if (a.team === "m") this.mobAI(a, dt);
      if (a.ai) a.ai(dt);
    }
    // tách người chồng lên nhau (dùng lại mảng, bỏ cặp NPC-NPC và cặp xa: không cấp phát mỗi khung)
    const L = this._sepList || (this._sepList = []); L.length = 0;
    for (const a of this.actors) if (!a.dead && !a.gone && !a._culled) L.push(a);
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j];
      if (a.team === "n" && b.team === "n") continue;
      let dx = b.x - a.x, dz = b.z - a.z; if (Math.abs(dx) > 2 || Math.abs(dz) > 2) continue;
      if (Math.abs(dx) + Math.abs(dz) < 1e-4) dx = 0.01; const d = Math.hypot(dx, dz), m = (a.h + b.h) * 0.22;
      if (d < m) { const k = (m - d) * 0.5, ux = dx / d * k, uz = dz / d * k; if (a.team !== "n" && this.nav.ok(a.x - ux, a.z - uz)) a.setPos(a.x - ux, a.z - uz); if (b.team !== "n" && this.nav.ok(b.x + ux, b.z + uz)) b.setPos(b.x + ux, b.z + uz); } }
    if (this.player) this._playerTick(dt);
    this._waterAcc = (this._waterAcc || 0) + dt;
    if (this.waterMat && this._waterAcc >= 0.12) { this._waterAcc = 0; const v = this._waterV ||= new G.Vector4(1, 1, 0, 0); v.z = this.t * 0.03; v.w = this.t * 0.017; this.waterMat.tilingOffset = v; }
    this._camTick(dt);
    this._cullTick(dt);
    this._treeAcc = (this._treeAcc || 0) + dt * 1000; if (this._treeAcc >= this.q.treeMs) { this._treeFade(this._treeAcc / 1000); this._treeAcc = 0; }
    this._uiAcc = (this._uiAcc || 0) + dt * 1000; if (this._uiAcc >= this.q.hudMs) { this._uiTick(); this._uiAcc = 0; }
    this.emit("tick", dt);
  }

  /* ---------------- người chơi */
  setPlayer(a) { this.player = a; a.team = "p"; const v = this.view; v.tx = a.x; v.tz = a.z; v.ty = a.y;
    if (this.modules) { this.modules.forceSync(a.x, a.z); this.moduleStats = this.modules.stats;
      this.cullStats = { total: this.cullItems.length, visible: this.modules.stats.renderersEnabled, viewDist: this.viewDist }; }
    this._lazyAcc = 9; }
  setTarget(t) {
    if (this.target === t) return; this._tfx?.stop?.(0.1); this._tfx = null; this.target = t;
    if (t && this.player) { try { this._tfx = this.vfx.play(t.team === "n" ? "vodang" : "thiennhan", "target", { target: t.e, radius: t.boss ? 2.2 : 1.2, height: t.h + 0.5 }); } catch {} }
    this.emit("target", t);
  }
  /** lệnh di chuyển tới điểm (tìm đường) */
  goTo(x, z, then = null) { const p = this.player; if (!p || p.dead) return false; const path = this.nav.path(p.x, p.z, x, z); if (!path) return false; p.path = path; p.goal = then; p.order = null; return true; }
  order(kind, arg) { const p = this.player; if (!p || p.dead) return; p.order = { kind, arg }; }
  _playerTick(dt) {
    const p = this.player; if (p.dead) return;
    const jx = this.joy.x + (this.keys.d ? 1 : 0) - (this.keys.a ? 1 : 0), jz = this.joy.y + (this.keys.s ? 1 : 0) - (this.keys.w ? 1 : 0);
    const jl = Math.hypot(jx, jz);
    if (jl > 0.15) { if (p.lock > 0 && p.state === "attack") return; p.path = null; p.order = null; p.goal = null; this.autoUntil = this.t + 2;
      const yaw = this.view.yaw * Math.PI / 180, c = Math.cos(yaw), s = Math.sin(yaw), ux = (jx * c + jz * s) / Math.max(1, jl), uz = (jz * c - jx * s) / Math.max(1, jl); p.moveDir(ux, uz, dt); return; }
    if (p.debuffs.choang) return;
    // lệnh đánh / dùng chiêu (chạy tới tầm rồi đánh)
    const od = p.order;
    if (od) {
      const t = od.kind === "talk" ? od.arg : this.target && !this.target.dead ? this.target : null;
      if (od.kind === "skill") { const sk = skillInfo(p.sect, od.arg, p.skillLv?.[od.arg] || 1);
        if (sk.kind === "buff") { const r = this.cast(p, od.arg, null); p.order = null; this.emit("castResult", od.arg, r); return; }
        if (!t) { const n = this.nearestEnemy(p, 14); if (n) this.setTarget(n); else { p.order = null; this.emit("castResult", od.arg, "notarget"); return; } }
        const tt = this.target; if (p.dist(tt) > sk.range) { this._chase(p, tt, sk.range * 0.9, dt); return; }
        const r = this.cast(p, od.arg, tt); if (r !== "cd" || p.lock <= 0) { p.order = r === "ok" ? { kind: "attack" } : null; this.emit("castResult", od.arg, r); } return; }
      if (od.kind === "attack") { if (!t) { const n = this.nearestEnemy(p, 14); if (n) this.setTarget(n); else { p.order = null; return; } }
        const tt = this.target; if (p.dist(tt) > p.range) { this._chase(p, tt, p.range * 0.85, dt); return; } p.path = null; this.basicAttack(p, tt); if (p.state !== "attack" && p.lock <= 0) p.play("idle"); return; }
      if (od.kind === "talk") { if (p.dist(t) > 2.6) { this._chase(p, t, 2.2, dt); return; } p.path = null; p.order = null; p.faceTo(t); p.play("idle"); this.emit("talk", t); return; }
    }
    if (p.path?.length) { if (p.lock > 0) return; if (!p.moveAlong(dt)) { p.play("idle"); const g = p.goal; p.goal = null; g?.(); } return; }
    if (this.auto && this.t > (this.autoUntil || 0)) { if (this.autoFight(p, dt, { search: this.autoSearch || 16 })) return; }
    if (p.lock <= 0 && p.state !== "attack") p.play("idle");
  }
  _chase(p, t, r, dt) {
    p.repath = (p.repath || 0) - dt;
    if (!p.path?.length || p.repath <= 0) { p.repath = 0.4; const ux = p.x - t.x, uz = p.z - t.z, d = Math.hypot(ux, uz) || 1; const gx = t.x + ux / d * r, gz = t.z + uz / d * r;
      p.path = this.nav.los(p.x, p.z, gx, gz) ? [{ x: gx, z: gz }] : this.nav.path(p.x, p.z, gx, gz) || []; }
    if (p.lock <= 0) p.moveAlong(dt);
  }

  /* ---------------- camera */
  _camTick(dt) {
    const v = this.view, p = this.player || this.camFocus; if (p) { const k = 1 - Math.exp(-dt * 6); v.tx = lerp(v.tx, p.x, k); v.tz = lerp(v.tz, p.z, k); v.ty = lerp(v.ty, p.y, k); }
    const t = v.pitch * Math.PI / 180, y = v.yaw * Math.PI / 180; let sx = 0, sz = 0;
    if (this.shake > 0) { this.shake -= dt; sx = rand(-1, 1) * this.shake; sz = rand(-1, 1) * this.shake; }
    this.camE.transform.setPosition(v.tx + Math.sin(y) * Math.cos(t) * v.dist + sx, v.ty + 1 + Math.sin(t) * v.dist, v.tz + Math.cos(y) * Math.cos(t) * v.dist + sz);
    const tmp = this._camTmp || (this._camTmp = new Vector3());
    tmp.set(v.tx, v.ty + 1, v.tz); this.camE.transform.lookAt(tmp);
    if (this.sunFollow !== false && this.player && this.q.shadow) { this.sunE.transform.setPosition(v.tx + 30, 55, v.tz + 22); tmp.set(v.tx, 0, v.tz); this.sunE.transform.lookAt(tmp); }
  }

  /* ---------------- HUD nổi (tên, máu, số sát thương) */
  _makeUI(a) {
    const d = document.createElement("div"); d.className = "hud3d " + (a.team === "n" ? "npc" : a.team === "p" ? "me" : a.boss ? "boss" : "mob");
    d.innerHTML = a.team === "n" ? `<div class="nm">${a.name}</div><div class="tt">${a.title || ""}</div><div class="qm"></div>` : `<div class="nm">${a.team === "m" ? `<small>Cấp ${a.lv}</small> ` : ""}${a.name}</div><div class="hb"><i></i></div>`;
    this.ov.appendChild(d); a.ui = d; a.uiBar = d.querySelector(".hb i");
  }
  project(x, y, z) { const o = this._pvOut || (this._pvOut = new Vector3()), inp = this._pvIn || (this._pvIn = new Vector3());
    inp.set(x, y, z); this.cam.worldToScreenPoint(inp, o); const r = this.cv.width / this.cv.clientWidth;
    const out = this._pvRes || (this._pvRes = { x: 0, y: 0, z: 0 }); out.x = o.x / r; out.y = o.y / r; out.z = o.z; return out; }
  _uiTick() {
    const W = this.cv.clientWidth, H = this.cv.clientHeight;
    for (const a of this.actors) { if (!a.ui) continue;
      if (a.lazyModel && !a.model) { if (a.ui.style.display !== "none") a.ui.style.display = "none"; continue; }
      const far = this.player ? a.dist(this.player) > this.q.far : false; const s = far ? null : this.project(a.x, a.y + a.h + 0.35, a.z);
      if (!s || s.x < -60 || s.y < -40 || s.x > W + 60 || s.y > H + 40 || (a.dead && a.team !== "p")) { if (a.ui.style.display !== "none") a.ui.style.display = "none"; continue; }
      a.ui.style.display = "";
      // v2.3.2 nhãn tên không bị cắt mép/cột icon phải che: kẹp tâm nhãn trong khung, chừa cột icon phải 48px
      if (!a._uiW || a.ui.offsetWidth > a._uiW) a._uiW = a.ui.offsetWidth || 80;
      const half = Math.min(a._uiW / 2, Math.max(30, W / 2 - 52));
      const lx = Math.max(half + 4, Math.min(W - half - 48, s.x)), ly = Math.max(26, Math.min(H - 6, s.y));
      a.ui.style.transform = `translate(${lx | 0}px,${ly | 0}px) translate(-50%,-100%)`;
      if (a.uiBar) { const bw = Math.round(a.hp / a.maxHp * 200) / 2; if (a._bw !== bw) { a._bw = bw; a.uiBar.style.width = bw + "%"; } a.ui.classList.toggle("hurt", a.hp < a.maxHp || this.target === a); a.ui.classList.toggle("sel", this.target === a); } }
  }
  /** số sát thương bay lên kiểu video: nhiều đòn liên tiếp xếp chồng thành cột, bạo kích to vàng, máu hồi xanh, "Né" */
  floatText(a, txt, color = "#fff", big = false, kind = "") {
    const now = this.t || performance.now() / 1000; if (!a._pop || now - a._pop.t > 0.55) a._pop = { t: now, n: 0, jx: rand(-0.35, 0.35) }; a._pop.t = now; const n = a._pop.n++ % 6;
    const s = this.project(a.x + a._pop.jx, a.y + a.h * 0.95, a.z);
    const d = document.createElement("div"); d.className = "dmg" + (big ? " big" : "") + (kind ? " " + kind : ""); d.style.color = color;
    d.innerHTML = kind === "crit" ? `<small>Bạo kích</small>${txt}` : txt; d.style.left = s.x + "px"; d.style.top = (s.y - n * 19) + "px";
    this.ov.appendChild(d); setTimeout(() => d.remove(), kind === "crit" ? 1400 : 1100);
  }
  /** bay vật phẩm từ quái tới người chơi */
  lootFly(from, label, cb) {
    const E = this.engine, e = this.fxRoot.createChild("Loot"); const r = e.addComponent(G.MeshRenderer); r.mesh = G.PrimitiveMesh.createSphere(E, 0.16, 10);
    const m = new G.UnlitMaterial(E); m.baseColor.set(1, 0.85, 0.3, 1); r.setMaterial(m); const x0 = from.x + rand(-0.6, 0.6), z0 = from.z + rand(-0.6, 0.6), y0 = from.y + 0.4; let t = -rand(0.2, 0.5);
    const self = this; class Fly extends G.Script { onUpdate(dt) { t += dt; const p = self.player; if (!p) return e.destroy(); const k = clamp(t / 0.7, 0, 1), kk = k * k;
      e.transform.setPosition(lerp(x0, p.x, kk), lerp(y0, p.y + 1, kk) + Math.sin(k * Math.PI) * 1.6 + (t < 0 ? 0.3 * Math.sin(t * 20) : 0), lerp(z0, p.z, kk)); if (k >= 1) { e.destroy(); cb?.(); } } }
    e.addComponent(Fly);
  }

  /* ---------------- input: chạm/nhấp đất, chạm quái, phím, cần điều khiển */
  _input() {
    this.keys = {}; this.joy = { x: 0, y: 0 };
    addEventListener("keydown", (e) => { const k = e.key.toLowerCase(); if ("wasd".includes(k) && k.length === 1) this.keys[k] = true; if (k.startsWith("arrow")) this.keys[{ arrowup: "w", arrowdown: "s", arrowleft: "a", arrowright: "d" }[k]] = true; this.emit("key", k, e); });
    addEventListener("keyup", (e) => { const k = e.key.toLowerCase(); this.keys[k.length === 1 ? k : { arrowup: "w", arrowdown: "s", arrowleft: "a", arrowright: "d" }[k]] = false; });
    let down = null;
    this.cv.addEventListener("pointerdown", (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
    this.cv.addEventListener("pointerup", (e) => { if (!down) return; const mv = Math.hypot(e.clientX - down.x, e.clientY - down.y); down = null; if (mv < 10) this._tap(e.clientX, e.clientY); });
    this.cv.addEventListener("wheel", (e) => { this.view.dist = clamp(this.view.dist * (e.deltaY > 0 ? 1.1 : 0.9), 8, 34); }, { passive: true });
  }
  _tap(cx, cy) {
    const r = this.cv.getBoundingClientRect(), x = cx - r.left, y = cy - r.top;
    let best = null, bd = 46; for (const a of this.actors) { if (a.dead || a === this.player || a._culled) continue; for (const hh of [0.5, 0.9]) { const s = this.project(a.x, a.y + a.h * hh, a.z); const d = Math.hypot(s.x - x, s.y - y); if (d < bd) { bd = d; best = a; } } }
    if (best) { this.setTarget(best); this.emit("tapActor", best); return; }
    const p = this.pickGround(x, y); if (p) this.emit("tapGround", p);
  }
  pickGround(x, y) {
    const r = this.cv.width / this.cv.clientWidth, ray = new G.Ray(); this.cam.screenPointToRay(new Vector2(x * r, y * r), ray);
    let h = this.player ? this.player.y : 0; let p = new Vector3();
    for (let k = 0; k < 3; k++) { const d = ray.intersectPlane(new G.Plane(new Vector3(0, 1, 0), -h)); if (d < 0) return null; ray.getPoint(d, p); h = this.nav.h(p.x, p.z); }
    if (p.x < this.nav.minX || p.x > this.nav.maxX || p.z < this.nav.minZ || p.z > this.nav.maxZ) return null; return { x: p.x, z: p.z };
  }
  /** cần điều khiển ảo (gắn vào một phần tử) */
  joystick(el) {
    const knob = el.querySelector("i"); let id = null, cx = 0, cy = 0; const R = 46;
    el.addEventListener("pointerdown", (e) => { id = e.pointerId; el.setPointerCapture(id); const b = el.getBoundingClientRect(); cx = b.left + b.width / 2; cy = b.top + b.height / 2; mv(e); });
    const mv = (e) => { if (e.pointerId !== id) return; let dx = e.clientX - cx, dy = e.clientY - cy; const d = Math.hypot(dx, dy); if (d > R) { dx *= R / d; dy *= R / d; } knob.style.transform = `translate(${dx}px,${dy}px)`; this.joy.x = dx / R; this.joy.y = dy / R; };
    el.addEventListener("pointermove", mv); const up = (e) => { if (e.pointerId !== id) return; id = null; knob.style.transform = ""; this.joy.x = this.joy.y = 0; };
    el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
  }
  run() { this.engine.run(); }
}

/** CSS cho lớp HUD nổi (gọi 1 lần) */
export const HUD3D_CSS = `
#ov{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:5}
.hud3d{position:absolute;left:0;top:0;text-align:center;white-space:nowrap;font-size:12px;text-shadow:0 1px 2px #000,0 0 3px #000;will-change:transform}
.hud3d .nm{font-weight:600}.hud3d.mob .nm{color:#ffd0c0}.hud3d.boss .nm{color:#ff8a5a;font-size:14px}.hud3d.npc .nm{color:#9fe8ff}.hud3d.me .nm{color:#9dffb0}
.hud3d .tt{font-size:11px;color:#ffe39a}.hud3d .qm{font-size:20px;line-height:1;color:#ffd23a;font-weight:900}
.hud3d .hb{width:62px;height:6px;margin:2px auto 0;background:#000b;border:1px solid #000;border-radius:3px;overflow:hidden;display:none}.hud3d.boss .hb{width:120px;height:8px}
.hud3d.hurt .hb,.hud3d.me .hb,.hud3d.boss .hb{display:block}.hud3d .hb i{display:block;height:100%;background:linear-gradient(#ff6a5a,#b8201a)}.hud3d.me .hb i{background:linear-gradient(#6aff8a,#1a9a3a)}
.hud3d.sel .nm{color:#fff;text-decoration:underline}
.dmg{position:absolute;transform:translate(-50%,-50%);font:800 18px/1 "Segoe UI",sans-serif;text-shadow:0 2px 0 #000,0 0 4px #000;animation:dmgup 1.1s ease-out forwards;white-space:nowrap}
.dmg.big{font-size:26px}
.dmg.hit{font:900 20px/1 "Noto Serif",serif;-webkit-text-stroke:.6px #000}.dmg.hurt{font:900 19px/1 "Noto Serif",serif;-webkit-text-stroke:.6px #3a0000}
.dmg.crit{font:900 italic 30px/1 "Noto Serif",serif;-webkit-text-stroke:1px #6a2a00;text-shadow:0 0 10px #ff8a00,0 3px 0 #000;animation:dmgcrit 1.4s ease-out forwards;text-align:center}
.dmg.crit small{display:block;font:900 italic 13px "Noto Serif",serif;color:#fff;-webkit-text-stroke:0;text-shadow:0 0 6px #ff4a00,0 1px 0 #000}
.dmg.heal{font:900 18px/1 "Noto Serif",serif;-webkit-text-stroke:.5px #003a00}.dmg.miss{font:900 italic 18px/1 "Noto Serif",serif;letter-spacing:1px}
@keyframes dmgcrit{0%{transform:translate(-50%,-50%) scale(2.4);opacity:0}12%{transform:translate(-50%,-50%) scale(.9);opacity:1}20%{transform:translate(-50%,-50%) scale(1.1)}70%{transform:translate(-50%,-90%) scale(1);opacity:1}100%{transform:translate(-50%,-140%) scale(.9);opacity:0}}
@keyframes dmgup{0%{transform:translate(-50%,-30%) scale(.6);opacity:0}12%{transform:translate(-50%,-60%) scale(1.25);opacity:1}30%{transform:translate(-50%,-80%) scale(1)}100%{transform:translate(-50%,-260%);opacity:0}}`;
