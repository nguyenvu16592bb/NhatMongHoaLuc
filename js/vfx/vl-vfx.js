// [Mộng Võ Lâm] bản vá: hiệu ứng mặt đất bám theo độ cao địa hình (thay y=0 bằng y thật).
// Bộ VFX 2.5D "Võ Lâm 12 phái" cho Galacean Engine 1.6 — 100% code, không cần file ảnh/model.
//
//   import { VLVfx, SECTS } from "./vl-vfx.js";
//   const vfx = new VLVfx(engine, { camera });
//   vfx.play("vodang", "attack", { caster: hero, target: monster, targets: monsters });
//   vfx.skill("vodang", hero, monster, monsters);          // combo: vòng chân → tấn công → nổ → trúng quái
//   const aura = vfx.play("thieulam", "aura", { caster: hero });   // hiệu ứng lặp: aura.stop() để tắt
//
// Loại hiệu ứng: attack · buff · target · aura · circle · explosion · hit
import {
  Script, Entity, MeshRenderer, ModelMesh, PrimitiveMesh, UnlitMaterial, Color, Vector2, Vector3, Vector4,
  BlendFactor, RenderQueueType, CullMode, PointLight, Camera,
  ParticleRenderer, ParticleMaterial, ParticleSimulationSpace, ParticleCurveMode, ParticleGradientMode,
  ConeShape, SphereShape, HemisphereShape, BoxShape, Burst, CurveKey, ParticleCurve, ParticleCompositeCurve,
  GradientColorKey, GradientAlphaKey
} from "@galacean/engine";
import * as T from "./vl-textures.js";

/* ====================================================================== 12 PHÁI */
export const SECTS = [
  { id: "thieulam",  name: "Thiếu Lâm",  element: "Kim cương · Phật môn", colors: { core: "#fff6d6", main: "#ffc93c", edge: "#ff8a00" }, motif: "lotus",   particle: "spark",     attack: "palm",      buff: "bell",    special: "crack" },
  { id: "thienvuong", name: "Thiên Vương", element: "Hoả · Thương pháp",   colors: { core: "#ffe2c8", main: "#ff5a1f", edge: "#c81414" }, motif: "flame",   particle: "ember",     attack: "slash",     buff: "flame",   special: "crack" },
  { id: "duongmon",  name: "Đường Môn",  element: "Ám khí · Cơ quan",     colors: { core: "#eafff3", main: "#3ee88a", edge: "#0e9e5a" }, motif: "gear",    particle: "needle",    attack: "needles",   buff: "gear",    special: "needles" },
  { id: "ngudoc",    name: "Ngũ Độc",    element: "Độc · Cổ thuật",       colors: { core: "#f3dcff", main: "#b04dff", edge: "#5b1fb0", alt: "#46e07a" }, motif: "venom", particle: "bubble", attack: "orb", buff: "poison", special: "poison" },
  { id: "ngami",     name: "Nga Mi",     element: "Phật kiếm · Trị liệu", colors: { core: "#fff0f6", main: "#ff8fc3", edge: "#e2508e" }, motif: "blossom", particle: "petal",     attack: "petals",    buff: "petals",  special: "petals" },
  { id: "thuyyen",   name: "Thúy Yên",   element: "Băng · Đao pháp",      colors: { core: "#f2fbff", main: "#8fdcff", edge: "#3d8bff" }, motif: "snow",    particle: "snowflake", attack: "shards",    buff: "snow",    special: "ice" },
  { id: "caibang",   name: "Cái Bang",   element: "Phong · Chưởng pháp",  colors: { core: "#fff8dc", main: "#ffd27a", edge: "#c8902a" }, motif: "wind",    particle: "leaf",      attack: "dragonpalm", buff: "wind",   special: "wind" },
  { id: "thiennhan", name: "Thiên Nhẫn", element: "Ma hoả · Huyết",       colors: { core: "#ffd6dc", main: "#ff2b4a", edge: "#7a0026", alt: "#ff7a2b" }, motif: "demon", particle: "ember", attack: "eruption", buff: "darkflame", special: "darkfire" },
  { id: "vodang",    name: "Võ Đang",    element: "Thái cực · Kiếm khí",  colors: { core: "#f4fbff", main: "#9fd8ff", edge: "#5aa0ff" }, motif: "taiji",   particle: "spark",     attack: "swordqi",   buff: "taiji",   special: "swords" },
  { id: "conlon",    name: "Côn Lôn",    element: "Lôi · Bùa chú",        colors: { core: "#f6efff", main: "#b99bff", edge: "#6a4dff" }, motif: "thunder", particle: "glyph",     attack: "lightning", buff: "thunder", special: "lightning" },
  { id: "minhgiao",  name: "Minh Giáo",  element: "Thánh hoả",            colors: { core: "#fff3e0", main: "#ffa733", edge: "#ff4d00" }, motif: "sun",     particle: "flame",     attack: "fireball",  buff: "flame",   special: "fire" },
  { id: "doanthi",   name: "Đoàn Thị",   element: "Chỉ pháp · Lục mạch",  colors: { core: "#effffd", main: "#5ff2e0", edge: "#11a8c8" }, motif: "swords",  particle: "spark",     attack: "sixbeam",   buff: "swords",  special: "swords" }
];
export const SECT = Object.fromEntries(SECTS.map((s) => [s.id, s]));
export const TYPES = [
  ["attack", "Tấn công"], ["buff", "Buff"], ["target", "Mục tiêu"], ["aura", "Quanh người"], ["circle", "Vòng dưới chân"], ["explosion", "Vụ nổ"], ["hit", "Trúng quái"]
];

/* ====================================================================== tiện ích */
const clamp01 = (x) => Math.max(0, Math.min(1, x));
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeIn = (t) => Math.pow(clamp01(t), 2);
const easeOutBack = (t, s = 1.7) => { t = clamp01(t) - 1; return 1 + t * t * ((s + 1) * t + s); };
/** 0..1: bật trong [0,fi], tắt trong [1-fo,1] (theo thời gian chuẩn hoá) */
const env = (lt, fi = 0.1, fo = 0.3) => (lt < 0 || lt > 1 ? 0 : Math.min(1, lt / fi, (1 - lt) / fo));
const rand = (a, b) => a + Math.random() * (b - a);
export function hexColor(hex, k = 1, a = 1) { const n = parseInt(hex.slice(1), 16); return new Color(((n >> 16) / 255) * k, (((n >> 8) & 255) / 255) * k, ((n & 255) / 255) * k, a); }

/* ---------------- mesh (cache theo engine) */
const meshCache = new WeakMap();
function cached(engine, key, make) { let m = meshCache.get(engine); if (!m) meshCache.set(engine, (m = new Map())); if (!m.has(key)) m.set(key, make()); return m.get(key); }
function buildMesh(engine, pos, uv, idx) {
  const m = new ModelMesh(engine); m.setPositions(pos); m.setUVs(uv);
  m.setIndices(Uint16Array.from(idx)); m.addSubMesh(0, idx.length); m.uploadData(true);
  m.__geo = { pos: pos.flatMap((v) => [v.x, v.y, v.z]), uv: uv.flatMap((v) => [v.x, v.y]), idx: [...idx] }; return m;
}
const M = {
  ground: (e) => cached(e, "ground", () => { const m = PrimitiveMesh.createPlane(e, 1, 1);
    m.__geo = { pos: [-0.5, 0, -0.5, 0.5, 0, -0.5, 0.5, 0, 0.5, -0.5, 0, 0.5], uv: [0, 0, 1, 0, 1, 1, 0, 1], idx: [0, 2, 1, 0, 3, 2] }; return m; }),               // XZ, nhìn lên +Y
  board: (e) => cached(e, "board", () => buildMesh(e, [new Vector3(-0.5, -0.5, 0), new Vector3(0.5, -0.5, 0), new Vector3(0.5, 0.5, 0), new Vector3(-0.5, 0.5, 0)],
    [new Vector2(0, 1), new Vector2(1, 1), new Vector2(1, 0), new Vector2(0, 0)], [0, 1, 2, 0, 2, 3])),                       // XY, nhìn +Z
  boardBottom: (e) => cached(e, "boardB", () => buildMesh(e, [new Vector3(-0.5, 0, 0), new Vector3(0.5, 0, 0), new Vector3(0.5, 1, 0), new Vector3(-0.5, 1, 0)],
    [new Vector2(0, 1), new Vector2(1, 1), new Vector2(1, 0), new Vector2(0, 0)], [0, 1, 2, 0, 2, 3])),                       // XY, gốc ở đáy
  /** quad nằm ngang dọc trục +X (0..1), rộng theo Z — cho kim, kiếm khí, tia */
  flat: (e) => cached(e, "flat", () => buildMesh(e, [new Vector3(0, 0, -0.5), new Vector3(1, 0, -0.5), new Vector3(1, 0, 0.5), new Vector3(0, 0, 0.5)],
    [new Vector2(0, 0), new Vector2(1, 0), new Vector2(1, 1), new Vector2(0, 1)], [0, 2, 1, 0, 3, 2])),
  tube: (e, seg = 32) => cached(e, "tube" + seg, () => {
    const p = [], u = [], i = [];
    for (let k = 0; k <= seg; k++) { const a = k / seg * Math.PI * 2, x = Math.cos(a), z = Math.sin(a); p.push(new Vector3(x, 0, z), new Vector3(x, 1, z)); u.push(new Vector2(k / seg, 1), new Vector2(k / seg, 0)); }
    for (let k = 0; k < seg; k++) { const a = k * 2; i.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    return buildMesh(e, p, u, i);
  }),
  helix: (e, turns = 1.6) => cached(e, "helix" + turns, () => {
    const p = [], u = [], i = [], seg = 96;
    for (let k = 0; k <= seg; k++) { const t = k / seg, a = t * turns * Math.PI * 2, r = 1 - 0.35 * t, w = 0.14 * Math.pow(Math.sin(Math.PI * t), 0.7);
      p.push(new Vector3(Math.cos(a) * r, t - w, Math.sin(a) * r), new Vector3(Math.cos(a) * r, t + w, Math.sin(a) * r)); u.push(new Vector2(0, (1 - t) * 3), new Vector2(1, (1 - t) * 3)); }
    for (let k = 0; k < seg; k++) { const a = k * 2; i.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    return buildMesh(e, p, u, i);
  }),
  /** quạt (cung chém) nằm ngang: góc 0..1 (×span), bán kính r0..1 */
  arc: (e, span = 200) => cached(e, "arc" + span, () => {
    const p = [], u = [], i = [], seg = 48, r0 = 0.55, s = span * Math.PI / 180;
    for (let k = 0; k <= seg; k++) { const t = k / seg, a = -s / 2 + t * s; p.push(new Vector3(Math.sin(a) * r0, 0, Math.cos(a) * r0), new Vector3(Math.sin(a), 0, Math.cos(a))); u.push(new Vector2(t, 1), new Vector2(t, 0)); }
    for (let k = 0; k < seg; k++) { const a = k * 2; i.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    return buildMesh(e, p, u, i);
  }),
  sphere: (e) => cached(e, "sphere", () => { const m = PrimitiveMesh.createSphere(e, 1, 32);
    const pos = [], uv = [], idx = [], S = 24, R = 12;
    for (let j = 0; j <= R; j++) for (let i = 0; i <= S; i++) { const th = j / R * Math.PI, ph = i / S * Math.PI * 2;
      pos.push(-Math.cos(ph) * Math.sin(th), Math.cos(th), Math.sin(ph) * Math.sin(th)); uv.push(i / S, j / R); }
    for (let j = 0; j < R; j++) for (let i = 0; i < S; i++) { const a = j * (S + 1) + i, b = a + S + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    m.__geo = { pos, uv, idx }; return m; })
};

/* ---------------- vật liệu */
function material(engine, texture, color, mode = "add") {
  const m = new UnlitMaterial(engine);
  m.baseTexture = texture; m.baseColor = color.clone ? color.clone() : color;
  m.isTransparent = true;
  const b = m.renderState.blendState.targetBlendState;
  b.enabled = true; b.sourceColorBlendFactor = BlendFactor.SourceAlpha;
  b.destinationColorBlendFactor = mode === "add" ? BlendFactor.One : BlendFactor.OneMinusSourceAlpha;
  b.sourceAlphaBlendFactor = BlendFactor.One; b.destinationAlphaBlendFactor = BlendFactor.One;
  m.renderState.depthState.writeEnabled = false;
  m.renderState.renderQueueType = RenderQueueType.Transparent;
  m.renderState.rasterState.cullMode = CullMode.Off;
  return m;
}

/* ====================================================================== Fx: một hiệu ứng có dòng thời gian */
export class Fx extends Script {
  init(sys, o) {
    this.sys = sys; this.o = o; this.t = 0; this.els = []; this.events = []; this.duration = o.duration ?? 1; this.loop = !!o.loop; this.stopping = -1;
    this.follow = o.follow || null; this.followOffset = o.followOffset || new Vector3();
    return this;
  }
  /** Thêm phần tử: { e, mat, t0, t1, update(lt, t, el), bill: "full"|"yaw" } */
  add(el) { el.t0 ??= 0; el.t1 ??= this.duration; el.base = el.mat ? el.mat.baseColor.a : 1; el.e.isActive = false; this.els.push(el); return el; }
  at(t, fn) { this.events.push({ t, fn, done: false }); }
  /** Dừng hiệu ứng lặp: mờ dần trong `fade` giây rồi huỷ */
  stop(fade = 0.4) { if (this.stopping < 0) { this.stopping = this.t; this.fadeTime = fade; for (const p of this.entity.getComponentsIncludeChildren(ParticleRenderer, [])) p.generator.stop(); } }
  onUpdate(dt) {
    const t = (this.t += dt);
    if (this.follow && !this.follow.destroyed) { const p = this.follow.transform.worldPosition; this.entity.transform.setPosition(p.x + this.followOffset.x, p.y + this.followOffset.y, p.z + this.followOffset.z); }
    for (const ev of this.events) if (!ev.done && t >= ev.t) { ev.done = true; try { ev.fn(); } catch (e) { console.error(e); } }
    const fadeK = this.stopping >= 0 ? clamp01(1 - (t - this.stopping) / this.fadeTime) : 1;
    const cam = this.sys.camera?.entity.transform;
    for (const el of this.els) {
      const on = t >= el.t0 && (t <= el.t1 || el.t1 < 0);
      el.e.isActive = on;
      if (!on) continue;
      const lt = el.t1 < 0 ? t - el.t0 : (t - el.t0) / Math.max(1e-4, el.t1 - el.t0);
      if (el.update) el.update(lt, t, el);
      if (el.mat && el.alpha !== undefined) el.mat.baseColor.a = el.base * el.alpha * fadeK;
      if (cam && el.bill === "full") {
        if (el.roll || el.spin) { _q.copyFrom(cam.worldRotationQuaternion); _q.rotateZ(((el.roll || 0) + (el.spin || 0) * 57.3) * Math.PI / 180); el.e.transform.worldRotationQuaternion = _q; }
        else el.e.transform.worldRotationQuaternion = cam.worldRotationQuaternion;
      } else if (cam && el.bill === "yaw") { const c = cam.worldPosition, p = el.e.transform.worldPosition; el.e.transform.worldRotationQuaternion = yawQ(Math.atan2(c.x - p.x, c.z - p.z)); }
    }
    const end = this.stopping >= 0 ? this.stopping + this.fadeTime : this.loop ? Infinity : this.duration;
    if (t >= end) { this.o.onComplete?.(); this.entity.destroy(); }
  }
}
import { Quaternion } from "@galacean/engine";
const _q = new Quaternion(), _yq = new Quaternion();
function yawQ(rad) { Quaternion.rotationYawPitchRoll(rad, 0, 0, _yq); return _yq; }

/* ====================================================================== bộ dựng phần tử */
class Builder {
  constructor(sys, fx, sect) { this.sys = sys; this.engine = sys.engine; this.fx = fx; this.s = sect; this.root = fx.entity; }
  col(k = "main", mul = 1, a = 1) { return hexColor(this.s.colors[k] || this.s.colors.main, mul, a); }
  node(name, parent = this.root) { return parent.createChild(name); }
  renderer(e, mesh, mat) { const r = e.addComponent(MeshRenderer); r.mesh = mesh; r.setMaterial(mat); r.castShadows = false; r.receiveShadows = false; return r; }
  /** decal mặt đất */
  ground(texture, color, size, o = {}) {
    const e = this.node(o.name || "ground", o.parent); e.transform.setPosition(o.x || 0, o.y ?? 0.02, o.z || 0);
    const mat = material(this.engine, texture, color, o.mode); mat.__mode = o.mode || "add"; this.renderer(e, M.ground(this.engine), mat);
    e.transform.setScale(size, 1, size);
    return this.fx.add({ e, mat, t0: o.t0, t1: o.t1, update: o.update, alpha: 1 });
  }
  /** billboard luôn quay về camera */
  board(texture, color, w, h, o = {}) {
    const e = this.node(o.name || "board", o.parent); e.transform.setPosition(o.x || 0, o.y || 0, o.z || 0);
    const mat = material(this.engine, texture, color, o.mode); mat.__mode = o.mode || "add"; this.renderer(e, o.bottom ? M.boardBottom(this.engine) : M.board(this.engine), mat);
    e.transform.setScale(w, h, 1);
    return this.fx.add({ e, mat, t0: o.t0, t1: o.t1, update: o.update, alpha: 1, bill: o.bill || "full" });
  }
  /** quad nằm ngang từ (x,z) theo hướng yaw (rad), dài len rộng wid */
  flat(texture, color, len, wid, o = {}) {
    const e = this.node(o.name || "flat", o.parent); e.transform.setPosition(o.x || 0, o.y || 1, o.z || 0);
    e.transform.setRotation(0, (o.yaw || 0) * 180 / Math.PI, 0);
    const mat = material(this.engine, texture, color, o.mode); mat.__mode = o.mode || "add"; this.renderer(e, M.flat(this.engine), mat);
    e.transform.setScale(len, 1, wid);
    return this.fx.add({ e, mat, t0: o.t0, t1: o.t1, update: o.update, alpha: 1 });
  }
  mesh(mesh, texture, color, o = {}) {
    const e = this.node(o.name || "mesh", o.parent); e.transform.setPosition(o.x || 0, o.y || 0, o.z || 0);
    const mat = material(this.engine, texture, color, o.mode); mat.__mode = o.mode || "add"; this.renderer(e, mesh, mat);
    return this.fx.add({ e, mat, t0: o.t0, t1: o.t1, update: o.update, alpha: 1 });
  }
  /** hệ hạt (ParticleRenderer) */
  particles(o) {
    const e = this.node(o.name || "particles", o.parent); e.transform.setPosition(o.x || 0, o.y || 0, o.z || 0);
    if (o.rot) e.transform.setRotation(...o.rot);
    const pr = e.addComponent(ParticleRenderer);
    const pm = new ParticleMaterial(this.engine); pm.baseTexture = o.tex || T.shapeTex[this.s.particle](this.engine); pm.baseColor = new Color(1, 1, 1, 1);
    const pb = pm.renderState.blendState.targetBlendState; pb.sourceColorBlendFactor = BlendFactor.SourceAlpha; pb.destinationColorBlendFactor = o.mode === "alpha" ? BlendFactor.OneMinusSourceAlpha : BlendFactor.One;
    pr.setMaterial(pm);
    const g = pr.generator, m = g.main;
    const PS = this.sys.particleScale ?? 1; m.duration = o.duration ?? 0.2; m.isLoop = !!o.loop; m.maxParticles = Math.max(8, Math.round((o.max ?? 200) * PS));
    m.simulationSpace = o.local ? ParticleSimulationSpace.Local : ParticleSimulationSpace.World;
    const two = (c, a, b) => { c.mode = ParticleCurveMode.TwoConstants; c.constantMin = a; c.constantMax = b; };
    two(m.startLifetime, ...(o.life || [0.4, 0.8])); two(m.startSpeed, ...(o.speed || [1, 3])); two(m.startSize, ...(o.size || [0.08, 0.2]));
    if (o.spin !== false) two(m.startRotationZ, 0, 360);
    m.gravityModifier.constant = o.gravity ?? 0;
    m.startColor.mode = ParticleGradientMode.TwoConstants; m.startColor.constantMin = o.c1 || this.col("core"); m.startColor.constantMax = o.c2 || this.col("main");
    const sh = o.shape || "sphere";
    let shape;
    if (sh === "sphere") { shape = new SphereShape(); shape.radius = o.radius ?? 0.2; }
    else if (sh === "hemi") { shape = new HemisphereShape(); shape.radius = o.radius ?? 0.2; }
    else if (sh === "box") { shape = new BoxShape(); shape.size = new Vector3(...(o.box || [1, 0.1, 1])); }
    else { shape = new ConeShape(); shape.radius = o.radius ?? 0.3; shape.angle = o.angle ?? 15; }
    g.emission.shape = shape;
    g.emission.rateOverTime.constant = (o.rate ?? 0) * PS;
    if (o.burst) g.emission.addBurst(new Burst(o.burstAt ?? 0, new ParticleCompositeCurve(Math.max(2, Math.round(o.burst * PS)))));
    const col = g.colorOverLifetime; col.enabled = true; col.color.mode = ParticleGradientMode.Gradient;
    col.color.gradient.setKeys([new GradientColorKey(0, new Color(1, 1, 1, 1)), new GradientColorKey(1, new Color(1, 1, 1, 1))], [new GradientAlphaKey(0, 1), new GradientAlphaKey(0.6, 0.85), new GradientAlphaKey(1, 0)]);
    const sz = g.sizeOverLifetime; sz.enabled = true; sz.size = new ParticleCompositeCurve(new ParticleCurve(...(o.sizeCurve || [[0, 0.5], [0.15, 1], [1, 0]]).map(([t, v]) => new CurveKey(t, v))));
    if (o.spinSpeed) { const r = g.rotationOverLifetime; r.enabled = true; r.rotationZ.mode = ParticleCurveMode.TwoConstants; r.rotationZ.constantMin = -o.spinSpeed; r.rotationZ.constantMax = o.spinSpeed; }
    if (o.force) { const f = g.forceOverLifetime; f.enabled = true; f.forceX.constant = o.force[0]; f.forceY.constant = o.force[1]; f.forceZ.constant = o.force[2]; }
    return this.fx.add({ e, t0: o.t0 ?? 0, t1: o.t1 ?? this.fx.duration, update: o.update, pr, cfg: { ...o, c1: m.startColor.constantMin, c2: m.startColor.constantMax, tex: pm.baseTexture, mode: o.mode || "add" } });
  }
  light(color, peak, o = {}) {
    if ((this.sys.particleScale ?? 1) < 0.5) return this.fx.add({ e: this.node("lightOff"), t0: 0, t1: 0.01, update: () => {} }); // máy yếu: bỏ đèn điểm phụ, giữ hiệu ứng chính
    const e = this.node("light"); e.transform.setPosition(o.x || 0, o.y ?? 1, o.z || 0);
    const l = e.addComponent(PointLight); l.distance = o.distance ?? 6; const c = hexColor(color);
    return this.fx.add({ e, t0: o.t0 ?? 0, t1: o.t1 ?? 0.6, update: (lt) => { const k = env(lt, 0.08, 0.8) * peak; l.color.set(c.r * k, c.g * k, c.b * k, 1); } });
  }
}

/* ====================================================================== hệ thống */
export class VLVfx {
  constructor(engine, o = {}) {
    this.engine = engine; this.camera = o.camera || null;
    this.scene = engine.sceneManager.activeScene;
    this.root = o.root || this.scene.getRootEntity() || this.scene.createRootEntity("VFX");
    this.scale = o.scale ?? 1; this.damageNumbers = o.damageNumbers ?? true;
  }
  _fx(name, pos, o) {
    const e = this.root.createChild("VFX_" + name);
    if (pos) e.transform.setPosition(pos.x, pos.y, pos.z);
    const s = o.scale ?? this.scale; e.transform.setScale(s, s, s);
    return e.addComponent(Fx).init(this, o);
  }
  /** chạy 1 hiệu ứng. type: attack|buff|target|aura|circle|explosion|hit */
  play(sectId, type, o = {}) {
    const sect = typeof sectId === "string" ? SECT[sectId] : sectId;
    if (!sect) throw new Error("Không có phái " + sectId);
    const fn = BUILD[type]; if (!fn) throw new Error("Không có loại hiệu ứng " + type);
    return fn(this, sect, o);
  }
  /** combo đầy đủ: vòng chân (vận công) → tấn công → nổ → trúng quái */
  skill(sectId, caster, target, targets = [target], o = {}) {
    const circ = this.play(sectId, "circle", { caster, duration: 0.9, loop: false });
    circ.at(o.castTime ?? 0.38, () => this.play(sectId, "attack", { caster, target, targets, ...o })); // theo đồng hồ engine (pause được)
    return circ;
  }
  /** vị trí thế giới của entity (+ độ cao) */
  pos(ent, h = 0) { const p = ent instanceof Entity ? ent.transform.worldPosition : ent; return new Vector3(p.x, p.y + h, p.z); }
}

/* ====================================================================== các loại hiệu ứng */
const BUILD = {};

/* ---------- VÒNG DƯỚI CHÂN (lặp nếu loop) */
BUILD.circle = (sys, s, o) => {
  const loop = o.loop ?? true, D = o.duration ?? 1.2;
  const fx = sys._fx("circle_" + s.id, sys.pos(o.caster || o.at || new Vector3()), { ...o, loop, duration: D, follow: o.caster instanceof Entity ? o.caster : null });
  const B = new Builder(sys, fx, s), E = sys.engine;
  const R = o.radius ?? 2.4;
  const big = B.ground(T.sectCircleTex(E, s), new Color(1, 1, 1, 1), R, { y: 0.03, t1: loop ? -1 : D, update: (lt, t, el) => {
    const k = easeOutBack(t / 0.35); el.e.transform.setScale(R * k, 1, R * k); el.e.transform.setRotation(0, t * 25, 0);
    el.alpha = (0.85 + 0.15 * Math.sin(t * 6)) * (loop ? 1 : env(lt, 0.05, 0.3)); } });
  B.ground(T.ringTex(E), B.col("main"), R * 1.05, { y: 0.035, t1: loop ? -1 : D, update: (lt, t, el) => {
    const p = (t * 0.8) % 1; el.e.transform.setScale(R * (0.4 + 0.75 * p), 1, R * (0.4 + 0.75 * p)); el.alpha = (1 - p) * 0.8 * (loop ? 1 : env(lt, 0.05, 0.3)); } });
  B.ground(T.glowTex(E), B.col("main", 1, 0.6), R * 1.2, { y: 0.025, t1: loop ? -1 : D, update: (lt, t, el) => { el.alpha = 0.6 * (loop ? 1 : env(lt, 0.05, 0.3)); } });
  B.particles({ shape: "box", box: [R * 0.8, R * 0.8, 0.02], rate: 22, loop: true, duration: 1, life: [0.6, 1.2], speed: [0.2, 0.8], size: [0.05, 0.14], force: [0, 1.2, 0], rot: [90, 0, 0], t1: loop ? -1 : D, local: false });
  return fx;
};

/* ---------- CHỈ ĐỊNH MỤC TIÊU (lặp) */
BUILD.target = (sys, s, o) => {
  const tgt = o.target || o.caster;
  const fx = sys._fx("target_" + s.id, sys.pos(tgt), { ...o, loop: o.loop ?? true, duration: o.duration ?? 1, follow: tgt instanceof Entity ? tgt : null });
  const B = new Builder(sys, fx, s), E = sys.engine, R = o.radius ?? 1.4, H = o.height ?? 2.1;
  B.ground(T.reticleTex(E), B.col("main"), R, { y: 0.04, t1: -1, update: (lt, t, el) => { const k = easeOutBack(t / 0.25) * (1 + 0.06 * Math.sin(t * 7)); el.e.transform.setScale(R * k, 1, R * k); el.e.transform.setRotation(0, -t * 60, 0); el.alpha = 1; } });
  B.ground(T.ringTex(E), B.col("core"), R, { y: 0.045, t1: -1, update: (lt, t, el) => { const p = (t * 1.2) % 1, sc = R * (1.4 - 0.7 * p); el.e.transform.setScale(sc, 1, sc); el.alpha = p * 0.9; } });
  B.board(T.chevronTex(E), B.col("main", 1.1), 0.42, 0.42, { y: H, t1: -1, update: (lt, t, el) => { el.e.transform.setPosition(0, H + 0.12 * Math.abs(Math.sin(t * 5)), 0); el.alpha = Math.min(1, t * 5); } });
  B.board(T.glowTex(E), B.col("main", 1, 0.5), 0.7, 0.7, { y: H, t1: -1, update: (lt, t, el) => { el.e.transform.setPosition(0, H + 0.12 * Math.abs(Math.sin(t * 5)), 0); el.alpha = 0.5 * Math.min(1, t * 5); } });
  return fx;
};

/* ---------- QUANH NGƯỜI (aura, lặp) */
BUILD.aura = (sys, s, o) => {
  const c = o.caster;
  const fx = sys._fx("aura_" + s.id, sys.pos(c), { ...o, loop: o.loop ?? true, duration: o.duration ?? 2, follow: c instanceof Entity ? c : null });
  const B = new Builder(sys, fx, s), E = sys.engine, ptex = T.shapeTex[s.particle](E);
  B.ground(T.glowTex(E), B.col("main", 1, 0.8), 2.2, { y: 0.02, t1: -1, update: (lt, t, el) => { el.alpha = Math.min(1, t * 3) * (0.8 + 0.2 * Math.sin(t * 4)); } });
  B.ground(T.ringTex(E), B.col("main"), 1.5, { y: 0.03, t1: -1, update: (lt, t, el) => { const p = (t * 0.7) % 1; el.e.transform.setScale(0.8 + 1.0 * p, 1, 0.8 + 1.0 * p); el.alpha = (1 - p) * 0.8 * Math.min(1, t * 3); } });
  B.board(T.glowTex(E), B.col("main", 1, 0.35), 1.6, 2.2, { y: 0.95, t1: -1, update: (lt, t, el) => { el.alpha = Math.min(1, t * 2) * (0.3 + 0.08 * Math.sin(t * 5)); } });
  // dải xoắn chậm
  for (let i = 0; i < 2; i++) B.mesh(M.helix(E, 1.2), T.streakTex(E), B.col(i ? "core" : "main", 1, 0.55), { y: 0.1, t1: -1, update: (lt, t, el) => {
    el.e.transform.setScale(0.72, 2.0, 0.72); el.e.transform.setRotation(0, i * 180 + t * 110, 0); el.mat.tilingOffset = new Vector4(1, 1, 0, -t * 1.4); el.alpha = Math.min(1, t * 2) * 0.85; } });
  // biểu tượng phái bay vòng quanh
  const n = 6;
  for (let i = 0; i < n; i++) B.board(ptex, B.col(i % 2 ? "core" : "main", 1.2), 0.36, 0.36, { t1: -1, update: (lt, t, el) => {
    const a = t * 1.6 + i / n * Math.PI * 2, y = 0.55 + 0.45 * Math.sin(t * 1.3 + i * 1.7);
    el.e.transform.setPosition(Math.cos(a) * 0.75, y + 0.35, Math.sin(a) * 0.75); el.alpha = Math.min(1, t * 2) * (0.75 + 0.25 * Math.sin(t * 6 + i)); } });
  B.particles({ shape: "cone", radius: 0.55, angle: 4, rate: 16, loop: true, duration: 1, life: [0.8, 1.4], speed: [0.4, 1.0], size: [0.05, 0.12], rot: [90, 0, 0], force: [0, 0.6, 0], t1: -1, spinSpeed: s.particle === "petal" || s.particle === "leaf" ? 180 : 0 });
  return fx;
};

/* ---------- BUFF (một lần, ~1.6 s) */
BUILD.buff = (sys, s, o) => {
  const c = o.caster, D = 1.7;
  const fx = sys._fx("buff_" + s.id, sys.pos(c), { ...o, duration: D, follow: c instanceof Entity ? c : null });
  const B = new Builder(sys, fx, s), E = sys.engine;
  B.ground(T.sectCircleTex(E, s), new Color(1, 1, 1, 1), 2.2, { y: 0.03, t1: D, update: (lt, t, el) => { const k = 2.2 * easeOutBack(t / 0.3); el.e.transform.setScale(k, 1, k); el.e.transform.setRotation(0, t * 60, 0); el.alpha = env(lt, 0.05, 0.4); } });
  B.ground(T.ringTex(E), B.col("core"), 1, { y: 0.04, t1: 0.6, update: (lt, t, el) => { const k = 0.5 + 3.5 * easeOut(lt); el.e.transform.setScale(k, 1, k); el.alpha = 1 - lt; } });
  B.mesh(M.tube(E), T.beamColumnTex(E), B.col("main"), { t1: D * 0.8, update: (lt, t, el) => { const g = easeOut(t / 0.25); el.e.transform.setScale(0.5 * (1.1 - 0.2 * g), 2.8 * g, 0.5 * (1.1 - 0.2 * g)); el.mat.tilingOffset = new Vector4(1, 1, t * 0.4, 0); el.alpha = env(lt, 0.05, 0.5) * 0.8; } });
  for (let i = 0; i < 2; i++) B.mesh(M.helix(E, 1.6), T.streakTex(E), B.col(i ? "core" : "main"), { t0: 0.05 * i, t1: D * 0.9, update: (lt, t, el) => {
    const k = easeOut((t - 0.05 * i) / 0.5); el.e.transform.setScale(0.8, 2.3 * Math.max(0.01, k), 0.8); el.e.transform.setRotation(0, i * 180 + t * 200, 0); el.mat.tilingOffset = new Vector4(1, 1, 0, -t * 2); el.alpha = env(lt, 0.1, 0.4) * 0.9; } });
  B.particles({ shape: "cone", radius: 0.7, angle: 8, rate: 50, burst: 30, duration: 0.9, life: [0.7, 1.3], speed: [1, 2.6], size: [0.07, 0.18], rot: [90, 0, 0], gravity: -0.2, t1: D, spinSpeed: 120 });
  // đặc trưng từng phái
  const k = s.buff;
  if (k === "bell") B.mesh(M.sphere(E), T.ringTex(E), B.col("main"), { y: 0.95, t1: D, update: (lt, t, el) => { const g = easeOutBack(t / 0.35); el.e.transform.setScale(1.05 * g, 1.25 * g, 1.05 * g); el.e.transform.setRotation(t * 20, t * 40, 0); el.alpha = env(lt, 0.05, 0.35) * 0.55; } });
  if (k === "flame" || k === "darkflame") B.mesh(M.tube(E), T.flameColumnTex(E), B.col(k === "darkflame" ? "edge" : "main", 1.1), { t1: D * 0.9, update: (lt, t, el) => { const g = easeOut(t / 0.3); el.e.transform.setScale(0.85, 1.9 * g, 0.85); el.mat.tilingOffset = new Vector4(1, 1, t * 0.5, 0); el.alpha = env(lt, 0.08, 0.45); } });
  if (k === "taiji" || k === "swords" || k === "gear") B.ground(T.sectCircleTex(E, s), new Color(1, 1, 1, 1), 1.2, { y: 2.6, t1: D, update: (lt, t, el) => { el.e.transform.setScale(1.2 * easeOutBack(t / 0.4), 1, 1.2 * easeOutBack(t / 0.4)); el.e.transform.setRotation(0, -t * 90, 0); el.alpha = env(lt, 0.1, 0.35); } });
  if (k === "thunder") for (let i = 0; i < 3; i++) B.board(T.boltTex(E, i), B.col("core"), 0.4, 2.4, { bottom: true, bill: "yaw", x: Math.cos(i * 2.1) * 0.6, z: Math.sin(i * 2.1) * 0.6, t0: 0.1 + i * 0.12, t1: 0.35 + i * 0.12, update: (lt, t, el) => { el.alpha = Math.random() > 0.25 ? 1 : 0.2; } });
  if (k === "poison" || k === "snow" || k === "petals" || k === "wind") B.particles({ shape: "sphere", radius: 0.9, burst: 26, duration: 0.2, life: [0.9, 1.5], speed: [0.2, 0.8], size: [0.12, 0.26], y: 1.0, t1: D, gravity: k === "snow" ? 0.15 : -0.1, spinSpeed: 200 });
  B.light(s.colors.main, 2.5, { y: 1.2, t1: 0.9 });
  return fx;
};

/* ---------- VỤ NỔ */
BUILD.explosion = (sys, s, o) => {
  const at = sys.pos(o.at || o.target || new Vector3()), D = 1.2, R = o.radius ?? 1;
  const fx = sys._fx("boom_" + s.id, new Vector3(at.x, at.y, at.z), { ...o, duration: D });
  const B = new Builder(sys, fx, s), E = sys.engine, H = 0.7;
  B.board(T.glowTex(E), B.col("core", 1.3), 1, 1, { y: H, t1: 0.35, update: (lt, t, el) => { const k = 0.5 + 3.4 * R * easeOut(lt); el.e.transform.setScale(k, k, 1); el.alpha = 1 - easeIn(lt); } });
  B.board(T.glowTex(E), B.col("main"), 1, 1, { y: H, t1: 0.7, update: (lt, t, el) => { const k = 1 + 3 * R * easeOut(lt); el.e.transform.setScale(k, k, 1); el.alpha = (1 - lt) * 0.9; } });
  B.ground(T.ringTex(E), B.col("main"), 1, { y: 0.05, t1: 0.6, update: (lt, t, el) => { const k = 0.6 + 5.2 * R * easeOut(lt); el.e.transform.setScale(k, 1, k); el.alpha = 1 - lt; } });
  B.ground(T.glowTex(E), B.col("main"), 3.2 * R, { y: 0.03, t1: 0.9, update: (lt, t, el) => { el.alpha = (1 - lt) * 0.7; } });
  if (s.special === "crack" || s.special === "fire" || s.special === "darkfire") B.ground(T.crackTex(E), B.col(s.special === "darkfire" ? "main" : "edge", 1.2), 2.4 * R, { y: 0.04, t1: D, update: (lt, t, el) => { el.alpha = env(lt, 0.03, 0.6); } });
  // khói (blend thường)
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + rand(0, 1); B.board(T.smokeTex(E), B.col("edge", 0.35, 0.9), 1, 1, { mode: "alpha", y: H, t0: 0.05, t1: D, update: (lt, t, el) => {
    const d = 0.3 + 0.9 * R * easeOut(lt); el.e.transform.setPosition(Math.cos(a) * d, H + 0.6 * easeOut(lt) + 0.1 * i, Math.sin(a) * d * 0.6); const k = (0.8 + 1.6 * easeOut(lt)) * R; el.e.transform.setScale(k, k, 1); el.alpha = (1 - lt) * 0.55; } }); }
  // mảnh văng (cầu) + tia lửa rơi
  B.particles({ y: H, shape: "sphere", radius: 0.2, burst: 46, duration: 0.15, life: [0.5, 1.0], speed: [3, 7 * R], size: [0.08, 0.22], gravity: 0.6, t1: D, spinSpeed: 300 });
  B.particles({ y: H, tex: T.shapeTex.spark(E), shape: "hemi", radius: 0.2, burst: 30, duration: 0.15, life: [0.3, 0.6], speed: [5, 10 * R], size: [0.05, 0.12], t1: D, c1: B.col("core"), c2: B.col("core") });
  // đặc trưng phái
  const sp = s.special;
  if (sp === "ice") for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; B.board(T.shapeTex.shard(E), B.col("core", 1.1), 0.32, 1.3, { bottom: true, bill: "yaw", x: Math.cos(a) * 0.9 * R, z: Math.sin(a) * 0.9 * R, t1: D, update: (lt, t, el) => { const k = easeOutBack(lt / 0.2); el.e.transform.setScale(0.32 * R, 1.3 * R * k * (1 - easeIn((lt - 0.7) / 0.3)), 1); el.alpha = env(lt, 0.02, 0.3); } }); }
  if (sp === "lightning") for (let i = 0; i < 3; i++) B.board(T.boltTex(E, i), B.col("core"), 0.6, 3.5, { bottom: true, bill: "yaw", x: rand(-0.4, 0.4), z: rand(-0.4, 0.4), t0: i * 0.07, t1: 0.25 + i * 0.07, update: (lt, t, el) => { el.alpha = Math.random() > 0.3 ? 1 : 0.15; } });
  if (sp === "darkfire" || sp === "fire") B.mesh(M.tube(E), T.flameColumnTex(E), B.col(sp === "darkfire" ? "main" : "main", 1.1), { t1: 0.9, update: (lt, t, el) => { const g = easeOut(lt / 0.25); el.e.transform.setScale(0.55 * R * (1 + 0.6 * lt), 2.4 * R * g * (1 - lt * 0.4), 0.55 * R * (1 + 0.6 * lt)); el.mat.tilingOffset = new Vector4(1, 1, t * 0.6, 0); el.alpha = env(lt, 0.05, 0.5) * 0.75; } });
  if (sp === "petals" || sp === "poison" || sp === "wind" || sp === "needles") B.particles({ y: H, shape: "sphere", radius: 0.3, burst: 24, duration: 0.15, life: [0.8, 1.4], speed: [1.5, 4 * R], size: [0.12, 0.26], gravity: sp === "poison" ? -0.15 : 0.2, t1: D, spinSpeed: 360 });
  if (sp === "swords") for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; B.flat(T.shapeTex.sword(E), B.col("core"), 1, 0.25, { yaw: a, y: 0.25, t1: 0.7, update: (lt, t, el) => { const d = 0.2 + 1.6 * R * easeOut(lt); el.e.transform.setPosition(Math.cos(a) * d * 0.3, 0.25, -Math.sin(a) * d * 0.3); el.e.transform.setScale(d, 1, 0.28); el.alpha = 1 - lt; } }); }
  B.light(s.colors.main, 4, { y: 1, t1: 0.7, distance: 8 * R });
  if (o.shake !== false && sys.camera) shake(sys, 0.18 * R, 0.25);
  return fx;
};

/* ---------- TRÚNG QUÁI */
BUILD.hit = (sys, s, o) => {
  const tgt = o.target, from = o.from ? sys.pos(o.from) : null;
  const p = sys.pos(tgt, o.height ?? 0.9), D = 1.0;
  const fx = sys._fx("hit_" + s.id, p, { ...o, duration: D });
  const B = new Builder(sys, fx, s), E = sys.engine;
  let dir = new Vector3(0, 0, 1);
  if (from) { dir = new Vector3(p.x - from.x, 0, p.z - from.z); if (dir.length() < 1e-4) dir.set(0, 0, 1); dir.normalize(); }
  B.board(T.glowTex(E), B.col("core", 1.4), 1, 1, { t1: 0.25, update: (lt, t, el) => { const k = 0.6 + 2.2 * easeOut(lt); el.e.transform.setScale(k, k, 1); el.alpha = 1 - lt; } });
  const rot = rand(-50, 50);
  B.board(T.slashMarkTex(E), B.col("core", 1.2), 1.5, 0.38, { t1: 0.3, update: (lt, t, el, q) => { const k = 0.5 + 1.1 * easeOut(lt / 0.4); el.e.transform.setScale(1.5 * k, 0.38 * (1 - lt * 0.7), 1); el.alpha = 1 - easeIn(lt); el.roll = rot; } });
  B.board(T.slashMarkTex(E), B.col("main", 1.2), 1.3, 0.3, { t0: 0.04, t1: 0.32, update: (lt, t, el) => { const k = 0.4 + 0.9 * easeOut(lt / 0.4); el.e.transform.setScale(1.3 * k, 0.3 * (1 - lt * 0.7), 1); el.alpha = 1 - easeIn(lt); el.roll = rot + 90; } });
  // tia văng ngược hướng đòn (hình nón quay theo hướng dir)
  const yaw = Math.atan2(dir.x, dir.z) * 180 / Math.PI;
  B.particles({ tex: T.shapeTex.spark(E), shape: "cone", angle: 38, radius: 0.05, rot: [0, yaw + 180, 0], burst: 22, duration: 0.1, life: [0.2, 0.45], speed: [3, 7], size: [0.05, 0.14], t1: D, c1: B.col("core"), c2: B.col("main") });
  B.particles({ shape: "sphere", radius: 0.15, burst: 12, duration: 0.1, life: [0.4, 0.8], speed: [1, 3], size: [0.08, 0.18], gravity: 0.5, t1: D, spinSpeed: 300 });
  B.ground(T.ringTex(E), B.col("main"), 1, { y: -(o.height ?? 0.9) + 0.04, t1: 0.4, update: (lt, t, el) => { const k = 0.3 + 1.6 * easeOut(lt); el.e.transform.setScale(k, 1, k); el.alpha = 1 - lt; } });
  // quái giật lùi
  const body = tgt?.findByName?.("Body") || null;
  if (body) { const base = body.transform.position.clone(); fx.add({ e: fx.entity.createChild("flinch"), t1: 0.35, update: (lt) => { const k = Math.sin(clamp01(lt) * Math.PI) * 0.18 * (1 - lt); body.transform.setPosition(base.x + dir.x * k, base.y, base.z + dir.z * k); body.transform.setScale(1 + k * 0.6, 1 - k * 0.8, 1 + k * 0.6); if (lt >= 1) { body.transform.position = base; body.transform.setScale(1, 1, 1); } } }); }
  // số sát thương
  if (sys.damageNumbers && o.damage !== false) {
    const crit = o.crit ?? Math.random() < 0.25, val = o.damage ?? Math.round(rand(800, 2400) * (crit ? 2.2 : 1));
    const t = T.numberCanvasTex(E, (crit ? "" : "-") + val.toLocaleString("vi-VN") + (crit ? "!" : ""), crit ? "#ffd23a" : "#ffffff", crit);
    const dx = rand(-0.3, 0.3);
    const el = B.board(t, new Color(1, 1, 1, 1), crit ? 1.5 : 1.15, crit ? 0.56 : 0.43, { mode: "alpha", t1: D, update: (lt, tt, el) => { const k = easeOutBack(lt / 0.18, 2.4) * (crit ? 1.15 : 1); el.e.transform.setPosition(dx, 0.55 + 0.7 * easeOut(lt), 0); el.e.transform.setScale((crit ? 1.5 : 1.15) * k, (crit ? 0.56 : 0.43) * k, 1); el.alpha = 1 - easeIn((lt - 0.6) / 0.4); } });
    fx.at(D - 0.01, () => t.destroy?.(true));
  }
  B.light(s.colors.main, 1.5, { y: 0, t1: 0.25, distance: 3 });
  return fx;
};

/* ---------- TẤN CÔNG */
BUILD.attack = (sys, s, o) => {
  const caster = o.caster, target = o.target || o.at;
  const c = sys.pos(caster, 1.0), tp = sys.pos(target, 0.9);
  const targets = o.targets || (target instanceof Entity ? [target] : []);
  const dx = tp.x - c.x, dz = tp.z - c.z, dist = Math.max(0.5, Math.hypot(dx, dz)), yaw = Math.atan2(-dz, dx), yawDeg = Math.atan2(dx, dz) * 180 / Math.PI;
  const kind = o.kind || s.attack;
  const travel = { palm: 0.45, dragonpalm: 0.5, needles: 0.28, orb: 0.55, petals: 0.5, fireball: 0.45, swordqi: 0.32, sixbeam: 0.12, slash: 0.16, shards: 0.55, lightning: 0.35, eruption: 0.5 }[kind] ?? 0.4;
  const D = travel + 1.2;
  const fx = sys._fx("atk_" + s.id, new Vector3(0, 0, 0), { ...o, duration: D, scale: 1 });
  const B = new Builder(sys, fx, s), E = sys.engine;
  const lerp = (a, b, t) => a + (b - a) * t;
  const P = (t, arc = 0) => new Vector3(lerp(c.x, tp.x, t), lerp(c.y, tp.y, t) + Math.sin(Math.PI * t) * arc, lerp(c.z, tp.z, t));
  // tay phát chiêu loé sáng
  B.board(T.glowTex(E), B.col("core", 1.2), 1, 1, { x: c.x + Math.cos(yaw) * 0.4, y: c.y, z: c.z - Math.sin(yaw) * 0.4, t1: 0.25, update: (lt, t, el) => { const k = 0.4 + 1.2 * easeOut(lt); el.e.transform.setScale(k, k, 1); el.alpha = 1 - lt; } });
  const impact = () => {
    sys.play(s, "explosion", { at: new Vector3(tp.x, tp.y - 0.9, tp.z), radius: o.radius ?? (["palm", "dragonpalm", "eruption", "lightning", "fireball"].includes(kind) ? 1 : 0.75), shake: o.shake });
    const list = targets.length ? targets : [];
    list.forEach((m, i) => { const mp = m.transform.worldPosition; if (Math.hypot(mp.x - tp.x, mp.z - tp.z) <= (o.splash ?? 2.2) || m === target) { const go = () => sys.play(s, "hit", { target: m, from: caster }); if (!i) go(); else { fx.duration = Math.max(fx.duration, fx.t + i * 0.06 + 0.05); fx.at(fx.t + i * 0.06, go); } } });
  };
  fx.at(travel, impact);

  // đầu đạn bay (billboard)
  const projectile = (texture, size, { arc = 0, spin = 0, color = B.col("main", 1.2), t0 = 0, trail = true, wob = 0, delay = 0 } = {}) => {
    const el = B.board(texture, color, size, size, { t0: t0 + delay, t1: travel + delay, update: (lt, t, el) => { const p = P(easeIn(lt) * 0.35 + lt * 0.65, arc); const w = Math.sin(lt * Math.PI * 3) * wob; el.e.transform.setPosition(p.x + Math.sin(yaw) * w, p.y, p.z + Math.cos(yaw) * w); el.alpha = 1; el.spin = spin * t; } });
    B.board(T.glowTex(E), B.col("main", 1, 0.8), size * 1.8, size * 1.8, { t0: t0 + delay, t1: travel + delay, update: (lt, t, e2) => { const p = P(easeIn(lt) * 0.35 + lt * 0.65, arc); e2.e.transform.setPosition(p.x, p.y, p.z); e2.alpha = 0.8; } });
    if (trail) B.particles({ x: c.x, y: c.y, z: c.z, shape: "sphere", radius: 0.08, rate: 90, loop: true, duration: 1, life: [0.25, 0.5], speed: [0, 0.3], size: [size * 0.25, size * 0.5], t0: t0 + delay, t1: travel + delay + 0.6, update: (lt, t, e3) => { const u = clamp01((t - t0 - delay) / travel); const p = P(easeIn(u) * 0.35 + u * 0.65, arc); e3.e.transform.setPosition(p.x, p.y, p.z); if (u >= 1) e3.pr.generator.stop(); } });
    return el;
  };
  // tia/kiếm nằm ngang bay theo hướng
  const flying = (texture, len, wid, { t0 = 0, side = 0, color = B.col("core", 1.2), y = c.y } = {}) => {
    const sx = Math.sin(yaw) * side, sz = Math.cos(yaw) * side;
    return B.flat(texture, color, len, wid, { yaw, y, t0, t1: t0 + travel, update: (lt, t, el) => {
      const u = easeIn(lt) * 0.3 + lt * 0.7; const px = lerp(c.x + sx, tp.x, u) - Math.cos(yaw) * len * 0.8, pz = lerp(c.z + sz, tp.z, u) + Math.sin(yaw) * len * 0.8;
      el.e.transform.setPosition(px, lerp(y, tp.y, u), pz); el.e.transform.setRotation(0, Math.atan2(-(tp.z - (c.z + sz)), tp.x - (c.x + sx)) * 180 / Math.PI, 0); el.alpha = 1; } });
  };

  switch (kind) {
    case "palm": case "dragonpalm": {
      const big = kind === "dragonpalm" ? 1.7 : 1.5;
      projectile(T.shapeTex.palm(E), big, { arc: 0.2, color: B.col("main", 1.3) });
      if (kind === "dragonpalm") for (let i = 0; i < 2; i++) B.mesh(M.helix(E, 3), T.streakTex(E), B.col(i ? "core" : "main"), { t1: travel + 0.1, update: (lt, t, el) => {
        const p = P(Math.max(0, lt - 0.15)); el.e.transform.setPosition(p.x, p.y, p.z); el.e.transform.setRotation(90, yawDeg, i * 180 + t * 700); el.e.transform.setScale(0.6, 1.6, 0.6); el.mat.tilingOffset = new Vector4(1, 1, 0, -t * 4); el.alpha = env(lt, 0.1, 0.2); } });
      break;
    }
    case "orb": projectile(T.shapeTex.orb(E), 0.9, { arc: 0.9, color: B.col("main", 1.2) }); B.particles({ x: c.x, y: c.y, z: c.z, tex: T.shapeTex.bubble(E), shape: "sphere", radius: 0.2, rate: 40, loop: true, life: [0.5, 0.9], speed: [0.1, 0.5], size: [0.08, 0.18], gravity: -0.15, c1: hexColor(s.colors.alt), c2: B.col("main"), t1: travel + 0.8, update: (lt, t, e3) => { const u = clamp01(t / travel); const p = P(u, 0.9); e3.e.transform.setPosition(p.x, p.y, p.z); if (u >= 1) e3.pr.generator.stop(); } }); break;
    case "fireball": projectile(T.shapeTex.orb(E), 1.0, { arc: 0.5, color: B.col("main", 1.3) }); projectile(T.shapeTex.flame(E), 0.8, { arc: 0.5, color: B.col("core", 1.2), trail: false }); break;
    case "petals": for (let i = 0; i < 9; i++) projectile(T.shapeTex.petal(E), 0.32, { delay: i * 0.03, wob: 0.6 * (i % 2 ? 1 : -1) * (0.4 + (i % 3) * 0.3), arc: 0.2 + (i % 3) * 0.15, spin: 4, trail: i % 3 === 0 }); break;
    case "needles": for (let i = -3; i <= 3; i++) flying(T.shapeTex.needle(E), 0.9, 0.16, { side: i * 0.12, t0: Math.abs(i) * 0.02, color: B.col("core", 1.2) }); break;
    case "swordqi": for (let i = -1; i <= 1; i++) { flying(T.shapeTex.sword(E), 1.6, 0.34, { side: i * 0.35, t0: Math.abs(i) * 0.05 }); flying(T.beamTex(E), 2.6, 0.5, { side: i * 0.35, t0: Math.abs(i) * 0.05, color: B.col("main", 0.9) }); } break;
    case "sixbeam": for (let i = 0; i < 6; i++) { const side = (i - 2.5) * 0.12, t0 = i * 0.06;
      B.flat(T.beamTex(E), B.col(i % 2 ? "core" : "main", 1.3), 1, 0.22, { yaw, y: c.y, t0, t1: t0 + 0.55, update: (lt, t, el) => {
        const sx = c.x + Math.sin(yaw) * side, sz = c.z + Math.cos(yaw) * side; const L = Math.hypot(tp.x - sx, tp.z - sz) * easeOut(lt / 0.25);
        el.e.transform.setPosition(sx, lerp(c.y, tp.y, 0.5), sz); el.e.transform.setRotation(0, Math.atan2(-(tp.z - sz), tp.x - sx) * 180 / Math.PI, 0); el.e.transform.setScale(L, 1, 0.22 * (1 - easeIn(lt))); el.alpha = 1 - easeIn(lt); } }); }
      break;
    case "slash": { // quét giáo hình cung trước mặt + sóng đất lao tới
      for (let i = 0; i < 2; i++) B.mesh(M.arc(E, 120), T.slashTex(E), B.col(i ? "core" : "main", 1.3), { x: c.x, y: 0.9 + i * 0.05, z: c.z, t0: i * 0.04, t1: 0.35 + i * 0.04, update: (lt, t, el) => {
        el.e.transform.setRotation(i ? 6 : -6, yawDeg - 45 + 70 * easeOut(lt / 0.5), 0); const k = 2.2 + 0.4 * lt; el.e.transform.setScale(k, 1, k); el.alpha = 1 - easeIn((lt - 0.4) / 0.6); } });
      for (let i = 0; i < 4; i++) B.ground(T.crackTex(E), B.col("edge", 1.2), 1.2, { t0: 0.08 + i * 0.05, t1: 0.9 + i * 0.05, update: (lt, t, el) => { const u = (i + 1) / 4; el.e.transform.setPosition(lerp(c.x, tp.x, u), 0.04, lerp(c.z, tp.z, u)); el.alpha = env(lt, 0.05, 0.6); } });
      B.particles({ x: c.x, y: 0.2, z: c.z, rot: [0, yawDeg + 180, 0], shape: "cone", angle: 25, radius: 0.3, burst: 40, duration: 0.1, life: [0.4, 0.8], speed: [dist * 1.2, dist * 2.2], size: [0.1, 0.25], t1: D, gravity: 0.3 });
      break;
    }
    case "shards": for (let i = 0; i < 8; i++) { const ox = rand(-0.8, 0.8), oz = rand(-0.8, 0.8), t0 = i * 0.05;
      B.board(T.shapeTex.shard(E), B.col("core", 1.2), 0.3, 1.1, { bill: "yaw", t0, t1: t0 + 0.4, update: (lt, t, el) => { const y = 5 - 4.6 * easeIn(lt); el.e.transform.setPosition(tp.x + ox, y, tp.z + oz); el.e.transform.setScale(0.3, 1.1, 1); el.alpha = 1; } });
      fx.at(t0 + 0.4, () => sys.play(s, "hit", { target: new Vector3(tp.x + ox, 0, tp.z + oz), damage: false, height: 0.1 })); }
      B.ground(T.sectCircleTex(E, s), new Color(1, 1, 1, 1), 2.2, { x: tp.x, z: tp.z, y: 0.04, t1: 0.9, update: (lt, t, el) => { el.e.transform.setRotation(0, t * 60, 0); el.alpha = env(lt, 0.1, 0.4); } });
      break;
    case "lightning": {
      B.ground(T.sectCircleTex(E, s), new Color(1, 1, 1, 1), 2.4, { x: tp.x, z: tp.z, y: 0.04, t1: travel + 0.5, update: (lt, t, el) => { const k = 2.4 * easeOutBack(lt / 0.3); el.e.transform.setScale(k, 1, k); el.e.transform.setRotation(0, -t * 120, 0); el.alpha = env(lt, 0.05, 0.3); } });
      for (let i = 0; i < 4; i++) B.board(T.boltTex(E, i % 3), B.col("core", 1.3), 0.9, 6, { bottom: true, bill: "yaw", x: tp.x + rand(-0.2, 0.2), z: tp.z + rand(-0.2, 0.2), t0: travel - 0.08 + i * 0.05, t1: travel + 0.18 + i * 0.05, update: (lt, t, el) => { el.alpha = Math.random() > 0.25 ? 1 : 0.1; } });
      B.board(T.glowTex(E), B.col("main"), 2, 6, { bottom: true, bill: "yaw", x: tp.x, z: tp.z, t0: travel - 0.08, t1: travel + 0.4, update: (lt, t, el) => { el.alpha = (1 - lt) * 0.7; } });
      break;
    }
    case "eruption": {
      B.ground(T.sectCircleTex(E, s), new Color(1, 1, 1, 1), 2.6, { x: tp.x, z: tp.z, y: 0.04, t1: travel + 0.9, update: (lt, t, el) => { const k = 2.6 * easeOutBack(lt / 0.25); el.e.transform.setScale(k, 1, k); el.e.transform.setRotation(0, t * 90, 0); el.alpha = env(lt, 0.05, 0.3); } });
      B.particles({ x: tp.x, y: 0.05, z: tp.z, shape: "box", box: [1.6, 1.6, 0.05], rot: [90, 0, 0], rate: 60, loop: true, life: [0.3, 0.6], speed: [0.5, 1.5], size: [0.08, 0.16], t1: travel, force: [0, 2, 0] });
      for (let i = 0; i < 2; i++) B.mesh(M.tube(E), T.flameColumnTex(E), B.col(i ? "alt" : "main", 1.2), { x: tp.x, z: tp.z, t0: travel - 0.05, t1: travel + 0.9, update: (lt, t, el) => { const g = easeOut(lt / 0.2); el.e.transform.setScale(0.75 - i * 0.3, 3.2 * g * (1 - easeIn((lt - 0.6) / 0.4)), 0.75 - i * 0.3); el.mat.tilingOffset = new Vector4(1, 1, t * (0.7 - i * 1.4), 0); el.alpha = 1; } });
      break;
    }
  }
  return fx;
};

/* ---------- rung camera */
function shake(sys, amp, dur) {
  const camE = sys.camera.entity;
  if (!sys._shake) sys._shake = { base: camE.transform.position.clone(), until: 0, amp: 0, fx: null };
  const sh = sys._shake; sh.amp = Math.max(sh.amp, amp);
  if (sh.fx && !sh.fx.entity.destroyed) { sh.fx.duration = sh.fx.t + dur; return; }
  const fx = (sh.fx = sys._fx("shake", null, { duration: dur, scale: 1 }));
  fx.add({ e: fx.entity.createChild("s"), t1: -1, update: (lt, t) => {
    const k = sh.amp * clamp01(1 - t / fx.duration), b = sh.base;
    camE.transform.setPosition(b.x + rand(-k, k), b.y + rand(-k, k), b.z + rand(-k, k) * 0.5);
  } });
  fx.o.onComplete = () => { camE.transform.position = sh.base; sys._shake = null; };
}
/** gọi khi tự di chuyển camera (để rung không kéo camera về vị trí cũ) */
export function resetShake(sys) { if (sys._shake?.fx && !sys._shake.fx.entity.destroyed) sys._shake.fx.entity.destroy(); sys._shake = null; }

/* ======================================================================
   AOE + TRẠNG THÁI
   ====================================================================== */
/** 14 trạng thái: 8 buff + 6 debuff. Dùng: vfx.status("hoimau", entity) */
export const STATES = [
  { id: "hoimau",    name: "Hồi máu",        kind: "buff",   colors: { core: "#eaffea", main: "#46e86a", edge: "#0f9e3a" }, particle: "cross" },
  { id: "tangcong",  name: "Tăng công",      kind: "buff",   colors: { core: "#fff0e0", main: "#ff6a2b", edge: "#d01818" }, particle: "arrow" },
  { id: "tangthu",   name: "Tăng phòng thủ", kind: "buff",   colors: { core: "#fffbe6", main: "#ffd54a", edge: "#d89a10" }, particle: "spark" },
  { id: "tangtoc",   name: "Tăng tốc",       kind: "buff",   colors: { core: "#eafffe", main: "#4ff0e6", edge: "#14a8c8" }, particle: "leaf" },
  { id: "hoinoi",    name: "Hồi nội lực",    kind: "buff",   colors: { core: "#e8f2ff", main: "#4f9bff", edge: "#1f4fd8" }, particle: "orb" },
  { id: "khangtinh", name: "Kháng tính",     kind: "buff",   colors: { core: "#f5e8ff", main: "#b678ff", edge: "#6a2fd8" }, particle: "glyph" },
  { id: "vodich",    name: "Vô địch",        kind: "buff",   colors: { core: "#ffffff", main: "#fff0a0", edge: "#ffb000" }, particle: "spark" },
  { id: "phandon",   name: "Phản đòn",       kind: "buff",   colors: { core: "#fff0f0", main: "#ff4a6a", edge: "#a0102e" }, particle: "shard" },
  { id: "trungdoc",  name: "Trúng độc",      kind: "debuff", colors: { core: "#eaffd8", main: "#7be83a", edge: "#3a8a10", alt: "#a040ff" }, particle: "bubble" },
  { id: "bong",      name: "Thiêu đốt",      kind: "debuff", colors: { core: "#fff2d0", main: "#ff8a1a", edge: "#e02a00" }, particle: "flame" },
  { id: "dongbang",  name: "Đóng băng",      kind: "debuff", colors: { core: "#f4fcff", main: "#9fe0ff", edge: "#3d8bff" }, particle: "snowflake" },
  { id: "choang",    name: "Choáng",         kind: "debuff", colors: { core: "#fffbe0", main: "#ffe14a", edge: "#ffaa00" }, particle: "star" },
  { id: "lamcham",   name: "Làm chậm",       kind: "debuff", colors: { core: "#e6ecff", main: "#5a78ff", edge: "#26338a" }, particle: "ember" },
  { id: "phongan",   name: "Phong ấn",       kind: "debuff", colors: { core: "#f4e8ff", main: "#9a5cff", edge: "#4a1a9a" }, particle: "glyph" }
];
export const STATE = Object.fromEntries(STATES.map((s) => [s.id, s]));
/** trạng thái mặc định mà buff AOE của từng phái ban cho đồng đội */
export const SECT_STATE = { thieulam: "tangthu", thienvuong: "tangcong", duongmon: "tangtoc", ngudoc: "khangtinh", ngami: "hoimau", thuyyen: "hoinoi",
  caibang: "phandon", thiennhan: "tangcong", vodang: "vodich", conlon: "khangtinh", minhgiao: "tangcong", doanthi: "hoimau" };
TYPES.push(["aoe", "AOE diện rộng"], ["aoebuff", "Buff AOE"]);

VLVfx.prototype.status = function (stateId, target, o = {}) {
  const st = typeof stateId === "string" ? STATE[stateId] : stateId;
  if (!st) throw new Error("Không có trạng thái " + stateId);
  return BUILD.status(this, st, { ...o, target });
};

/* ---------- AOE TẤN CÔNG DIỆN RỘNG (~2.8 s). o: at (tâm), targets (quái), caster (tuỳ chọn), radius */
BUILD.aoe = (sys, s, o) => {
  const at = sys.pos(o.at || o.target || new Vector3()), R = o.radius ?? 3.2, D = 2.8;
  const fx = sys._fx("aoe_" + s.id, new Vector3(at.x, at.y, at.z), { ...o, duration: D });
  const B = new Builder(sys, fx, s), E = sys.engine, kind = s.attack;
  // 1) cảnh báo vùng: pháp trận lớn + viền
  B.ground(T.sectCircleTex(E, s), new Color(1, 1, 1, 1), R * 2, { y: 0.03, t1: D, update: (lt, t, el) => { const k = R * 2 * easeOutBack(t / 0.45, 1.2); el.e.transform.setScale(k, 1, k); el.e.transform.setRotation(0, t * 35, 0); el.alpha = env(lt, 0.05, 0.25) * 0.9; } });
  B.ground(T.ringTex(E), B.col("edge", 1.2), R * 2.1, { y: 0.035, t1: D, update: (lt, t, el) => { const k = R * 2.1 * easeOut(t / 0.35); el.e.transform.setScale(k, 1, k); el.alpha = env(lt, 0.05, 0.25) * (0.7 + 0.3 * Math.sin(t * 14)); } });
  B.ground(T.glowTex(E), B.col("main", 1, 0.5), R * 2.4, { y: 0.02, t1: D, update: (lt, t, el) => { el.alpha = env(lt, 0.1, 0.3) * 0.55; } });
  for (let i = 0; i < 2; i++) B.ground(T.ringTex(E), B.col("main"), 1, { y: 0.04, t0: 0.1 + i * 0.25, t1: 0.7 + i * 0.25, update: (lt, t, el) => { const k = R * 2 * (1 - easeOut(lt)); el.e.transform.setScale(k, 1, k); el.alpha = lt; } }); // co vào tâm
  B.particles({ shape: "box", box: [R * 1.6, R * 1.6, 0.05], rot: [90, 0, 0], rate: 30, loop: true, duration: 1, life: [0.6, 1.1], speed: [0.3, 1], size: [0.06, 0.16], force: [0, 1.5, 0], t1: D - 0.4 });
  // 2) các điểm rơi rải trong vùng
  const N = o.count ?? 9, T0 = 0.45, SPAN = 1.15;
  const pts = []; for (let i = 0; i < N; i++) { const a = i * 2.399 + rand(-0.3, 0.3), r = R * Math.sqrt((i + 0.5) / N) * 0.9; pts.push([Math.cos(a) * r, Math.sin(a) * r, T0 + SPAN * i / N + rand(-0.04, 0.04)]); }
  const land = (x, z, t0, big = 1) => { // vết rơi chung
    B.board(T.glowTex(E), B.col("core", 1.3), 1, 1, { x, z, y: 0.4, t0, t1: t0 + 0.3, update: (lt, t, el) => { const k = (0.6 + 1.8 * easeOut(lt)) * big; el.e.transform.setScale(k, k, 1); el.alpha = 1 - lt; } });
    B.ground(T.ringTex(E), B.col("main", 1.2), 1, { x, z, y: 0.05, t0, t1: t0 + 0.45, update: (lt, t, el) => { const k = (0.3 + 2.0 * easeOut(lt)) * big; el.e.transform.setScale(k, 1, k); el.alpha = 1 - lt; } });
    if (s.special === "crack" || s.special === "fire" || s.special === "darkfire") B.ground(T.crackTex(E), B.col("edge", 1.2), 1.3 * big, { x, z, y: 0.045, t0, t1: D, update: (lt, t, el) => { el.alpha = env(lt, 0.03, 0.5); } });
    B.particles({ x, z, y: 0.3, tex: T.shapeTex.spark(E), shape: "hemi", radius: 0.1, rot: [90, 0, 0], burst: 10, duration: 0.1, life: [0.25, 0.5], speed: [2, 5], size: [0.05, 0.12], gravity: 0.5, t0, t1: t0 + 0.7, c1: B.col("core"), c2: B.col("main") });
  };
  const fall = (texture, w, h, x, z, t0, o2 = {}) => { // vật rơi từ trời (billboard dọc)
    const H0 = o2.h0 ?? 6, dur = o2.dur ?? 0.3, sx = o2.sx ?? 0;
    B.board(texture, o2.color || B.col("core", 1.2), w, h, { bill: o2.full ? "full" : "yaw", t0: t0 - dur, t1: t0 + (o2.stay ?? 0.02), update: (lt, t, el) => {
      const u = clamp01((t - (t0 - dur)) / dur); el.e.transform.setPosition(x + sx * (1 - u), H0 * (1 - easeIn(u)) + h * 0.5 * (o2.anchor ?? 1), z); el.e.transform.setScale(w, h, 1); el.roll = o2.roll || 0; el.spin = o2.spin ? o2.spin * t : 0; el.alpha = 1; } });
    if (o2.trail !== false) B.board(T.streakTex(E), B.col("main", 1, 0.8), w * 1.2, 2.2, { bill: "yaw", t0: t0 - dur, t1: t0 + 0.05, update: (lt, t, el) => {
      const u = clamp01((t - (t0 - dur)) / dur); el.e.transform.setPosition(x + sx * (1 - u) + sx * 0.15, H0 * (1 - easeIn(u)) + 1.4, z); el.alpha = 0.7; } });
  };
  switch (kind) {
    case "palm": { // Thiếu Lâm: Phật chưởng khổng lồ ép xuống + chưởng nhỏ
      B.board(T.shapeTex.palm(E), B.col("main", 1.3), 3.2, 3.2, { bill: "full", t0: 0.35, t1: 1.05, update: (lt, t, el) => { const u = easeIn(clamp01(lt / 0.55)); el.e.transform.setPosition(0, 5.5 - 4.6 * u, 0); const k = 3.2 * (1 + 0.25 * u); el.e.transform.setScale(k, k, 1); el.alpha = 1 - easeIn((lt - 0.7) / 0.3); } });
      fx.at(0.72, () => land(0, 0, fx.t, 2.2));
      pts.slice(0, 6).forEach(([x, z, t0]) => { fall(T.shapeTex.palm(E), 0.9, 0.9, x, z, t0 + 0.5, { full: true, trail: false, color: B.col("main", 1.2) }); land(x, z, t0 + 0.5); });
      break; }
    case "slash": { // Thiên Vương: lốc giáo xoáy quanh vùng
      for (let i = 0; i < 3; i++) B.mesh(M.arc(E, 160), T.slashTex(E), B.col(i % 2 ? "core" : "main", 1.3), { y: 0.6 + i * 0.35, t0: 0.4 + i * 0.08, t1: 1.9, update: (lt, t, el) => { el.e.transform.setRotation(i * 4 - 4, t * 720 + i * 120, 0); const k = R * (0.5 + 0.45 * easeOut(lt / 0.3)); el.e.transform.setScale(k, 1, k); el.alpha = env(lt, 0.08, 0.3); } });
      pts.forEach(([x, z, t0]) => land(x, z, t0 + 0.2, 0.8));
      break; }
    case "needles": // Đường Môn: mưa ám khí
      for (let i = 0; i < 26; i++) { const a = rand(0, Math.PI * 2), r = R * Math.sqrt(Math.random()) * 0.95, x = Math.cos(a) * r, z = Math.sin(a) * r, t0 = T0 + 0.1 + rand(0, SPAN);
        fall(T.shapeTex.needle(E), 0.14, 0.7, x, z, t0, { roll: 90, dur: 0.22, trail: i % 3 === 0, anchor: 0.2 });
        if (i % 3 === 0) land(x, z, t0, 0.5); }
      break;
    case "orb": // Ngũ Độc: chướng khí độc bùng lên
      pts.forEach(([x, z, t0]) => { for (let k = 0; k < 2; k++) B.board(T.smokeTex(E), k ? hexColor(s.colors.alt, 0.9, 0.9) : B.col("main", 0.8, 0.9), 1, 1, { mode: k ? "add" : "alpha", x, z, t0: t0 + k * 0.1, t1: D, update: (lt, t, el) => { const g = easeOut(lt / 0.3); el.e.transform.setPosition(x, 0.6 + 0.6 * lt, z); const sc = (1.2 + 0.8 * lt) * g; el.e.transform.setScale(sc, sc, 1); el.alpha = env(lt, 0.1, 0.5) * 0.7; } }); land(x, z, t0, 0.8); });
      B.particles({ tex: T.shapeTex.bubble(E), shape: "box", box: [R * 1.6, R * 1.6, 0.05], rot: [90, 0, 0], rate: 45, loop: true, life: [0.7, 1.2], speed: [0.4, 1.2], size: [0.1, 0.24], t0: 0.5, t1: D - 0.3, c1: hexColor(s.colors.alt), c2: B.col("main") });
      break;
    case "petals": // Nga Mi: bão hoa xoáy
      for (let i = 0; i < 2; i++) B.mesh(M.helix(E, 2.5), T.streakTex(E), B.col(i ? "core" : "main"), { t0: 0.4, t1: 2.3, update: (lt, t, el) => { el.e.transform.setScale(R * 0.85, 2.6, R * 0.85); el.e.transform.setRotation(0, i * 180 + t * 260, 0); el.mat.tilingOffset = new Vector4(1, 1, 0, -t * 2); el.alpha = env(lt, 0.1, 0.3) * 0.7; } });
      B.particles({ tex: T.shapeTex.petal(E), shape: "box", box: [R * 1.7, R * 1.7, 0.05], rot: [90, 0, 0], rate: 70, loop: true, life: [0.8, 1.4], speed: [0.5, 2], size: [0.14, 0.3], force: [0, 0.8, 0], spinSpeed: 360, t0: 0.4, t1: 2.0 });
      pts.forEach(([x, z, t0]) => land(x, z, t0 + 0.2, 0.7));
      break;
    case "shards": // Thúy Yên: gai băng trồi khắp vùng
      pts.concat(pts.map(([x, z, t0]) => [x * 0.55 + 0.4, z * 0.55 - 0.3, t0 + 0.1])).forEach(([x, z, t0]) => {
        B.board(T.shapeTex.shard(E), B.col("core", 1.15), 0.45, 1.7, { bottom: true, bill: "yaw", x, z, t0, t1: t0 + 1.1, update: (lt, t, el) => { const k = easeOutBack(lt / 0.15); el.e.transform.setScale(0.45, 1.7 * k * (1 - easeIn((lt - 0.75) / 0.25)), 1); el.alpha = env(lt, 0.02, 0.25); } });
        land(x, z, t0, 0.6); });
      B.particles({ tex: T.shapeTex.snowflake(E), shape: "box", box: [R * 1.8, R * 1.8, 0.05], y: 4, rot: [-90, 0, 0], rate: 40, loop: true, life: [1, 1.6], speed: [1.5, 3], size: [0.1, 0.2], spinSpeed: 120, t0: 0.2, t1: 2.0 });
      break;
    case "dragonpalm": // Cái Bang: vòi rồng lốc xoáy giữa vùng
      for (let i = 0; i < 3; i++) B.mesh(M.helix(E, 3), T.streakTex(E), B.col(i === 1 ? "core" : "main", 1.1), { t0: 0.4 + i * 0.06, t1: 2.4, update: (lt, t, el) => { const g = easeOut(lt / 0.25); el.e.transform.setScale((0.9 + i * 0.5) * g, 4.2 * g, (0.9 + i * 0.5) * g); el.e.transform.setRotation(0, i * 120 + t * 900, 0); el.mat.tilingOffset = new Vector4(1, 1, 0, -t * 5); el.alpha = env(lt, 0.08, 0.25) * 0.85; } });
      B.particles({ tex: T.shapeTex.leaf(E), shape: "cone", radius: R * 0.8, angle: 30, rot: [90, 0, 0], rate: 60, loop: true, life: [0.8, 1.3], speed: [2, 4], size: [0.12, 0.24], spinSpeed: 400, force: [0, 1, 0], t0: 0.4, t1: 2.2 });
      pts.forEach(([x, z, t0]) => land(x, z, t0 + 0.2, 0.7));
      break;
    case "eruption": // Thiên Nhẫn: cột huyết hoả phun khắp vùng
      pts.forEach(([x, z, t0], i) => { land(x, z, t0, 0.8);
        B.mesh(M.tube(E), T.flameColumnTex(E), B.col(i % 2 ? "alt" : "main", 1.2), { x, z, t0, t1: t0 + 0.8, update: (lt, t, el) => { const g = easeOut(lt / 0.2); el.e.transform.setScale(0.45, 2.8 * g * (1 - easeIn((lt - 0.55) / 0.45)), 0.45); el.mat.tilingOffset = new Vector4(1, 1, t * 0.7, 0); el.alpha = 1; } }); });
      break;
    case "swordqi": // Võ Đang: vạn kiếm quy tông — mưa kiếm
      pts.concat(pts.slice(0, 5).map(([x, z, t0]) => [-x * 0.6, -z * 0.6, t0 + 0.15])).forEach(([x, z, t0]) => {
        fall(T.shapeTex.sword(E), 0.32, 1.5, x, z, t0, { roll: -90, dur: 0.25, stay: 0.6, anchor: 0.5 }); land(x, z, t0, 0.7); });
      break;
    case "lightning": // Côn Lôn: lôi bạo
      pts.forEach(([x, z, t0], i) => { land(x, z, t0, 0.9);
        for (let k = 0; k < 2; k++) B.board(T.boltTex(E, (i + k) % 3), B.col("core", 1.3), 0.8, 6, { bottom: true, bill: "yaw", x: x + rand(-0.15, 0.15), z: z + rand(-0.15, 0.15), t0: t0 - 0.05 + k * 0.05, t1: t0 + 0.2 + k * 0.05, update: (lt, t, el) => { el.alpha = Math.random() > 0.25 ? 1 : 0.1; } }); });
      B.board(T.glowTex(E), B.col("main", 0.8), R * 3, 3, { y: 5.5, t0: 0.3, t1: 1.9, update: (lt, t, el) => { el.alpha = env(lt, 0.1, 0.3) * (0.4 + 0.3 * Math.random()); } }); // mây sét
      break;
    case "fireball": // Minh Giáo: mưa thiên thạch thánh hoả
      pts.forEach(([x, z, t0]) => { fall(T.shapeTex.orb(E), 0.8, 0.8, x, z, t0, { full: true, sx: -2.2, dur: 0.45, color: B.col("main", 1.3) }); fall(T.shapeTex.flame(E), 0.7, 0.7, x, z, t0, { full: true, sx: -2.2, dur: 0.45, trail: false, color: B.col("core", 1.2) }); land(x, z, t0, 1.0); });
      break;
    case "sixbeam": // Đoàn Thị: lục mạch thần kiếm giáng xuống
      pts.forEach(([x, z, t0], i) => { land(x, z, t0, 0.7);
        B.board(T.beamTex(E), B.col(i % 2 ? "core" : "main", 1.3), 6, 0.35, { bottom: false, bill: "yaw", x, z, t0: t0 - 0.06, t1: t0 + 0.3, update: (lt, t, el) => { el.roll = 90; el.e.transform.setPosition(x, 3, z); el.e.transform.setScale(6, 0.35 * (1 - easeIn(lt)), 1); el.alpha = 1 - easeIn(lt); } }); });
      break;
  }
  // 3) đợt nổ kết: sóng lan + loé sáng
  const TF = T0 + SPAN + 0.15;
  B.ground(T.ringTex(E), B.col("core", 1.2), 1, { y: 0.06, t0: TF, t1: TF + 0.55, update: (lt, t, el) => { const k = 0.5 + R * 2.4 * easeOut(lt); el.e.transform.setScale(k, 1, k); el.alpha = 1 - lt; } });
  B.board(T.glowTex(E), B.col("main", 1.2), 1, 1, { y: 0.8, t0: TF, t1: TF + 0.5, update: (lt, t, el) => { const k = 1 + R * 2 * easeOut(lt); el.e.transform.setScale(k, k * 0.6, 1); el.alpha = (1 - lt) * 0.9; } });
  B.particles({ y: 0.4, shape: "hemi", rot: [90, 0, 0], radius: R * 0.5, burst: 40, duration: 0.15, life: [0.5, 1], speed: [2, 6], size: [0.08, 0.2], gravity: 0.5, t0: TF, t1: D, spinSpeed: 300 });
  B.light(s.colors.main, 4, { y: 1.5, t0: T0, t1: TF + 0.4, distance: R * 4 });
  // 4) trúng quái trong vùng
  (o.targets || []).forEach((m, i) => { const mp = m.transform.worldPosition; const d = Math.hypot(mp.x - at.x, mp.z - at.z);
    if (d <= R + 0.3) fx.at(T0 + 0.1 + (d / R) * SPAN * 0.8 + i * 0.03, () => sys.play(s, "hit", { target: m, from: new Vector3(at.x, at.y, at.z) })); });
  if (o.shake !== false && sys.camera) fx.at(TF, () => shake(sys, 0.25, 0.35));
  return fx;
};

/* ---------- BUFF AOE cho cả nhóm (~2.2 s). o: caster, allies[], state (mặc định theo phái), radius */
BUILD.aoebuff = (sys, s, o) => {
  const c = o.caster, cp = sys.pos(c), R = o.radius ?? 3.4, D = 2.3;
  const st = STATE[o.state || SECT_STATE[s.id]] || STATES[0];
  const fx = sys._fx("aoebuff_" + s.id, new Vector3(cp.x, cp.y, cp.z), { ...o, duration: D });
  const B = new Builder(sys, fx, s), E = sys.engine;
  const SB = new Builder(sys, fx, st); // màu trạng thái
  B.ground(T.sectCircleTex(E, s), new Color(1, 1, 1, 1), R * 2, { y: 0.03, t1: D, update: (lt, t, el) => { const k = R * 2 * easeOutBack(t / 0.4, 1.2); el.e.transform.setScale(k, 1, k); el.e.transform.setRotation(0, -t * 45, 0); el.alpha = env(lt, 0.05, 0.3); } });
  B.ground(T.glowTex(E), B.col("main", 1, 0.6), R * 2.4, { y: 0.02, t1: D, update: (lt, t, el) => { el.alpha = env(lt, 0.1, 0.35) * 0.6; } });
  for (let i = 0; i < 3; i++) SB.ground(T.ringTex(E), SB.col("main", 1.2), 1, { y: 0.05, t0: 0.15 + i * 0.3, t1: 0.85 + i * 0.3, update: (lt, t, el) => { const k = 0.4 + R * 2.1 * easeOut(lt); el.e.transform.setScale(k, 1, k); el.alpha = (1 - lt) * 0.9; } });
  // cột sáng lớn ở người thi triển
  B.mesh(M.tube(E), T.beamColumnTex(E), B.col("main"), { t1: 1.3, update: (lt, t, el) => { const g = easeOut(lt / 0.2); el.e.transform.setScale(0.7, 4 * g, 0.7); el.mat.tilingOffset = new Vector4(1, 1, t * 0.5, 0); el.alpha = env(lt, 0.05, 0.5) * 0.8; } });
  B.board(T.glowTex(E), B.col("core", 1.3), 1, 1, { y: 1, t1: 0.4, update: (lt, t, el) => { const k = 1 + 3 * easeOut(lt); el.e.transform.setScale(k, k, 1); el.alpha = 1 - lt; } });
  B.particles({ shape: "box", box: [R * 1.6, R * 1.6, 0.05], rot: [90, 0, 0], rate: 50, loop: true, life: [0.8, 1.4], speed: [0.8, 2.2], size: [0.06, 0.16], force: [0, 0.8, 0], t1: D - 0.5 });
  SB.particles({ tex: T.shapeTex[st.particle](E), shape: "box", box: [R * 1.4, R * 1.4, 0.05], rot: [90, 0, 0], rate: 18, loop: true, life: [0.9, 1.4], speed: [0.8, 1.6], size: [0.14, 0.26], t0: 0.3, t1: D - 0.6, spin: false });
  // mỗi đồng đội (kể cả người thi triển): cột sáng nhỏ + dải xoắn + biểu tượng trạng thái
  const allies = [c, ...(o.allies || [])].filter(Boolean);
  allies.forEach((a) => {
    const ap = sys.pos(a), x = ap.x - cp.x, z = ap.z - cp.z, d = Math.hypot(x, z); if (d > R + 0.5) return;
    const t0 = 0.2 + d / R * 0.5;
    SB.mesh(M.tube(E), T.beamColumnTex(E), SB.col("main", 1.1), { x, z, t0, t1: t0 + 1.2, update: (lt, t, el) => { const g = easeOut(lt / 0.2); el.e.transform.setScale(0.42, 2.4 * g, 0.42); el.mat.tilingOffset = new Vector4(1, 1, t * 0.5, 0); el.alpha = env(lt, 0.05, 0.5) * 0.8; } });
    SB.mesh(M.helix(E, 1.6), T.streakTex(E), SB.col("core"), { x, z, t0, t1: t0 + 1.1, update: (lt, t, el) => { const k = easeOut(lt / 0.4); el.e.transform.setScale(0.6, 2.2 * Math.max(0.01, k), 0.6); el.e.transform.setRotation(0, t * 300, 0); el.mat.tilingOffset = new Vector4(1, 1, 0, -t * 2); el.alpha = env(lt, 0.1, 0.4); } });
    SB.ground(T.ringTex(E), SB.col("main", 1.2), 1, { x, z, y: 0.05, t0, t1: t0 + 0.5, update: (lt, t, el) => { const k = 0.3 + 1.6 * easeOut(lt); el.e.transform.setScale(k, 1, k); el.alpha = 1 - lt; } });
    SB.board(T.shapeTex[st.particle](E), SB.col("core", 1.2), 0.55, 0.55, { x, z, t0: t0 + 0.3, t1: t0 + 1.4, update: (lt, t, el) => { const k = easeOutBack(lt / 0.2, 2.5); el.e.transform.setPosition(x, 2.3 + 0.3 * easeOut(lt), z); el.e.transform.setScale(0.55 * k, 0.55 * k, 1); el.alpha = 1 - easeIn((lt - 0.65) / 0.35); } });
    SB.board(T.glowTex(E), SB.col("main", 1, 0.8), 1.1, 1.1, { x, z, t0: t0 + 0.3, t1: t0 + 1.4, update: (lt, t, el) => { el.e.transform.setPosition(x, 2.3 + 0.3 * easeOut(lt), z); el.alpha = (1 - easeIn((lt - 0.65) / 0.35)) * 0.7; } });
    if (o.applyStatus && a instanceof Entity) fx.at(t0 + 0.4, () => sys.status(st, a, { duration: o.statusTime ?? 5, loop: false }));
  });
  B.light(s.colors.main, 3, { y: 1.5, t1: 1.2, distance: R * 3 });
  return fx;
};

/* ---------- TRẠNG THÁI (lặp; loop:false + duration để tự hết) */
BUILD.status = (sys, st, o) => {
  const tgt = o.target, loop = o.loop ?? true, D = o.duration ?? 2;
  const fx = sys._fx("state_" + st.id, sys.pos(tgt), { ...o, loop, duration: D, follow: tgt instanceof Entity ? tgt : null });
  const B = new Builder(sys, fx, st), E = sys.engine, id = st.id, T1 = loop ? -1 : D;
  const fade = (t, lt) => Math.min(1, t * 4) * (loop ? 1 : 1 - easeIn((lt - 0.8) / 0.2));
  const H = o.height ?? 1.9;
  // phần chung: ánh nền dưới chân + vòng sáng nở khi vừa dính trạng thái
  B.ground(T.glowTex(E), B.col("main", 1, 0.7), 1.8, { y: 0.02, t1: T1, update: (lt, t, el) => { el.alpha = fade(t, lt) * (0.55 + 0.15 * Math.sin(t * 5)); } });
  B.ground(T.ringTex(E), B.col("core", 1.2), 1, { y: 0.04, t1: 0.45, update: (lt, t, el) => { const k = 0.4 + 1.8 * easeOut(lt); el.e.transform.setScale(k, 1, k); el.alpha = 1 - lt; } });
  B.board(T.glowTex(E), B.col("core", 1.2), 1, 1, { y: 1, t1: 0.35, update: (lt, t, el) => { const k = 0.8 + 1.8 * easeOut(lt); el.e.transform.setScale(k, k * 1.4, 1); el.alpha = (1 - lt) * 0.9; } });
  const ptex = T.shapeTex[st.particle](E);
  const icon = (sz = 0.45) => { // biểu tượng nhỏ trên đầu
    B.board(ptex, B.col("core", 1.2), sz, sz, { y: H + 0.35, t1: T1, update: (lt, t, el) => { const k = easeOutBack(t / 0.25, 2.2); el.e.transform.setPosition(0, H + 0.35 + 0.06 * Math.sin(t * 4), 0); el.e.transform.setScale(sz * k, sz * k, 1); el.alpha = fade(t, lt); } });
    B.board(T.glowTex(E), B.col("main", 1, 0.7), sz * 2, sz * 2, { y: H + 0.35, t1: T1, update: (lt, t, el) => { el.e.transform.setPosition(0, H + 0.35 + 0.06 * Math.sin(t * 4), 0); el.alpha = fade(t, lt) * 0.6; } });
  };
  switch (id) {
    case "hoimau":
      icon(); B.particles({ tex: ptex, shape: "cone", radius: 0.55, angle: 3, rot: [90, 0, 0], rate: 7, loop: true, life: [1, 1.5], speed: [0.6, 1.1], size: [0.14, 0.24], spin: false, t1: T1 });
      B.particles({ shape: "cone", radius: 0.5, angle: 5, rot: [90, 0, 0], rate: 18, loop: true, life: [0.8, 1.2], speed: [0.5, 1.2], size: [0.04, 0.1], t1: T1 });
      B.mesh(M.tube(E), T.beamColumnTex(E), B.col("main", 1, 0.6), { t1: T1, update: (lt, t, el) => { el.e.transform.setScale(0.55, 1.6, 0.55); el.mat.tilingOffset = new Vector4(1, 1, t * 0.3, 0); el.alpha = fade(t, lt) * 0.45; } });
      break;
    case "tangcong":
      icon(); B.particles({ tex: ptex, shape: "cone", radius: 0.6, angle: 2, rot: [90, 0, 0], rate: 8, loop: true, life: [0.7, 1.1], speed: [1.5, 2.4], size: [0.16, 0.26], spin: false, t1: T1 });
      B.mesh(M.tube(E), T.flameColumnTex(E), B.col("main", 1.1), { t1: T1, update: (lt, t, el) => { el.e.transform.setScale(0.7, 0.9 + 0.08 * Math.sin(t * 9), 0.7); el.mat.tilingOffset = new Vector4(1, 1, t * 0.6, 0); el.alpha = fade(t, lt) * 0.75; } });
      break;
    case "tangthu":
      icon(); B.mesh(M.sphere(E), T.hexTex(E), B.col("main", 1.1), { y: 0.95, t1: T1, update: (lt, t, el) => { const k = easeOutBack(t / 0.3); el.e.transform.setScale(0.95 * k, 1.15 * k, 0.95 * k); el.e.transform.setRotation(0, t * 25, 0); el.alpha = fade(t, lt) * (0.6 + 0.15 * Math.sin(t * 6)); } });
      B.ground(T.ringTex(E), B.col("main", 1.2), 2, { y: 0.04, t1: T1, update: (lt, t, el) => { el.alpha = fade(t, lt) * 0.8; } });
      break;
    case "tangtoc":
      icon(); for (let i = 0; i < 3; i++) B.mesh(M.arc(E, 140), T.slashTex(E), B.col(i % 2 ? "core" : "main", 1.4), { y: 0.15 + i * 0.3, t1: T1, update: (lt, t, el) => { el.e.transform.setRotation(0, t * 500 + i * 120, 0); el.e.transform.setScale(0.85, 1, 0.85); el.alpha = fade(t, lt); } });
      B.mesh(M.helix(E, 1.0), T.streakTex(E), B.col("main", 1.1, 0.7), { y: 0.05, t1: T1, update: (lt, t, el) => { el.e.transform.setScale(0.8, 1.2, 0.8); el.e.transform.setRotation(0, t * 400, 0); el.mat.tilingOffset = new Vector4(1, 1, 0, -t * 3); el.alpha = fade(t, lt) * 0.7; } });
      B.particles({ tex: ptex, shape: "sphere", radius: 0.6, rate: 10, loop: true, life: [0.5, 0.8], speed: [0.5, 1.5], size: [0.1, 0.18], spinSpeed: 400, y: 0.4, t1: T1 });
      break;
    case "hoinoi":
      icon(); for (let i = 0; i < 6; i++) B.board(ptex, B.col(i % 2 ? "core" : "main", 1.2), 0.2, 0.2, { t1: T1, update: (lt, t, el) => { const u = (t * 0.55 + i / 6) % 1, a = t * 2 + i * 1.05, r = 0.8 * (1 - u); el.e.transform.setPosition(Math.cos(a) * r, 0.2 + 1.6 * u, Math.sin(a) * r); el.alpha = fade(t, lt) * Math.sin(u * Math.PI); } });
      B.mesh(M.helix(E, 1.2), T.streakTex(E), B.col("main", 1, 0.6), { y: 0.05, t1: T1, update: (lt, t, el) => { el.e.transform.setScale(0.65, 1.8, 0.65); el.e.transform.setRotation(0, -t * 140, 0); el.mat.tilingOffset = new Vector4(1, 1, 0, t * 1.5); el.alpha = fade(t, lt) * 0.7; } });
      break;
    case "khangtinh":
      icon(); for (let i = 0; i < 2; i++) B.ground(T.runeRingTex(E), B.col(i ? "core" : "main", 1.2), 1.5 - i * 0.35, { y: 0.5 + i * 0.75, t1: T1, update: (lt, t, el) => { el.e.transform.setPosition(0, 0.5 + i * 0.75 + 0.05 * Math.sin(t * 3 + i), 0); el.e.transform.setRotation(0, (i ? -1 : 1) * t * 70, 0); el.alpha = fade(t, lt) * 0.9; } });
      B.particles({ tex: ptex, shape: "cone", radius: 0.6, angle: 3, rot: [90, 0, 0], rate: 6, loop: true, life: [0.9, 1.4], speed: [0.5, 1], size: [0.12, 0.2], spin: false, t1: T1 });
      break;
    case "vodich":
      icon(0.5); B.mesh(M.sphere(E), T.glowTex(E), B.col("main", 1.2), { y: 0.95, t1: T1, update: (lt, t, el) => { const k = easeOutBack(t / 0.3) * (1 + 0.03 * Math.sin(t * 8)); el.e.transform.setScale(1.0 * k, 1.2 * k, 1.0 * k); el.alpha = fade(t, lt) * 0.55; } });
      B.mesh(M.tube(E), T.beamColumnTex(E), B.col("core", 1.2), { t1: T1, update: (lt, t, el) => { el.e.transform.setScale(0.6, 3.2, 0.6); el.mat.tilingOffset = new Vector4(1, 1, t * 0.4, 0); el.alpha = fade(t, lt) * 0.6; } });
      B.particles({ shape: "sphere", radius: 0.8, y: 1, rate: 20, loop: true, life: [0.5, 0.9], speed: [0.2, 0.6], size: [0.05, 0.12], t1: T1 });
      break;
    case "phandon":
      icon(); for (let i = 0; i < 6; i++) B.board(T.shapeTex.shard(E), B.col(i % 2 ? "core" : "main", 1.2), 0.16, 0.55, { bill: "yaw", t1: T1, update: (lt, t, el) => { const a = t * 2.4 + i * Math.PI / 3; el.e.transform.setPosition(Math.cos(a) * 0.85, 0.9 + 0.15 * Math.sin(t * 3 + i), Math.sin(a) * 0.85); el.roll = 180; el.alpha = fade(t, lt); } });
      B.ground(T.runeRingTex(E), B.col("main", 1.1), 1.9, { y: 0.04, t1: T1, update: (lt, t, el) => { el.e.transform.setRotation(0, t * 60, 0); el.alpha = fade(t, lt) * 0.8; } });
      break;
    case "trungdoc":
      B.board(T.glowTex(E), B.col("main", 1, 0.6), 1.5, 2.2, { y: 0.95, t1: T1, update: (lt, t, el) => { el.alpha = fade(t, lt) * (0.45 + 0.1 * Math.sin(t * 4)); } });
      icon(); B.particles({ tex: ptex, shape: "cone", radius: 0.5, angle: 6, rot: [90, 0, 0], rate: 24, loop: true, life: [0.8, 1.3], speed: [0.4, 0.9], size: [0.1, 0.22], t1: T1, c1: B.col("main"), c2: hexColor(st.colors.alt) });
      for (let i = 0; i < 2; i++) B.board(T.smokeTex(E), B.col(i ? "edge" : "main", 0.8, 0.8), 1.3, 1.3, { mode: "alpha", y: 0.7 + i * 0.5, t1: T1, update: (lt, t, el) => { const k = 1.2 + 0.15 * Math.sin(t * 2 + i * 2); el.e.transform.setScale(k, k, 1); el.roll = t * 30 * (i ? -1 : 1); el.alpha = fade(t, lt) * 0.45; } });
      break;
    case "bong":
      icon(0.4); B.particles({ tex: ptex, shape: "cone", radius: 0.45, angle: 8, rot: [90, 0, 0], rate: 30, loop: true, life: [0.4, 0.8], speed: [1, 2], size: [0.18, 0.34], t1: T1, spinSpeed: 90 });
      B.particles({ tex: T.shapeTex.ember(E), shape: "cone", radius: 0.5, angle: 15, rot: [90, 0, 0], rate: 16, loop: true, life: [0.6, 1.1], speed: [1, 2.4], size: [0.04, 0.08], t1: T1 });
      B.mesh(M.tube(E), T.flameColumnTex(E), B.col("main", 1.2), { t1: T1, update: (lt, t, el) => { el.e.transform.setScale(0.6, 1.5 + 0.1 * Math.sin(t * 11), 0.6); el.mat.tilingOffset = new Vector4(1, 1, t * 0.8, 0); el.alpha = fade(t, lt) * 0.85; } });
      B.board(T.smokeTex(E), B.col("edge", 0.3, 0.8), 1.2, 1.4, { mode: "alpha", y: 1.8, t1: T1, update: (lt, t, el) => { el.roll = t * 20; el.alpha = fade(t, lt) * 0.4; } });
      break;
    case "dongbang":
      icon(0.4); for (let i = 0; i < 4; i++) B.board(T.iceBlockTex(E), B.col(i % 2 ? "core" : "main", 1.1), 0.9, 1.9, { bottom: true, bill: "yaw", x: Math.cos(i * 1.57 + 0.4) * 0.25, z: Math.sin(i * 1.57 + 0.4) * 0.25, t1: T1, update: (lt, t, el) => { const k = easeOutBack(t / 0.25); el.e.transform.setScale(0.9 - i * 0.08, 1.9 * k - i * 0.15, 1); el.roll = (i - 1.5) * 6; el.alpha = fade(t, lt) * 0.75; } });
      B.particles({ tex: ptex, shape: "sphere", radius: 0.7, y: 1, rate: 6, loop: true, life: [0.8, 1.2], speed: [0.1, 0.3], size: [0.08, 0.16], spinSpeed: 90, t1: T1 });
      break;
    case "choang":
      for (let i = 0; i < 4; i++) B.board(ptex, B.col(i % 2 ? "core" : "main", 1.2), 0.3, 0.3, { t1: T1, update: (lt, t, el) => { const a = t * 4 + i * Math.PI / 2; el.e.transform.setPosition(Math.cos(a) * 0.45, H + 0.1 + 0.08 * Math.sin(a * 2), Math.sin(a) * 0.45); el.spin = t * 3; el.alpha = fade(t, lt); } });
      B.ground(T.ringTex(E), B.col("main", 1.2), 1, { y: H, t1: T1, update: (lt, t, el) => { el.e.transform.setPosition(0, H + 0.1, 0); el.e.transform.setScale(1, 1, 1); el.alpha = fade(t, lt) * 0.6; } });
      break;
    case "lamcham":
      icon(0.4); B.ground(T.runeRingTex(E), B.col("main", 1.1), 1.8, { y: 0.04, t1: T1, update: (lt, t, el) => { el.e.transform.setRotation(0, -t * 25, 0); el.alpha = fade(t, lt) * 0.85; } });
      for (let i = 0; i < 4; i++) B.board(T.chevronTex(E), B.col("core", 1.1), 0.3, 0.3, { t1: T1, update: (lt, t, el) => { const u = (t * 0.6 + i / 4) % 1, a = i * Math.PI / 2 + 0.6; el.e.transform.setPosition(Math.cos(a) * 0.6, 1.6 - 1.4 * u, Math.sin(a) * 0.6); el.alpha = fade(t, lt) * Math.sin(u * Math.PI); } });
      B.mesh(M.helix(E, 1.0), T.streakTex(E), B.col("main", 0.9, 0.6), { y: 0.05, t1: T1, update: (lt, t, el) => { el.e.transform.setScale(0.7, 0.8, 0.7); el.e.transform.setRotation(0, t * 40, 0); el.alpha = fade(t, lt) * 0.6; } });
      break;
    case "phongan":
      B.board(T.runeRingTex(E), B.col("main", 1.2), 0.9, 0.9, { y: H + 0.35, t1: T1, update: (lt, t, el) => { const k = easeOutBack(t / 0.25, 2); el.e.transform.setPosition(0, H + 0.35, 0); el.e.transform.setScale(0.9 * k, 0.9 * k, 1); el.roll = t * 50; el.alpha = fade(t, lt); } });
      for (let i = 0; i < 2; i++) B.ground(T.runeRingTex(E), B.col(i ? "core" : "edge", 1.2), 1.4, { y: 0.6 + i * 0.6, t1: T1, update: (lt, t, el) => { el.e.transform.setRotation(i ? 12 : -12, t * 80 * (i ? -1 : 1), 0); el.alpha = fade(t, lt) * 0.8; } });
      B.particles({ tex: ptex, shape: "sphere", radius: 0.6, y: 1, rate: 8, loop: true, life: [0.6, 1], speed: [0.1, 0.3], size: [0.1, 0.18], t1: T1 });
      break;
  }
  return fx;
};
