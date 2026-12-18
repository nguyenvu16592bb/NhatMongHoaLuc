// Hiệu ứng nhẹ kiểu Mộng Võ Lâm (theo video): mưa kiếm, tia sáng, pháp trận vàng, xoáy tím, đạn khí, tia lửa trúng đòn, vòng chân nhân vật.
// Không dùng hạt (particle) để nhẹ trên điện thoại; mọi thứ là tấm phẳng cộng sáng (additive) cập nhật mỗi khung.
import { Entity, MeshRenderer, PrimitiveMesh, UnlitMaterial, Color, BlendFactor, RenderQueueType, CullMode, Vector3, Quaternion } from "@galacean/engine";
import * as T from "./vfx/vl-textures.js";

const hex = (h, k = 1, a = 1) => { const n = parseInt(h.slice(1), 16); return new Color(((n >> 16) / 255) * k, (((n >> 8) & 255) / 255) * k, ((n & 255) / 255) * k, a); };
const ease = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
function mat(engine, tex, col, add = true) {
  const m = new UnlitMaterial(engine); m.baseTexture = tex; m.baseColor = col; m.isTransparent = true;
  const b = m.renderState.blendState.targetBlendState; b.enabled = true; b.sourceColorBlendFactor = BlendFactor.SourceAlpha;
  b.destinationColorBlendFactor = add ? BlendFactor.One : BlendFactor.OneMinusSourceAlpha; b.sourceAlphaBlendFactor = BlendFactor.One; b.destinationAlphaBlendFactor = BlendFactor.One;
  m.renderState.depthState.writeEnabled = false; m.renderState.renderQueueType = RenderQueueType.Transparent; m.renderState.rasterState.cullMode = CullMode.Off; return m;
}
// đổi chữ ký runeRingTex/sectCircle sang texture dùng chung
const swordTex = (e) => T.tex(e, "mvl_sword", 64, 256, (g, W, H) => {
  const lg = g.createLinearGradient(0, 0, 0, H); lg.addColorStop(0, "rgba(255,255,255,0)"); lg.addColorStop(0.55, "rgba(255,255,255,0.55)"); lg.addColorStop(0.9, "rgba(255,255,255,1)"); lg.addColorStop(1, "rgba(255,255,255,0.2)");
  g.fillStyle = lg; g.beginPath(); g.moveTo(W / 2, H); g.lineTo(W * 0.62, H * 0.82); g.lineTo(W * 0.56, H * 0.05); g.lineTo(W * 0.44, H * 0.05); g.lineTo(W * 0.38, H * 0.82); g.closePath(); g.fill();
  g.shadowColor = "#fff"; g.shadowBlur = 14; g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(W * 0.2, H * 0.78, W * 0.6, H * 0.04);
});
const skullTex = (e) => T.tex(e, "mvl_skull", 128, 128, (g, W) => {
  g.fillStyle = "rgba(255,255,255,0.95)"; g.shadowColor = "#fff"; g.shadowBlur = 12; g.beginPath(); g.ellipse(64, 54, 34, 36, 0, 0, 7); g.fill(); g.fillRect(44, 78, 40, 22);
  g.globalCompositeOperation = "destination-out"; g.shadowBlur = 0; for (const x of [50, 78]) { g.beginPath(); g.ellipse(x, 56, 9, 11, 0, 0, 7); g.fill(); }
  g.beginPath(); g.moveTo(64, 66); g.lineTo(58, 78); g.lineTo(70, 78); g.fill(); for (let x = 50; x <= 78; x += 7) g.fillRect(x, 88, 3, 12);
});

export class MFX {
  constructor(w) { this.w = w; this.E = w.engine; this.root = w.fxRoot.createChild("MFX"); this.list = []; this.plane = PrimitiveMesh.createPlane(this.E, 1, 1); w.on("tick", (dt) => this.tick(dt)); }
  tick(dt) { for (let i = this.list.length - 1; i >= 0; i--) { const f = this.list[i]; f.t += dt; const k = f.t / f.life;
      if (f.e.destroyed) { this.list.splice(i, 1); continue; } if (f.t >= 0) { f.e.isActive = true; f.u(Math.min(1, k), f.t); } if (k >= 1 && f.life > 0) { f.e.destroy(); this.list.splice(i, 1); } } }
  /** tấm phẳng: kind "ground" (nằm trên mặt đất) | "up" (đứng, quay theo camera) | "flat" (nằm ngang ở độ cao y) */
  board(tex, col, kind = "ground", add = true) {
    const e = this.root.createChild("fx"), r = e.addComponent(MeshRenderer); r.mesh = this.plane; const m = mat(this.E, tex, col, add); r.setMaterial(m); r.castShadows = r.receiveShadows = false;
    if (kind === "up") { const c = e.createChild("q"); const r2 = c.addComponent(MeshRenderer); r2.mesh = this.plane; r2.setMaterial(m); r.enabled = false; c.transform.setRotation(90, 0, 0); e.__up = true; }
    e.isActive = false; return { e, m };
  }
  add(e, life, u, delay = 0) { this.list.push({ e, life, u, t: -delay }); }
  faceCam(e) { const c = this.w.camE.transform.worldPosition, p = e.transform.worldPosition; e.transform.setRotation(0, Math.atan2(c.x - p.x, c.z - p.z) * 57.3, 0); }
  /** vòng sáng dưới chân (lặp tới khi gỡ) */
  footRing(a, color) { const { e, m } = this.board(T.ringTex(this.E), hex(color, 1, 0.9)); e.isActive = true; const s = a.boss ? 2.4 : 1.25;
    const g = this.board(T.glowTex(this.E), hex(color, 1, 0.45)); g.e.isActive = true;
    this.add(e, -1, (k, t) => { if (a.gone || (a.dead && !a.e.isActive)) { e.destroy(); g.e.destroy(); return; } const y = a.y + 0.04; e.transform.setPosition(a.x, y, a.z); e.transform.setScale(s, 1, s);
      g.e.transform.setPosition(a.x, y - 0.01, a.z); g.e.transform.setScale(s * 1.3, 1, s * 1.3); m.baseColor.a = a.dead ? 0 : 0.75 + 0.2 * Math.sin(t * 4); g.m.baseColor.a = a.dead ? 0 : 0.4; }); }
  spark(p, color = "#ffffff", s = 1) { const { e, m } = this.board(T.glowTex(this.E), hex(color, 1.3)), st = this.board(T.shapeTex.star ? T.shapeTex.star(this.E) : T.glowTex(this.E), hex("#ffffff"), "up");
    this.add(e, 0.25, (k) => { e.transform.setPosition(p.x, p.y + 0.9, p.z); this.faceCamFull(e); const q = s * (0.5 + 1.6 * ease(k)); e.transform.setScale(q, 1, q); m.baseColor.a = 1 - k; });
    this.add(st.e, 0.22, (k) => { st.e.transform.setPosition(p.x, p.y + 0.9, p.z); this.faceCam(st.e); const q = s * 1.4 * (1 - k * 0.5); st.e.transform.setScale(q, q, 1); st.m.baseColor.a = 1 - k; }); }
  faceCamFull(e) { e.transform.worldRotationQuaternion = this.w.camE.transform.worldRotationQuaternion; e.transform.rotate(90, 0, 0); }
  /** đạn khí bay từ a tới b */
  bolt(a, b, color, dur = 0.3, onHit) { const { e, m } = this.board(T.glowTex(this.E), hex(color, 1.4)), tr = this.board(T.beamTex(this.E), hex(color, 1.1, 0.8), "flat");
    this.add(e, dur, (k) => { const x = a.x + (b.x - a.x) * k, z = a.z + (b.z - a.z) * k, y = 1 + Math.sin(k * Math.PI) * 0.6; e.transform.setPosition(x, y, z); this.faceCamFull(e); e.transform.setScale(0.7, 1, 0.7); if (k >= 1) onHit?.(); });
    this.add(tr.e, dur, (k) => { const x = a.x + (b.x - a.x) * k, z = a.z + (b.z - a.z) * k; tr.e.transform.setPosition((a.x + x) / 2, 1.0, (a.z + z) / 2); tr.e.transform.setRotation(0, Math.atan2(-(z - a.z), x - a.x) * 57.3, 0);
      tr.e.transform.setScale(Math.max(0.1, Math.hypot(x - a.x, z - a.z)), 1, 0.35); tr.m.baseColor.a = 0.7 * (1 - k * 0.5); }); }
  /** tia sáng thẳng (laser) từ a tới b */
  beam(a, b, color, dur = 0.7) { const L = Math.hypot(b.x - a.x, b.z - a.z), yaw = Math.atan2(-(b.z - a.z), b.x - a.x) * 57.3;
    for (const [w, c, k0] of [[0.9, color, 1], [0.35, "#ffffff", 1.2]]) { const { e, m } = this.board(T.beamTex(this.E), hex(c, k0), "flat");
      this.add(e, dur, (k) => { e.transform.setPosition((a.x + b.x) / 2, 1.1, (a.z + b.z) / 2); e.transform.setRotation(0, yaw, 0); const g = ease(k / 0.15); e.transform.setScale(L * g, 1, w * (1 - k * 0.6)); m.baseColor.a = k < 0.7 ? 1 : (1 - k) / 0.3; m.tilingOffset.set(1, 1, -k * 3, 0); }); }
    this.spark({ x: b.x, y: 0.2, z: b.z }, color, 2); }
  /** mưa kiếm: n thanh kiếm sáng rơi từ trời xuống vùng tâm at bán kính r */
  swordRain(at, color, r = 2.4, n = 16, dur = 1.3) {
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * r, x = at.x + Math.cos(a) * d, z = at.z + Math.sin(a) * d, dl = Math.random() * dur * 0.55;
      const { e, m } = this.board(swordTex(this.E), hex(i % 3 ? color : "#ffffff", 1.3), "up"), len = 1.6 + Math.random() * 1.4;
      this.add(e, 0.55, (k) => { const y = 9 * (1 - ease(k / 0.55)) + len / 2 - 0.2; e.transform.setPosition(x, y, z); this.faceCam(e); e.transform.setScale(0.32, len, 1); m.baseColor.a = k < 0.8 ? 1 : (1 - k) * 5;
        if (k > 0.5 && !e.__hit) { e.__hit = 1; this.spark({ x, y: -0.6, z }, color, 0.8); } }, dl); }
    const { e, m } = this.board(T.ringTex(this.E), hex(color, 0.8)); this.add(e, dur + 0.4, (k) => { e.transform.setPosition(at.x, 0.05, at.z); const q = r * 2.2 * ease(k / 0.3); e.transform.setScale(q, 1, q); m.baseColor.a = (1 - k) * 0.9; });
  }
  /** pháp trận vàng xoay trên mặt đất */
  runeCircle(at, color = "#ffb43a", r = 2.6, dur = 1.6) {
    const tx = T.runeRingTex ? T.runeRingTex(this.E) : T.ringTex(this.E);
    for (const [s, sp, c] of [[1, 50, color], [0.7, -80, "#fff2c0"]]) { const { e, m } = this.board(tx, hex(c, 1.2));
      this.add(e, dur, (k, t) => { e.transform.setPosition(at.x, 0.06, at.z); const q = r * 2 * s * ease(k / 0.25); e.transform.setScale(q, 1, q); e.transform.setRotation(0, t * sp, 0); m.baseColor.a = k < 0.75 ? 1 : (1 - k) * 4; }); }
    const g = this.board(T.glowTex(this.E), hex(color, 0.7, 0.4)); this.add(g.e, dur, (k) => { g.e.transform.setPosition(at.x, 0.04, at.z); g.e.transform.setScale(r * 2.2, 1, r * 2.2); g.m.baseColor.a = 0.35 * Math.sin(k * Math.PI); });
  }
  /** xoáy tím đầu lâu */
  vortex(at, color = "#a24dff", r = 2.8, dur = 1.8) {
    for (let i = 0; i < 3; i++) { const { e, m } = this.board(T.ringTex(this.E), hex(i ? color : "#c890ff", 0.9));
      this.add(e, dur, (k, t) => { e.transform.setPosition(at.x, 0.06 + i * 0.4, at.z); const q = r * (1.6 + i * 0.4) * ease(k / 0.3) * (1 - 0.3 * Math.sin(t * 6 + i)); e.transform.setScale(q, 1, q * 0.9); e.transform.setRotation(0, t * (200 + i * 90), 0); m.baseColor.a = Math.sin(k * Math.PI); }); }
    const g = this.board(T.glowTex(this.E), hex(color, 0.6, 0.5)); this.add(g.e, dur, (k) => { g.e.transform.setPosition(at.x, 0.05, at.z); g.e.transform.setScale(r * 2.4, 1, r * 2.4); g.m.baseColor.a = 0.45 * Math.sin(k * Math.PI); });
    for (let i = 0; i < 9; i++) { const a0 = Math.random() * 6.283, d = r * (0.3 + Math.random() * 0.7), { e, m } = this.board(skullTex(this.E), hex(i % 2 ? color : "#f0d8ff", 1.1), "up");
      this.add(e, dur * 0.9, (k, t) => { const a = a0 + t * 2.2; e.transform.setPosition(at.x + Math.cos(a) * d, 0.5 + k * 2.2, at.z + Math.sin(a) * d * 0.8); this.faceCam(e); e.transform.setScale(0.55, 0.55, 1); m.baseColor.a = Math.sin(k * Math.PI); }, i * 0.06); }
  }
  /** cột sáng từ trời (buff/hồi máu) */
  pillar(p, color, dur = 1.2) { const { e, m } = this.board(T.beamColumnTex ? T.beamColumnTex(this.E) : T.streakTex(this.E), hex(color, 1.2), "up");
    this.add(e, dur, (k) => { e.transform.setPosition(p.x, 2.2, p.z); this.faceCam(e); e.transform.setScale(1.1 * (1 - k * 0.5), 4.4, 1); m.baseColor.a = Math.sin(k * Math.PI); }); }
}
