// Sân đấu kiểu video Mộng Võ Lâm: sân đất vàng rộng, phía trên là dãy lầu gỗ đỏ có lan can, bàn phủ khăn xanh, ghế, xe gỗ; tối dần ở viền.
import * as G from "@galacean/engine";
const { Vector3 } = G;
export class RectNav { constructor(hx, hz) { Object.assign(this, { hx, hz, minX: -hx, maxX: hx, minZ: -hz, maxZ: hz }); }
  ok(x, z) { return Math.abs(x) < this.hx && Math.abs(z) < this.hz; } h() { return 0; } los() { return true; }
  nearest(x, z) { return { x: Math.max(-this.hx + 0.2, Math.min(this.hx - 0.2, x)), z: Math.max(-this.hz + 0.2, Math.min(this.hz - 0.2, z)) }; }
  path(ax, az, bx, bz) { return [this.nearest(bx, bz)]; } randomNear(x, z, r) { return this.nearest(x + (Math.random() - 0.5) * r, z + (Math.random() - 0.5) * r); } }

const _texCache = new Map();
function canvasTex(E, w, h, draw, rep = false, key = null) {
  if (key && _texCache.has(key)) return _texCache.get(key);
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new G.Texture2D(E, w, h); t.setImageSource(c); t.generateMipmaps(); if (rep) t.wrapModeU = t.wrapModeV = G.TextureWrapMode.Repeat;
  if (key) _texCache.set(key, t); return t; }
const texSize = (w) => (w.q?.tier === "low" ? 512 : 1024);
function noise(g, W, H, n, a, cols) { for (let i = 0; i < n; i++) { g.fillStyle = cols[i % cols.length]; g.globalAlpha = a * Math.random(); const r = 2 + Math.random() * 18; g.beginPath(); g.ellipse(Math.random() * W, Math.random() * H, r, r * (0.4 + Math.random()), Math.random() * 3, 0, 7); g.fill(); } g.globalAlpha = 1; }

/** o.theme: {sand, dark, wood, roof, cloth} màu chương */
export function buildCourtyard(w, o = {}) {
  const E = w.engine, th = { sand: "#c8a25a", sand2: "#a07a3a", dark: "#3a2a18", wood: "#7a2a18", wood2: "#4a1a10", roof: "#2a2a30", cloth: "#2a5aa0", ...(o.theme || {}) };
  w.arenaRoot?.destroy(); const AR = (w.arenaRoot = w.root.createChild("SanDat")); w.nav = new RectNav(9, 11);
  const pbr = (col, rough = 0.85, tex = null) => { const m = new G.PBRMaterial(E); m.baseColor.set(...hexA(col)); m.roughness = rough; m.metallic = 0; if (tex) m.baseTexture = tex; return m; };
  const unitBox = G.PrimitiveMesh.createCuboid(E, 1, 1, 1), unitCyl = G.PrimitiveMesh.createCylinder(E, 0.5, 0.5, 1, 10);
  const box = (parent, sx, sy, sz, x, y, z, m, ry = 0) => { const e = parent.createChild("b"); const r = e.addComponent(G.MeshRenderer); r.mesh = unitBox; r.setMaterial(m); r.castShadows = !!w.q?.shadow; r.receiveShadows = true; e.transform.setPosition(x, y, z); e.transform.setRotation(0, ry, 0); e.transform.setScale(sx, sy, sz); return e; };
  const cyl = (parent, r0, h, x, y, z, m) => { const e = parent.createChild("c"); const r = e.addComponent(G.MeshRenderer); r.mesh = unitCyl; r.setMaterial(m); r.castShadows = !!w.q?.shadow; e.transform.setPosition(x, y, z); e.transform.setScale(r0 * 2, h, r0 * 2); return e; };
  // --- nền đất: vàng ở giữa, tối dần ra viền (giống video)
  const TS = texSize(w), ground = canvasTex(E, TS, TS, (g, W, H) => {
    g.fillStyle = th.sand; g.fillRect(0, 0, W, H);
    noise(g, W, H, 2600, 0.35, [th.sand2, "#d8b878", "#8a6a3a", "#e0c890"]);
    for (let i = 0; i < 40; i++) { g.strokeStyle = "rgba(90,60,30,.25)"; g.lineWidth = 1 + Math.random() * 2; g.beginPath(); const x = Math.random() * W, y = Math.random() * H; g.moveTo(x, y); g.lineTo(x + (Math.random() - 0.5) * 140, y + (Math.random() - 0.5) * 60); g.stroke(); }
    // vài ô đá lát cũ
    for (let i = 0; i < 26; i++) { const x = Math.random() * W, y = Math.random() * H, s = 30 + Math.random() * 40; g.fillStyle = `rgba(150,130,100,${0.15 + Math.random() * 0.2})`; g.fillRect(x, y, s, s * 0.8); }
    const rg = g.createRadialGradient(W / 2, H * 0.52, W * 0.18, W / 2, H * 0.52, W * 0.72); rg.addColorStop(0, "rgba(0,0,0,0)"); rg.addColorStop(1, th.dark + "f0"); g.fillStyle = rg; g.fillRect(0, 0, W, H);
  }, false, "court-ground-" + TS + th.sand + th.dark);
  const gr = AR.createChild("NenDat"), grr = gr.addComponent(G.MeshRenderer); grr.mesh = G.PrimitiveMesh.createPlane(E, 30, 36); grr.setMaterial(pbr("#ffffff", 0.95, ground)); grr.receiveShadows = true; gr.transform.setPosition(0, 0, 1);
  // --- dãy lầu phía trên (z âm)
  const Z = -13.5, facade = canvasTex(E, TS, TS / 4, (g, W, H) => {
    g.fillStyle = th.wood2; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 8; i++) { const x0 = i * W / 8 + 10, x1 = x0 + W / 8 - 20; g.fillStyle = th.wood; g.fillRect(x0, 16, x1 - x0, H - 70);
      g.strokeStyle = "#e8c070"; g.lineWidth = 3; g.strokeRect(x0 + 6, 22, x1 - x0 - 12, H - 82);
      g.strokeStyle = "rgba(255,210,140,.55)"; g.lineWidth = 2; for (let k = 0; k < 7; k++) { g.beginPath(); g.moveTo(x0 + 10 + k * (x1 - x0 - 20) / 6, 26); g.lineTo(x0 + 10 + k * (x1 - x0 - 20) / 6, H - 64); g.stroke(); }
      for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(x0 + 8, 30 + k * (H - 100) / 4); g.lineTo(x1 - 8, 30 + k * (H - 100) / 4); g.stroke(); } }
    g.fillStyle = "#b8302a"; g.fillRect(0, H - 54, W, 12); // lan can
    for (let x = 0; x < W; x += 22) { g.fillStyle = "#e8c070"; g.fillRect(x, H - 44, 6, 40); } g.fillStyle = "#8a2a1a"; g.fillRect(0, H - 8, W, 8);
  }, false, "court-facade-" + TS + th.wood + th.wood2);
  const fm = pbr("#ffffff", 0.7, facade);
  box(AR, 28, 4.2, 1.2, 0, 2.6, Z, fm); box(AR, 30, 0.5, 3.6, 0, 0.25, Z + 0.4, pbr("#6a5a4a")); // nền đá
  const roof = box(AR, 30, 0.6, 3.4, 0, 5.1, Z + 0.6, pbr(th.roof, 0.6)); roof.transform.setRotation(-18, 0, 0);
  for (let i = 0; i <= 8; i++) cyl(AR, 0.22, 4.4, -14 + i * 3.5, 2.4, Z + 1.3, pbr("#a8281a", 0.5));
  // bàn phủ khăn xanh + ghế (như video)
  const cloth = pbr(th.cloth, 0.8), wood = pbr("#5a3a20", 0.8);
  for (let i = 0; i < 5; i++) { const x = -10 + i * 5; box(AR, 2.2, 0.8, 1.0, x, 0.4, Z + 2.6, cloth); box(AR, 2.4, 0.08, 1.2, x, 0.82, Z + 2.6, wood); box(AR, 0.6, 0.5, 0.6, x - 1.6, 0.25, Z + 2.6, wood); }
  // xe gỗ hai bên + giá binh khí + đèn lồng
  for (const sx of [-1, 1]) { box(AR, 1.6, 0.9, 2.6, sx * 10.5, 0.7, -9, wood); cyl(AR, 0.5, 0.15, sx * 10.5 + sx * 0.9, 0.5, -9.5, pbr("#3a2a1a")).transform.setRotation(0, 0, 90);
    box(AR, 0.2, 2.2, 3.2, sx * 11.2, 1.1, 2, wood); for (let k = 0; k < 4; k++) box(AR, 0.06, 2.4, 0.06, sx * 11.0, 1.4, 0.8 + k * 0.8, pbr("#c8c8d0", 0.3));
    if (w.q?.tier !== "low") { const L = AR.createChild("Den"); L.transform.setPosition(sx * 8, 3.4, -11.6); const pl = L.addComponent(G.PointLight); pl.color.set(1, 0.6, 0.3, 1); pl.intensity = 1.2; pl.distance = 10; }
    const lb = box(AR, 0.5, 0.7, 0.5, sx * 8, 3.4, -11.6, (() => { const m = new G.UnlitMaterial(E); m.baseColor.set(1, 0.35, 0.2, 1); return m; })()); }
  // nền ngoài tối
  const out = AR.createChild("Ngoai"), orr = out.addComponent(G.MeshRenderer); orr.mesh = G.PrimitiveMesh.createPlane(E, 200, 200); out.transform.setPosition(0, -0.05, 0); orr.setMaterial(pbr(th.dark, 1));
  w.scene.background.solidColor.set(...hexA(th.dark)); w.scene.fogColor.set(...hexA(th.dark)); w.scene.fogStart = 26; w.scene.fogEnd = 60;
  w.scene.ambientLight.diffuseSolidColor.set(0.75, 0.68, 0.6, 1); w.scene.ambientLight.diffuseIntensity = 0.85;
  w.sunE.transform.setPosition(10, 30, 14); w.sunE.transform.lookAt(new Vector3(0, 0, 0)); w.sun.intensity = 1.25;
}
function hexA(h) { const n = parseInt(h.slice(1, 7), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, 1]; }

/** bãi cỏ giữa rừng trúc (cảnh đánh ngoài hoang dã trong video): cỏ xanh, lối đất, bụi cây, rừng trúc bao quanh, tường đá có cổng phía trên */
export function buildForest(w, o = {}) {
  const E = w.engine; w.arenaRoot?.destroy(); const AR = (w.arenaRoot = w.root.createChild("RungTruc")); w.nav = new RectNav(8.5, 11);
  const pbr = (col, rough = 0.9, tex = null) => { const m = new G.PBRMaterial(E); m.baseColor.set(...hexA(col)); m.roughness = rough; m.metallic = 0; if (tex) m.baseTexture = tex; return m; };
  const TS = texSize(w), grass = canvasTex(E, TS, TS, (g, W, H) => {
    g.fillStyle = "#4a7a2a"; g.fillRect(0, 0, W, H); noise(g, W, H, 3200, 0.4, ["#3a6a1a", "#6a9a3a", "#5a8a2a", "#2a5a1a", "#7aa84a"]);
    const rg = g.createRadialGradient(W / 2, H * 0.55, 40, W / 2, H * 0.55, W * 0.42); rg.addColorStop(0, "rgba(150,170,80,.55)"); rg.addColorStop(1, "rgba(150,170,80,0)"); g.fillStyle = rg; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 18; i++) { g.fillStyle = `rgba(110,90,50,${0.12 + Math.random() * 0.15})`; g.beginPath(); g.ellipse(W * 0.3 + Math.random() * W * 0.4, H * 0.3 + Math.random() * H * 0.5, 20 + Math.random() * 50, 10 + Math.random() * 25, Math.random() * 3, 0, 7); g.fill(); }
    const vg = g.createRadialGradient(W / 2, H / 2, W * 0.3, W / 2, H / 2, W * 0.75); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(5,20,5,.75)"); g.fillStyle = vg; g.fillRect(0, 0, W, H);
  }, false, "forest-grass-" + TS);
  const gr = AR.createChild("Co"), grr = gr.addComponent(G.MeshRenderer); grr.mesh = G.PrimitiveMesh.createPlane(E, 40, 44); grr.setMaterial(pbr("#ffffff", 1, grass)); grr.receiveShadows = true; gr.transform.setPosition(0, 0, 0);
  const stalk = pbr("#8ab84a", 0.6), stalk2 = pbr("#6a9a3a", 0.6), leaf = pbr("#24501a", 0.95), leaf2 = pbr("#356a22", 0.95), bush = pbr("#2a5a18", 1), stone = pbr("#8a8a7a", 0.9);
  const stalkMesh = G.PrimitiveMesh.createCylinder(E, 0.07, 0.09, 1, 6), leafMesh = G.PrimitiveMesh.createSphere(E, 1, 8), boxMesh = G.PrimitiveMesh.createCuboid(E, 1, 1, 1);
  const put = (mesh, m, x, y, z, sx, sy, sz, ry = 0, rz = 0, shadow = true) => { const e = AR.createChild("p"); const r = e.addComponent(G.MeshRenderer); r.mesh = mesh; r.setMaterial(m); r.castShadows = shadow; r.receiveShadows = true; e.transform.setPosition(x, y, z); e.transform.setScale(sx, sy, sz); e.transform.setRotation(0, ry, rz); return e; };
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  // rừng trúc: các khóm quanh bãi (chừa giữa trống)
  const clusters = w.q?.tier === "low" ? 26 : w.q?.tier === "med" ? 40 : 54, stalks = w.q?.tier === "low" ? 3 : 4, leaves = w.q?.tier === "low" ? 1 : 2;
  for (let k = 0; k < clusters; k++) { const a = rnd() * Math.PI * 2, R = 13 + rnd() * 7; let x = Math.cos(a) * R * 0.75, z = Math.sin(a) * R - 2; if (z < -14 && Math.abs(x) < 5) continue;
    for (let i = 0; i < stalks; i++) { const h = 6 + rnd() * 5, xx = x + (rnd() - 0.5) * 1.6, zz = z + (rnd() - 0.5) * 1.6; put(stalkMesh, i % 2 ? stalk : stalk2, xx, h / 2, zz, 0.8, h, 0.8, 0, (rnd() - 0.5) * 10, !!w.q?.shadow);
      for (let j = 0; j < leaves; j++) put(leafMesh, rnd() < 0.5 ? leaf : leaf2, xx + (rnd() - 0.5), h - 0.6 - j * 1.6, zz + (rnd() - 0.5), 0.7 + rnd() * 0.5, 1.3, 0.7 + rnd() * 0.5, rnd() * 90, 0, false); } }
  const dark = AR.createChild("NenRung"), dr = dark.addComponent(G.MeshRenderer); dr.mesh = G.PrimitiveMesh.createPlane(E, 120, 120); dark.transform.setPosition(0, -0.02, 0); dr.setMaterial(pbr("#16300e", 1));
  for (let k = 0; k < (w.q?.tier === "low" ? 10 : 18); k++) { const a = rnd() * Math.PI * 2, R = 11.5 + rnd() * 2; put(leafMesh, bush, Math.cos(a) * R * 0.75, 0.2, Math.sin(a) * R - 2, 0.5 + rnd() * 0.5, 0.4, 0.5 + rnd() * 0.5, 0, 0, false); }
  // tường đá + cổng phía trên (như video)
  const WZ = -16; for (const sx of [-1, 1]) { put(boxMesh, stone, sx * 5.2, 0.7, WZ, 6, 1.4, 0.6); put(boxMesh, pbr("#6a6a5a"), sx * 2, 1.2, WZ, 0.7, 2.4, 0.7); put(boxMesh, pbr("#5a5a4a"), sx * 2, 2.5, WZ, 0.9, 0.3, 0.9); }
  for (let i = 0; i < 3; i++) put(boxMesh, stone, 0, 0.12 + i * 0.12, WZ + 0.9 - i * 0.35, 2.8, 0.12, 0.4);
  w.scene.background.solidColor.set(0.06, 0.12, 0.05, 1); w.scene.fogColor.set(0.08, 0.16, 0.07, 1); w.scene.fogStart = 30; w.scene.fogEnd = 60;
  w.scene.ambientLight.diffuseSolidColor.set(0.8, 0.85, 0.7, 1); w.scene.ambientLight.diffuseIntensity = 0.9;
  w.sunE.transform.setPosition(8, 30, 12); w.sunE.transform.lookAt(new Vector3(0, 0, 0)); w.sun.intensity = 1.3;
}

/** Hang đá tối có đài trận pháp tròn ở giữa và lò lửa quanh mép (giống sân "Đoạt Đỉnh Công Phá" trong video livestream) */
export function buildCave(w, o = {}) {
  const E = w.engine; w.arenaRoot?.destroy(); const AR = (w.arenaRoot = w.root.createChild("HangDa")); w.nav = new RectNav(8.5, 11);
  const lin = (a) => a.map((v, i) => (i < 3 ? Math.pow(v, 2.2) : v)), pbr = (col, rough = 0.9, tex = null, em = null) => { const m = new G.PBRMaterial(E); m.baseColor.set(...(tex ? hexA(col) : lin(hexA(col)))); m.roughness = rough; m.metallic = 0; if (tex) m.baseTexture = tex; if (em) m.emissiveColor.set(...hexA(em)); return m; };
  const TS = texSize(w), floor = canvasTex(E, TS, TS, (g, W, H) => { g.fillStyle = "#1e2a30"; g.fillRect(0, 0, W, H); noise(g, W, H, 2600, 0.35, ["#141e24", "#28363c", "#1a2228", "#324046"]);
    g.strokeStyle = "rgba(0,0,0,.45)"; g.lineWidth = 3; for (let y = 0; y < H; y += 64) for (let x = (y / 64) % 2 ? 32 : 0; x < W; x += 64) g.strokeRect(x, y, 64, 64);
    const cx = W / 2, cy = H * 0.52; for (let k = 6; k > 0; k--) { g.strokeStyle = `rgba(${60 + k * 10},${140 + k * 10},${170 + k * 8},${0.12 + k * 0.05})`; g.lineWidth = k % 2 ? 10 : 4; g.beginPath(); g.arc(cx, cy, 40 + k * 40, 0, 7); g.stroke(); }
    g.fillStyle = "rgba(90,170,200,.25)"; g.font = "bold 60px serif"; g.textAlign = "center"; ["乾", "坤", "震", "巽", "坎", "離", "艮", "兌"].forEach((t, i) => { const a = i / 8 * Math.PI * 2; g.fillText(t, cx + Math.cos(a) * 190, cy + Math.sin(a) * 190 + 20); });
    const vg = g.createRadialGradient(cx, cy, W * 0.25, cx, cy, W * 0.7); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,.85)"); g.fillStyle = vg; g.fillRect(0, 0, W, H); }, false, "cave-floor-" + TS);
  const gr = AR.createChild("San"), grr = gr.addComponent(G.MeshRenderer); grr.mesh = G.PrimitiveMesh.createPlane(E, 40, 44); grr.setMaterial(pbr("#9ab0bc", 1, floor)); grr.receiveShadows = true;
  const dk = AR.createChild("Nen"), dkr = dk.addComponent(G.MeshRenderer); dkr.mesh = G.PrimitiveMesh.createPlane(E, 140, 140); dk.transform.setPosition(0, -0.03, 0); dkr.setMaterial(pbr("#0a1014", 1));
  const rock = pbr("#2a3238", 0.95), rock2 = pbr("#3a444a", 0.9), metal = pbr("#3a2a1a", 0.5), fire = pbr("#ff8a2a", 0.4, null, "#ff6a10");
  const sph = G.PrimitiveMesh.createSphere(E, 1, 7), cone = G.PrimitiveMesh.createCone(E, 1, 1, 7), cyl = G.PrimitiveMesh.createCylinder(E, 1, 1, 1, 10);
  const put = (mesh, m, x, y, z, sx, sy, sz, ry = 0, rz = 0, shadow = true) => { const e = AR.createChild("p"); const r = e.addComponent(G.MeshRenderer); r.mesh = mesh; r.setMaterial(m); r.castShadows = shadow; r.receiveShadows = true; e.transform.setPosition(x, y, z); e.transform.setRotation(0, ry, rz); e.transform.setScale(sx, sy, sz); return e; };
  let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  // vách đá + nhũ đá quanh sân
  for (let k = 0; k < (w.q?.tier === "low" ? 28 : 46); k++) { const a = rnd() * Math.PI * 2, R = 14 + rnd() * 6, x = Math.cos(a) * R * 0.8, z = Math.sin(a) * R - 3; const h = 3 + rnd() * 7;
    put(rnd() < 0.5 ? sph : cone, rnd() < 0.5 ? rock : rock2, x, h * 0.4, z, 1.5 + rnd() * 2.5, h, 1.5 + rnd() * 2.5, rnd() * 360, (rnd() - 0.5) * 14, false); }
  // đài tròn giữa + 8 lò lửa
  put(cyl, pbr("#2a3a44", 0.7), 0, 0.02, -0.5, 6.2, 0.04, 6.2, 0, 0, false);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, x = Math.cos(a) * 9.5, z = Math.sin(a) * 10.5 - 0.5; put(cyl, metal, x, 0.5, z, 0.35, 1, 0.35); put(cyl, metal, x, 1.05, z, 0.55, 0.12, 0.55); const f = put(cone, fire, x, 1.4, z, 0.35, 0.6, 0.35, 0, 0, false);
    (w._flames ||= []).push(f); }
  if (!w._flameTick) { w._flameTick = true; w.on("tick", () => { w._flames = (w._flames || []).filter((f) => !f.destroyed);
    w._flames.forEach((f, i) => { const t = performance.now() / 160 + i; f.transform.setScale(0.32 + Math.sin(t) * 0.05, 0.55 + Math.sin(t * 1.7) * 0.12, 0.32 + Math.cos(t) * 0.05); }); }); }
  w.scene.background.solidColor.set(0.03, 0.05, 0.06, 1); w.scene.fogColor.set(0.04, 0.06, 0.08, 1); w.scene.fogStart = 24; w.scene.fogEnd = 48;
  w.scene.ambientLight.diffuseMode = G.DiffuseMode.SolidColor; w.scene.ambientLight.diffuseSolidColor.set(0.35, 0.42, 0.55, 1); w.scene.ambientLight.diffuseIntensity = 0.7; w.scene.ambientLight.specularIntensity = 0.15;
  w.sunE.transform.setPosition(-6, 30, 10); w.sunE.transform.lookAt(new Vector3(0, 0, 0)); w.sun.intensity = 0.75; w.sun.color?.set?.(0.85, 0.9, 1, 1);
}
